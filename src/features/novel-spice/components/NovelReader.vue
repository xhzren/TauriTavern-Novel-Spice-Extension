<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue';
import type { NovelSpiceFeatureController } from '../controller';
import { buildDisplayBlocks, clampAnchor } from '../model';

const props = defineProps<{ controller: NovelSpiceFeatureController }>();

type ReaderFontKey = 'system' | 'serif' | 'kai';
type ReaderBackgroundId = 'auto' | 'white' | 'paper' | 'green' | 'cream' | 'blue' | 'pink';

interface ReaderPrefs {
    fontSize: number;
    lineHeight: number;
    paragraphGap: number;
    pagePadding: number;
    firstLineIndent: boolean;
    fontFamily: ReaderFontKey;
    background: ReaderBackgroundId;
}

interface ReaderBackgroundOption {
    id: Exclude<ReaderBackgroundId, 'auto'>;
    label: string;
    swatch: string;
    paper: string;
    soft: string;
    sheet: string;
}

const READER_BACKGROUND_OPTIONS: ReaderBackgroundOption[] = [
    { id: 'white', label: '白色', swatch: '#ffffff', paper: '#ffffff', soft: '#f1f1f0', sheet: '#ffffff' },
    { id: 'paper', label: '暖纸', swatch: '#f6f5f2', paper: '#f6f5f2', soft: '#eeece6', sheet: '#fbfaf7' },
    { id: 'green', label: '浅绿', swatch: '#e8f0e2', paper: '#e8f0e2', soft: '#dee8d6', sheet: '#eff5ea' },
    { id: 'cream', label: '米黄', swatch: '#f7efdf', paper: '#f7efdf', soft: '#eee4d1', sheet: '#fbf5e9' },
    { id: 'blue', label: '浅蓝', swatch: '#e9f1f6', paper: '#e9f1f6', soft: '#dee9f0', sheet: '#f0f6fa' },
    { id: 'pink', label: '淡粉', swatch: '#f7ebed', paper: '#f7ebed', soft: '#eee0e3', sheet: '#faf2f3' },
];

const READER_PREFS_KEY = 'novel-spice-reader-prefs-v1';

const DEFAULT_READER_PREFS: ReaderPrefs = {
    fontSize: 21,
    lineHeight: 1.95,
    paragraphGap: 0.9,
    pagePadding: 24,
    firstLineIndent: true,
    fontFamily: 'system',
    background: 'auto',
};

const READER_FONT_FAMILIES: Record<ReaderFontKey, string> = {
    system: 'system-ui, -apple-system, "PingFang SC", "Noto Sans CJK SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif',
    serif: '"Noto Serif CJK SC", "Songti SC", "Source Han Serif SC", "SimSun", serif',
    kai: '"Kaiti SC", "STKaiti", "KaiTi", "FangSong", serif',
};

const READER_FONT_OPTIONS: Array<{ key: ReaderFontKey; label: string }> = [
    { key: 'system', label: '系统' },
    { key: 'serif', label: '宋体' },
    { key: 'kai', label: '楷体' },
];

function isReaderBackgroundId(value: unknown): value is ReaderBackgroundId {
    return value === 'auto' || READER_BACKGROUND_OPTIONS.some((option) => option.id === value);
}

function hexToRgba(hex: string, alpha: number): string {
    const value = hex.replace('#', '');
    if (value.length !== 6) {
        return hex;
    }
    const red = Number.parseInt(value.slice(0, 2), 16);
    const green = Number.parseInt(value.slice(2, 4), 16);
    const blue = Number.parseInt(value.slice(4, 6), 16);
    if ([red, green, blue].some((channel) => Number.isNaN(channel))) {
        return hex;
    }
    return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

function buildReaderBackgroundVars(id: ReaderBackgroundId): Record<string, string> {
    if (id === 'auto') {
        return {};
    }
    const option = READER_BACKGROUND_OPTIONS.find((entry) => entry.id === id);
    if (!option) {
        return {};
    }
    return {
        '--ns-paper': option.paper,
        '--ns-paper-soft': option.soft,
        '--ns-paper-glass': hexToRgba(option.paper, 0.9),
        '--ns-ink': '#1f1e1c',
        '--ns-muted': '#8f8a80',
        '--ns-subtle': '#b8b3a8',
        '--ns-hairline': 'rgba(31, 30, 28, 0.08)',
        '--ns-track': 'rgba(31, 30, 28, 0.1)',
        '--ns-accent': '#4f7899',
        '--ns-accent-soft': 'rgba(79, 120, 153, 0.12)',
        '--ns-button-bg': '#4f7899',
        '--ns-button-text': '#ffffff',
        '--ns-enrich': '#8d6b3f',
        '--ns-enrich-bg': 'rgba(141, 107, 63, 0.075)',
        '--ns-enrich-border': 'rgba(141, 107, 63, 0.14)',
        '--ns-sheet-bg': option.sheet,
        '--ns-thumb-bg': '#ffffff',
        '--ns-thumb-border': 'rgba(31, 30, 28, 0.12)',
        '--ns-shadow': '0 14px 44px rgba(25, 22, 18, 0.18)',
    };
}

function clampPrefNumber(value: unknown, min: number, max: number, fallback: number): number {
    if (typeof value !== 'number' || !Number.isFinite(value)) {
        return fallback;
    }
    return Math.min(max, Math.max(min, value));
}

function loadReaderPrefs(): ReaderPrefs {
    const defaults = { ...DEFAULT_READER_PREFS };
    if (typeof localStorage === 'undefined') {
        return defaults;
    }
    try {
        const raw = JSON.parse(localStorage.getItem(READER_PREFS_KEY) ?? 'null') as Partial<ReaderPrefs> | null;
        if (!raw || typeof raw !== 'object') {
            return defaults;
        }
        return {
            fontSize: clampPrefNumber(raw.fontSize, 14, 30, defaults.fontSize),
            lineHeight: clampPrefNumber(raw.lineHeight, 1.4, 2.6, defaults.lineHeight),
            paragraphGap: clampPrefNumber(raw.paragraphGap, 0.2, 1.6, defaults.paragraphGap),
            pagePadding: clampPrefNumber(raw.pagePadding, 16, 36, defaults.pagePadding),
            firstLineIndent: typeof raw.firstLineIndent === 'boolean' ? raw.firstLineIndent : defaults.firstLineIndent,
            fontFamily: raw.fontFamily === 'serif' || raw.fontFamily === 'kai' ? raw.fontFamily : 'system',
            background: isReaderBackgroundId(raw.background) ? raw.background : defaults.background,
        };
    } catch {
        return defaults;
    }
}

const prefs = reactive<ReaderPrefs>(loadReaderPrefs());

watch(prefs, () => {
    try {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(READER_PREFS_KEY, JSON.stringify(prefs));
        }
    } catch {
        // 本地存储不可用时只影响下次是否记住偏好，不影响阅读
    }
}, { deep: true });

