import assert from 'node:assert/strict';
import { createNovelFromText } from '../src/features/novel-spice/model.ts';
import { createNovelStore, normalizeSettings } from '../src/features/novel-spice/storage.ts';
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
const calls: any[] = [];
const host: any = {
    getExtensionStore: () => memory.api,
    getCurrentPresetSnapshot: () => null,
    generateText: async (request: any) => {
        calls.push(request);
        return 'AI 生成的加料内容。';
    },
    hasAiGeneration: () => true,
    supports: () => true,
    supportsAll: () => true,
};

const chapterText = '甲'.repeat(4000) + '锚点' + '乙'.repeat(3000);
const novel = createNovelFromText('第一章 开端\n' + chapterText, '上下文设置测试.txt');
await createNovelStore(host).saveNovel(novel);

const controller = createNovelSpiceController({ host } as any);
await controller.activate();
await controller.openNovel(novel.id);
const chapter = controller.state.activeNovel!.chapters[0];
const anchor = chapter.text.indexOf('锚点') + 2;
controller.openCreateDialog(chapter.id, anchor);

// 默认取字：弹窗预览必须与真正发送的长度一致（不再偷偷截成 360/260）
const dialog = controller.state.dialog!;
assert.equal(dialog.context.before.length, 1200);
assert.equal(dialog.context.after.length, 600);
assert.equal(dialog.context.before, chapter.text.slice(anchor - 1200, anchor));
assert.equal(dialog.context.after, chapter.text.slice(anchor, anchor + 600));

// 弹窗开着时修改设置并保存：state.settings、弹窗预览都应立即更新
controller.openSettings();
controller.state.settingsDraft!.contextBefore = 3000;
controller.state.settingsDraft!.contextAfter = 2500;
controller.state.settingsDraft!.responseLength = 1500;
await controller.saveSettings();
assert.equal(controller.state.settings.contextBefore, 3000);
assert.equal(controller.state.settings.contextAfter, 2500);
assert.equal(controller.state.settingsDraft, null);
assert.equal(controller.state.dialog, dialog);
assert.equal(dialog.context.before.length, 3000);
assert.equal(dialog.context.after.length, 2500);
assert.equal(dialog.context.before, chapter.text.slice(anchor - 3000, anchor));
assert.equal(dialog.context.after, chapter.text.slice(anchor, anchor + 2500));

// 真正发给 AI 的 prompt 用同样的长度
dialog.instruction = '测试上下文长度';
await controller.generate('fresh');
assert.equal(calls.length, 1);
const prompt = String(calls[0].prompt);
const expectedBefore = chapter.text.slice(anchor - 3000, anchor);
const expectedAfter = chapter.text.slice(anchor, anchor + 2500);
assert.ok(prompt.includes(`【插入点前文】\n${expectedBefore}\n\n【插入点后文】\n${expectedAfter}\n\n`));
assert.equal(calls[0].responseLength, 1500);

// 重新激活（模拟重启）后设置仍然保留
const controller2 = createNovelSpiceController({ host } as any);
await controller2.activate();
assert.equal(controller2.state.settings.contextBefore, 3000);
assert.equal(controller2.state.settings.contextAfter, 2500);
assert.equal(controller2.state.settings.responseLength, 1500);

// 数字字符串也应被正确解析，而不是静默回退成默认值
const fromStrings = normalizeSettings({ contextBefore: '2400', contextAfter: '900' });
assert.equal(fromStrings.contextBefore, 2400);
assert.equal(fromStrings.contextAfter, 900);

console.log('settings selftest ok:', {
    previewBefore: dialog.context.before.length,
    previewAfter: dialog.context.after.length,
});
