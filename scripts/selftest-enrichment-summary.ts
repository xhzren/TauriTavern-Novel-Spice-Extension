import assert from 'node:assert/strict';
import { createNovelFromText } from '../src/features/novel-spice/model.ts';
import { createNovelStore } from '../src/features/novel-spice/storage.ts';
import { createNovelSpiceController } from '../src/features/novel-spice/controller.ts';

function createMemoryStore() {
    const data = new Map<string, string>();
    const keyOf = (options: any) => `${options.namespace}/${options.table ?? 'main'}/${options.key}`;
    return {
        api: {
            async tryGetJson(options: any) {
                const value = data.get(keyOf(options));
                return value === undefined ? { found: false } : { found: true, value: JSON.parse(value) };
            },
            async getJson(options: any) {
                const value = data.get(keyOf(options));
                if (value === undefined) throw new Error('missing');
                return JSON.parse(value);
            },
            async setJson(options: any) {
                data.set(keyOf(options), JSON.stringify(options.value));
            },
            async deleteJson(options: any) {
                data.delete(keyOf(options));
            },
            async listKeys(options: any) {
                const prefix = `${options.namespace}/${options.table ?? 'main'}/`;
                return [...data.keys()].filter((key) => key.startsWith(prefix)).map((key) => key.slice(prefix.length));
            },
            async listTables(options: any) {
                const prefix = `${options.namespace}/`;
                return [...new Set([...data.keys()].filter((key) => key.startsWith(prefix)).map((key) => key.split('/')[1]))];
            },
            async deleteTable(options: any) {
                const prefix = `${options.namespace}/${options.table}/`;
                for (const key of [...data.keys()]) if (key.startsWith(prefix)) data.delete(key);
            },
        },
    };
}

const memory = createMemoryStore();
const requests: any[] = [];
let nextReply = JSON.stringify({
    content: '她紧盯着门缝。',
    summary: '主角盯着门缝，紧张地观察屋内动静，听到滴水声后更加警觉。',
});
const host: any = {
    getExtensionStore: () => memory.api,
    getCurrentPresetSnapshot: () => null,
    generateText: async (request: any) => {
        requests.push(request);
        return nextReply;
    },
    supports: () => true,
    supportsAll: () => true,
    hasAiGeneration: () => true,
};

const novel = createNovelFromText('第一章 开始\n他推开门。门后一片漆黑。\n她屏住呼吸。', '门.txt');
const chapter = novel.chapters[0];
chapter.insertions.push({
    id: 'ins-existing',
    anchor: 5,
    order: 0,
    content: '屋内回荡着滴水声。',
    summary: '主角推门后听见屋内滴水声。',
    createdAt: 1,
    updatedAt: 2,
});
const store = createNovelStore(host);
await store.saveNovel(novel);

const controller = createNovelSpiceController({ host } as any);
await controller.activate();
await controller.openNovel(novel.id);

// 1. 生成新加料：prompt 只带原文上下文 + 已有加料摘要，不带已有加料全文
controller.openCreateDialog(chapter.id, 19);
controller.state.dialog!.instruction = '加一段心理描写';
const dialog = controller.state.dialog!;
await controller.generate('fresh');
const request = requests.at(-1);
assert.ok(request.prompt.includes('【插入点前文】'));
assert.ok(request.prompt.includes('【上下文中的已有加料摘要（独立参考，不属于原文）】'));
assert.ok(request.prompt.includes('【加料开始】\n位置：位于插入点前文，距插入点约 14 字\n摘要：主角推门后听见屋内滴水声。\n【加料结束】'));
assert.ok(!request.prompt.includes('屋内回荡着滴水声。'), 'existing insertion full content must not be in prompt');
assert.ok(request.prompt.includes('"summary":"150-300字的加料内容摘要"'));
assert.equal(dialog.draft, '她紧盯着门缝。');
assert.equal(dialog.draftSummary, '主角盯着门缝，紧张地观察屋内动静，听到滴水声后更加警觉。');

// 2. 关闭后重开同一位置：隐藏摘要随记忆恢复，且不会消失
controller.closeDialog();
controller.openCreateDialog(chapter.id, 19);
assert.equal(controller.state.dialog!.draft, '她紧盯着门缝。');
assert.equal(controller.state.dialog!.draftSummary, '主角盯着门缝，紧张地观察屋内动静，听到滴水声后更加警觉。');

// 3. 提交后摘要落盘
await controller.commitDraft();
const created = controller.state.activeNovel!.chapters[0].insertions.find((entry) => entry.content === '她紧盯着门缝。');
assert.ok(created);
assert.equal(created.summary, '主角盯着门缝，紧张地观察屋内动静，听到滴水声后更加警觉。');
const persisted = await store.loadNovel(novel.id);
assert.equal(
    persisted!.chapters[0].insertions.find((entry) => entry.id === created!.id)?.summary,
    '主角盯着门缝，紧张地观察屋内动静，听到滴水声后更加警觉。',
);

// 4. 编辑已有加料：载入原摘要，AI 优化后摘要同步更新，撤销恢复旧摘要
controller.openEditDialog('ins-existing');
assert.equal(controller.state.dialog!.draft, '屋内回荡着滴水声。');
assert.equal(controller.state.dialog!.draftSummary, '主角推门后听见屋内滴水声。');
nextReply = JSON.stringify({
    content: '修订后的滴水声。',
    summary: '修订摘要：主角听见滴水声，察觉屋内异常。',
});
await controller.generate('optimize');
assert.equal(controller.state.dialog!.draft, '修订后的滴水声。');
assert.equal(controller.state.dialog!.draftSummary, '修订摘要：主角听见滴水声，察觉屋内异常。');
assert.deepEqual(controller.state.dialog!.draftSummaryHistory, ['主角推门后听见屋内滴水声。']);
controller.undoDraft();
assert.equal(controller.state.dialog!.draft, '屋内回荡着滴水声。');
assert.equal(controller.state.dialog!.draftSummary, '主角推门后听见屋内滴水声。');

// 5. 模型不按 JSON 输出时退化为纯正文，摘要留空
controller.discardDialog();
controller.openCreateDialog(chapter.id, 30);
controller.state.dialog!.instruction = '随便补一句';
nextReply = '纯文本正文';
await controller.generate('fresh');
assert.equal(controller.state.dialog!.draft, '纯文本正文');
assert.equal(controller.state.dialog!.draftSummary, '');
controller.discardDialog();

console.log('enrichment summary selftest ok:', {
    requests: requests.length,
    createdSummary: created.summary?.length,
    existingSummary: persisted!.chapters[0].insertions.find((entry) => entry.id === 'ins-existing')?.summary?.length,
});