const readerStyle = computed<Record<string, string>>(() => ({
    '--ns-font-size': `${prefs.fontSize}px`,
    '--ns-line-height': String(prefs.lineHeight),
    '--ns-paragraph-gap': `${prefs.paragraphGap}em`,
    '--ns-page-padding': `${prefs.pagePadding}px`,
    '--ns-indent': prefs.firstLineIndent ? '2em' : '0',
    '--ns-font-family': READER_FONT_FAMILIES[prefs.fontFamily],
    ...buildReaderBackgroundVars(prefs.background),
}));

function rangePercent(value: number, min: number, max: number): string {
    const ratio = (value - min) / Math.max(0.0001, max - min);
    return `${Math.round(Math.max(0, Math.min(1, ratio)) * 100)}%`;
}

function resetReaderPrefs(): void {
    Object.assign(prefs, DEFAULT_READER_PREFS);
}

const COLLAPSED_INSERTIONS_KEY = 'novel-spice-reader-collapsed-v1';

function loadCollapsedInsertionIds(): string[] {
    if (typeof localStorage === 'undefined') {
        return [];
    }
    try {
        const raw = JSON.parse(localStorage.getItem(COLLAPSED_INSERTIONS_KEY) ?? '[]');
        return Array.isArray(raw) ? raw.filter((item): item is string => typeof item === 'string') : [];
    } catch {
        return [];
    }
}

const collapsedInsertions = reactive(new Set<string>(loadCollapsedInsertionIds()));

function isInsertionCollapsed(insertionId: string): boolean {
    return collapsedInsertions.has(insertionId);
}

function toggleInsertionCollapsed(insertionId: string): void {
    if (collapsedInsertions.has(insertionId)) {
        collapsedInsertions.delete(insertionId);
    } else {
        collapsedInsertions.add(insertionId);
    }
    try {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(COLLAPSED_INSERTIONS_KEY, JSON.stringify([...collapsedInsertions]));
        }
    } catch {
        // 本地存储不可用时只影响下次是否记住折叠状态
    }
}

const novel = computed(() => props.controller.state.activeNovel);
const chapter = computed(() => {
    const book = novel.value;
    if (!book) {
        return null;
    }
    return book.chapters.find((entry) => entry.id === props.controller.state.activeChapterId)
        ?? book.chapters[0]
        ?? null;
});
const chapterIndex = computed(() => {
    const book = novel.value;
    const current = chapter.value;
    if (!book || !current) {
        return -1;
    }
    return book.chapters.findIndex((entry) => entry.id === current.id);
});
const blocks = computed(() => (chapter.value ? buildDisplayBlocks(chapter.value) : []));
const chapterRawChars = computed(() => chapter.value?.text.length ?? 0);
const rememberedDialog = computed(() => {
    const dialogMemory = props.controller.state.memory?.dialog;
    if (!dialogMemory || dialogMemory.insertionId) {
        return null;
    }
    if (!dialogMemory.instruction.trim() && !dialogMemory.draft.trim()) {
        return null;
    }
    return dialogMemory;
});
const rememberedDialogPreview = computed(() => {
    const dialogMemory = rememberedDialog.value;
    if (!dialogMemory) {
        return '';
    }
    const text = (dialogMemory.draft.trim() || dialogMemory.instruction.trim()).replace(/\s+/g, ' ');
    return text.length > 26 ? `${text.slice(0, 26)}…` : text;
});

const articleRef = ref<HTMLElement | null>(null);
const scrollRef = ref<HTMLElement | null>(null);
const pendingSelection = ref<{ anchor: number; text: string } | null>(null);
const directoryOpen = ref(false);
const addAnchorChoice = ref<{
    chapterId: string;
    snippet: string;
    beforeAnchor: number;
    afterAnchor: number;
} | null>(null);
const settingsOpen = ref(false);
const toolsVisible = ref(false);
const chromeVisible = ref(true);
const scrollRatio = ref(0);

let selectionFrame = 0;
let lastScrollTop = 0;

const readChars = computed(() => {
    const total = chapterRawChars.value;
    if (total <= 0) {
        return 0;
    }
    return Math.max(0, Math.min(total, Math.round(scrollRatio.value * total)));
});

function isChapterEmpty(): boolean {
    return !chapter.value;
}

function openDirectory() {
    chromeVisible.value = true;
    addAnchorChoice.value = null;
    settingsOpen.value = false;
    directoryOpen.value = true;
}

function openReaderSettings() {
    chromeVisible.value = true;
    addAnchorChoice.value = null;
    directoryOpen.value = false;
    settingsOpen.value = true;
}

function toggleTools() {
    toolsVisible.value = !toolsVisible.value;
    if (!toolsVisible.value) {
        pendingSelection.value = null;
        addAnchorChoice.value = null;
    }
}

function jumpToChapter(chapterId: string) {
    directoryOpen.value = false;
    chromeVisible.value = true;
    pendingSelection.value = null;
    addAnchorChoice.value = null;
    if (chapter.value?.id === chapterId) {
        return;
    }
    flushScrollPosition();
    props.controller.selectChapter(chapterId);
}

function goAdjacentChapter(delta: number) {
    flushScrollPosition();
    props.controller.goAdjacentChapter(delta);
}

function handleReadingTap(event: MouseEvent) {
    const target = event.target as HTMLElement | null;
    if (!target) {
        return;
    }
    if (target.closest('button, a, input, select, textarea, .ns-insert-block, .ns-memory-bar')) {
        return;
    }
    const selection = window.getSelection();
    if ((selection && !selection.isCollapsed) || pendingSelection.value) {
        return;
    }
    chromeVisible.value = !chromeVisible.value;
}

function openCharactersFromDirectory() {
    directoryOpen.value = false;
    props.controller.openCharacterManager();
}

function exportFromDirectory() {
    directoryOpen.value = false;
    const book = novel.value;
    if (book) {
        props.controller.exportNovel(book.id);
    }
}

function openGlobalSettingsFromDirectory() {
    directoryOpen.value = false;
    props.controller.openSettings();
}

function openAtAnchor(anchor: number) {
    const current = chapter.value;
    if (!current) {
        return;
    }
    pendingSelection.value = null;
    props.controller.openCreateDialog(current.id, anchor);
}

function openAddPositionChoice(block: { text: string; origStart: number; anchorAfter: number }) {
    const current = chapter.value;
    if (!current) {
        return;
    }
    const singleLine = block.text.replace(/\s+/g, ' ').trim();
    addAnchorChoice.value = {
        chapterId: current.id,
        snippet: singleLine.length > 80 ? `${singleLine.slice(0, 80)}…` : singleLine,
        beforeAnchor: block.origStart,
        afterAnchor: block.anchorAfter,
    };
    pendingSelection.value = null;
}

function cancelAddChoice() {
    addAnchorChoice.value = null;
}

function chooseAddPosition(position: 'above' | 'below') {
    const choice = addAnchorChoice.value;
    const current = chapter.value;
    addAnchorChoice.value = null;
    if (!choice || !current || current.id !== choice.chapterId) {
        return;
    }
    openAtAnchor(position === 'above' ? choice.beforeAnchor : choice.afterAnchor);
}

