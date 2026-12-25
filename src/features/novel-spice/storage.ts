import type { HostClient } from '../../host/client';
import {
    DEFAULT_CHARACTER_STATE_CONTEXT_CHARS,
    DEFAULT_CHARACTER_STATE_MAX_GAP,
    MAX_CHARACTER_STATE_CONTEXT_CHARS,
    MIN_CHARACTER_STATE_CONTEXT_CHARS,
} from './characters';
import { DEFAULT_CHARACTER_STATE_SYSTEM_PROMPT } from './characterAi';
import {
    normalizeNovel,
    normalizeNovelMemory,
    summarizeNovel,
    type NovelBook,
    type NovelMemory,
    type NovelSummary,
} from './model';
import { DEFAULT_SYSTEM_PROMPT } from './prompt';

export const STORE_NAMESPACE = 'novel-spice';
const META_TABLE = 'meta';
const NOVEL_TABLE = 'novels';
const MEMORY_TABLE = 'memory';
const INDEX_KEY = 'index';
const SETTINGS_KEY = 'settings';

export const BACKUP_FORMAT = 'novel-spice-backup';
export const BACKUP_VERSION = 3;

export interface NovelSpiceSettings {
    contextBefore: number;
    contextAfter: number;
    responseLength: number;
    systemPrompt: string;
    markInsertionsOnExport: boolean;
    applyCurrentPreset: boolean;
    /** 建立角色状态时使用的独立系统提示词。 */
    characterStateSystemPrompt: string;
    /** 最近状态超过这个章节间隔时，不再自动使用，需用户选择或新建。 */
    characterStateMaxGap: number;
    /** 建立角色状态时最多发送多少字的区间原文。 */
    characterStateContextChars: number;
}

export const DEFAULT_SETTINGS: NovelSpiceSettings = {
    contextBefore: 1200,
    contextAfter: 600,
    responseLength: 0,
    systemPrompt: DEFAULT_SYSTEM_PROMPT,
    markInsertionsOnExport: false,
    applyCurrentPreset: true,
    characterStateSystemPrompt: DEFAULT_CHARACTER_STATE_SYSTEM_PROMPT,
    characterStateMaxGap: DEFAULT_CHARACTER_STATE_MAX_GAP,
    characterStateContextChars: DEFAULT_CHARACTER_STATE_CONTEXT_CHARS,
};

export interface NovelBackup {
    format: typeof BACKUP_FORMAT;
    version: number;
    exportedAt: number;
    settings: NovelSpiceSettings;
    novels: NovelBook[];
    memories: NovelMemory[];
}

export interface ImportResult {
    novels: NovelBook[];
    settings: NovelSpiceSettings | null;
    memories: NovelMemory[];
}

export interface NovelStore {
    loadIndex(): Promise<NovelSummary[]>;
    loadNovel(id: string): Promise<NovelBook | null>;
    saveNovel(novel: NovelBook): Promise<NovelSummary>;
    deleteNovel(id: string): Promise<void>;
    loadMemory(bookId: string): Promise<NovelMemory | null>;
    saveMemory(memory: NovelMemory): Promise<void>;
    deleteMemory(bookId: string): Promise<void>;
    loadSettings(): Promise<NovelSpiceSettings>;
    saveSettings(settings: NovelSpiceSettings): Promise<void>;
    exportBackup(): Promise<NovelBackup>;
    importBackup(raw: unknown): Promise<ImportResult>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
    const numeric = typeof value === 'number'
        ? value
        : (typeof value === 'string' && value.trim() !== '' ? Number(value) : Number.NaN);
    if (!Number.isFinite(numeric)) {
        return fallback;
    }
    return Math.max(min, Math.min(max, Math.round(numeric)));
}

