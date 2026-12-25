import assert from 'node:assert/strict';
import { createNovelFromText, normalizeNovel } from '../src/features/novel-spice/model.ts';
import {
    createNovelCharacter,
    findRelevantCharacters,
    formatChapterOptionLabel,
    getCharacterBaseStateData,
    getLatestCharacterStateAtChapter,
    getSelectableCharacterStates,
    normalizeCharacterState,
    normalizeNovelCharacter,
    pickChangedCharacterStateFields,
    resolveCharacterStateData,
    type NovelCharacter,
} from '../src/features/novel-spice/characters.ts';
import {
    buildCharacterReferenceBlock,
    buildCharacterStatePrompt,
    findLatestCharacterStateInfo,
    parseCharacterStateResponse,
} from '../src/features/novel-spice/characterAi.ts';

// 构造一本 14 章的小说
const chapterTexts = Array.from({ length: 14 }, (_, index) => (
    `第${index + 1}章 标题${index + 1}\n林青在第${index + 1}章出场。\n这是第${index + 1}章的其他内容。`
)).join('\n\n');
const novel = createNovelFromText(chapterTexts, '角色测试.txt');
assert.equal(novel.chapters.length, 14);
assert.deepEqual(novel.characters, []);

let character = createNovelCharacter();
Object.assign(character, {
    name: '林青',
    aliases: ['青儿', '阿青'],
    role: '主角',
    summary: '故事的主角',
    identity: '学生',
    appearance: '黑色短发',
    outfit: '校服',
    personality: '冷静',
    speechStyle: '话少',
    abilities: '推理',
    motivation: '查明真相',
    relations: '与苏晴是朋友',
    notes: '左撇子',
});
character = normalizeNovelCharacter(character)!;
assert.ok(character.id.startsWith('char-'));

// 规范化：别名去重、过滤空状态字段、非法 id 重新生成
const stateFromAi = normalizeCharacterState({
    id: 'cst-valid',
    chapterId: novel.chapters[1].id,
    anchor: 5,
    source: 'ai',
    note: '左臂受伤',
    data: {
        status: '左臂受伤',
        appearance: '额头有伤',
        location: '',
        knowledge: '   ',
    },
});
assert.ok(stateFromAi);
assert.deepEqual(stateFromAi.data, { status: '左臂受伤', appearance: '额头有伤' });
assert.equal(normalizeNovelCharacter({ ...character, name: '林青', aliases: ['青儿', '青儿', '林青', '阿青'] })!.aliases.join(','), '青儿,阿青');
assert.equal(normalizeNovelCharacter({ name: '   ' }), null);

character.states = [stateFromAi];

// 状态解析：按章节/按状态，基础档案可被子状态覆盖
const base = getCharacterBaseStateData(character);
assert.equal(base.identity, '学生');
assert.equal(base.status, '');
assert.equal(resolveCharacterStateData(character, novel, { chapterId: novel.chapters[0].id }).status, '');
const atChapter2 = resolveCharacterStateData(character, novel, { chapterId: novel.chapters[2].id });
assert.equal(atChapter2.status, '左臂受伤');
assert.equal(atChapter2.appearance, '额头有伤');
assert.equal(atChapter2.identity, '学生');
assert.equal(resolveCharacterStateData(character, novel, { stateId: stateFromAi.id }).status, '左臂受伤');

// 修正基础档案后，未被状态覆盖的字段跟随更新
character.identity = '转学生';
assert.equal(resolveCharacterStateData(character, novel, { chapterId: novel.chapters[2].id }).identity, '转学生');
character.identity = '学生';

// 查找最近状态与章节间隔
assert.equal(getLatestCharacterStateAtChapter(character, novel, novel.chapters[0].id), null);
assert.equal(getLatestCharacterStateAtChapter(character, novel, novel.chapters[1].id)?.id, stateFromAi.id);
const info12 = findLatestCharacterStateInfo(character, novel, novel.chapters[11].id);
assert.equal(info12.latest?.id, stateFromAi.id);
assert.equal(info12.gap, 10);
const info13 = findLatestCharacterStateInfo(character, novel, novel.chapters[12].id);
assert.equal(info13.gap, 11);
assert.equal(getSelectableCharacterStates(character, novel, novel.chapters[0].id).length, 0);
assert.equal(getSelectableCharacterStates(character, novel, novel.chapters[12].id).length, 1);
assert.equal(formatChapterOptionLabel(novel, novel.chapters[1].id), '第 2 章《第2章 标题2》');

// 只保留真正变化的字段，忽略占位词
const changed = pickChangedCharacterStateFields({
    status: '左臂受伤',
    location: '医院',
    appearance: '额头有伤',
    notes: '不变',
    knowledge: ' ',
}, atChapter2);
assert.deepEqual(changed, { location: '医院' });

// 角色识别
assert.equal(findRelevantCharacters([character], '青儿推开门。').length, 1);
assert.equal(findRelevantCharacters([character], '一个不认识的人。').length, 0);

// 用规范化保存章节 + 角色，并过滤不存在章节的状态
const rawBook = JSON.parse(JSON.stringify(novel));
rawBook.characters = [{
    ...character,
    states: [
        ...character.states,
        { ...stateFromAi, id: 'cst-missing', chapterId: 'missing-chapter' },
    ],
}];
const normalizedBook = normalizeNovel(rawBook)!;
assert.equal(normalizedBook.characters.length, 1);
assert.equal(normalizedBook.characters[0].states.length, 1);
assert.equal(normalizedBook.characters[0].id, character.id);