function openFromSelection() {
    const current = chapter.value;
    const selection = pendingSelection.value;
    if (!current || !selection) {
        return;
    }
    pendingSelection.value = null;
    props.controller.openCreateDialog(current.id, selection.anchor, selection.text);
}

function updateSelection() {
    const current = chapter.value;
    const article = articleRef.value;
    if (!current || !article) {
        return;
    }

    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || selection.rangeCount === 0) {
        return;
    }

    const range = selection.getRangeAt(0);
    if (!article.contains(range.commonAncestorContainer)) {
        return;
    }

    const text = selection.toString().replace(/[ \t]+\n/g, '\n').trim();
    if (!text) {
        return;
    }

    const endNode = range.endContainer;
    const endElement = endNode.nodeType === Node.TEXT_NODE
        ? endNode.parentElement
        : (endNode as Element);
    const holder = endElement?.closest<HTMLElement>('[data-orig-start]');
    if (!holder || !article.contains(holder)) {
        return;
    }

    const blockStart = Number(holder.dataset.origStart ?? '0');
    const prefix = document.createRange();
    prefix.selectNodeContents(holder);
    try {
        prefix.setEnd(endNode, range.endOffset);
    } catch {
        return;
    }

    const anchor = clampAnchor(blockStart + prefix.toString().length, current.text.length);
    const previous = pendingSelection.value;
    if (previous && previous.anchor === anchor && previous.text === text) {
        return;
    }

    pendingSelection.value = { anchor, text };
}

function scheduleSelectionCheck() {
    if (selectionFrame) {
        return;
    }
    selectionFrame = window.requestAnimationFrame(() => {
        selectionFrame = 0;
        updateSelection();
    });
}

let scrollSaveTimer: ReturnType<typeof setTimeout> | null = null;

function readScrollInfo(): { ratio: number; anchor: number | null } {
    const element = scrollRef.value;
    if (!element) {
        return { ratio: 0, anchor: null };
    }
    const max = element.scrollHeight - element.clientHeight;
    const ratio = max > 0 ? element.scrollTop / max : 0;
    if (element.scrollTop <= 2) {
        return { ratio: 0, anchor: null };
    }
    const containerTop = element.getBoundingClientRect().top;
    let anchor: number | null = null;
    const paragraphs = element.querySelectorAll<HTMLElement>('.ns-para[data-orig-start]');
    for (const paragraph of paragraphs) {
        if (paragraph.getBoundingClientRect().bottom > containerTop + 1) {
            const value = Number(paragraph.dataset.origStart);
            anchor = Number.isFinite(value) ? value : null;
            break;
        }
    }
    return {
        ratio: Math.max(0, Math.min(1, ratio)),
        anchor,
    };
}

function flushScrollPosition() {
    if (!scrollSaveTimer) {
        return;
    }
    clearTimeout(scrollSaveTimer);
    scrollSaveTimer = null;
    const info = readScrollInfo();
    props.controller.updateReaderScroll(info.ratio, info.anchor);
}

function handleScroll() {
    const element = scrollRef.value;
    if (element) {
        const max = element.scrollHeight - element.clientHeight;
        scrollRatio.value = max > 0 ? Math.max(0, Math.min(1, element.scrollTop / max)) : 0;
        const top = element.scrollTop;
        if (top > lastScrollTop + 14 && top > 96) {
            chromeVisible.value = false;
        } else if (top < lastScrollTop - 6) {
            chromeVisible.value = true;
        }
        lastScrollTop = top;
    }
    if (scrollSaveTimer) {
        clearTimeout(scrollSaveTimer);
    }
    scrollSaveTimer = setTimeout(() => {
        scrollSaveTimer = null;
        const info = readScrollInfo();
        props.controller.updateReaderScroll(info.ratio, info.anchor);
    }, 250);
}

function restoreScrollPosition() {
    const element = scrollRef.value;
    if (!element) {
        return;
    }
    const ratio = props.controller.state.pendingScrollRatio;
    if (ratio <= 0.001) {
        element.scrollTop = 0;
    } else {
        const anchor = props.controller.state.pendingScrollAnchor;
        let restoredByAnchor = false;
        if (anchor !== null) {
            const candidates = element.querySelectorAll<HTMLElement>('[data-orig-start]');
            for (const candidate of candidates) {
                if (Number(candidate.dataset.origStart) === anchor) {
                    const top = candidate.getBoundingClientRect().top
                        - element.getBoundingClientRect().top
                        + element.scrollTop - 8;
                    element.scrollTop = Math.max(0, top);
                    restoredByAnchor = true;
                    break;
                }
            }
        }
        if (!restoredByAnchor) {
            const max = element.scrollHeight - element.clientHeight;
            element.scrollTop = max > 0 ? Math.max(0, Math.min(1, ratio)) * max : 0;
        }
    }
    const info = readScrollInfo();
    scrollRatio.value = info.ratio;
    chromeVisible.value = true;
    lastScrollTop = element.scrollTop;
}

async function applyRestoredScroll() {
    pendingSelection.value = null;
    await nextTick();
    window.requestAnimationFrame(() => {
        restoreScrollPosition();
    });
}

function closeBook() {
    flushScrollPosition();
    props.controller.closeNovel();
}

watch(
    () => [
        props.controller.state.activeNovel?.id,
        props.controller.state.activeChapterId,
        props.controller.state.scrollRestoreToken,
    ] as const,
    () => {
        if (scrollSaveTimer) {
            clearTimeout(scrollSaveTimer);
            scrollSaveTimer = null;
        }
        directoryOpen.value = false;
        settingsOpen.value = false;
        addAnchorChoice.value = null;
        toolsVisible.value = false;
        chromeVisible.value = true;
        lastScrollTop = 0;
        void applyRestoredScroll();
    },
);

onMounted(() => {
    document.addEventListener('selectionchange', scheduleSelectionCheck);
    void applyRestoredScroll();
});

onBeforeUnmount(() => {
    flushScrollPosition();
    document.removeEventListener('selectionchange', scheduleSelectionCheck);
    if (selectionFrame) {
        window.cancelAnimationFrame(selectionFrame);
    }
});

function selectionPreview(text: string): string {
    const singleLine = text.replace(/\s+/g, ' ').trim();
    return singleLine.length > 24 ? `${singleLine.slice(0, 24)}…` : singleLine;
}
</script>

