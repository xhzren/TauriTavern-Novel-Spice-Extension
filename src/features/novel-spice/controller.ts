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
    getInsertionSummaryForContext,
    MAX_DIALOG_HISTORY,
    nextInsertionOrder,
    type Insertion,
    type NovelBook,
    type NovelChapter,
    type NovelDialogMemory,
    type NovelMemory,
    type NovelSummary,
} from './model';
import {
    findRelevantCharacters,
    formatChapterOptionLabel,
    getChapterIndexById,
    getCharacterStateChapterIndex,
    hasCharacterStateOverrides,
    normalizeCharacterState,
    normalizeNovelCharacter,
    type CharacterState,
    type NovelCharacter,
} from './characters';
import {
    buildCharacterCandidatePrompt,
    buildCharacterProfilePrompt,
    buildCharacterReferenceBlock,
    buildCharacterStatePrompt,
    findLatestCharacterStateInfo,
    parseCharacterCandidateResponse,
    parseCharacterGenerationResponse,
    parseCharacterStateResponse,
    type CharacterCandidate,
    type CharacterGenerationResult,
    type CharacterStateParseResult,
} from './characterAi';
import { buildEnrichmentPrompt, parseEnrichmentResponse } from './prompt';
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

export interface CharacterStateGenerationResult extends CharacterStateParseResult {
    previousStateId: string | null;
    previousChapterId: string | null;
    materialChars: number;
}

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

export type CharacterPlanUse = 'state' | 'profile' | 'skip';

export interface DialogCharacterPlanItem {
    characterId: string;
    characterName: string;
    use: CharacterPlanUse;
    stateId: string | null;
    stateChapterId: string | null;
    stateChapterIndex: number | null;
    gap: number | null;
    needsDecision: boolean;
    autoSelected: boolean;
}