export function normalizeSettings(raw: unknown): NovelSpiceSettings {
    const record = isRecord(raw) ? raw : {};
    return {
        contextBefore: clampNumber(record.contextBefore, 200, 8000, DEFAULT_SETTINGS.contextBefore),
        contextAfter: clampNumber(record.contextAfter, 200, 8000, DEFAULT_SETTINGS.contextAfter),
        responseLength: clampNumber(record.responseLength, 0, 32000, DEFAULT_SETTINGS.responseLength),
        systemPrompt: typeof record.systemPrompt === 'string' && record.systemPrompt.trim()
            ? record.systemPrompt
            : DEFAULT_SETTINGS.systemPrompt,
        markInsertionsOnExport: Boolean(record.markInsertionsOnExport),
        applyCurrentPreset: typeof record.applyCurrentPreset === 'boolean'
            ? record.applyCurrentPreset
            : DEFAULT_SETTINGS.applyCurrentPreset,
        characterStateSystemPrompt: typeof record.characterStateSystemPrompt === 'string'
            && record.characterStateSystemPrompt.trim()
            ? record.characterStateSystemPrompt
            : DEFAULT_SETTINGS.characterStateSystemPrompt,
        characterStateMaxGap: clampNumber(
            record.characterStateMaxGap,
            0,
            999,
            DEFAULT_SETTINGS.characterStateMaxGap,
        ),
        characterStateContextChars: clampNumber(
            record.characterStateContextChars,
            MIN_CHARACTER_STATE_CONTEXT_CHARS,
            MAX_CHARACTER_STATE_CONTEXT_CHARS,
            DEFAULT_SETTINGS.characterStateContextChars,
        ),
    };
}

function normalizeSummary(raw: unknown): NovelSummary | null {
    if (!isRecord(raw) || typeof raw.id !== 'string' || typeof raw.title !== 'string') {
        return null;
    }

    const numberOr = (value: unknown) => (
        typeof value === 'number' && Number.isFinite(value) ? value : 0
    );

    return {
        id: raw.id,
        title: raw.title,
        chapterCount: numberOr(raw.chapterCount),
        wordCount: numberOr(raw.wordCount),
        enrichmentCount: numberOr(raw.enrichmentCount),
        createdAt: numberOr(raw.createdAt),
        updatedAt: numberOr(raw.updatedAt),
    };
}

function parseIndexValue(value: unknown): NovelSummary[] {
    if (!isRecord(value) || !Array.isArray(value.novels)) {
        return [];
    }
    return value.novels
        .map((entry) => normalizeSummary(entry))
        .filter((entry): entry is NovelSummary => entry !== null);
}