<template>
  <div class="ns-reader" :style="readerStyle" :data-reader-bg="prefs.background">
    <template v-if="novel && chapter">
      <header class="ns-topbar" :class="{ 'ns-topbar--hidden': !chromeVisible }">
        <button class="ns-topbar-btn ns-back-btn" aria-label="返回书架" @click="closeBook">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M15 4.5 7.5 12 15 19.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
        <span class="ns-book-name" :title="novel.title">{{ novel.title }}</span>
        <div class="ns-topbar-actions">
          <button class="ns-topbar-btn ns-topbar-text-btn" @click="openDirectory">目录</button>
          <button class="ns-topbar-btn ns-aa-btn" aria-label="字体与间距设置" @click="openReaderSettings">Aa</button>
          <button
            class="ns-topbar-btn ns-topbar-text-btn"
            :class="{ 'is-active': toolsVisible }"
            aria-label="切换加料工具"
            @click="toggleTools"
          >
            加料
          </button>
        </div>
      </header>

      <div ref="scrollRef" class="ns-reader-scroll" @scroll.passive="handleScroll" @click="handleReadingTap">
        <article ref="articleRef" class="ns-article">
          <div v-if="rememberedDialog" class="ns-memory-bar">
            <button class="ns-memory-main" @click="controller.resumeRememberedDialog()">
              <span class="ns-memory-tag">上次加料</span>
              <span class="ns-memory-preview">{{ rememberedDialogPreview }}</span>
            </button>
            <button
              class="ns-memory-clear"
              aria-label="清除上次加料记忆"
              @click="controller.clearRememberedDialog()"
            >
              ✕
            </button>
          </div>

          <div class="ns-chapter-head">
            <p class="ns-chapter-kicker">{{ chapter.title }}</p>
            <p v-if="toolsVisible" class="ns-chapter-tools-meta">
              第 {{ chapterIndex + 1 }} / {{ novel.chapters.length }} 章 ·
              {{ chapterRawChars }} 字 · 加料 {{ chapter.insertions.length }} 处
            </p>
          </div>

          <div v-if="toolsVisible" class="ns-tools-hint">
            <span>点段落右侧的「＋」可选择加到这段文字的上方或下方；长按或拖选文字可对选中处加料。点已有加料块可再次编辑。</span>
            <button class="ns-start-add-btn" @click="openAtAnchor(0)">开头加料</button>
          </div>

          <template v-for="block in blocks" :key="block.key">
            <div v-if="block.kind === 'text'" class="ns-block-text">
              <p
                class="ns-para"
                :class="{ 'ns-para--continuation': block.continuation }"
                :data-orig-start="block.origStart"
              >{{ block.text }}</p>
              <button
                v-show="toolsVisible"
                class="ns-inline-plus"
                title="选择加料位置"
                aria-label="选择加料位置"
                @click="openAddPositionChoice(block)"
              >＋加料</button>
            </div>

            <div
              v-else
              class="ns-insert-block"
              :class="{ 'ns-insert-block--collapsed': isInsertionCollapsed(block.insertion.id) }"
              role="button"
              tabindex="0"
              @click="controller.openEditDialog(block.insertion.id)"
              @keydown.enter="controller.openEditDialog(block.insertion.id)"
            >
              <button
                class="ns-insert-toggle"
                :class="{ 'is-collapsed': isInsertionCollapsed(block.insertion.id) }"
                :aria-expanded="!isInsertionCollapsed(block.insertion.id)"
                :aria-label="isInsertionCollapsed(block.insertion.id) ? '展开加料内容' : '折叠加料内容'"
                @click.stop="toggleInsertionCollapsed(block.insertion.id)"
                @keydown.enter.stop
              >
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
              <div class="ns-insert-meta">
                <span class="ns-insert-tag">✦ 加料</span>
                <span v-if="isInsertionCollapsed(block.insertion.id)" class="ns-insert-fold-hint">已折叠</span>
                <span class="ns-insert-edit">轻点编辑</span>
              </div>
              <p v-show="!isInsertionCollapsed(block.insertion.id)" class="ns-insert-content">{{ block.insertion.content }}</p>
            </div>
          </template>

          <div class="ns-chapter-end">
            <div class="ns-end-mark">
              <span></span>
              <em>本章完</em>
              <span></span>
            </div>
            <div class="ns-end-actions">
              <button
                class="ns-end-btn"
                :disabled="chapterIndex <= 0"
                @click="goAdjacentChapter(-1)"
              >
                ‹ 上一章
              </button>
              <button
                class="ns-end-btn ns-end-btn--primary"
                :disabled="chapterIndex >= novel.chapters.length - 1"
                @click="goAdjacentChapter(1)"
              >
                下一章 ›
              </button>
            </div>
          </div>
        </article>
      </div>

      <div class="ns-reading-progress" aria-hidden="true">{{ readChars }} / {{ chapterRawChars }}</div>

      <div v-if="pendingSelection" class="ns-selection-bar">
        <button class="ns-selection-main" @click="openFromSelection">
          <span class="ns-selection-label">对所选文字加料</span>
          <span class="ns-selection-preview">{{ selectionPreview(pendingSelection.text) }}</span>
        </button>
        <button class="ns-selection-close" aria-label="取消选择" @click="pendingSelection = null">✕</button>
      </div>

      <Transition name="ns-sheet">
        <div v-if="directoryOpen" class="ns-sheet-backdrop" @click.self="directoryOpen = false">
          <section class="ns-sheet ns-directory-sheet" role="dialog" aria-label="目录">
            <header class="ns-sheet-head">
              <div>
                <h3>目录</h3>
                <p class="ns-sheet-sub">{{ novel.title }} · 共 {{ novel.chapters.length }} 章</p>
              </div>
              <button class="ns-sheet-close" aria-label="关闭目录" @click="directoryOpen = false">✕</button>
            </header>
            <div class="ns-directory-quick">
              <button class="ns-quick-btn" @click="openCharactersFromDirectory">
                角色{{ novel.characters.length > 0 ? ` (${novel.characters.length})` : '' }}
              </button>
              <button class="ns-quick-btn" @click="exportFromDirectory">导出 TXT</button>
              <button class="ns-quick-btn" @click="openGlobalSettingsFromDirectory">更多设置</button>
            </div>
            <div class="ns-directory-list">
              <button
                v-for="(entry, index) in novel.chapters"
                :key="entry.id"
                class="ns-dir-item"
                :class="{ 'is-current': entry.id === chapter.id }"
                @click="jumpToChapter(entry.id)"
              >
                <span class="ns-dir-index">{{ index + 1 }}</span>
                <span class="ns-dir-title">{{ entry.title }}</span>
                <span v-if="entry.id === chapter.id" class="ns-dir-current">在读</span>
              </button>
            </div>
          </section>
        </div>
      </Transition>

      <Transition name="ns-sheet">
        <div v-if="settingsOpen" class="ns-sheet-backdrop" @click.self="settingsOpen = false">
          <section class="ns-sheet ns-reader-settings" role="dialog" aria-label="阅读设置">
            <header class="ns-sheet-head">
              <div>
                <h3>阅读设置</h3>
                <p class="ns-sheet-sub">背景、字号与间距</p>
              </div>
              <button class="ns-sheet-close" aria-label="关闭阅读设置" @click="settingsOpen = false">✕</button>
            </header>

            <div class="ns-settings-body">
              <div class="ns-setting-block ns-bg-block">
                <div class="ns-setting-label">
                  <span>背景</span>
                  <button
                    class="ns-auto-bg-btn"
                    :class="{ 'is-active': prefs.background === 'auto' }"
                    :aria-pressed="prefs.background === 'auto'"
                    @click="prefs.background = 'auto'"
                  >
                    跟随日夜
                  </button>
                </div>
                <div class="ns-bg-grid" role="group" aria-label="背景颜色">
                  <button
                    v-for="option in READER_BACKGROUND_OPTIONS"
                    :key="option.id"
                    class="ns-bg-option"
                    :class="{ 'is-active': prefs.background === option.id }"
                    :aria-pressed="prefs.background === option.id"
                    :aria-label="`背景：${option.label}`"
                    @click="prefs.background = option.id"
                  >
                    <span class="ns-bg-swatch" :style="{ background: option.swatch }" aria-hidden="true"></span>
                    <span class="ns-bg-label">{{ option.label }}</span>
                  </button>
                </div>
              </div>

              <div class="ns-setting-block">
                <div class="ns-setting-label">
                  <span>字号</span>
                  <span class="ns-setting-value">{{ prefs.fontSize }} px</span>
                </div>
                <div class="ns-slider-row">
                  <span class="ns-slider-end ns-slider-end--small">A</span>
                  <input
                    v-model.number="prefs.fontSize"
                    class="ns-range"
                    type="range"
                    min="14"
                    max="30"
                    step="1"
                    aria-label="字号"
                    :style="{ '--ns-range-progress': rangePercent(prefs.fontSize, 14, 30) }"
                  >
                  <span class="ns-slider-end ns-slider-end--large">A</span>
                </div>
              </div>

              <div class="ns-setting-block">
                <div class="ns-setting-label">
                  <span>行距</span>
                  <span class="ns-setting-value">{{ prefs.lineHeight.toFixed(2) }}</span>
                </div>
                <div class="ns-slider-row">
                  <span class="ns-slider-end">紧</span>
                  <input
                    v-model.number="prefs.lineHeight"
                    class="ns-range"
                    type="range"
                    min="1.4"
                    max="2.6"
                    step="0.05"
                    aria-label="行距"
                    :style="{ '--ns-range-progress': rangePercent(prefs.lineHeight, 1.4, 2.6) }"
                  >
                  <span class="ns-slider-end">松</span>
                </div>
              </div>

              <div class="ns-setting-block">
                <div class="ns-setting-label">
                  <span>段距</span>
                  <span class="ns-setting-value">{{ prefs.paragraphGap.toFixed(1) }} em</span>
                </div>
                <div class="ns-slider-row">
                  <span class="ns-slider-end">窄</span>
                  <input
                    v-model.number="prefs.paragraphGap"
                    class="ns-range"
                    type="range"
                    min="0.2"
                    max="1.6"
                    step="0.1"
                    aria-label="段落间距"
                    :style="{ '--ns-range-progress': rangePercent(prefs.paragraphGap, 0.2, 1.6) }"
                  >
                  <span class="ns-slider-end">宽</span>
                </div>
              </div>

              <div class="ns-setting-block">
                <div class="ns-setting-label">
                  <span>左右边距</span>
                  <span class="ns-setting-value">{{ prefs.pagePadding }} px</span>
                </div>
                <div class="ns-slider-row">
                  <span class="ns-slider-end">窄</span>
                  <input
                    v-model.number="prefs.pagePadding"
                    class="ns-range"
                    type="range"
                    min="16"
                    max="36"
                    step="2"
                    aria-label="左右边距"
                    :style="{ '--ns-range-progress': rangePercent(prefs.pagePadding, 16, 36) }"
                  >
                  <span class="ns-slider-end">宽</span>
                </div>
              </div>

              <div class="ns-setting-row">
                <span class="ns-setting-name">字体</span>
                <div class="ns-segment">
                  <button
                    v-for="option in READER_FONT_OPTIONS"
                    :key="option.key"
                    class="ns-segment-btn"
                    :class="{ 'is-active': prefs.fontFamily === option.key }"
                    @click="prefs.fontFamily = option.key"
                  >
                    {{ option.label }}
                  </button>
                </div>
              </div>

              <div class="ns-setting-row">
                <span class="ns-setting-name">首行缩进</span>
                <button
                  class="ns-switch"
                  :class="{ 'is-on': prefs.firstLineIndent }"
                  role="switch"
                  :aria-checked="prefs.firstLineIndent"
                  aria-label="首行缩进"
                  @click="prefs.firstLineIndent = !prefs.firstLineIndent"
                >
                  <span class="ns-switch-thumb"></span>
                </button>
              </div>
            </div>

            <footer class="ns-settings-foot">
              <button class="ns-reset-btn" @click="resetReaderPrefs">恢复默认</button>
              <button class="ns-done-btn" @click="settingsOpen = false">完成</button>
            </footer>
          </section>
        </div>
      </Transition>

      <Transition name="ns-sheet">
        <div v-if="addAnchorChoice" class="ns-sheet-backdrop" @click.self="cancelAddChoice">
          <section class="ns-sheet ns-add-choice" role="dialog" aria-label="选择加料位置">
            <header class="ns-sheet-head">
              <div>
                <h3>在哪里加料？</h3>
                <p class="ns-sheet-sub">选择插入到这段文字的上方还是下方</p>
              </div>
              <button class="ns-sheet-close" aria-label="关闭位置选择" @click="cancelAddChoice">✕</button>
            </header>
            <div class="ns-add-choice-body">
              <p class="ns-add-choice-quote">{{ addAnchorChoice.snippet }}</p>
              <button class="ns-add-choice-btn" @click="chooseAddPosition('above')">
                <span class="ns-add-choice-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18">
                    <path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
                <span class="ns-add-choice-copy">
                  <span class="ns-add-choice-title">在文本上方加料</span>
                  <span class="ns-add-choice-desc">插入到这段文字的上面</span>
                </span>
              </button>
              <button class="ns-add-choice-btn" @click="chooseAddPosition('below')">
                <span class="ns-add-choice-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18">
                    <path d="M12 5v14M6 13l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
                <span class="ns-add-choice-copy">
                  <span class="ns-add-choice-title">在文本下方加料</span>
                  <span class="ns-add-choice-desc">插入到这段文字的下面</span>
                </span>
              </button>
            </div>
          </section>
        </div>
      </Transition>
    </template>

    <div v-else-if="isChapterEmpty()" class="ns-reader-missing">
      <p>这本小说还没有章节内容。</p>
      <button class="ns-missing-btn" @click="controller.closeNovel()">返回书架</button>
    </div>
  </div>