// 材料节选：上一状态之后到当前锚点之前，不泄漏锚点之后的内容
const focusBook = createNovelFromText(
    '第一章 开始\n林青走进房间。\n她坐下。\n苏晴离开。\n\n第二章 中间\n无关的一天。\n\n第三章 当前\n林青发现了一封信。\n后来她死了。',
    '节选.txt',
);
assert.equal(focusBook.chapters.length, 3);
const focusCharacter = normalizeNovelCharacter({
    ...character,
    states: [],
})!;
const firstChapter = focusBook.chapters[0];
const currentChapter = focusBook.chapters[2];
const previousAnchor = firstChapter.text.indexOf('她坐下');
const currentAnchor = currentChapter.text.indexOf('后来她死了');
const focusPrev = normalizeCharacterState({
    id: 'cst-focus',
    chapterId: firstChapter.id,
    anchor: previousAnchor,
    source: 'ai',
    note: '进入房间前',
    data: { status: '健康', location: '房间' },
})!;
const prompt = buildCharacterStatePrompt({
    book: focusBook,
    character: focusCharacter,
    previousState: focusPrev,
    currentChapterId: currentChapter.id,
    currentAnchor,
    maxContextChars: 12000,
    systemPrompt: '测试状态提示词',
});
assert.ok(prompt.prompt.includes('她坐下。'));
assert.ok(prompt.prompt.includes('苏晴离开。'));
assert.ok(prompt.prompt.includes('林青发现了一封信。'));
assert.ok(!prompt.prompt.includes('后来她死了'), 'must not include text after current anchor');
assert.ok(prompt.prompt.includes('上一状态（第 1 章《第一章 开始》）'));
assert.ok(prompt.prompt.includes('测试状态提示词') === false, 'custom system prompt is separate');
assert.equal(prompt.systemPrompt, '测试状态提示词');
assert.ok(prompt.prompt.includes('第 3 章《第三章 当前》'));

// 长文本预算：只保留当前章节尾部和角色相关段落，长度受限
const longBook = createNovelFromText(
    Array.from({ length: 8 }, (_, index) => (
        `第${index + 1}章 长章${index + 1}\n` +
        Array.from({ length: 40 }, (__, line) => (
            line % 9 === 0 ? `林青在第${index + 1}章第${line}段行动。` : `第${index + 1}章第${line}段的环境描写，用来把章节撑长。`
        )).join('\n')
    )).join('\n\n'),
    '长文本.txt',
);
const longCharacter = normalizeNovelCharacter({ ...character, states: [] })!;
const longPrompt = buildCharacterStatePrompt({
    book: longBook,
    character: longCharacter,
    previousState: null,
    currentChapterId: longBook.chapters[7].id,
    currentAnchor: longBook.chapters[7].text.length,
    maxContextChars: 2000,
    systemPrompt: 'x',
});
assert.ok(longPrompt.materialChars <= 2400, `material too long: ${longPrompt.materialChars}`);
assert.ok(longPrompt.prompt.includes('第 8 章'));

// AI JSON 解析：仅变化字段 / 无变化 / 代码围栏 / 非法
const previousData = getCharacterBaseStateData(focusCharacter);
const parsed = parseCharacterStateResponse(
    '```json\n{"needNewState": true, "reason": "受伤", "state": {"status": "左臂骨折", "location": "医院", "appearance": "黑色短发"}}\n```',
    previousData,
);
assert.equal(parsed.needNewState, true);
assert.deepEqual(parsed.overrides, { status: '左臂骨折', location: '医院' });
assert.equal(parsed.reason, '受伤');

const noChange = parseCharacterStateResponse(
    '{"needNewState": true, "reason": "相同", "state": {"appearance": "黑色短发", "notes": "不变"}}',
    previousData,
);
assert.equal(noChange.needNewState, false);
assert.equal(noChange.reason, '相同');
const explicitNone = parseCharacterStateResponse('{"needNewState": false, "reason": "没有变化"}', previousData);
assert.equal(explicitNone.needNewState, false);
assert.equal(explicitNone.overrides.status, undefined);
assert.throws(() => parseCharacterStateResponse('不是 JSON', previousData), /不是有效 JSON/);
assert.throws(() => parseCharacterStateResponse('{"needNewState": "yes"}', previousData), /needNewState/);
const stringFlag = parseCharacterStateResponse('{"needNewState": "true", "state": {"location": "城外"}}', previousData);
assert.equal(stringFlag.needNewState, true);
assert.equal(stringFlag.overrides.location, '城外');
const stateOnly = parseCharacterStateResponse('{"state": {"goal": "活下去"}}', previousData);
assert.equal(stateOnly.needNewState, true);
assert.equal(stateOnly.overrides.goal, '活下去');

// 注入加料提示词的角色参考块
const reference = buildCharacterReferenceBlock(novel, character, stateFromAi);
assert.ok(reference.includes('● 林青（别名：青儿、阿青）'));
assert.ok(reference.includes('状态章节：第 2 章'));
assert.ok(reference.includes('当前处境：左臂受伤'));
assert.ok(reference.includes('外貌：额头有伤'));
assert.ok(reference.includes('说话方式：话少'));
const profileOnly = buildCharacterReferenceBlock(novel, character, null);
assert.ok(profileOnly.includes('未引用角色状态，仅使用基础档案'));
assert.ok(!profileOnly.includes('当前处境：'));

console.log('characters selftest ok:', {
    chapters: novel.chapters.length,
    gap12: info12.gap,
    gap13: info13.gap,
    materialChars: prompt.materialChars,
    longMaterialChars: longPrompt.materialChars,
});
