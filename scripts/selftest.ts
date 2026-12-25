import assert from 'node:assert/strict';
import {
    buildDisplayBlocks,
    buildNovelExportText,
    computeMergedOffset,
    createNovelMemory,
    createNovelFromText,
    extractInsertionContext,
    getMergedChapterText,
    MAX_DIALOG_HISTORY,
    normalizeNovel,
    normalizeNovelMemory,
    parseNovelText,
    type NovelChapter,
} from '../src/features/novel-spice/model.ts';
import {
    buildEnrichmentPrompt,
    cleanAiOutput,
    parseEnrichmentResponse,
} from '../src/features/novel-spice/prompt.ts';
import {
    applyCurrentPreset,
    PRESET_TASK_OVERRIDE_NOTE,
} from '../src/features/novel-spice/preset.ts';
import {
    DEFAULT_SETTINGS,
    normalizeSettings,
} from '../src/features/novel-spice/storage.ts';
import { readCurrentPresetSnapshot } from '../src/host/client.ts';

// 1. 章节解析
const parsed = parseNovelText(
    '《测试小说》\n\n第一章 开端\n这是第一章的正文。\n\n第二章 发展\n这是第二章的正文。\n\n番外 一\n番外的内容。\n',
    '测试小说.txt',
);
assert.equal(parsed.chapters.length, 3);
assert.equal(parsed.chapters[0].title, '第一章 开端');
assert.equal(parsed.chapters[0].text, '这是第一章的正文。');
assert.equal(parsed.chapters[2].title, '番外 一');
assert.equal(parsed.title, '测试小说');

// Markdown 标题
const mdParsed = parseNovelText('# 我的小说\n\n## 第一章 开端\n正文一。\n\n## 第二章 发展\n正文二。', '小说.md');
assert.equal(mdParsed.title, '我的小说');
assert.equal(mdParsed.chapters.length, 2);
assert.equal(mdParsed.chapters[0].title, '第一章 开端');
assert.equal(mdParsed.chapters[1].text, '正文二。');

// 2. 无标题按 6000 字切分
const noTitleText = Array.from({ length: 1300 }, (_, index) => `第${index}段内容用于测试分段。`).join('\n');
const noTitle = parseNovelText(noTitleText, '无标题.txt');
assert.ok(noTitle.chapters.length >= 2, `expected >=2 chunks, got ${noTitle.chapters.length}`);
assert.ok(noTitle.chapters.every((chapter) => chapter.title.startsWith('第 ') && chapter.title.endsWith(' 部分')));

// 3. 超长章节切分
const longBody = '长'.repeat(70000);
const longParsed = parseNovelText(`第一章 长章节\n${longBody}`, '长.txt');
assert.equal(longParsed.chapters.length, 3);
assert.ok(longParsed.chapters[1].title.endsWith('（2/3）'));

// 4. 加料合并、偏移计算
const chapter: NovelChapter = {
    id: 'ch-1',
    title: '第一章',
    text: '他走进房间。\n桌上有一封信。',
    insertions: [
        { id: 'ins-a', anchor: 6, order: 1, content: '【B】', createdAt: 1, updatedAt: 1 },
        { id: 'ins-b', anchor: 6, order: 0, content: '【A】', createdAt: 2, updatedAt: 2 },
        { id: 'ins-c', anchor: 0, order: 0, content: '【头】', createdAt: 3, updatedAt: 3 },
    ],
};
const merged = getMergedChapterText(chapter);
assert.equal(merged, '【头】他走进房间。【A】【B】\n桌上有一封信。');
assert.equal(computeMergedOffset(chapter, 6, 2), 6 + 3 + 3 + 3);
assert.equal(computeMergedOffset(chapter, 6, 2, 'ins-a'), 6 + 3 + 3);

const ctx = extractInsertionContext(chapter, 6, { beforeChars: 4, afterChars: 4 });
assert.equal(ctx.anchorOffset, 6);
assert.equal(ctx.before, '进房间。');
assert.equal(ctx.after, '\n桌上有');
assert.equal(ctx.paragraphIndex, 1);
assert.equal(ctx.paragraphCount, 2);
assert.equal(ctx.nearbyInsertions.length, 2);
assert.deepEqual(
    ctx.nearbyInsertions.map((entry) => [entry.insertion.id, entry.relation, entry.distance]),
    [['ins-b', 'anchor', 0], ['ins-a', 'anchor', 0]],
);