</template>

<style scoped>
.ns-reader::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 30px;
  z-index: 12;
  pointer-events: none;
  background: linear-gradient(to bottom, transparent, var(--ns-paper) 100%);
}

.ns-reader {
  --ns-paper: #f6f5f2;
  --ns-paper-soft: #eeece6;
  --ns-paper-glass: rgba(246, 245, 242, 0.9);
  --ns-ink: #1f1e1c;
  --ns-muted: #8f8a80;
  --ns-subtle: #b8b3a8;
  --ns-hairline: rgba(31, 30, 28, 0.08);
  --ns-track: rgba(31, 30, 28, 0.1);
  --ns-accent: #4f7899;
  --ns-accent-soft: rgba(79, 120, 153, 0.12);
  --ns-button-bg: #4f7899;
  --ns-button-text: #ffffff;
  --ns-enrich: #8d6b3f;
  --ns-enrich-bg: rgba(141, 107, 63, 0.075);
  --ns-enrich-border: rgba(141, 107, 63, 0.14);
  --ns-sheet-bg: #fbfaf7;
  --ns-thumb-bg: #ffffff;
  --ns-thumb-border: rgba(31, 30, 28, 0.12);
  --ns-shadow: 0 14px 44px rgba(25, 22, 18, 0.18);
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  background: var(--ns-paper);
  color: var(--ns-ink);
  font-family: var(--ttce-font-sans);
  -webkit-tap-highlight-color: transparent;
}

