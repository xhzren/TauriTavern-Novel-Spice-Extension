<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import type { NovelSpiceFeatureController } from '../controller';
import { buildDisplayBlocks, clampAnchor, getMergedChapterText } from '../model';

const props = defineProps<{ controller: NovelSpiceFeatureController }>();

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
const chapterWordCount = computed(() => (chapter.value ? getMergedChapterText(chapter.value).length : 0));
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

let selectionFrame = 0;

function isChapterEmpty(): boolean {
    return !chapter.value;
}

function onChapterSelect(event: Event) {
    const select = event.target as HTMLSelectElement;
    props.controller.selectChapter(select.value);
    pendingSelection.value = null;
}

function openAtAnchor(anchor: number) {
    const current = chapter.value;
    if (!current) {
        return;
    }
    pendingSelection.value = null;
    props.controller.openCreateDialog(current.id, anchor);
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
        return;
    }
    const anchor = props.controller.state.pendingScrollAnchor;
    if (anchor !== null) {
        const candidates = element.querySelectorAll<HTMLElement>('[data-orig-start]');
        for (const candidate of candidates) {
            if (Number(candidate.dataset.origStart) === anchor) {
                const top = candidate.getBoundingClientRect().top
                    - element.getBoundingClientRect().top
                    + element.scrollTop - 8;
                element.scrollTop = Math.max(0, top);
                return;
            }
        }
    }
    const max = element.scrollHeight - element.clientHeight;
    element.scrollTop = max > 0 ? Math.max(0, Math.min(1, ratio)) * max : 0;
}

