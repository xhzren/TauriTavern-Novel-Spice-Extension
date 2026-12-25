import assert from 'node:assert/strict';
import {
    CHARACTER_CANDIDATE_SYSTEM_PROMPT,
    DEFAULT_CHARACTER_GENERATION_SYSTEM_PROMPT,
    buildCharacterCandidateMaterial,
    buildCharacterCandidatePrompt,
    buildCharacterProfileMaterial,
    buildCharacterProfilePrompt,
    parseCharacterCandidateResponse,
    parseCharacterGenerationResponse,
} from '../src/features/novel-spice/characterAi.ts';

function makeChapter(index: number, text: string) {
    return { id: `ch-${index + 1}`, title: `标题${index + 1}`, text, insertions: [] };
}

const filler = '无关内容'.repeat(60);

const chapters = Array.from({ length: 20 }, (_, index) => {
    const lines = [`第${index + 1}章普通内容。${filler}`];
    if (index === 0) lines.push('林青第一次出场，左眉有一道疤。');
    if (index === 5) lines.push('林青与苏晴在旧书铺争吵。');
    if (index === 17) lines.push('林青在第十八章展示火焰能力，身体疲惫。');
    if (index === 18) lines.push('第十九章：林青受伤倒在地上。', `章末段落，${filler}`);
    return makeChapter(index, lines.join('\n'));
});
const book: any = {
    id: 'book-test',
    title: '测试小说',
    createdAt: 1,
    updatedAt: 1,
    characters: [],
    chapters,
};

// 短篇少量章节：预算足够时发送全部原文
const shortBook: any = {
    ...book,
    chapters: chapters.slice(0, 2),
};
const shortMaterial = buildCharacterProfileMaterial({
    book: shortBook,
    targetChapterId: 'ch-2',
    tokens: ['林青'],
    maxChars: 20000,
});
assert.ok(shortMaterial.includes('第 1 章'));
assert.ok(shortMaterial.includes('左眉有一道疤'));
assert.ok(shortMaterial.includes('第 2 章'));
assert.equal(shortMaterial.includes('（节选）'), false);

// 长篇：保留目标章节 + 首次出场章节 + 最近出现章节，无关章节不发送
const material = buildCharacterProfileMaterial({
    book,
    targetChapterId: 'ch-19',
    tokens: ['林青'],
    maxChars: 3500,
});
assert.ok(material.includes('第 19 章《标题19》'));
assert.ok(material.includes('林青受伤倒在地上'));
assert.ok(material.includes('第 1 章《标题1》'));
assert.ok(material.includes('林青第一次出场'));
assert.ok(material.includes('第 18 章《标题18》'));
assert.ok(material.includes('林青在第十八章展示火焰能力'));
assert.ok(!material.includes('第 2 章《标题2》'), 'unrelated early chapter should be omitted');
assert.ok(!material.includes('第 4 章《标题4》'), 'unrelated chapter should be omitted');
assert.ok(material.length <= 3900, `material too long: ${material.length}`);

// 名称大小写与别名
const caseInsensitive = buildCharacterProfileMaterial({
    book: { ...book, chapters: [{ ...chapters[0], text: 'Alice 走进房间。Alice 抬头看。' }] },
    targetChapterId: 'ch-1',
    tokens: ['alice'],
    maxChars: 2000,
});
assert.ok(caseInsensitive.includes('Alice'));

// 候选识别只发目标章节；过长时围绕阅读位置截取
const longChapter = `开头内容。${'前'.repeat(2000)}阅读位置附近的独特句子。${'后'.repeat(3000)}章末内容。`;
const candidateMaterial = buildCharacterCandidateMaterial(
    { ...book, chapters: [makeChapter(0, longChapter)] } as any,
    'ch-1',
    1200,
    2050,
);
assert.ok(candidateMaterial.includes('第 1 章《标题1》（节选）'));
assert.ok(candidateMaterial.includes('阅读位置附近的独特句子'));
assert.ok(candidateMaterial.length <= 1300);
assert.equal(candidateMaterial.includes('开头内容。'), false);

// 提示词内容
const candidatePrompt = buildCharacterCandidatePrompt({
    book,
    chapterId: 'ch-19',
    existingNames: ['林青', '苏晴'],
    maxContextChars: 3500,
});
assert.equal(candidatePrompt.systemPrompt, CHARACTER_CANDIDATE_SYSTEM_PROMPT);
assert.ok(candidatePrompt.prompt.includes('【已有角色（不要重复列出）】\n林青、苏晴'));
assert.ok(candidatePrompt.prompt.includes('只返回 JSON 数组'));