:global(.ttce-theme-root[data-ttce-appearance='night'] .ns-reader) {
  --ns-paper: #181817;
  --ns-paper-soft: #24231f;
  --ns-paper-glass: rgba(24, 24, 23, 0.9);
  --ns-ink: #d9d5cc;
  --ns-muted: #8d877d;
  --ns-subtle: #625d55;
  --ns-hairline: rgba(255, 255, 255, 0.08);
  --ns-track: rgba(255, 255, 255, 0.12);
  --ns-accent: #8cb2d1;
  --ns-accent-soft: rgba(140, 178, 209, 0.14);
  --ns-button-bg: #6e96b8;
  --ns-button-text: #0e161d;
  --ns-enrich: #c6a469;
  --ns-enrich-bg: rgba(198, 164, 105, 0.1);
  --ns-enrich-border: rgba(198, 164, 105, 0.17);
  --ns-sheet-bg: #20201f;
  --ns-thumb-bg: #e8e4db;
  --ns-thumb-border: rgba(0, 0, 0, 0.25);
  --ns-shadow: 0 18px 50px rgba(0, 0, 0, 0.5);
}

.ns-topbar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 25;
  display: flex;
  align-items: center;
  gap: 2px;
  height: 56px;
  padding: 4px 8px;
  box-sizing: border-box;
  background: var(--ns-paper-glass);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  box-shadow: 0 1px 0 var(--ns-hairline);
  font-family: var(--ttce-font-sans);
  user-select: none;
  -webkit-user-select: none;
  transition: transform 0.24s ease, opacity 0.2s ease;
}

.ns-topbar--hidden {
  transform: translateY(-112%);
  opacity: 0;
  pointer-events: none;
}

.ns-topbar-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 48px;
  height: 48px;
  padding: 0 8px;
  border: none;
  border-radius: 14px;
  background: transparent;
  color: var(--ns-ink);
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;
  touch-action: manipulation;
}

.ns-topbar-btn:active {
  background: var(--ns-paper-soft);
}

.ns-back-btn {
  flex-shrink: 0;
  padding: 0;
}

.ns-book-name {
  flex: 1;
  min-width: 0;
  margin-left: 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  color: var(--ns-muted);
}

.ns-topbar-actions {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  margin-left: auto;
}

.ns-aa-btn {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.03em;
}

.ns-topbar-text-btn.is-active {
  background: var(--ns-accent-soft);
  color: var(--ns-accent);
}

.ns-reader-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  background: var(--ns-paper);
}

.ns-article {
  box-sizing: border-box;
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  padding: 88px var(--ns-page-padding, 22px) calc(76px + var(--ttce-safe-inset-bottom, 0px));
  color: var(--ns-ink);
  font-family: var(--ns-font-family);
}

.ns-memory-bar {
  display: flex;
  align-items: center;
  gap: 4px;
  max-width: 100%;
  margin: 0 0 22px;
  padding: 4px 4px 4px 12px;
  border-radius: 12px;
  background: var(--ns-paper-soft);
  font-family: var(--ttce-font-sans);
  user-select: none;
  -webkit-user-select: none;
}

.ns-memory-main {
  flex: 1;
  min-width: 0;
  min-height: 48px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 2px;
  border: none;
  background: transparent;
  color: var(--ns-ink);
  text-align: left;
  cursor: pointer;
}

.ns-memory-tag {
  flex-shrink: 0;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--ns-accent-soft);
  color: var(--ns-accent);
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
}

.ns-memory-preview {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  color: var(--ns-muted);
}

.ns-memory-clear {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: var(--ns-muted);
  font-size: 12px;
  cursor: pointer;
}

.ns-chapter-kicker {
  margin: 0 0 26px;
  font-family: var(--ttce-font-sans);
  font-size: 13px;
  line-height: 1.5;
  letter-spacing: 0.02em;
  color: var(--ns-muted);
}

.ns-chapter-tools-meta {
  margin: 6px 0 0;
  font-family: var(--ttce-font-sans);
  font-size: 12px;
  line-height: 1.5;
  color: var(--ns-muted);
}

.ns-tools-hint {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 22px;
  padding: 10px 12px;
  border-radius: 12px;
  background: var(--ns-accent-soft);
  color: var(--ns-ink);
  font-family: var(--ttce-font-sans);
  font-size: 12px;
  line-height: 1.6;
  user-select: none;
  -webkit-user-select: none;
}

.ns-tools-hint > span {
  flex: 1;
  min-width: 0;
}

.ns-start-add-btn {
  flex-shrink: 0;
  min-height: 48px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid var(--ns-hairline);
  background: var(--ns-paper);
  color: var(--ns-accent);
  font-size: 12px;
  white-space: nowrap;
  cursor: pointer;
}

.ns-block-text {
  display: flex;
  align-items: flex-start;
  margin-bottom: var(--ns-paragraph-gap);
}

.ns-para {
  flex: 1;
  min-width: 0;
  margin: 0;
  color: var(--ns-ink);
  font-family: var(--ns-font-family);
  font-size: var(--ns-font-size);
  line-height: var(--ns-line-height);
  letter-spacing: 0.015em;
  text-align: justify;
  text-indent: var(--ns-indent);
  white-space: pre-wrap;
  word-break: break-word;
  user-select: text;
  -webkit-user-select: text;
}

.ns-para--continuation {
  text-indent: 0;
}

.ns-inline-plus {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  margin: -9px 0 0;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: transparent;
  font-size: 0;
  cursor: pointer;
  touch-action: manipulation;
}

.ns-inline-plus::before,
.ns-inline-plus::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  border-radius: 2px;
  background: var(--ns-subtle);
  transform: translate(-50%, -50%);
  transition: background 0.15s ease;
}

.ns-inline-plus::before {
  width: 14px;
  height: 1.5px;
}

.ns-inline-plus::after {
  width: 1.5px;
  height: 14px;
}

.ns-inline-plus:active::before,
.ns-inline-plus:active::after {
  background: var(--ns-accent);
}

.ns-insert-block {
  position: relative;
  margin: 4px 0 calc(var(--ns-paragraph-gap) + 4px);
  padding: 12px 14px 14px 18px;
  border-radius: 12px;
  border: 1px solid var(--ns-enrich-border);
  background: var(--ns-enrich-bg);
  cursor: pointer;
  outline: none;
}

