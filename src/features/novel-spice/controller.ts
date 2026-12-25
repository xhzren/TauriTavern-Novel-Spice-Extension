import { reactive, watch } from 'vue';
import type { CreatorRuntimeContext } from '../../app/context';
import type { CreatorFeatureController } from '../types';
import {
    buildNovelExportText,
    clampAnchor,
    createId,
    createNovelMemory,
    createNovelFromText,
    extractInsertionContext,
    MAX_DIALOG_HISTORY,
    nextInsertionOrder,
    type Insertion,
    type NovelBook,
    type NovelChapter,
    type NovelDialogMemory,
    type NovelMemory,
    type NovelSummary,
} from './model';
import { buildEnrichmentPrompt, cleanAiOutput } from './prompt';
import { applyCurrentPreset } from './preset';
import {
    createNovelStore,
    DEFAULT_SETTINGS,
    normalizeSettings,
    type NovelSpiceSettings,
    type NovelStore,
} from './storage';
import {
    downloadTextFile,
    formatFileTimestamp,
    readTextFile,
    sanitizeFileName,
} from './download';

export type NovelSpiceTone = 'info' | 'success' | 'error';

export interface EnrichmentDialogTarget {
    chapterId: string;
    anchor: number;
    insertionId?: string;
    selectedText?: string;
}

export interface DialogContextPreview {
    before: string;
    after: string;
    percent: number;
    paragraphIndex: number;
    paragraphCount: number;
}

export interface EnrichmentDialogState {
    target: EnrichmentDialogTarget;
    instruction: string;
    feedback: string;
    draft: string;
    originalDraft: string;
    draftHistory: string[];
    rounds: number;
    isGenerating: boolean;
    /** 用户选择不经过 AI，直接手动填写。 */
    manual: boolean;
    error: string | null;
    context: DialogContextPreview;
}

export interface PendingDataImport {
    fileName: string;
    payload: unknown;
    novelCount: number;
    hasSettings: boolean;
}

export interface NovelSpiceState {
    ready: boolean;
    initError: string | null;
    busyLabel: string | null;
    novels: NovelSummary[];
    activeNovel: NovelBook | null;
    activeChapterId: string | null;
    view: 'shelf' | 'reader';
    /** 当前打开小说的阅读/加料记忆。 */
    memory: NovelMemory | null;
    /** 阅读器需要恢复到的滚动比例与顶部段落的原文字符偏移。 */
    pendingScrollRatio: number;
    pendingScrollAnchor: number | null;
    /** 每次需要阅读器重新应用滚动位置时递增。 */
    scrollRestoreToken: number;
    settings: NovelSpiceSettings;
    settingsDraft: NovelSpiceSettings | null;
    dialog: EnrichmentDialogState | null;
    pendingDeleteNovel: NovelSummary | null;
    pendingDataImport: PendingDataImport | null;
    toast: { id: number; text: string; tone: NovelSpiceTone } | null;
}

export interface NovelSpiceFeatureController extends CreatorFeatureController {
    state: NovelSpiceState;
    activate(): Promise<void>;
    deactivate(): Promise<void>;
    // 书架
    importNovelFile(file: File): Promise<void>;
    openNovel(id: string): Promise<void>;
    closeNovel(): void;
    requestDeleteNovel(id: string): void;
    cancelDeleteNovel(): void;
    confirmDeleteNovel(): Promise<void>;
    exportNovel(id: string): Promise<void>;
    exportAllData(): Promise<void>;
    requestDataImport(file: File): Promise<void>;
    cancelDataImport(): void;
    confirmDataImport(): Promise<void>;
    // 阅读器
    selectChapter(chapterId: string): void;
    goAdjacentChapter(delta: number): void;
    updateReaderScroll(ratio: number, anchor: number | null): void;
    // 加料
    openCreateDialog(chapterId: string, anchor: number, selectedText?: string): void;
    openEditDialog(insertionId: string): void;
    closeDialog(): void;
    discardDialog(): void;
    resumeRememberedDialog(): void;
    clearRememberedDialog(): void;
    appendInstruction(text: string): void;
    startManualDraft(): void;
    generate(kind: 'fresh' | 'optimize'): Promise<void>;
    undoDraft(): void;
    commitDraft(): Promise<void>;
    deleteDialogInsertion(): Promise<void>;
    // 设置
    openSettings(): void;
    cancelSettings(): void;
    resetSettingsDraft(): void;
    saveSettings(): Promise<void>;
    clearToast(): void;
    dismissInitError(): void;
}

