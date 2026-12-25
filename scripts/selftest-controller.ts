import assert from 'node:assert/strict';
import { createNovelFromText } from '../src/features/novel-spice/model.ts';
import { createNovelStore } from '../src/features/novel-spice/storage.ts';
import { createNovelSpiceController } from '../src/features/novel-spice/controller.ts';

function createMemoryStore() {
    const data = new Map<string, string>();
    const keyOf = (options: { namespace: string; table?: string; key: string }) =>
        `${options.namespace}/${options.table ?? 'main'}/${options.key}`;

    return {
        data,
        api: {
            async tryGetJson(options: any) {
                const key = keyOf(options);
                return data.has(key) ? { found: true, value: JSON.parse(data.get(key)!) } : { found: false };
            },
            async getJson(options: any) {
                const key = keyOf(options);
                if (!data.has(key)) throw new Error('missing');
                return JSON.parse(data.get(key)!);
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
const host: any = {
    getExtensionStore: () => memory.api,
    getCurrentPresetSnapshot: () => null,
    generateText: async () => 'AI 生成的加料。',
    supports: () => true,
    supportsAll: () => true,
    hasAiGeneration: () => true,
};

const novel = createNovelFromText('第一章 开始\n他推开门。门后一片漆黑。\n\n第二章 继续\n桌上放着一封信。', '门.txt');
const chapter1 = novel.chapters[0];
const chapter2 = novel.chapters[1];
assert.ok(chapter1 && chapter2, 'novel should have two chapters');

const seedStore = createNovelStore(host);
await seedStore.saveNovel(novel);

const controller = createNovelSpiceController({ host } as any);
await controller.activate();
assert.equal(controller.state.ready, true);
assert.equal(controller.state.novels.length, 1);

// 打开小说：默认第一章
await controller.openNovel(novel.id);
assert.equal(controller.state.activeNovel?.id, novel.id);
assert.equal(controller.state.activeChapterId, chapter1.id);
assert.equal(controller.state.pendingScrollRatio, 0);

// 切到第二章并记录滚动位置
controller.selectChapter(chapter2.id);
assert.equal(controller.state.activeChapterId, chapter2.id);
assert.equal(controller.state.memory?.lastChapterId, chapter2.id);
controller.updateReaderScroll(0.5, 12);
assert.equal(controller.state.memory?.scrollRatio, 0.5);
assert.equal(controller.state.memory?.scrollAnchor, 12);

// 选择加料位置，输入内容
controller.openCreateDialog(chapter2.id, 3, '桌上');
assert.equal(controller.state.dialog?.target.anchor, 3);
controller.state.dialog!.instruction = '加一段心理描写';
controller.state.dialog!.feedback = '更克制';
controller.state.dialog!.draft = '她盯着那封信，迟迟没有拆开。';
controller.state.dialog!.manual = true;
controller.state.dialog!.rounds = 2;
controller.state.dialog!.draftHistory = ['旧草稿'];
controller.closeDialog();
assert.equal(controller.state.dialog, null);

// 关闭再打开：章节、滚动位置、上次加料内容都应恢复
controller.closeNovel();
await controller.openNovel(novel.id);
assert.equal(controller.state.activeChapterId, chapter2.id);
assert.equal(controller.state.pendingScrollRatio, 0.5);
assert.equal(controller.state.pendingScrollAnchor, 12);
assert.equal(controller.state.memory?.dialog?.instruction, '加一段心理描写');
assert.equal(controller.state.memory?.dialog?.draft, '她盯着那封信，迟迟没有拆开。');
assert.equal(controller.state.memory?.dialog?.selectedText, '桌上');

// 点同一位置加料：直接带出之前的输入
controller.openCreateDialog(chapter2.id, 3);
const restoredDialog = controller.state.dialog!;
assert.equal(restoredDialog.target.selectedText, '桌上');
assert.equal(restoredDialog.instruction, '加一段心理描写');
assert.equal(restoredDialog.feedback, '更克制');
assert.equal(restoredDialog.draft, '她盯着那封信，迟迟没有拆开。');
assert.equal(restoredDialog.manual, true);
assert.equal(restoredDialog.rounds, 2);
assert.deepEqual(restoredDialog.draftHistory, ['旧草稿']);
controller.closeDialog();

// 清除上次加料记忆
controller.clearRememberedDialog();
assert.equal(controller.state.memory?.dialog, null);

// 再打开同一位置：不再带出旧内容
controller.openCreateDialog(chapter2.id, 3);
assert.equal(controller.state.dialog?.draft, '');
assert.equal(controller.state.dialog?.instruction, '');
controller.closeDialog();

// 重启控制器（模拟下次进入）：仍恢复最后章节与滚动位置
controller.closeNovel();
const controller2 = createNovelSpiceController({ host } as any);
await controller2.activate();
await controller2.openNovel(novel.id);
assert.equal(controller2.state.activeChapterId, chapter2.id);
assert.equal(controller2.state.pendingScrollRatio, 0.5);
assert.equal(controller2.state.pendingScrollAnchor, 12);

console.log('controller memory selftest ok:', {
    lastChapter: controller2.state.activeChapterId,
    scrollRatio: controller2.state.pendingScrollRatio,
    scrollAnchor: controller2.state.pendingScrollAnchor,
});