.ns-insert-block::before {
  content: '';
  position: absolute;
  left: 0;
  top: 14px;
  bottom: 14px;
  width: 3px;
  border-radius: 2px;
  background: var(--ns-enrich);
  opacity: 0.65;
}

.ns-insert-block:focus-visible {
  outline: 2px solid var(--ns-accent);
  outline-offset: 2px;
}

.ns-insert-toggle {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--ns-enrich);
  opacity: 0.85;
  cursor: pointer;
  touch-action: manipulation;
}

.ns-insert-toggle svg {
  transform: rotate(180deg);
  transition: transform 0.18s ease;
}

.ns-insert-toggle.is-collapsed svg {
  transform: rotate(0deg);
}

.ns-insert-toggle:active {
  background: var(--ns-chip-hover, rgba(141, 107, 63, 0.1));
}

.ns-insert-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 16px;
  margin-bottom: 6px;
  padding-left: 28px;
  font-family: var(--ttce-font-sans);
  user-select: none;
  -webkit-user-select: none;
}

.ns-insert-fold-hint {
  font-size: 10.5px;
  color: var(--ns-muted);
  opacity: 0.8;
}

.ns-insert-block--collapsed {
  min-height: 56px;
  padding-top: 12px;
  padding-bottom: 12px;
}

.ns-insert-block--collapsed .ns-insert-meta {
  margin-bottom: 0;
}

.ns-insert-tag {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--ns-enrich);
}

.ns-insert-edit {
  margin-left: auto;
  font-size: 10.5px;
  color: var(--ns-muted);
  opacity: 0.75;
}

.ns-insert-content {
  margin: 0;
  color: var(--ns-ink);
  font-family: var(--ns-font-family);
  font-size: var(--ns-font-size);
  line-height: var(--ns-line-height);
  letter-spacing: 0.015em;
  text-align: justify;
  text-indent: var(--ns-indent);
  white-space: pre-wrap;
  word-break: break-word;
  user-select: text;
  -webkit-user-select: text;
}

.ns-chapter-end {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  padding: 48px 0 24px;
  font-family: var(--ttce-font-sans);
  user-select: none;
  -webkit-user-select: none;
}

.ns-end-mark {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--ns-muted);
  font-size: 12px;
  letter-spacing: 0.22em;
}

.ns-end-mark em {
  font-style: normal;
}

.ns-end-mark span {
  width: 28px;
  height: 1px;
  background: var(--ns-hairline);
}

.ns-end-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
}

.ns-end-btn {
  min-width: 116px;
  min-height: 48px;
  padding: 0 22px;
  border-radius: 999px;
  border: 1px solid var(--ns-hairline);
  background: transparent;
  color: var(--ns-ink);
  font-family: inherit;
  font-size: 14px;
  cursor: pointer;
}

.ns-end-btn--primary {
  border-color: transparent;
  background: var(--ns-accent-soft);
  color: var(--ns-accent);
}

.ns-end-btn:disabled {
  opacity: 0.35;
  cursor: default;
}

.ns-reading-progress {
  position: absolute;
  right: calc(var(--ns-page-padding, 22px) + 2px);
  bottom: calc(8px + var(--ttce-safe-inset-bottom, 0px));
  z-index: 15;
  padding: 3px 8px;
  border-radius: 999px;
  background: var(--ns-paper-glass);
  color: var(--ns-muted);
  font-family: var(--ttce-font-sans);
  font-size: 10.5px;
  line-height: 1.4;
  letter-spacing: 0.03em;
  font-variant-numeric: tabular-nums;
  pointer-events: none;
  user-select: none;
  -webkit-user-select: none;
}

.ns-selection-bar {
  position: absolute;
  left: 50%;
  bottom: calc(16px + var(--ttce-safe-inset-bottom, 0px));
  z-index: 30;
  display: flex;
  align-items: center;
  gap: 2px;
  max-width: calc(100% - 24px);
  padding: 4px 4px 4px 16px;
  border-radius: 999px;
  background: #2d2d2c;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 12px 34px rgba(0, 0, 0, 0.28);
  transform: translateX(-50%);
  font-family: var(--ttce-font-sans);
}

.ns-selection-main {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
  min-height: 48px;
  padding: 8px 8px 8px 0;
  border: none;
  background: transparent;
  color: #ffffff;
  cursor: pointer;
  text-align: left;
}

.ns-selection-label {
  flex-shrink: 0;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  color: #ffffff;
}

.ns-selection-preview {
  max-width: 170px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.55);
}

.ns-selection-close {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  font-size: 13px;
  cursor: pointer;
}

.ns-sheet-backdrop {
  position: absolute;
  inset: 0;
  z-index: 40;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  background: rgba(20, 18, 15, 0.34);
  font-family: var(--ttce-font-sans);
}

.ns-sheet {
  position: relative;
  width: min(100%, 620px);
  max-height: 86%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 24px 24px 0 0;
  background: var(--ns-sheet-bg);
  color: var(--ns-ink);
  box-shadow: var(--ns-shadow);
}

.ns-sheet::before {
  content: '';
  display: block;
  flex-shrink: 0;
  width: 36px;
  height: 4px;
  margin: 8px auto 0;
  border-radius: 999px;
  background: var(--ns-hairline);
}

.ns-sheet-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 20px 12px;
  flex-shrink: 0;
}

.ns-sheet-head h3 {
  margin: 0;
  font-size: 17px;
  font-weight: 650;
  line-height: 1.4;
  letter-spacing: 0.01em;
  color: var(--ns-ink);
}

.ns-sheet-sub {
  margin: 4px 0 0;
  font-size: 12px;
  line-height: 1.35;
  color: var(--ns-muted);
}

.ns-sheet-close {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  margin-top: -4px;
  border: none;
  border-radius: 50%;
  background: var(--ns-paper-soft);
  color: var(--ns-muted);
  font-size: 13px;
  cursor: pointer;
}

.ns-directory-sheet {
  max-height: 78%;
}

.ns-directory-quick {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0 20px 12px;
  flex-shrink: 0;
}

.ns-quick-btn {
  flex: 1;
  min-width: 92px;
  min-height: 48px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid var(--ns-hairline);
  background: transparent;
  color: var(--ns-ink);
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;
}

.ns-directory-list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 0 8px calc(14px + var(--ttce-safe-inset-bottom, 0px));
}

.ns-dir-item {
  width: 100%;
  min-height: 48px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: var(--ns-ink);
  font-family: inherit;
  font-size: 14px;
  text-align: left;
  cursor: pointer;
}

.ns-dir-item.is-current {
  background: var(--ns-accent-soft);
  color: var(--ns-accent);
}