// 5. 展示块与锚点
const blocks = buildDisplayBlocks(chapter);
const kinds = blocks.map((block) => block.kind);
assert.deepEqual(kinds.slice(0, 5), ['insert', 'text', 'insert', 'insert', 'text']);
const firstText = blocks.find((block) => block.kind === 'text' && block.text.startsWith('他走进'));
assert.ok(firstText && firstText.kind === 'text' && firstText.anchorAfter === 6 && firstText.origStart === 0);
const secondText = blocks.find((block) => block.kind === 'text' && block.text.startsWith('桌上'));
assert.ok(secondText && secondText.kind === 'text' && secondText.origStart === 7);

// 6. 导入规范化
const normalized = normalizeNovel({
    id: 'bad id!',
    title: '导入的书',
    chapters: [
        {
            id: 'ch-x',
            title: '第一章',
            text: 'abc',
            insertions: [
                { id: 'ins-1', anchor: 999, order: 2, content: 'ok' },
                { id: 'ins-2', anchor: -5, order: 1, content: '   ' },
            ],
        },
    ],
});
assert.ok(normalized);
assert.equal(normalized.chapters[0].insertions.length, 1);
assert.equal(normalized.chapters[0].insertions[0].anchor, 3);
assert.equal(normalizeNovel({ nonsense: true }), null);

// 7. 导出
const novel = createNovelFromText('第一章 开始\n他推开门。', '门.txt');
novel.chapters[0].insertions.push({
    id: 'ins-1',
    anchor: 5,
    order: 0,
    content: '门后一片漆黑。',
    summary: '主角推门后发现屋内一片漆黑，气氛骤紧。',
    createdAt: 1,
    updatedAt: 1,
});
const exported = buildNovelExportText(novel, { markInsertions: false });
assert.ok(exported.includes('他推开门。门后一片漆黑。'));
assert.ok(exported.startsWith('《门》'));
const marked = buildNovelExportText(novel, { markInsertions: true });
assert.ok(marked.includes('【加料开始】'));
assert.ok(marked.includes('【加料结束】'));

// 8. 提示词与清洗
const prompt = buildEnrichmentPrompt({
    novel,
    chapter: novel.chapters[0],
    anchor: 5,
    instruction: '加一段心理描写',
    draft: '旧草稿',
    feedback: '更克制',
    selectedText: '门',
    contextBefore: 200,
    contextAfter: 200,
    systemPrompt: undefined,
});
assert.ok(prompt.prompt.includes('【加料要求】\n加一段心理描写'));
assert.ok(prompt.prompt.includes('【当前草稿（在此基础上修改）】\n旧草稿'));
assert.ok(prompt.prompt.includes('【本轮优化方向】\n更克制'));
assert.ok(prompt.prompt.includes('【作者关注的原文片段】\n门'));
assert.ok(prompt.prompt.includes('【插入位置】'));
assert.ok(prompt.prompt.includes('【上下文中的已有加料摘要（独立参考，不属于原文）】'));
assert.ok(prompt.prompt.includes('【加料开始】\n位置：与插入点同位置\n摘要：主角推门后发现屋内一片漆黑，气氛骤紧。\n【加料结束】'));
assert.ok(!prompt.prompt.includes('【插入点前文】\n门后一片漆黑。'));
assert.ok(prompt.prompt.includes('{"content":"要插入的最终文字","summary":"150-300字的加料内容摘要"}'));
assert.equal(cleanAiOutput('<think>想想</think>\n```text\n加料内容：正文\n```'), '正文');
assert.equal(cleanAiOutput('正常输出'), '正常输出');