export interface EnrichmentDialogState {
    target: EnrichmentDialogTarget;
    instruction: string;
    feedback: string;
    draft: string;
    /** AI 生成的隐藏摘要，仅用于后续上下文，不在界面展示。 */
    draftSummary: string;
    originalDraft: string;
    originalSummary: string;
    draftHistory: string[];
    draftSummaryHistory: string[];
    rounds: number;
    isGenerating: boolean;
    /** 用户选择不经过 AI，直接手动填写。 */
    manual: boolean;
    error: string | null;
    context: DialogContextPreview;
    characterPlan: DialogCharacterPlanItem[];
    characterSetupOpen: boolean;
    characterBusyId: string | null;
    characterError: string | null;
    characterMessage: string | null;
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
    characterManagerOpen: boolean;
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
    // 角色状态确认
    openCharacterSetup(): void;
    closeCharacterSetup(): void;
    addCharacterToDialogPlan(characterId: string): void;
    setCharacterPlanStateSelection(characterId: string, stateId: string): void;
    confirmCharacterPlanChoice(characterId: string): void;
    chooseCharacterProfile(characterId: string): void;
    skipCharacter(characterId: string): void;
    reopenCharacterDecision(characterId: string): void;
    buildCharacterStateForDialog(characterId: string): Promise<void>;
    // 角色库
    openCharacterManager(): void;
    closeCharacterManager(): void;
    identifyCharactersFromChapter(chapterId: string): Promise<CharacterCandidate[]>;
    generateCharacterProfile(chapterId: string, name: string, aliases: string[]): Promise<CharacterGenerationResult>;
    generateCharacterStateForChapter(characterId: string, chapterId: string): Promise<CharacterStateGenerationResult>;
    saveCharacter(character: NovelCharacter): Promise<boolean>;
    deleteCharacter(characterId: string): Promise<boolean>;
    saveCharacterState(characterId: string, state: CharacterState): Promise<boolean>;
    deleteCharacterState(characterId: string, stateId: string): Promise<boolean>;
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

export function createNovelSpiceController(context: CreatorRuntimeContext): NovelSpiceFeatureController {
    const state = reactive<NovelSpiceState>({
        ready: false,
        initError: null,
        busyLabel: null,
        novels: [],
        activeNovel: null,
        activeChapterId: null,
        view: 'shelf',
        characterManagerOpen: false,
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
            draftSummary: dialog.draftSummary,
            draftHistory: dialog.draftHistory.slice(-MAX_DIALOG_HISTORY),
            draftSummaryHistory: dialog.draftSummaryHistory.slice(-MAX_DIALOG_HISTORY),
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
        excludeInsertionId?: string,
    ): DialogContextPreview => {
        const extracted = extractInsertionContext(chapter, anchor, {
            beforeChars: state.settings.contextBefore,
            afterChars: state.settings.contextAfter,
            excludeInsertionId,
        });

        return {
            before: extracted.before,
            after: extracted.after,
            percent: extracted.percent,
            paragraphIndex: extracted.paragraphIndex,
            paragraphCount: extracted.paragraphCount,
        };
    };

    const refreshDialogContextInternal = (): void => {
        const dialog = state.dialog;
        const chapter = getDialogChapter();
        if (!dialog || !chapter) {
            return;
        }
        const insertion = getDialogInsertion();
        dialog.context = buildContextPreview(
            chapter,
            dialog.target.anchor,
            insertion ? dialog.target.insertionId : undefined,
        );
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
        state.characterManagerOpen = false;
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

    const createCharacterPlanItem = (
        character: NovelCharacter,
        chapterId: string,
    ): DialogCharacterPlanItem => {
        const novel = state.activeNovel;
        if (!novel) {
            return {
                characterId: character.id,
                characterName: character.name,
                use: 'skip',
                stateId: null,
                stateChapterId: null,
                stateChapterIndex: null,
                gap: null,
                needsDecision: true,
                autoSelected: false,
            };
        }

        const info = findLatestCharacterStateInfo(character, novel, chapterId);
        if (!info.latest || info.gap === null) {
            return {
                characterId: character.id,
                characterName: character.name,
                use: 'profile',
                stateId: null,
                stateChapterId: null,
                stateChapterIndex: null,
                gap: null,
                needsDecision: true,
                autoSelected: false,
            };
        }

        const fresh = info.gap <= state.settings.characterStateMaxGap;
        return {
            characterId: character.id,
            characterName: character.name,
            use: 'state',
            stateId: info.latest.id,
            stateChapterId: info.latest.chapterId,
            stateChapterIndex: info.chapterIndex,
            gap: info.gap,
            needsDecision: !fresh,
            autoSelected: fresh,
        };
    };

    const getDialogRelevanceText = (dialog: EnrichmentDialogState, chapter: NovelChapter): string => {
        const extracted = extractInsertionContext(chapter, dialog.target.anchor, {
            beforeChars: state.settings.contextBefore,
            afterChars: state.settings.contextAfter,
            excludeInsertionId: dialog.target.insertionId,
        });
        return [
            extracted.before,
            dialog.target.selectedText ?? '',
            extracted.after,
            ...extracted.nearbyInsertions.map((entry) => getInsertionSummaryForContext(entry.insertion)),
            dialog.instruction,
        ].filter((part) => part.trim()).join('\n');
    };

    const refreshDialogCharacterPlanInternal = (): void => {
        const dialog = state.dialog;
        const novel = state.activeNovel;
        const chapter = getDialogChapter();
        if (!dialog || !novel || !chapter) {
            return;
        }

        const currentIndex = getChapterIndexById(novel, chapter.id);
        const next: DialogCharacterPlanItem[] = [];
        const seen = new Set<string>();

        for (const existing of dialog.characterPlan) {
            const character = novel.characters.find((entry) => entry.id === existing.characterId);
            if (!character || seen.has(character.id)) {
                continue;
            }
            seen.add(character.id);
            const item: DialogCharacterPlanItem = { ...existing, characterName: character.name };

            if (item.use === 'state') {
                const stateEntry = character.states.find((entry) => entry.id === item.stateId);
                const stateIndex = stateEntry ? getCharacterStateChapterIndex(novel, stateEntry) : -1;
                if (!stateEntry || stateIndex < 0 || stateIndex > currentIndex) {
                    next.push(createCharacterPlanItem(character, chapter.id));
                    continue;
                }
                item.stateChapterId = stateEntry.chapterId;
                item.stateChapterIndex = stateIndex;
                item.gap = currentIndex - stateIndex;
                if (item.autoSelected && item.gap > state.settings.characterStateMaxGap) {
                    item.autoSelected = false;
                    item.needsDecision = true;
                }
            }
            next.push(item);
        }

        const relevanceText = getDialogRelevanceText(dialog, chapter);
        for (const character of findRelevantCharacters(novel.characters, relevanceText)) {
            if (seen.has(character.id)) {
                continue;
            }
            seen.add(character.id);
            next.push(createCharacterPlanItem(character, chapter.id));
        }

        dialog.characterPlan = next;
    };

    const setCharacterItemToLatestState = (
        item: DialogCharacterPlanItem,
        character: NovelCharacter,
        chapterId: string,
    ): void => {
        const novel = state.activeNovel;
        if (!novel) {
            return;
        }
        const info = findLatestCharacterStateInfo(character, novel, chapterId);
        if (!info.latest || info.gap === null) {
            item.use = 'profile';
            item.stateId = null;
            item.stateChapterId = null;
            item.stateChapterIndex = null;
            item.gap = null;
            return;
        }
        item.use = 'state';
        item.stateId = info.latest.id;
        item.stateChapterId = info.latest.chapterId;
        item.stateChapterIndex = info.chapterIndex;
        item.gap = info.gap;
    };

    const openCreateDialogInternal = (chapterId: string, anchor: number, selectedText?: string): void => {
        const chapter = state.activeNovel?.chapters.find((entry) => entry.id === chapterId);
        if (!chapter) {
            return;
        }

        const safeAnchor = clampAnchor(anchor, chapter.text.length);
        const restored = getMatchedDialogMemory(chapterId, safeAnchor, null);
        state.dialog = {
            target: {
                chapterId,
                anchor: safeAnchor,
                selectedText: (selectedText?.trim() || restored?.selectedText.trim()) || undefined,
            },
            instruction: restored?.instruction ?? '',
            feedback: restored?.feedback ?? '',
            draft: restored?.draft ?? '',
            draftSummary: restored?.draftSummary ?? '',
            originalDraft: '',
            originalSummary: '',
            draftHistory: restored ? restored.draftHistory.slice() : [],
            draftSummaryHistory: restored ? restored.draftSummaryHistory.slice() : [],
            rounds: restored?.rounds ?? 0,
            isGenerating: false,
            manual: restored?.manual ?? false,
            error: null,
            context: buildContextPreview(chapter, safeAnchor, undefined),
            characterPlan: [],
            characterSetupOpen: false,
            characterBusyId: null,
            characterError: null,
            characterMessage: null,
        };
        refreshDialogCharacterPlanInternal();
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
            draftSummary: restored ? restored.draftSummary : (insertion.summary ?? ''),
            originalDraft: insertion.content,
            originalSummary: insertion.summary ?? '',
            draftHistory: restored ? restored.draftHistory.slice() : [],
            draftSummaryHistory: restored ? restored.draftSummaryHistory.slice() : [],
            rounds: restored?.rounds ?? 0,
            isGenerating: false,
            manual: restored?.manual ?? false,
            error: null,
            context: buildContextPreview(chapter, insertion.anchor, insertion.id),
            characterPlan: [],
            characterSetupOpen: false,
            characterBusyId: null,
            characterError: null,
            characterMessage: null,
        };
        refreshDialogCharacterPlanInternal();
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
            state.characterManagerOpen = false;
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
                    state.characterManagerOpen = false;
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

        openCharacterSetup() {
            const dialog = state.dialog;
            if (!dialog || dialog.isGenerating || dialog.characterBusyId) {
                return;
            }
            refreshDialogCharacterPlanInternal();
            dialog.characterSetupOpen = true;
            dialog.characterError = null;
            dialog.characterMessage = null;
        },

        closeCharacterSetup() {
            const dialog = state.dialog;
            if (!dialog || dialog.characterBusyId) {
                return;
            }
            dialog.characterSetupOpen = false;
        },

        addCharacterToDialogPlan(characterId) {
            const dialog = state.dialog;
            const novel = state.activeNovel;
            const chapter = getDialogChapter();
            if (!dialog || !novel || !chapter) {
                return;
            }
            if (dialog.characterPlan.some((item) => item.characterId === characterId)) {
                return;
            }
            const character = novel.characters.find((entry) => entry.id === characterId);
            if (!character) {
                return;
            }
            dialog.characterPlan = [
                ...dialog.characterPlan,
                createCharacterPlanItem(character, chapter.id),
            ];
            dialog.characterError = null;
            dialog.characterMessage = null;
        },

        setCharacterPlanStateSelection(characterId, stateId) {
            const dialog = state.dialog;
            const novel = state.activeNovel;
            const chapter = getDialogChapter();
            if (!dialog || !novel || !chapter) {
                return;
            }
            const item = dialog.characterPlan.find((entry) => entry.characterId === characterId);
            const character = novel.characters.find((entry) => entry.id === characterId);
            if (!item || !character) {
                return;
            }
            const stateEntry = character.states.find((entry) => entry.id === stateId);
            const stateIndex = stateEntry ? getCharacterStateChapterIndex(novel, stateEntry) : -1;
            const currentIndex = getChapterIndexById(novel, chapter.id);
            if (!stateEntry || stateIndex < 0 || stateIndex > currentIndex) {
                dialog.characterError = '只能选择当前章节或更早章节的状态。';
                return;
            }
            item.use = 'state';
            item.stateId = stateEntry.id;
            item.stateChapterId = stateEntry.chapterId;
            item.stateChapterIndex = stateIndex;
            item.gap = currentIndex - stateIndex;
            item.autoSelected = false;
            dialog.characterError = null;
            dialog.characterMessage = null;
        },

        confirmCharacterPlanChoice(characterId) {
            const dialog = state.dialog;
            const novel = state.activeNovel;
            const chapter = getDialogChapter();
            if (!dialog || !novel || !chapter) {
                return;
            }
            const item = dialog.characterPlan.find((entry) => entry.characterId === characterId);
            if (!item) {
                return;
            }
            if (item.use === 'state') {
                const character = novel.characters.find((entry) => entry.id === characterId);
                const stateEntry = character?.states.find((entry) => entry.id === item.stateId);
                const stateIndex = stateEntry && character
                    ? getCharacterStateChapterIndex(novel, stateEntry)
                    : -1;
                const currentIndex = getChapterIndexById(novel, chapter.id);
                if (!stateEntry || stateIndex < 0 || stateIndex > currentIndex) {
                    dialog.characterError = '请选择一个当前章节或更早的状态。';
                    return;
                }
                item.stateChapterId = stateEntry.chapterId;
                item.stateChapterIndex = stateIndex;
                item.gap = currentIndex - stateIndex;
            }
            item.needsDecision = false;
            item.autoSelected = false;
            dialog.characterError = null;
            dialog.characterMessage = null;
        },

        chooseCharacterProfile(characterId) {
            const dialog = state.dialog;
            if (!dialog) {
                return;
            }
            const item = dialog.characterPlan.find((entry) => entry.characterId === characterId);
            if (!item) {
                return;
            }
            item.use = 'profile';
            item.stateId = null;
            item.stateChapterId = null;
            item.stateChapterIndex = null;
            item.gap = null;
            item.needsDecision = false;
            item.autoSelected = false;
            dialog.characterError = null;
            dialog.characterMessage = null;
        },

        skipCharacter(characterId) {
            const dialog = state.dialog;
            if (!dialog) {
                return;
            }
            const item = dialog.characterPlan.find((entry) => entry.characterId === characterId);
            if (!item) {
                return;
            }
            item.use = 'skip';
            item.stateId = null;
            item.stateChapterId = null;
            item.stateChapterIndex = null;
            item.gap = null;
            item.needsDecision = false;
            item.autoSelected = false;
            dialog.characterError = null;
            dialog.characterMessage = null;
        },

        reopenCharacterDecision(characterId) {
            const dialog = state.dialog;
            const novel = state.activeNovel;
            const chapter = getDialogChapter();
            if (!dialog || !novel || !chapter) {
                return;
            }
            const item = dialog.characterPlan.find((entry) => entry.characterId === characterId);
            const character = novel.characters.find((entry) => entry.id === characterId);
            if (!item || !character) {
                return;
            }
            const currentIndex = getChapterIndexById(novel, chapter.id);
            const existingState = item.use === 'state' && item.stateId
                ? character.states.find((entry) => entry.id === item.stateId)
                : null;
            const existingIndex = existingState
                ? getCharacterStateChapterIndex(novel, existingState)
                : -1;
            if (existingState && existingIndex >= 0 && existingIndex <= currentIndex) {
                item.stateChapterId = existingState.chapterId;
                item.stateChapterIndex = existingIndex;
                item.gap = currentIndex - existingIndex;
            } else {
                setCharacterItemToLatestState(item, character, chapter.id);
            }
            item.needsDecision = true;
            item.autoSelected = false;
            dialog.characterError = null;
            dialog.characterMessage = null;
        },

        async buildCharacterStateForDialog(characterId) {
            const dialog = state.dialog;
            const novel = state.activeNovel;
            const chapter = getDialogChapter();
            if (!dialog || !novel || !chapter) {
                return;
            }
            if (dialog.isGenerating || dialog.characterBusyId || state.busyLabel) {
                return;
            }
            const character = novel.characters.find((entry) => entry.id === characterId);
            const item = dialog.characterPlan.find((entry) => entry.characterId === characterId);
            if (!character || !item) {
                return;
            }

            dialog.characterBusyId = characterId;
            dialog.characterError = null;
            dialog.characterMessage = null;
            try {
                const info = findLatestCharacterStateInfo(character, novel, chapter.id);
                const prompt = buildCharacterStatePrompt({
                    book: novel,
                    character,
                    previousState: info.latest,
                    currentChapterId: chapter.id,
                    currentAnchor: dialog.target.anchor,
                    maxContextChars: state.settings.characterStateContextChars,
                    systemPrompt: state.settings.characterStateSystemPrompt,
                });
                const raw = await context.host.generateText({
                    systemPrompt: prompt.systemPrompt,
                    prompt: prompt.prompt,
                });
                const parsed = parseCharacterStateResponse(raw, prompt.previousStateData);
                if (state.dialog !== dialog) {
                    return;
                }

                if (parsed.needNewState) {
                    const now = Date.now();
                    const newState: CharacterState = {
                        id: createId('cst'),
                        chapterId: chapter.id,
                        anchor: dialog.target.anchor,
                        source: 'ai',
                        note: parsed.reason || 'AI 建立状态',
                        data: parsed.overrides,
                        createdAt: now,
                        updatedAt: now,
                    };
                    const previousStates = character.states;
                    const previousUpdatedAt = character.updatedAt;
                    character.states = [...previousStates, newState];
                    character.updatedAt = now;
                    try {
                        await persistActiveNovel();
                    } catch (error) {
                        character.states = previousStates;
                        character.updatedAt = previousUpdatedAt;
                        throw error;
                    }
                    if (state.dialog !== dialog) {
                        return;
                    }
                    item.use = 'state';
                    item.stateId = newState.id;
                    item.stateChapterId = chapter.id;
                    item.stateChapterIndex = getChapterIndexById(novel, chapter.id);
                    item.gap = 0;
                    item.needsDecision = false;
                    item.autoSelected = false;
                    dialog.characterMessage = `已为「${character.name}」建立${formatChapterOptionLabel(novel, chapter.id)}的状态。`;
                    return;
                }

                const latestInfo = findLatestCharacterStateInfo(character, novel, chapter.id);
                if (latestInfo.latest) {
                    item.use = 'state';
                    item.stateId = latestInfo.latest.id;
                    item.stateChapterId = latestInfo.latest.chapterId;
                    item.stateChapterIndex = latestInfo.chapterIndex;
                    item.gap = latestInfo.gap;
                    item.needsDecision = false;
                    item.autoSelected = false;
                    const chapterLabel = formatChapterOptionLabel(novel, latestInfo.latest.chapterId);
                    const reason = parsed.reason ? `（${parsed.reason}）` : '';
                    dialog.characterMessage = `AI 判断无需为「${character.name}」新建状态，已选用最近状态（${chapterLabel}）${reason}。`;
                } else {
                    item.use = 'profile';
                    item.stateId = null;
                    item.stateChapterId = null;
                    item.stateChapterIndex = null;
                    item.gap = null;
                    item.needsDecision = false;
                    item.autoSelected = false;
                    const reason = parsed.reason ? `（${parsed.reason}）` : '';
                    dialog.characterMessage = `AI 判断无需为「${character.name}」新建状态，当前将仅使用基础档案${reason}。`;
                }
            } catch (error) {
                dialog.characterError = errorMessage(error);
            } finally {
                if (state.dialog === dialog) {
                    dialog.characterBusyId = null;
                }
            }
        },

        async identifyCharactersFromChapter(chapterId) {
            const novel = state.activeNovel;
            if (!novel) {
                throw new Error('请先打开一本小说。');
            }
            if (!novel.chapters.some((chapter) => chapter.id === chapterId)) {
                throw new Error('没有找到这个章节。');
            }
            if (state.busyLabel || state.dialog?.isGenerating || state.dialog?.characterBusyId) {
                throw new Error('当前有操作正在进行，请稍后再试。');
            }
            const focusAnchor = chapterId === state.activeChapterId
                ? state.memory?.scrollAnchor ?? null
                : null;
            const request = buildCharacterCandidatePrompt({
                book: novel,
                chapterId,
                existingNames: novel.characters.flatMap((character) => [character.name, ...character.aliases]),
                maxContextChars: state.settings.characterStateContextChars,
                focusAnchor,
            });
            const raw = await context.host.generateText({
                systemPrompt: request.systemPrompt,
                prompt: request.prompt,
            });
            const candidates = parseCharacterCandidateResponse(raw);
            const existingTokens = new Set(
                novel.characters
                    .flatMap((character) => [character.name, ...character.aliases])
                    .map((token) => token.trim().toLocaleLowerCase())
                    .filter(Boolean),
            );
            return candidates
                .filter((candidate) => ![
                    candidate.name,
                    ...candidate.aliases,
                ].some((token) => existingTokens.has(token.toLocaleLowerCase())))
                .slice(0, 8);
        },

        async generateCharacterProfile(chapterId, name, aliases) {
            const novel = state.activeNovel;
            if (!novel) {
                throw new Error('请先打开一本小说。');
            }
            if (!novel.chapters.some((chapter) => chapter.id === chapterId)) {
                throw new Error('没有找到这个章节。');
            }
            if (state.busyLabel || state.dialog?.isGenerating || state.dialog?.characterBusyId) {
                throw new Error('当前有操作正在进行，请稍后再试。');
            }
            const targetName = name.trim();
            if (!targetName) {
                throw new Error('请先填写角色名称，或先让 AI 从本章识别角色。');
            }
            const targetAliases = aliases.map((alias) => alias.trim()).filter(Boolean);
            const request = buildCharacterProfilePrompt({
                book: novel,
                targetChapterId: chapterId,
                name: targetName,
                aliases: targetAliases,
                maxContextChars: state.settings.characterStateContextChars,
            });
            const raw = await context.host.generateText({
                systemPrompt: request.systemPrompt,
                prompt: request.prompt,
            });
            return parseCharacterGenerationResponse(raw, {
                name: targetName,
                aliases: targetAliases,
            });
        },

        async generateCharacterStateForChapter(characterId, chapterId) {
            const novel = state.activeNovel;
            if (!novel) {
                throw new Error('请先打开一本小说。');
            }
            const character = novel.characters.find((entry) => entry.id === characterId);
            if (!character) {
                throw new Error('没有找到这个角色。');
            }
            const chapter = novel.chapters.find((entry) => entry.id === chapterId);
            if (!chapter) {
                throw new Error('没有找到这个章节。');
            }
            if (state.busyLabel || state.dialog?.isGenerating || state.dialog?.characterBusyId) {
                throw new Error('当前有操作正在进行，请稍后再试。');
            }

            const info = findLatestCharacterStateInfo(character, novel, chapterId);
            const request = buildCharacterStatePrompt({
                book: novel,
                character,
                previousState: info.latest,
                currentChapterId: chapterId,
                currentAnchor: chapter.text.length,
                maxContextChars: state.settings.characterStateContextChars,
                systemPrompt: state.settings.characterStateSystemPrompt,
                scope: 'chapter',
            });
            const raw = await context.host.generateText({
                systemPrompt: request.systemPrompt,
                prompt: request.prompt,
            });
            const parsed = parseCharacterStateResponse(raw, request.previousStateData);
            return {
                ...parsed,
                previousStateId: info.latest?.id ?? null,
                previousChapterId: info.latest?.chapterId ?? null,
                materialChars: request.materialChars,
            };
        },

        openCharacterManager() {
            if (!state.activeNovel) {
                return;
            }
            state.characterManagerOpen = true;
        },

        closeCharacterManager() {
            state.characterManagerOpen = false;
        },

        async saveCharacter(character) {
            const novel = state.activeNovel;
            if (!novel || state.busyLabel) {
                return false;
            }
            const normalized = normalizeNovelCharacter(character);
            if (!normalized) {
                pushToast('角色名称不能为空。', 'error');
                return false;
            }
            const chapterIds = new Set(novel.chapters.map((chapter) => chapter.id));
            normalized.states = normalized.states.filter((state) => chapterIds.has(state.chapterId));
            const now = Date.now();
            const previous = novel.characters;
            const index = previous.findIndex((entry) => entry.id === normalized.id);
            const next = previous.slice();
            if (index >= 0) {
                normalized.createdAt = previous[index].createdAt;
                normalized.updatedAt = now;
                next.splice(index, 1, normalized);
            } else {
                normalized.updatedAt = now;
                next.push(normalized);
            }
            novel.characters = next;
            state.busyLabel = '正在保存角色…';
            try {
                await persistActiveNovel();
                pushToast('角色已保存', 'success');
                return true;
            } catch (error) {
                novel.characters = previous;
                pushToast(errorMessage(error), 'error');
                return false;
            } finally {
                state.busyLabel = null;
            }
        },

        async deleteCharacter(characterId) {
            const novel = state.activeNovel;
            if (!novel || state.busyLabel) {
                return false;
            }
            const previous = novel.characters;
            const next = previous.filter((entry) => entry.id !== characterId);
            if (next.length === previous.length) {
                return false;
            }
            novel.characters = next;
            state.busyLabel = '正在删除角色…';
            try {
                await persistActiveNovel();
                if (state.dialog) {
                    refreshDialogCharacterPlanInternal();
                }
                pushToast('角色已删除', 'success');
                return true;
            } catch (error) {
                novel.characters = previous;
                pushToast(errorMessage(error), 'error');
                return false;
            } finally {
                state.busyLabel = null;
            }
        },

        async saveCharacterState(characterId, stateInput) {
            const novel = state.activeNovel;
            if (!novel || state.busyLabel) {
                return false;
            }
            const character = novel.characters.find((entry) => entry.id === characterId);
            if (!character) {
                pushToast('没有找到这个角色。', 'error');
                return false;
            }
            const normalized = normalizeCharacterState(stateInput);
            if (!normalized) {
                pushToast('状态缺少所属章节。', 'error');
                return false;
            }
            if (!novel.chapters.some((chapter) => chapter.id === normalized.chapterId)) {
                pushToast('状态所属的章节不存在。', 'error');
                return false;
            }
            if (!hasCharacterStateOverrides(normalized.data)) {
                pushToast('至少填写一个发生变化的状态字段。', 'error');
                return false;
            }
            const previousStates = character.states;
            const previousUpdatedAt = character.updatedAt;
            const now = Date.now();
            const index = previousStates.findIndex((entry) => entry.id === normalized.id);
            const next = previousStates.slice();
            if (index >= 0) {
                normalized.createdAt = previousStates[index].createdAt;
                normalized.updatedAt = now;
                next.splice(index, 1, normalized);
            } else {
                normalized.updatedAt = now;
                next.push(normalized);
            }
            character.states = next;
            character.updatedAt = now;
            state.busyLabel = '正在保存角色状态…';
            try {
                await persistActiveNovel();
                if (state.dialog) {
                    refreshDialogCharacterPlanInternal();
                }
                pushToast('角色状态已保存', 'success');
                return true;
            } catch (error) {
                character.states = previousStates;
                character.updatedAt = previousUpdatedAt;
                pushToast(errorMessage(error), 'error');
                return false;
            } finally {
                state.busyLabel = null;
            }
        },

        async deleteCharacterState(characterId, stateId) {
            const novel = state.activeNovel;
            if (!novel || state.busyLabel) {
                return false;
            }
            const character = novel.characters.find((entry) => entry.id === characterId);
            if (!character) {
                return false;
            }
            const previousStates = character.states;
            const previousUpdatedAt = character.updatedAt;
            const next = previousStates.filter((entry) => entry.id !== stateId);
            if (next.length === previousStates.length) {
                return false;
            }
            character.states = next;
            character.updatedAt = Date.now();
            state.busyLabel = '正在删除角色状态…';
            try {
                await persistActiveNovel();
                if (state.dialog) {
                    refreshDialogCharacterPlanInternal();
                }
                pushToast('角色状态已删除', 'success');
                return true;
            } catch (error) {
                character.states = previousStates;
                character.updatedAt = previousUpdatedAt;
                pushToast(errorMessage(error), 'error');
                return false;
            } finally {
                state.busyLabel = null;
            }
        },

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
            if (dialog.characterBusyId || state.busyLabel) {
                return;
            }

            refreshDialogCharacterPlanInternal();
            const pendingCharacters = dialog.characterPlan.filter((item) => item.needsDecision);
            if (pendingCharacters.length > 0) {
                dialog.characterSetupOpen = true;
                dialog.error = `有 ${pendingCharacters.length} 个角色状态需要确认，请先完成角色状态设置再生成。`;
                return;
            }

            const characterBlocks: string[] = [];
            for (const item of dialog.characterPlan) {
                if (item.use === 'skip') {
                    continue;
                }
                const character = novel.characters.find((entry) => entry.id === item.characterId);
                if (!character) {
                    continue;
                }
                let selectedState: CharacterState | null = null;
                if (item.use === 'state') {
                    selectedState = character.states.find((entry) => entry.id === item.stateId) ?? null;
                    if (!selectedState) {
                        dialog.characterSetupOpen = true;
                        dialog.error = '角色状态已变化，请重新确认角色状态后再生成。';
                        return;
                    }
                }
                characterBlocks.push(buildCharacterReferenceBlock(novel, character, selectedState));
            }
            const characterReference = characterBlocks.join('\n\n');

            dialog.isGenerating = true;
            dialog.error = null;

            try {
                const basePrompt = buildEnrichmentPrompt({
                    novel,
                    chapter,
                    anchor: dialog.target.anchor,
                    instruction: dialog.instruction,
                    draft: kind === 'optimize' ? dialog.draft : undefined,
                    feedback: kind === 'optimize' ? dialog.feedback : undefined,
                    selectedText: dialog.target.selectedText,
                    excludeInsertionId: dialog.target.insertionId,
                    contextBefore: state.settings.contextBefore,
                    contextAfter: state.settings.contextAfter,
                    systemPrompt: state.settings.systemPrompt,
                    characterReference,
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

                const parsed = parseEnrichmentResponse(raw);
                if (!parsed.content.trim()) {
                    throw new Error('AI 返回内容为空，请重试。');
                }

                if (dialog.draft.trim()) {
                    dialog.draftHistory.push(dialog.draft);
                    dialog.draftSummaryHistory.push(dialog.draftSummary);
                }
                dialog.draft = parsed.content;
                dialog.draftSummary = parsed.summary;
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
            const previousSummary = dialog.draftSummaryHistory.length > 0
                ? dialog.draftSummaryHistory.pop()
                : dialog.originalSummary;
            dialog.draftSummary = previousSummary ?? '';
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
            const previousSummary = editingInsertion?.summary;
            const draftSummary = dialog.draftSummary.trim();
            let createdId: string | null = null;
            try {
                const now = Date.now();
                if (editingId) {
                    if (!editingInsertion) {
                        throw new Error('找不到要修改的加料，可能已被删除。');
                    }
                    editingInsertion.content = content;
                    editingInsertion.summary = draftSummary;
                    editingInsertion.updatedAt = now;
                } else {
                    createdId = createId('ins');
                    chapter.insertions.push({
                        id: createdId,
                        anchor: clampAnchor(dialog.target.anchor, chapter.text.length),
                        order: nextInsertionOrder(chapter),
                        content,
                        summary: draftSummary,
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
                    if (previousSummary !== undefined) {
                        editingInsertion.summary = previousSummary;
                    } else {
                        delete editingInsertion.summary;
                    }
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
                // 加料弹窗可能仍然开着：用新的前文/后文取字立即刷新预览，避免显示旧长度。
                refreshDialogContextInternal();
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