.ns-dir-index {
  flex-shrink: 0;
  min-width: 24px;
  font-size: 12px;
  color: var(--ns-muted);
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.ns-dir-title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ns-dir-current {
  flex-shrink: 0;
  font-size: 11px;
  color: var(--ns-accent);
}

.ns-reader-settings {
  max-height: 88%;
}

.ns-add-choice {
  max-height: 78%;
}

.ns-add-choice-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 2px 20px calc(18px + var(--ttce-safe-inset-bottom, 0px));
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.ns-add-choice-quote {
  margin: 0 0 2px;
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--ns-paper-soft);
  color: var(--ns-ink);
  font-family: var(--ns-font-family);
  font-size: 13px;
  line-height: 1.65;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
}

.ns-add-choice-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: 60px;
  padding: 10px 14px;
  border: 1px solid var(--ns-hairline);
  border-radius: 16px;
  background: transparent;
  color: var(--ns-ink);
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  touch-action: manipulation;
}

.ns-add-choice-btn:active {
  background: var(--ns-paper-soft);
}

.ns-add-choice-icon {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--ns-accent-soft);
  color: var(--ns-accent);
}

.ns-add-choice-copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.ns-add-choice-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--ns-ink);
}

.ns-add-choice-desc {
  font-size: 11.5px;
  color: var(--ns-muted);
}

.ns-settings-body {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 4px 20px 8px;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.ns-setting-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ns-setting-label {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  font-size: 13px;
  color: var(--ns-ink);
}

.ns-bg-block .ns-setting-label {
  align-items: center;
}

.ns-auto-bg-btn {
  min-height: 48px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid var(--ns-hairline);
  background: transparent;
  color: var(--ns-muted);
  font-family: inherit;
  font-size: 12px;
  cursor: pointer;
  touch-action: manipulation;
}

.ns-auto-bg-btn.is-active {
  border-color: transparent;
  background: var(--ns-accent-soft);
  color: var(--ns-accent);
  font-weight: 600;
}

.ns-bg-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}

.ns-bg-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 72px;
  padding: 8px 4px;
  border: none;
  border-radius: 14px;
  background: transparent;
  color: var(--ns-muted);
  font-family: inherit;
  font-size: 12px;
  cursor: pointer;
  touch-action: manipulation;
}

.ns-bg-swatch {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid rgba(31, 30, 28, 0.14);
  box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.35);
  box-sizing: border-box;
  transition: box-shadow 0.15s ease;
}

.ns-bg-option.is-active {
  color: var(--ns-accent);
  font-weight: 600;
}

.ns-bg-option.is-active .ns-bg-swatch {
  box-shadow: 0 0 0 2px var(--ns-sheet-bg), 0 0 0 4px var(--ns-accent);
}

.ns-setting-value {
  font-size: 12px;
  color: var(--ns-muted);
  font-variant-numeric: tabular-nums;
}

.ns-slider-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.ns-slider-end {
  flex-shrink: 0;
  font-size: 12px;
  color: var(--ns-muted);
}

.ns-slider-end--small {
  font-size: 13px;
}

.ns-slider-end--large {
  font-size: 18px;
}

.ns-range {
  --ns-range-progress: 50%;
  flex: 1;
  width: 100%;
  height: 48px;
  margin: 0;
  padding: 0;
  border: none;
  background: transparent;
  -webkit-appearance: none;
  appearance: none;
  cursor: pointer;
}

.ns-range::-webkit-slider-runnable-track {
  width: 100%;
  height: 4px;
  border-radius: 999px;
  background: linear-gradient(
    to right,
    var(--ns-accent) 0,
    var(--ns-accent) var(--ns-range-progress),
    var(--ns-track) var(--ns-range-progress),
    var(--ns-track) 100%
  );
}

.ns-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 26px;
  height: 26px;
  margin-top: -11px;
  border-radius: 50%;
  border: 1px solid var(--ns-thumb-border);
  background: var(--ns-thumb-bg);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.16);
}

.ns-range::-moz-range-track {
  height: 4px;
  border-radius: 999px;
  background: var(--ns-track);
}

.ns-range::-moz-range-progress {
  height: 4px;
  border-radius: 999px;
  background: var(--ns-accent);
}

.ns-range::-moz-range-thumb {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 1px solid var(--ns-thumb-border);
  background: var(--ns-thumb-bg);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.16);
}

.ns-setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 48px;
}

.ns-setting-name {
  flex-shrink: 0;
  font-size: 13px;
  color: var(--ns-ink);
}

.ns-segment {
  display: flex;
  gap: 4px;
  padding: 4px;
  border-radius: 999px;
  background: var(--ns-paper-soft);
}

.ns-segment-btn {
  min-width: 64px;
  min-height: 48px;
  padding: 0 14px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: var(--ns-muted);
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;
}

.ns-segment-btn.is-active {
  background: var(--ns-paper);
  color: var(--ns-accent);
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.08);
}

.ns-switch {
  position: relative;
  flex-shrink: 0;
  width: 56px;
  height: 48px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
}

.ns-switch::before {
  content: '';
  position: absolute;
  left: 2px;
  right: 2px;
  top: 8px;
  bottom: 8px;
  border-radius: 999px;
  background: var(--ns-track);
  transition: background 0.2s ease;
}

.ns-switch-thumb {
  position: absolute;
  top: 11px;
  left: 5px;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--ns-thumb-bg);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.18);
  transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.ns-switch.is-on::before {
  background: var(--ns-accent);
}

.ns-switch.is-on .ns-switch-thumb {
  transform: translateX(24px);
}

.ns-settings-foot {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 20px calc(12px + var(--ttce-safe-inset-bottom, 0px));
  border-top: 1px solid var(--ns-hairline);
}

.ns-reset-btn {
  min-height: 48px;
  padding: 0 8px;
  border: none;
  background: transparent;
  color: var(--ns-muted);
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;
}

.ns-done-btn {
  min-width: 104px;
  min-height: 48px;
  padding: 0 22px;
  border: none;
  border-radius: 999px;
  background: var(--ns-button-bg);
  color: var(--ns-button-text);
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.ns-sheet-enter-active,
.ns-sheet-leave-active {
  transition: opacity 0.2s ease;
}

.ns-sheet-enter-from,
.ns-sheet-leave-to {
  opacity: 0;
}

.ns-sheet-enter-active .ns-sheet,
.ns-sheet-leave-active .ns-sheet {
  transition: transform 0.24s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.ns-sheet-enter-from .ns-sheet,
.ns-sheet-leave-to .ns-sheet {
  transform: translateY(30px);
}

.ns-reader-missing {
  margin: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: var(--ns-muted);
  font-size: 14px;
}

.ns-missing-btn {
  min-height: 48px;
  padding: 0 20px;
  border-radius: 999px;
  border: 1px solid var(--ns-hairline);
  background: transparent;
  color: var(--ns-ink);
  font-family: inherit;
  font-size: 14px;
  cursor: pointer;
}

@media (max-width: 380px) {
  .ns-book-name {
    display: none;
  }

  .ns-aa-btn,
  .ns-topbar-text-btn {
    padding: 0 6px;
  }

  .ns-end-actions {
    flex-direction: column;
    width: 100%;
  }

  .ns-end-btn {
    width: 100%;
  }
}
</style>