function errorMessage(error: unknown): string {
    if (error instanceof Error && error.message) {
        return error.message;
    }
    if (typeof error === 'string' && error) {
        return error;
    }
    return '发生了未知错误。';
}

function trimForPreview(text: string, maxLength: number, fromEnd = false): string {
    if (text.length <= maxLength) {
        return text;
    }
    return fromEnd ? text.slice(text.length - maxLength) : text.slice(0, maxLength);
}

export function createNovelSpiceController(context: CreatorRuntimeContext): NovelSpiceFeatureController {
    const state = reactive<NovelSpiceState>({
        ready: false,
        initError: null,
        busyLabel: null,
        novels: [],
        activeNovel: null,
        activeChapterId: null,
        view: 'shelf',
        memory: null,
        pendingScrollRatio: 0,
        pendingScrollAnchor: null,
        scrollRestoreToken: 0,
        settings: { ...DEFAULT_SETTINGS },
        settingsDraft: null,
        dialog: null,
        pendingDeleteNovel: null,
        pendingDataImport: null,
        toast: null,
    }) as NovelSpiceState;

    let store: NovelStore | null = null;
    let toastTimer: ReturnType<typeof setTimeout> | null = null;
    let toastSequence = 0;

    const ensureStore = (): NovelStore => {
        if (!store) {
            store = createNovelStore(context.host);
        }
        return store;
    };

    const clearToast = () => {
        if (toastTimer) {
            clearTimeout(toastTimer);
            toastTimer = null;
        }
        state.toast = null;
    };

    const pushToast = (text: string, tone: NovelSpiceTone = 'info') => {
        clearToast();
        toastSequence += 1;
        state.toast = { id: toastSequence, text, tone };
        toastTimer = setTimeout(() => {
            state.toast = null;
            toastTimer = null;
        }, tone === 'error' ? 6000 : 3500);
    };

    const runBusy = async (label: string, task: () => Promise<void>) => {
        if (state.busyLabel) {
            return;
        }
        state.busyLabel = label;
        try {
            await task();
        } catch (error) {
            pushToast(errorMessage(error), 'error');
        } finally {
            state.busyLabel = null;
        }
    };

    const getActiveChapter = (): NovelChapter | null => {
        if (!state.activeNovel || !state.activeChapterId) {
            return null;
        }
        return state.activeNovel.chapters.find((chapter) => chapter.id === state.activeChapterId) ?? null;
    };

    const getDialogChapter = (): NovelChapter | null => {
        const dialog = state.dialog;
        if (!dialog || !state.activeNovel) {
            return null;
        }
        return state.activeNovel.chapters.find((chapter) => chapter.id === dialog.target.chapterId) ?? null;
    };

    const getDialogInsertion = (): Insertion | null => {
        const dialog = state.dialog;
        const chapter = getDialogChapter();
        if (!dialog?.target.insertionId || !chapter) {
            return null;
        }
        return chapter.insertions.find((insertion) => insertion.id === dialog.target.insertionId) ?? null;
    };

    let memoryPersistTimer: ReturnType<typeof setTimeout> | null = null;

    const ensureMemory = (bookId: string): NovelMemory => {
        if (state.memory && state.memory.bookId === bookId) {
            return state.memory;
        }
        state.memory = createNovelMemory(bookId);
        return state.memory;
    };

    const persistMemoryNow = async (): Promise<void> => {
        if (memoryPersistTimer) {
            clearTimeout(memoryPersistTimer);
            memoryPersistTimer = null;
        }
        const memory = state.memory;
        if (!memory) {
            return;
        }
        const plain = JSON.parse(JSON.stringify(memory)) as NovelMemory;
        try {
            await ensureStore().saveMemory(plain);
        } catch (error) {
            console.warn('[小说加料器] 保存记忆缓存失败', error);
        }
    };

    const scheduleMemoryPersist = (delay = 350) => {
        if (memoryPersistTimer) {
            clearTimeout(memoryPersistTimer);
        }
        memoryPersistTimer = setTimeout(() => {
            memoryPersistTimer = null;
            void persistMemoryNow();
        }, delay);
    };

    const flushMemoryPersist = async (): Promise<void> => {
        await persistMemoryNow();
    };

    const cancelMemoryPersist = () => {
        if (memoryPersistTimer) {
            clearTimeout(memoryPersistTimer);
            memoryPersistTimer = null;
        }
    };

    const captureDialogMemory = (dialog: EnrichmentDialogState | null): void => {
        const novel = state.activeNovel;
        if (!dialog || !novel) {
            return;
        }
        const memory = ensureMemory(novel.id);
        memory.dialog = {
            chapterId: dialog.target.chapterId,
            anchor: dialog.target.anchor,
            insertionId: dialog.target.insertionId ?? null,
            selectedText: dialog.target.selectedText ?? '',
            instruction: dialog.instruction,
            feedback: dialog.feedback,
            draft: dialog.draft,
            draftHistory: dialog.draftHistory.slice(-MAX_DIALOG_HISTORY),
            rounds: dialog.rounds,
            manual: dialog.manual,
        };
        memory.updatedAt = Date.now();
    };

    const getMatchedDialogMemory = (
        chapterId: string,
        anchor: number,
        insertionId: string | null,
    ): NovelDialogMemory | null => {
        const memory = state.memory?.dialog;
        if (!memory || memory.chapterId !== chapterId || memory.insertionId !== insertionId) {
            return null;
        }
        if (insertionId === null && memory.anchor !== anchor) {
            return null;
        }
        return memory;
    };

    const rememberChapterStart = (chapterId: string): void => {
        const novel = state.activeNovel;
        if (!novel) {
            return;
        }
        const memory = ensureMemory(novel.id);
        memory.lastChapterId = chapterId;
        memory.scrollRatio = 0;
        memory.scrollAnchor = null;
        memory.updatedAt = Date.now();
        state.pendingScrollRatio = 0;
        state.pendingScrollAnchor = null;
        state.scrollRestoreToken += 1;
        scheduleMemoryPersist(200);
    };

    const buildContextPreview = (
        chapter: NovelChapter,
        anchor: number,
        order: number,
        excludeInsertionId?: string,
    ): DialogContextPreview => {
        const extracted = extractInsertionContext(chapter, anchor, order, {
            beforeChars: Math.min(state.settings.contextBefore, 600),
            afterChars: Math.min(state.settings.contextAfter, 400),
            excludeInsertionId,
        });

        return {
            before: trimForPreview(extracted.before, 360, true),
            after: trimForPreview(extracted.after, 260),
            percent: extracted.percent,
            paragraphIndex: extracted.paragraphIndex,
            paragraphCount: extracted.paragraphCount,
        };
    };

    const persistActiveNovel = async (): Promise<NovelSummary> => {
        const novel = state.activeNovel;
        if (!novel) {
            throw new Error('当前没有打开的小说。');
        }

        novel.updatedAt = Date.now();
        const plain = JSON.parse(JSON.stringify(novel)) as NovelBook;
        const summary = await ensureStore().saveNovel(plain);

        const rest = state.novels.filter((entry) => entry.id !== summary.id);
        rest.push(summary);
        state.novels = rest.sort((left, right) => right.updatedAt - left.updatedAt);
        return summary;
    };

    const openNovelInternal = (
        novel: NovelBook,
        memory?: NovelMemory | null,
        chapterId?: string,
    ) => {
        state.dialog = null;
        const loadedMemory = memory ?? createNovelMemory(novel.id);
        loadedMemory.bookId = novel.id;

        const hasChapter = (id: string | null | undefined): id is string => (
            typeof id === 'string' && novel.chapters.some((chapter) => chapter.id === id)
        );
        const requestedChapter = hasChapter(chapterId) ? chapterId : null;
        const rememberedChapter = hasChapter(loadedMemory.lastChapterId) ? loadedMemory.lastChapterId : null;
        const resolvedChapter = requestedChapter ?? rememberedChapter ?? novel.chapters[0]?.id ?? null;
        const restoringPosition = resolvedChapter !== null && resolvedChapter === rememberedChapter;

        state.activeNovel = novel;
        state.view = 'reader';
        state.activeChapterId = resolvedChapter;
        state.memory = loadedMemory;
        state.pendingScrollRatio = restoringPosition ? loadedMemory.scrollRatio : 0;
        state.pendingScrollAnchor = restoringPosition ? loadedMemory.scrollAnchor : null;
        state.scrollRestoreToken += 1;

        if (!restoringPosition) {
            loadedMemory.lastChapterId = resolvedChapter;
            loadedMemory.scrollRatio = 0;
            loadedMemory.scrollAnchor = null;
            loadedMemory.updatedAt = Date.now();
        }
        scheduleMemoryPersist(200);
    };

    watch(
        () => state.dialog,
        (dialog) => {
            if (!dialog) {
                return;
            }
            captureDialogMemory(dialog);
            scheduleMemoryPersist(350);
        },
        { deep: true },
    );

    const loadNovelById = async (id: string): Promise<NovelBook | null> => (
        state.activeNovel?.id === id ? state.activeNovel : ensureStore().loadNovel(id)
    );

    const openCreateDialogInternal = (chapterId: string, anchor: number, selectedText?: string): void => {
        const chapter = state.activeNovel?.chapters.find((entry) => entry.id === chapterId);
        if (!chapter) {
            return;
        }

        const safeAnchor = clampAnchor(anchor, chapter.text.length);
        const restored = getMatchedDialogMemory(chapterId, safeAnchor, null);
        const order = nextInsertionOrder(chapter);
        state.dialog = {
            target: {
                chapterId,
                anchor: safeAnchor,
                selectedText: (selectedText?.trim() || restored?.selectedText.trim()) || undefined,
            },
            instruction: restored?.instruction ?? '',
            feedback: restored?.feedback ?? '',
            draft: restored?.draft ?? '',
            originalDraft: '',
            draftHistory: restored ? restored.draftHistory.slice() : [],
            rounds: restored?.rounds ?? 0,
            isGenerating: false,
            manual: restored?.manual ?? false,
            error: null,
            context: buildContextPreview(chapter, safeAnchor, order),
        };
        captureDialogMemory(state.dialog);
        scheduleMemoryPersist(150);
    };

    const openEditDialogInternal = (insertionId: string): void => {
        const chapter = getActiveChapter();
        if (!chapter) {
            return;
        }
        const insertion = chapter.insertions.find((entry) => entry.id === insertionId);
        if (!insertion) {
            return;
        }

        const restored = getMatchedDialogMemory(chapter.id, insertion.anchor, insertion.id);
        state.dialog = {
            target: {
                chapterId: chapter.id,
                anchor: insertion.anchor,
                insertionId: insertion.id,
            },
            instruction: restored?.instruction ?? '',
            feedback: restored?.feedback ?? '',
            draft: restored ? restored.draft : insertion.content,
            originalDraft: insertion.content,
            draftHistory: restored ? restored.draftHistory.slice() : [],
            rounds: restored?.rounds ?? 0,
            isGenerating: false,
            manual: restored?.manual ?? false,
            error: null,
            context: buildContextPreview(chapter, insertion.anchor, insertion.order, insertion.id),
        };
        captureDialogMemory(state.dialog);
        scheduleMemoryPersist(150);
    };

    const clearRememberedDialogInternal = (): void => {
        if (!state.memory?.dialog) {
            return;
        }
        state.memory.dialog = null;
        state.memory.updatedAt = Date.now();
        scheduleMemoryPersist(150);
    };

    const resumeRememberedDialogInternal = (): void => {
        const novel = state.activeNovel;
        const remembered = state.memory?.dialog;
        if (!novel || !remembered) {
            return;
        }

        const chapter = novel.chapters.find((entry) => entry.id === remembered.chapterId);
        if (!chapter) {
            clearRememberedDialogInternal();
            pushToast('上次加料所在的章节已不存在。', 'error');
            return;
        }

        if (state.activeChapterId !== chapter.id) {
            state.activeChapterId = chapter.id;
            rememberChapterStart(chapter.id);
        }

        if (remembered.insertionId) {
            const insertion = chapter.insertions.find((entry) => entry.id === remembered.insertionId);
            if (!insertion) {
                clearRememberedDialogInternal();
                pushToast('上次编辑的加料已被删除。', 'error');
                return;
            }
            openEditDialogInternal(insertion.id);
            return;
        }

        openCreateDialogInternal(
            chapter.id,
            clampAnchor(remembered.anchor, chapter.text.length),
            remembered.selectedText || undefined,
        );
    };

    return {
        state,

        async activate() {
            if (state.ready) {
                return;
            }
            try {
                store = createNovelStore(context.host);
                const [settings, novels] = await Promise.all([
                    store.loadSettings(),
                    store.loadIndex(),
                ]);
                state.settings = settings;
                state.novels = novels;
                state.ready = true;
                state.initError = null;
            } catch (error) {
                state.initError = errorMessage(error);
            }
        },

        async deactivate() {
            if (state.dialog) {
                captureDialogMemory(state.dialog);
            }
            await flushMemoryPersist();
            clearToast();
            state.dialog = null;
            state.settingsDraft = null;
            state.pendingDeleteNovel = null;
            state.pendingDataImport = null;
        },

        async importNovelFile(file) {
            await runBusy('正在导入小说…', async () => {
                if (file.size > 50 * 1024 * 1024) {
                    throw new Error('文件超过 50 MB，暂不支持导入这么大的小说。');
                }

                const decoded = await readTextFile(file);
                if (!decoded.text.trim()) {
                    throw new Error('文件内容为空。');
                }

                const novel = createNovelFromText(decoded.text, file.name);
                const summary = await ensureStore().saveNovel(novel);
                state.novels = [summary, ...state.novels.filter((entry) => entry.id !== summary.id)]
                    .sort((left, right) => right.updatedAt - left.updatedAt);
                openNovelInternal(novel, createNovelMemory(novel.id));
                const totalChars = summary.wordCount.toLocaleString('zh-CN');
                pushToast(`已导入《${novel.title}》：${novel.chapters.length} 章，约 ${totalChars} 字（${decoded.encoding.toUpperCase()}）`, 'success');
            });
        },

        async openNovel(id) {
            await runBusy('正在打开小说…', async () => {
                await flushMemoryPersist();
                const novel = await ensureStore().loadNovel(id);
                if (!novel) {
                    throw new Error('没有找到这本小说，可能已被删除。');
                }
                const memory = await ensureStore().loadMemory(id);
                openNovelInternal(novel, memory);
            });
        },

        closeNovel() {
            if (state.dialog) {
                captureDialogMemory(state.dialog);
            }
            void flushMemoryPersist();
            state.dialog = null;
            state.activeNovel = null;
            state.activeChapterId = null;
            state.memory = null;
            state.pendingScrollRatio = 0;
            state.pendingScrollAnchor = null;
            state.scrollRestoreToken += 1;
            state.view = 'shelf';
        },

        requestDeleteNovel(id) {
            const summary = state.novels.find((entry) => entry.id === id) ?? null;
            state.pendingDeleteNovel = summary;
        },

        cancelDeleteNovel() {
            state.pendingDeleteNovel = null;
        },

        async confirmDeleteNovel() {
            const target = state.pendingDeleteNovel;
            if (!target) {
                return;
            }
            await runBusy('正在删除…', async () => {
                if (state.activeNovel?.id === target.id) {
                    cancelMemoryPersist();
                }
                await ensureStore().deleteNovel(target.id);
                state.novels = state.novels.filter((entry) => entry.id !== target.id);
                if (state.activeNovel?.id === target.id) {
                    state.dialog = null;
                    state.activeNovel = null;
                    state.activeChapterId = null;
                    state.memory = null;
                    state.pendingScrollRatio = 0;
                    state.pendingScrollAnchor = null;
                    state.scrollRestoreToken += 1;
                    state.view = 'shelf';
                }
                state.pendingDeleteNovel = null;
                pushToast(`已删除《${target.title}》`, 'success');
            });
        },

        async exportNovel(id) {
            await runBusy('正在导出小说…', async () => {
                const novel = await loadNovelById(id);
                if (!novel) {
                    throw new Error('没有找到这本小说。');
                }

                const text = buildNovelExportText(novel, {
                    markInsertions: state.settings.markInsertionsOnExport,
                });
                const fileName = `${sanitizeFileName(novel.title)}.txt`;
                downloadTextFile(fileName, text, 'text/plain;charset=utf-8');
                pushToast(`已导出 ${fileName}`, 'success');
            });
        },

        async exportAllData() {
            await runBusy('正在打包数据…', async () => {
                const backup = await ensureStore().exportBackup();
                const json = JSON.stringify(backup, null, 2);
                const fileName = `novel-spice-backup-${formatFileTimestamp()}.json`;
                downloadTextFile(fileName, json, 'application/json;charset=utf-8');
                pushToast(`已导出 ${backup.novels.length} 本小说、${backup.memories.length} 条记忆与设置`, 'success');
            });
        },

        async requestDataImport(file) {
            try {
                if (file.size > 100 * 1024 * 1024) {
                    throw new Error('备份文件超过 100 MB，无法导入。');
                }
                const decoded = await readTextFile(file);
                let payload: unknown;
                try {
                    payload = JSON.parse(decoded.text);
                } catch {
                    throw new Error('文件不是有效的 JSON。');
                }
                if (!payload || typeof payload !== 'object' || !Array.isArray((payload as { novels?: unknown }).novels)) {
                    throw new Error('不是小说加料器的备份文件（缺少 novels 列表）。');
                }
                const record = payload as { novels: unknown[]; settings?: unknown };
                state.pendingDataImport = {
                    fileName: file.name,
                    payload,
                    novelCount: record.novels.length,
                    hasSettings: record.settings !== undefined,
                };
            } catch (error) {
                pushToast(errorMessage(error), 'error');
            }
        },

        cancelDataImport() {
            state.pendingDataImport = null;
        },

        async confirmDataImport() {
            const pending = state.pendingDataImport;
            if (!pending) {
                return;
            }
            await runBusy('正在导入备份…', async () => {
                await flushMemoryPersist();
                const result = await ensureStore().importBackup(pending.payload);
                if (result.settings) {
                    state.settings = { ...result.settings };
                }
                state.novels = await ensureStore().loadIndex();
                state.pendingDataImport = null;

                if (state.activeNovel) {
                    const importedActive = result.novels.find((novel) => novel.id === state.activeNovel?.id);
                    if (importedActive) {
                        const memory = await ensureStore().loadMemory(importedActive.id);
                        openNovelInternal(importedActive, memory);
                    }
                }

                pushToast(`已导入 ${result.novels.length} 本小说${pending.hasSettings ? '（已应用备份中的设置）' : ''}`, 'success');
            });
        },

        selectChapter(chapterId) {
            if (!state.activeNovel) {
                return;
            }
            if (!state.activeNovel.chapters.some((chapter) => chapter.id === chapterId)) {
                return;
            }
            if (state.activeChapterId === chapterId) {
                return;
            }
            state.activeChapterId = chapterId;
            rememberChapterStart(chapterId);
        },

        goAdjacentChapter(delta) {
            const novel = state.activeNovel;
            if (!novel) {
                return;
            }
            const currentIndex = novel.chapters.findIndex((chapter) => chapter.id === state.activeChapterId);
            if (currentIndex < 0) {
                return;
            }
            const nextIndex = Math.max(0, Math.min(novel.chapters.length - 1, currentIndex + delta));
            const next = novel.chapters[nextIndex];
            if (next && next.id !== state.activeChapterId) {
                state.activeChapterId = next.id;
                rememberChapterStart(next.id);
            }
        },

        updateReaderScroll(ratio, anchor) {
            const novel = state.activeNovel;
            const chapter = getActiveChapter();
            if (!novel || !chapter) {
                return;
            }
            const memory = ensureMemory(novel.id);
            const clampedRatio = Number.isFinite(ratio) ? Math.max(0, Math.min(1, ratio)) : 0;
            const nextAnchor = typeof anchor === 'number' && Number.isFinite(anchor) && anchor >= 0
                ? Math.floor(anchor)
                : null;
            if (
                memory.lastChapterId === chapter.id
                && Math.abs(memory.scrollRatio - clampedRatio) < 0.0005
                && memory.scrollAnchor === nextAnchor
            ) {
                return;
            }
            memory.lastChapterId = chapter.id;
            memory.scrollRatio = Math.round(clampedRatio * 10000) / 10000;
            memory.scrollAnchor = nextAnchor;
            memory.updatedAt = Date.now();
            state.pendingScrollRatio = memory.scrollRatio;
            state.pendingScrollAnchor = memory.scrollAnchor;
            scheduleMemoryPersist(350);
        },

        openCreateDialog: openCreateDialogInternal,
        openEditDialog: openEditDialogInternal,

        closeDialog() {
            if (state.dialog) {
                captureDialogMemory(state.dialog);
                scheduleMemoryPersist(150);
            }
            state.dialog = null;
        },

        discardDialog() {
            state.dialog = null;
            clearRememberedDialogInternal();
        },

        resumeRememberedDialog: resumeRememberedDialogInternal,
        clearRememberedDialog: clearRememberedDialogInternal,

        appendInstruction(text) {
            const dialog = state.dialog;
            if (!dialog) {
                return;
            }
            const trimmed = text.trim();
            if (!trimmed) {
                return;
            }
            dialog.instruction = dialog.instruction.trim()
                ? `${dialog.instruction.trim()}；${trimmed}`
                : trimmed;
        },

        startManualDraft() {
            const dialog = state.dialog;
            if (!dialog) {
                return;
            }
            dialog.manual = true;
            dialog.error = null;
        },

        async generate(kind) {
            const dialog = state.dialog;
            const novel = state.activeNovel;
            const chapter = getDialogChapter();
            if (!dialog || !novel || !chapter) {
                return;
            }
            if (dialog.isGenerating) {
                return;
            }

            const isEditing = Boolean(dialog.target.insertionId);
            if (kind === 'fresh' && !isEditing && !dialog.instruction.trim()) {
                dialog.error = '请先填写加料要求。';
                return;
            }

            dialog.isGenerating = true;
            dialog.error = null;

            try {
                const insertion = getDialogInsertion();
                const order = insertion ? insertion.order : nextInsertionOrder(chapter);
                const basePrompt = buildEnrichmentPrompt({
                    novel,
                    chapter,
                    anchor: dialog.target.anchor,
                    order,
                    instruction: dialog.instruction,
                    draft: kind === 'optimize' ? dialog.draft : undefined,
                    feedback: kind === 'optimize' ? dialog.feedback : undefined,
                    selectedText: dialog.target.selectedText,
                    excludeInsertionId: dialog.target.insertionId,
                    contextBefore: state.settings.contextBefore,
                    contextAfter: state.settings.contextAfter,
                    systemPrompt: state.settings.systemPrompt,
                });

                const snapshot = state.settings.applyCurrentPreset
                    ? context.host.getCurrentPresetSnapshot()
                    : null;
                const request = applyCurrentPreset(basePrompt, snapshot);

                const raw = await context.host.generateText({
                    systemPrompt: request.systemPrompt,
                    prompt: request.prompt,
                    responseLength: state.settings.responseLength,
                });

                const cleaned = cleanAiOutput(raw);
                if (!cleaned) {
                    throw new Error('AI 返回内容为空，请重试。');
                }

                if (dialog.draft.trim()) {
                    dialog.draftHistory.push(dialog.draft);
                }
                dialog.draft = cleaned;
                dialog.feedback = '';
                dialog.rounds += 1;
            } catch (error) {
                dialog.error = errorMessage(error);
            } finally {
                if (state.dialog === dialog) {
                    dialog.isGenerating = false;
                }
            }
        },

        undoDraft() {
            const dialog = state.dialog;
            if (!dialog || dialog.draftHistory.length === 0) {
                return;
            }
            const previous = dialog.draftHistory.pop();
            if (previous !== undefined) {
                dialog.draft = previous;
            }
        },

        async commitDraft() {
            const dialog = state.dialog;
            const novel = state.activeNovel;
            const chapter = getDialogChapter();
            if (!dialog || !novel || !chapter) {
                return;
            }

            const content = dialog.draft.trim();
            if (!content) {
                dialog.error = '内容为空，无法插入。';
                return;
            }

            if (state.busyLabel) {
                return;
            }
            captureDialogMemory(dialog);
            scheduleMemoryPersist(150);
            state.busyLabel = '正在保存…';
            const editingId = dialog.target.insertionId;
            const editingInsertion = getDialogInsertion();
            const previousContent = editingInsertion?.content;
            const previousUpdatedAt = editingInsertion?.updatedAt;
            let createdId: string | null = null;
            try {
                const now = Date.now();
                if (editingId) {
                    if (!editingInsertion) {
                        throw new Error('找不到要修改的加料，可能已被删除。');
                    }
                    editingInsertion.content = content;
                    editingInsertion.updatedAt = now;
                } else {
                    createdId = createId('ins');
                    chapter.insertions.push({
                        id: createdId,
                        anchor: clampAnchor(dialog.target.anchor, chapter.text.length),
                        order: nextInsertionOrder(chapter),
                        content,
                        createdAt: now,
                        updatedAt: now,
                    });
                }

                await persistActiveNovel();
                state.dialog = null;
                pushToast(editingId ? '已保存修改' : '已插入加料', 'success');
            } catch (error) {
                // 保存失败时回滚内存中的改动，避免读者看到未落盘的内容。
                if (editingInsertion && previousContent !== undefined && previousUpdatedAt !== undefined) {
                    editingInsertion.content = previousContent;
                    editingInsertion.updatedAt = previousUpdatedAt;
                } else if (createdId) {
                    chapter.insertions = chapter.insertions.filter((entry) => entry.id !== createdId);
                }
                dialog.error = errorMessage(error);
            } finally {
                state.busyLabel = null;
            }
        },

        async deleteDialogInsertion() {
            const dialog = state.dialog;
            const chapter = getDialogChapter();
            const insertion = getDialogInsertion();
            if (!dialog || !chapter || !insertion) {
                return;
            }

            if (state.busyLabel) {
                return;
            }
            state.busyLabel = '正在删除…';
            const previousInsertions = chapter.insertions;
            try {
                chapter.insertions = chapter.insertions.filter((entry) => entry.id !== insertion.id);
                await persistActiveNovel();
                if (state.memory?.dialog) {
                    state.memory.dialog = null;
                    state.memory.updatedAt = Date.now();
                    scheduleMemoryPersist(150);
                }
                state.dialog = null;
                pushToast('已删除这条加料', 'success');
            } catch (error) {
                chapter.insertions = previousInsertions;
                dialog.error = errorMessage(error);
            } finally {
                state.busyLabel = null;
            }
        },

        openSettings() {
            state.settingsDraft = { ...state.settings };
        },

        cancelSettings() {
            state.settingsDraft = null;
        },

        resetSettingsDraft() {
            state.settingsDraft = { ...DEFAULT_SETTINGS };
        },

        async saveSettings() {
            const draft = state.settingsDraft;
            if (!draft) {
                return;
            }
            await runBusy('正在保存设置…', async () => {
                const normalized = normalizeSettings(draft);
                await ensureStore().saveSettings(normalized);
                state.settings = normalized;
                state.settingsDraft = null;
                pushToast('设置已保存', 'success');
            });
        },

        clearToast,
        dismissInitError() {
            state.initError = null;
        },
    };
}