// 8.1 解析 AI 的加料 + 摘要 JSON 输出
const parsedEnrichment = parseEnrichmentResponse(
    '<think>思考中</think>\n```json\n{"content":"第一行\\n第二行","summary":"这段加料描写了主角开门后的紧张气氛。"}\n```',
);
assert.equal(parsedEnrichment.content, '第一行\n第二行');
assert.equal(parsedEnrichment.summary, '这段加料描写了主角开门后的紧张气氛。');
assert.deepEqual(parseEnrichmentResponse('只有正文'), { content: '只有正文', summary: '' });
assert.deepEqual(parseEnrichmentResponse('{"summary":"缺正文"}'), {
    content: '{"summary":"缺正文"}',
    summary: '',
});
const clampedSummary = parseEnrichmentResponse(JSON.stringify({
    content: '正文',
    summary: '摘'.repeat(400),
})).summary;
assert.equal(clampedSummary.length, 300);
assert.ok(clampedSummary.endsWith('…'));

// 9. 当前预设快照
const presetSnapshot = readCurrentPresetSnapshot({
    mainApi: 'openai',
    chatCompletionSettings: {
        preset_settings_openai: '我的预设',
        prompts: [
            { identifier: 'main', role: 'system', content: '  你是一位中文网文作者。  ', marker: false },
            { identifier: 'worldInfoBefore', marker: true },
            { identifier: 'nsfw', role: 'system', content: '不要回避紧张氛围。' },
            { identifier: 'empty', role: 'system', content: '   ' },
            { identifier: 'jailbreak', role: 'user', content: '保持文风统一。' },
            { identifier: 'disabled', role: 'system', content: '不应出现' },
        ],
        prompt_order: [
            { character_id: 100000, order: [{ identifier: 'main', enabled: true }] },
            {
                character_id: 100001,
                order: [
                    { identifier: 'main', enabled: true },
                    { identifier: 'worldInfoBefore', enabled: true },
                    { identifier: 'nsfw', enabled: true },
                    { identifier: 'disabled', enabled: false },
                    { identifier: 'empty', enabled: true },
                    { identifier: 'chatHistory', enabled: false },
                    { identifier: 'jailbreak', enabled: true },
                ],
            },
        ],
    },
});
assert.equal(presetSnapshot.chatPresetName, '我的预设');
assert.equal(presetSnapshot.api, 'openai');
assert.deepEqual(
    presetSnapshot.segments.map((segment) => (
        segment.kind === 'prompt' ? `${segment.role}:${segment.identifier}` : 'slot'
    )),
    ['system:main', 'system:nsfw', 'slot', 'user:jailbreak'],
);
assert.equal(
    presetSnapshot.segments[0].kind === 'prompt' ? presetSnapshot.segments[0].content : '',
    '你是一位中文网文作者。',
);

const withPreset = applyCurrentPreset({ systemPrompt: 'SYS', prompt: 'BODY' }, presetSnapshot);
assert.deepEqual(withPreset.prompt, [
    { role: 'system', content: '你是一位中文网文作者。' },
    { role: 'system', content: '不要回避紧张氛围。' },
    { role: 'user', content: 'BODY' },
    { role: 'user', content: '保持文风统一。' },
    { role: 'system', content: PRESET_TASK_OVERRIDE_NOTE },
]);
assert.equal(withPreset.systemPrompt, 'SYS');

// 没有 chatHistory 槽位时追加到末尾；关闭开关时不改请求
const noSlotSnapshot = readCurrentPresetSnapshot({
    mainApi: 'openai',
    chatCompletionSettings: {
        prompts: [{ identifier: 'main', role: 'system', content: 'M' }],
        prompt_order: [{ character_id: 100001, order: [{ identifier: 'main', enabled: true }] }],
    },
});
assert.deepEqual(applyCurrentPreset({ systemPrompt: 'SYS', prompt: 'BODY' }, noSlotSnapshot).prompt, [
    { role: 'system', content: 'M' },
    { role: 'user', content: 'BODY' },
    { role: 'system', content: PRESET_TASK_OVERRIDE_NOTE },
]);
assert.deepEqual(
    applyCurrentPreset({ systemPrompt: 'SYS', prompt: 'BODY' }, null),
    { systemPrompt: 'SYS', prompt: 'BODY' },
);

