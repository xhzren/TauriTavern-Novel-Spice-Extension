import assert from 'node:assert/strict';
import { createNovelFromText } from '../src/features/novel-spice/model.ts';
import {
    DEFAULT_SETTINGS,
    createNovelStore,
    type NovelSpiceSettings,
} from '../src/features/novel-spice/storage.ts';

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
const store = createNovelStore({ getExtensionStore: () => memory.api as any });

assert.deepEqual(await store.loadIndex(), []);

const novel = createNovelFromText('第一章 开始\n他推开门。门后一片漆黑。', '门.txt');
novel.chapters[0].insertions.push({
    id: 'ins-1', anchor: 4, order: 0, content: '门轴轻轻响了一声。', createdAt: 1, updatedAt: 1,
});
const summary = await store.saveNovel(novel);
assert.equal(summary.chapterCount, 1);
assert.equal(summary.enrichmentCount, 1);

const index = await store.loadIndex();
assert.equal(index.length, 1);
assert.equal(index[0].id, novel.id);

const loaded = await store.loadNovel(novel.id);
assert.equal(loaded?.chapters[0].insertions[0].content, '门轴轻轻响了一声。');

const settings: NovelSpiceSettings = { ...DEFAULT_SETTINGS, contextBefore: 500, responseLength: 800, markInsertionsOnExport: true };
await store.saveSettings(settings);
const loadedSettings = await store.loadSettings();
assert.equal(loadedSettings.contextBefore, 500);
assert.equal(loadedSettings.responseLength, 800);
assert.equal(loadedSettings.markInsertionsOnExport, true);

const backup = await store.exportBackup();
assert.equal(backup.format, 'novel-spice-backup');
assert.equal(backup.novels.length, 1);
assert.equal(backup.settings.contextBefore, 500);

const memory2 = createMemoryStore();
const store2 = createNovelStore({ getExtensionStore: () => memory2.api as any });
const imported = await store2.importBackup(JSON.parse(JSON.stringify(backup)));
assert.equal(imported.novels.length, 1);
assert.equal(imported.settings?.contextBefore, 500);
const index2 = await store2.loadIndex();
assert.equal(index2.length, 1);
assert.equal(index2[0].id, novel.id);
assert.equal((await store2.loadNovel(novel.id))?.chapters[0].insertions.length, 1);

// 从 novels 表重建缺失的索引
const memory3 = createMemoryStore();
memory3.data.set(`novel-spice/novels/${novel.id}`, JSON.stringify(novel));
const store3 = createNovelStore({ getExtensionStore: () => memory3.api as any });
assert.equal((await store3.loadIndex()).length, 1);

await store2.deleteNovel(novel.id);
assert.equal((await store2.loadIndex()).length, 0);
assert.equal(await store2.loadNovel(novel.id), null);

await assert.rejects(() => store2.importBackup({ nope: true }), /不是小说加料器/);
await assert.rejects(() => store2.importBackup({ novels: [] }), /没有可用/);

console.log('storage selftest ok:', {
    summary,
    backupBytes: JSON.stringify(backup).length,
    rebuiltIndex: (await store3.loadIndex()).length,
});