const profilePrompt = buildCharacterProfilePrompt({
    book,
    targetChapterId: 'ch-19',
    name: '林青',
    aliases: ['阿青'],
    maxContextChars: 3500,
});
assert.equal(profilePrompt.systemPrompt, DEFAULT_CHARACTER_GENERATION_SYSTEM_PROMPT);
assert.ok(profilePrompt.prompt.includes('【目标角色】林青（别名：阿青）'));
assert.ok(profilePrompt.prompt.includes('【目标章节】第 19 章《标题19》（初始状态的时间点：该章末尾）'));
assert.ok(profilePrompt.prompt.includes('【章节标题线索（截至目标章节）】'));
assert.ok(profilePrompt.prompt.includes('第 1 章《标题1》'));
assert.ok(profilePrompt.prompt.includes('第 19 章《标题19》'));
assert.ok(profilePrompt.prompt.includes('林青第一次出场'));
assert.ok(profilePrompt.prompt.includes('第 18 章《标题18》'));

// 解析候选：数组、包裹对象、去重、过滤空名称
const parsedCandidates = parseCharacterCandidateResponse('```json\n[{"name":"赵野","aliases":["野哥","野哥"],"reason":"新角色"},{"name":"","reason":"bad"},{"name":"赵野","reason":"dup"}]\n```');
assert.deepEqual(parsedCandidates, [{ name: '赵野', aliases: ['野哥'], reason: '新角色' }]);
assert.deepEqual(
    parseCharacterCandidateResponse('{"characters":[{"name":"苏晴","aliases":["阿晴"]}]}'),
    [{ name: '苏晴', aliases: ['阿晴'], reason: '' }],
);
assert.throws(() => parseCharacterCandidateResponse('不是 JSON'), /不是有效 JSON/);

// 解析档案：合并用户提供的别名、保留用户名称、剔除与档案相同的状态字段
const parsedProfile = parseCharacterGenerationResponse(JSON.stringify({
    found: true,
    name: '林青',
    aliases: ['阿青', '林姑娘'],
    role: '主角',
    summary: '一位受伤后继续前行的人',
    identity: '旧书铺主人',
    appearance: '黑发，左眉有疤',
    outfit: '灰色长衫',
    personality: '沉着',
    speechStyle: '说话简短',
    abilities: '火焰',
    motivation: '找出真相',
    relations: '苏晴的旧友',
    notes: '',
    tags: ['主角', '旧书铺'],
    state: {
        status: '受伤倒地',
        appearance: '黑发，左眉有疤',
        outfit: '黑色雨衣',
        location: '旧书铺外',
    },
    reason: '第 19 章原文',
}), { name: '林青', aliases: ['阿青'] });
assert.equal(parsedProfile.found, true);
assert.deepEqual(parsedProfile.profile?.aliases, ['阿青', '林姑娘']);
assert.equal(parsedProfile.profile?.name, '林青');
assert.equal(parsedProfile.profile?.appearance, '黑发，左眉有疤');
assert.deepEqual(parsedProfile.profile?.tags, ['主角', '旧书铺']);
assert.equal(parsedProfile.stateOverrides.status, '受伤倒地');
assert.equal(parsedProfile.stateOverrides.outfit, '黑色雨衣');
assert.equal(parsedProfile.stateOverrides.location, '旧书铺外');
assert.equal(parsedProfile.stateOverrides.appearance, undefined, 'same as base profile should not be stored');
assert.equal(parsedProfile.stateOverrides.knowledge, undefined);

// 名称缺失时使用用户提供的名称；found=false
const withFallback = parseCharacterGenerationResponse(
    '{"found":true,"personality":"冷静","state":{"status":"潜伏"}}',
    { name: '赵野', aliases: [] },
);
assert.equal(withFallback.profile?.name, '赵野');
assert.equal(withFallback.profile?.personality, '冷静');

const notFound = parseCharacterGenerationResponse('{"found": false, "reason": "原文中没有这个角色"}', { name: '无名' });
assert.equal(notFound.found, false);
assert.equal(notFound.profile, null);
assert.equal(notFound.reason, '原文中没有这个角色');

assert.throws(() => parseCharacterGenerationResponse('[]', { name: '无名' }), /不是 JSON 对象/);
assert.throws(() => parseCharacterGenerationResponse('{bad json', { name: '无名' }), /不是有效 JSON/);

console.log('character generation selftest ok:', {
    materialChars: material.length,
    candidatePromptChars: candidatePrompt.prompt.length,
    profilePromptChars: profilePrompt.prompt.length,
    candidates: parsedCandidates.length,
});