// 文本补全：系统提示词预设
const textSnapshot = readCurrentPresetSnapshot({
    mainApi: 'textgenerationwebui',
    powerUserSettings: {
        sysprompt: { enabled: true, name: '测试', content: '系统预设内容', post_history: '后置要求' },
    },
});
const textRequest = applyCurrentPreset({ systemPrompt: 'SYS', prompt: 'BODY' }, textSnapshot);
assert.ok(String(textRequest.systemPrompt).startsWith('系统预设内容'));
assert.ok(String(textRequest.systemPrompt).includes('SYS'));
assert.ok(String(textRequest.prompt).startsWith('BODY'));
assert.ok(String(textRequest.prompt).includes('后置要求'));
assert.ok(String(textRequest.prompt).endsWith(PRESET_TASK_OVERRIDE_NOTE));

// 旧设置没有 applyCurrentPreset 字段时默认开启
assert.equal(DEFAULT_SETTINGS.applyCurrentPreset, true);
assert.equal(normalizeSettings({}).applyCurrentPreset, true);
assert.equal(normalizeSettings({ applyCurrentPreset: false }).applyCurrentPreset, false);

// 9. 阅读与加料记忆规范化
const emptyMemory = createNovelMemory('novel-1');
assert.equal(emptyMemory.lastChapterId, null);
assert.equal(emptyMemory.scrollRatio, 0);
assert.equal(emptyMemory.scrollAnchor, null);
assert.equal(emptyMemory.dialog, null);

const normalizedMemory = normalizeNovelMemory({
    bookId: 'ignored-book',
    lastChapterId: 'ch-1',
    scrollRatio: 1.7,
    scrollAnchor: 123.9,
    dialog: {
        chapterId: 'ch-1',
        anchor: -4,
        insertionId: '',
        selectedText: '  门  ',
        instruction: '加一段',
        feedback: '',
        draft: '草稿',
        draftSummary: '隐藏摘要',
        draftHistory: ['a', 1, '', 'b'],
        draftSummaryHistory: ['s1', 3, '', 's2'],
        rounds: -2,
        manual: 1,
    },
    updatedAt: 1000,
}, 'novel-2');
assert.ok(normalizedMemory);
assert.equal(normalizedMemory.bookId, 'novel-2');
assert.equal(normalizedMemory.lastChapterId, 'ch-1');
assert.equal(normalizedMemory.scrollRatio, 1);
assert.equal(normalizedMemory.scrollAnchor, 123);
assert.ok(normalizedMemory.dialog);
assert.equal(normalizedMemory.dialog.anchor, 0);
assert.equal(normalizedMemory.dialog.insertionId, null);
assert.deepEqual(normalizedMemory.dialog.draftHistory, ['a', 'b']);
assert.equal(normalizedMemory.dialog.draftSummary, '隐藏摘要');
assert.deepEqual(normalizedMemory.dialog.draftSummaryHistory, ['s1', '', 's2']);
assert.equal(normalizedMemory.dialog.rounds, 0);
assert.equal(normalizedMemory.dialog.manual, true);
assert.equal(normalizedMemory.dialog.selectedText, '  门  ');
assert.equal(normalizedMemory.updatedAt, 1000);

const noDialogMemory = normalizeNovelMemory({ bookId: 'novel-1', dialog: { chapterId: '', anchor: 1 } });
assert.ok(noDialogMemory);
assert.equal(noDialogMemory.dialog, null);
assert.equal(normalizeNovelMemory(null), null);
assert.equal(normalizeNovelMemory({}), null);
const hugeHistory = Array.from({ length: MAX_DIALOG_HISTORY + 5 }, (_, index) => `d${index}`);
assert.equal(
    normalizeNovelMemory({ bookId: 'b', dialog: { chapterId: 'c', draftHistory: hugeHistory } })!.dialog!.draftHistory.length,
    MAX_DIALOG_HISTORY,
);

console.log('selftest ok:', {
    parsedChapters: parsed.chapters.length,
    unheadedChunks: noTitle.chapters.length,
    longChapter: longParsed.chapters.length,
    contextAnchor: ctx.anchorOffset,
    nearbyInsertions: ctx.nearbyInsertions.length,
    blocks: blocks.length,
    summaryChars: parsedEnrichment.summary.length,
});