export function createNovelStore(host: Pick<HostClient, 'getExtensionStore'>): NovelStore {
    const store = host.getExtensionStore();
    const namespace = STORE_NAMESPACE;

    let queue: Promise<unknown> = Promise.resolve();
    const serial = <T>(task: () => Promise<T>): Promise<T> => {
        const result = queue.then(task, task);
        queue = result.then(() => undefined, () => undefined);
        return result;
    };

    const readIndexRaw = async (): Promise<NovelSummary[]> => {
        const result = await store.tryGetJson({
            namespace,
            table: META_TABLE,
            key: INDEX_KEY,
        });

        if (result.found) {
            return parseIndexValue(result.value);
        }

        // 没有索引时，从 novels 表重建一次。
        const keys = await store.listKeys({ namespace, table: NOVEL_TABLE });
        const summaries: NovelSummary[] = [];

        for (const key of keys) {
            const novel = await loadNovelRaw(key);
            if (novel) {
                summaries.push(summarizeNovel(novel));
            }
        }

        await writeIndexRaw(summaries);
        return summaries;
    };

    const writeIndexRaw = async (summaries: NovelSummary[]): Promise<void> => {
        const sorted = summaries.slice().sort((left, right) => right.updatedAt - left.updatedAt);
        await store.setJson({
            namespace,
            table: META_TABLE,
            key: INDEX_KEY,
            value: { novels: sorted },
        });
    };

    const loadNovelRaw = async (id: string): Promise<NovelBook | null> => {
        const result = await store.tryGetJson({
            namespace,
            table: NOVEL_TABLE,
            key: id,
        });

        if (!result.found) {
            return null;
        }

        return normalizeNovel(result.value);
    };

    const loadMemoryRaw = async (bookId: string): Promise<NovelMemory | null> => {
        const result = await store.tryGetJson({
            namespace,
            table: MEMORY_TABLE,
            key: bookId,
        });

        return result.found ? normalizeNovelMemory(result.value, bookId) : null;
    };

    const upsertSummaryRaw = async (summary: NovelSummary): Promise<void> => {
        const index = await readIndexRaw();
        const next = index.filter((entry) => entry.id !== summary.id);
        next.push(summary);
        await writeIndexRaw(next);
    };

    return {
        loadIndex: () => serial(async () => {
            const index = await readIndexRaw();
            return index.sort((left, right) => right.updatedAt - left.updatedAt);
        }),

        loadNovel: (id) => serial(() => loadNovelRaw(id)),

        saveNovel: (novel) => serial(async () => {
            await store.setJson({
                namespace,
                table: NOVEL_TABLE,
                key: novel.id,
                value: novel,
            });
            const summary = summarizeNovel(novel);
            await upsertSummaryRaw(summary);
            return summary;
        }),

        deleteNovel: (id) => serial(async () => {
            await store.deleteJson({ namespace, table: NOVEL_TABLE, key: id });
            await store.deleteJson({ namespace, table: MEMORY_TABLE, key: id });
            const index = await readIndexRaw();
            await writeIndexRaw(index.filter((entry) => entry.id !== id));
        }),

        loadMemory: (bookId) => serial(() => loadMemoryRaw(bookId)),

        saveMemory: (memory) => serial(async () => {
            const normalized = normalizeNovelMemory(memory, memory.bookId);
            if (!normalized) {
                throw new Error('阅读记忆数据无效，无法保存。');
            }
            await store.setJson({
                namespace,
                table: MEMORY_TABLE,
                key: normalized.bookId,
                value: normalized,
            });
        }),

        deleteMemory: (bookId) => serial(async () => {
            await store.deleteJson({ namespace, table: MEMORY_TABLE, key: bookId });
        }),

        loadSettings: () => serial(async () => {
            const result = await store.tryGetJson({
                namespace,
                table: META_TABLE,
                key: SETTINGS_KEY,
            });
            return normalizeSettings(result.found ? result.value : null);
        }),

        saveSettings: (settings) => serial(async () => {
            await store.setJson({
                namespace,
                table: META_TABLE,
                key: SETTINGS_KEY,
                value: normalizeSettings(settings),
            });
        }),

        exportBackup: () => serial(async () => {
            const index = await readIndexRaw();
            const novels: NovelBook[] = [];
            const memories: NovelMemory[] = [];

            for (const entry of index) {
                const novel = await loadNovelRaw(entry.id);
                if (novel) {
                    novels.push(novel);
                }
                const memory = await loadMemoryRaw(entry.id);
                if (memory) {
                    memories.push(memory);
                }
            }

            const settingsResult = await store.tryGetJson({
                namespace,
                table: META_TABLE,
                key: SETTINGS_KEY,
            });

            return {
                format: BACKUP_FORMAT,
                version: BACKUP_VERSION,
                exportedAt: Date.now(),
                settings: normalizeSettings(settingsResult.found ? settingsResult.value : null),
                novels,
                memories,
            };
        }),

        importBackup: (raw) => serial(async () => {
            if (!isRecord(raw) || !Array.isArray(raw.novels)) {
                throw new Error('不是小说加料器的备份文件（缺少 novels 列表）。');
            }

            if (raw.format !== undefined && raw.format !== BACKUP_FORMAT) {
                throw new Error('不是小说加料器的备份文件（format 不匹配）。');
            }

            const novels: NovelBook[] = [];
            for (const entry of raw.novels) {
                const novel = normalizeNovel(entry);
                if (novel) {
                    novels.push(novel);
                }
            }

            if (novels.length === 0) {
                throw new Error('备份中没有可用的小说数据。');
            }

            const index = await readIndexRaw();

            for (const novel of novels) {
                await store.setJson({
                    namespace,
                    table: NOVEL_TABLE,
                    key: novel.id,
                    value: novel,
                });
            }

            const importedIds = new Set(novels.map((novel) => novel.id));
            const nextIndex = index.filter((entry) => !importedIds.has(entry.id));
            for (const novel of novels) {
                nextIndex.push(summarizeNovel(novel));
            }
            await writeIndexRaw(nextIndex);

            const rawMemories = Array.isArray(raw.memories) ? raw.memories : [];
            const memoryById = new Map<string, NovelMemory>();
            for (const entry of rawMemories) {
                const memory = normalizeNovelMemory(entry);
                if (memory && importedIds.has(memory.bookId)) {
                    memoryById.set(memory.bookId, memory);
                }
            }
            for (const novel of novels) {
                const memory = memoryById.get(novel.id);
                if (memory) {
                    await store.setJson({
                        namespace,
                        table: MEMORY_TABLE,
                        key: novel.id,
                        value: memory,
                    });
                } else {
                    await store.deleteJson({
                        namespace,
                        table: MEMORY_TABLE,
                        key: novel.id,
                    });
                }
            }

            let settings: NovelSpiceSettings | null = null;
            if (raw.settings !== undefined) {
                settings = normalizeSettings(raw.settings);
                await store.setJson({
                    namespace,
                    table: META_TABLE,
                    key: SETTINGS_KEY,
                    value: settings,
                });
            }

            return { novels, settings, memories: [...memoryById.values()] };
        }),
    };
}

export type { HostClient };