async function applyRestoredScroll() {
    pendingSelection.value = null;
    await nextTick();
    window.requestAnimationFrame(restoreScrollPosition);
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

function formatTime(timestamp: number): string {
    const date = new Date(timestamp);
    const pad = (value: number) => String(value).padStart(2, '0');
    return `${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function selectionPreview(text: string): string {
    const singleLine = text.replace(/\s+/g, ' ').trim();
    return singleLine.length > 24 ? `${singleLine.slice(0, 24)}…` : singleLine;
}
</script>

<template>
  <div class="ns-reader">
    <template v-if="novel && chapter">
      <header class="ns-reader-head">
        <div class="ns-reader-top">
          <button class="ns-btn ns-btn--small" @click="closeBook">← 书架</button>
          <div class="ns-reader-book" :title="novel.title">{{ novel.title }}</div>
          <div class="ns-reader-top-actions">
            <button class="ns-btn ns-btn--small" @click="controller.openCharacterManager()">
              角色{{ novel.characters.length > 0 ? ` (${novel.characters.length})` : '' }}
            </button>
            <button class="ns-btn ns-btn--small" @click="controller.exportNovel(novel.id)">导出</button>
            <button class="ns-btn ns-btn--small" @click="controller.openSettings()">设置</button>
          </div>
        </div>

        <div class="ns-reader-tools">
          <button
            class="ns-btn ns-btn--small"
            :disabled="chapterIndex <= 0"
            @click="controller.goAdjacentChapter(-1)"
          >
            上一章
          </button>
          <select class="ns-chapter-select" :value="chapter.id" @change="onChapterSelect">
            <option v-for="(entry, index) in novel.chapters" :key="entry.id" :value="entry.id">
              {{ index + 1 }}. {{ entry.title }}
            </option>
          </select>
          <button
            class="ns-btn ns-btn--small"
            :disabled="chapterIndex >= novel.chapters.length - 1"
            @click="controller.goAdjacentChapter(1)"
          >
            下一章
          </button>
        </div>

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
      </header>

      <div ref="scrollRef" class="ns-reader-scroll" @scroll.passive="handleScroll">
        <article ref="articleRef" class="ns-article">
          <h3 class="ns-chapter-title">{{ chapter.title }}</h3>
          <div class="ns-chapter-meta-row">
            <p class="ns-chapter-info">
              第 {{ chapterIndex + 1 }} / {{ novel.chapters.length }} 章 ·
              {{ chapterWordCount }} 字 · 加料 {{ chapter.insertions.length }} 处
            </p>
            <button class="ns-btn ns-btn--small" @click="openAtAnchor(0)">＋ 开头加料</button>
          </div>
          <p class="ns-read-tip">
            点段落末尾的「＋加料」可在该处插入；长按或拖选文字后，点底部按钮可针对选中处加料。
            点已有的加料块可以再次编辑或让 AI 优化。
          </p>

          <template v-for="block in blocks" :key="block.key">
            <div v-if="block.kind === 'text'" class="ns-block-text">
              <p
                class="ns-para"
                :class="{ 'ns-para--continuation': block.continuation }"
                :data-orig-start="block.origStart"
              >{{ block.text }}</p>
              <button
                class="ns-inline-plus"
                title="在此处加料"
                @click="openAtAnchor(block.anchorAfter)"
              >
                ＋加料
              </button>
            </div>

            <div
              v-else
              class="ns-insert-block"
              role="button"
              tabindex="0"
              @click="controller.openEditDialog(block.insertion.id)"
              @keydown.enter="controller.openEditDialog(block.insertion.id)"
            >
              <span class="ns-insert-tag">✦ 加料</span>
              <span class="ns-insert-time">{{ formatTime(block.insertion.updatedAt) }}</span>
              <span class="ns-insert-edit">编辑 / 优化</span>
              <p class="ns-insert-content">{{ block.insertion.content }}</p>
            </div>
          </template>

          <div class="ns-chapter-end">
            <button
              class="ns-btn"
              :disabled="chapterIndex <= 0"
              @click="controller.goAdjacentChapter(-1)"
            >
              上一章
            </button>
            <button
              class="ns-btn"
              :disabled="chapterIndex >= novel.chapters.length - 1"
              @click="controller.goAdjacentChapter(1)"
            >
              下一章
            </button>
          </div>
        </article>
      </div>

      <div v-if="pendingSelection" class="ns-selection-bar">
        <button class="ns-selection-main" @click="openFromSelection">
          <span class="ns-selection-label">对所选文字加料</span>
          <span class="ns-selection-preview">{{ selectionPreview(pendingSelection.text) }}</span>
        </button>
        <button class="ns-selection-close" aria-label="取消选择" @click="pendingSelection = null">✕</button>
      </div>
    </template>

    <div v-else-if="isChapterEmpty()" class="ns-reader-missing">
      <p>这本小说还没有章节内容。</p>
      <button class="ns-btn" @click="controller.closeNovel()">返回书架</button>
    </div>
  </div>
</template>

<style scoped>
.ns-reader {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  height: 100%;
  overflow: hidden;
}

.ns-reader-head {
  flex-shrink: 0;
  padding: 10px 14px 10px;
  border-bottom: 1px solid var(--ttce-border);
  background: var(--ttce-bg-1);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ns-reader-top {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ns-reader-book {
  flex: 1;
  min-width: 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--ttce-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ns-reader-top-actions {
  display: flex;
  gap: 6px;
  flex-shrink: 0;
}

.ns-reader-tools {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ns-memory-bar {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  padding: 2px 2px 2px 4px;
  border-radius: 10px;
  border: 1px solid var(--ttce-border);
  background: var(--ttce-chip-bg);
}

.ns-memory-main {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 4px;
  border: none;
  background: transparent;
  color: var(--ttce-text);
  cursor: pointer;
  text-align: left;
}

.ns-memory-tag {
  flex-shrink: 0;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--ttce-primary-bg);
  color: var(--ttce-primary-text);
  font-size: 11px;
  font-weight: 600;
}

.ns-memory-preview {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  color: var(--ttce-text-muted);
}

.ns-memory-clear {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 9px;
  background: transparent;
  color: var(--ttce-text-muted);
  font-size: 12px;
  cursor: pointer;
}

.ns-chapter-select {
  flex: 1;
  min-width: 0;
  height: 36px;
  padding: 0 8px;
  border-radius: 9px;
  border: 1px solid var(--ttce-control-border);
  background: var(--ttce-control-bg);
  color: var(--ttce-text);
  font-size: 13px;
}

.ns-reader-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 0 4px 96px;
}

.ns-article {
  max-width: 760px;
  margin: 0 auto;
  padding: 18px 16px 0;
}

.ns-chapter-title {
  margin: 0 0 6px;
  font-size: 20px;
  line-height: 1.4;
  color: var(--ttce-text);
}

.ns-chapter-meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin: 0 0 10px;
}

.ns-chapter-info {
  margin: 0;
  font-size: 12px;
  color: var(--ttce-text-muted);
}

.ns-read-tip {
  user-select: none;
  -webkit-user-select: none;
  margin: 0 0 20px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--ttce-chip-bg);
  color: var(--ttce-text-muted);
  font-size: 12px;
  line-height: 1.6;
}

.ns-block-text {
  position: relative;
  display: flex;
  gap: 6px;
  align-items: flex-start;
  margin-bottom: 4px;
}

.ns-para {
  flex: 1;
  margin: 0;
  font-size: 17px;
  line-height: 1.9;
  color: var(--ttce-text);
  white-space: pre-wrap;
  word-break: break-word;
  user-select: text;
  -webkit-user-select: text;
}

.ns-para--continuation {
  margin-top: 0;
}

.ns-inline-plus {
  user-select: none;
  -webkit-user-select: none;
  flex-shrink: 0;
  margin-top: 4px;
  padding: 4px 8px;
  border-radius: 8px;
  border: 1px dashed var(--ttce-control-border);
  background: transparent;
  color: var(--ttce-text-muted);
  font-size: 11px;
  white-space: nowrap;
  cursor: pointer;
  touch-action: manipulation;
}

.ns-insert-block {
  position: relative;
  margin: 10px 0 12px;
  padding: 10px 12px 10px 14px;
  border-radius: 12px;
  border: 1px solid var(--ttce-primary-border);
  background: var(--ttce-bg-2);
  box-shadow: var(--ttce-shadow-card);
  cursor: pointer;
  outline: none;
}

.ns-insert-block::before {
  content: '';
  position: absolute;
  left: 0;
  top: 8px;
  bottom: 8px;
  width: 3px;
  border-radius: 2px;
  background: var(--ttce-primary-bg);
}

.ns-insert-tag {
  user-select: none;
  -webkit-user-select: none;
  display: inline-block;
  padding: 1px 7px;
  margin-right: 8px;
  border-radius: 999px;
  background: var(--ttce-primary-bg);
  color: var(--ttce-primary-text);
  font-size: 11px;
  vertical-align: middle;
}

.ns-insert-time {
  user-select: none;
  -webkit-user-select: none;
  font-size: 11px;
  color: var(--ttce-text-muted);
}

.ns-insert-edit {
  user-select: none;
  -webkit-user-select: none;
  float: right;
  font-size: 11px;
  color: var(--ttce-text-muted);
}

.ns-insert-content {
  margin: 8px 0 0;
  font-size: 16px;
  line-height: 1.85;
  color: var(--ttce-text);
  white-space: pre-wrap;
  word-break: break-word;
  user-select: text;
  -webkit-user-select: text;
}

.ns-chapter-end {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 26px 0 40px;
}

.ns-selection-bar {
  position: absolute;
  left: 50%;
  bottom: calc(14px + var(--ttce-safe-inset-bottom, 0px));
  transform: translateX(-50%);
  z-index: 30;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 4px 4px 12px;
  border-radius: 14px;
  background: var(--ttce-bg-2);
  border: 1px solid var(--ttce-border-strong);
  box-shadow: var(--ttce-shadow-floating);
  max-width: calc(100% - 24px);
}

.ns-selection-main {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
  padding: 8px 6px;
  border: none;
  background: transparent;
  color: var(--ttce-text);
  cursor: pointer;
  text-align: left;
}

.ns-selection-label {
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  color: var(--ttce-text);
}

.ns-selection-preview {
  font-size: 12px;
  color: var(--ttce-text-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 180px;
}

.ns-selection-close {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: none;
  background: var(--ttce-chip-bg);
  color: var(--ttce-text-muted);
  font-size: 14px;
  cursor: pointer;
}

.ns-reader-missing {
  margin: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: var(--ttce-text-muted);
}
</style>
