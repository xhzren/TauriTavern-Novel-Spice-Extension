<script setup lang="ts">
import { ref } from 'vue';
import type { NovelSpiceFeatureController } from '../controller';

const props = defineProps<{ controller: NovelSpiceFeatureController }>();

const novelInput = ref<HTMLInputElement | null>(null);
const dataInput = ref<HTMLInputElement | null>(null);

function onNovelFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (file) {
        void props.controller.importNovelFile(file);
    }
}

function onDataFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (file) {
        void props.controller.requestDataImport(file);
    }
}

function formatDate(timestamp: number): string {
    const date = new Date(timestamp);
    const pad = (value: number) => String(value).padStart(2, '0');
    return `${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function formatWordCount(count: number): string {
    if (count >= 10000) {
        return `${(count / 10000).toFixed(1)} 万`;
    }
    return String(count);
}
</script>

<template>
  <div class="ns-shelf">
    <header class="ns-shelf-header">
      <div class="ns-shelf-heading">
        <h2>小说书架</h2>
        <p>上传 TXT / MD 小说，在任意位置调用酒馆 AI 加料</p>
      </div>
      <div class="ns-shelf-actions">
        <button class="ns-btn ns-btn--primary" @click="novelInput?.click()">＋ 导入小说</button>
        <button class="ns-btn" @click="controller.openSettings()">设置</button>
        <button class="ns-btn" @click="controller.exportAllData()">导出数据</button>
        <button class="ns-btn" @click="dataInput?.click()">导入数据</button>
      </div>
      <input
        ref="novelInput"
        class="ns-hidden-input"
        type="file"
        accept=".txt,.md,.text,text/plain,text/markdown"
        @change="onNovelFileChange"
      >
      <input
        ref="dataInput"
        class="ns-hidden-input"
        type="file"
        accept=".json,application/json"
        @change="onDataFileChange"
      >
    </header>

    <div v-if="controller.state.novels.length === 0" class="ns-empty">
      <div class="ns-empty-icon">📖</div>
      <p class="ns-empty-title">还没有小说</p>
      <p class="ns-empty-desc">
        点击「＋ 导入小说」选择本地 TXT / MD 文件。<br>
        导入后会自动识别章节，然后就可以在任意位置加料了。
      </p>
      <button class="ns-btn ns-btn--primary" @click="novelInput?.click()">导入第一本小说</button>
    </div>

    <ul v-else class="ns-book-list">
      <li v-for="book in controller.state.novels" :key="book.id" class="ns-book-card">
        <button class="ns-book-main" @click="controller.openNovel(book.id)">
          <span class="ns-book-title">{{ book.title }}</span>
          <span class="ns-book-meta">
            {{ book.chapterCount }} 章 · {{ formatWordCount(book.wordCount) }} 字 ·
            {{ book.enrichmentCount > 0 ? `加料 ${book.enrichmentCount} 处` : '尚未加料' }}
          </span>
          <span class="ns-book-meta">最近编辑 {{ formatDate(book.updatedAt) }}</span>
        </button>
        <div class="ns-book-actions">
          <button class="ns-btn ns-btn--small" @click="controller.exportNovel(book.id)">导出 TXT</button>
          <button
            class="ns-btn ns-btn--small ns-btn--danger"
            @click="controller.requestDeleteNovel(book.id)"
          >
            删除
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.ns-shelf {
  display: flex;
  flex-direction: column;
  min-height: 0;
  height: 100%;
  overflow: hidden;
}

.ns-shelf-header {
  padding: 18px 20px 14px;
  border-bottom: 1px solid var(--ttce-border);
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex-shrink: 0;
}

.ns-shelf-heading h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: var(--ttce-text);
}

.ns-shelf-heading p {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--ttce-text-muted);
  line-height: 1.5;
}

.ns-shelf-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ns-hidden-input {
  display: none;
}

.ns-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 32px 24px;
  text-align: center;
}

.ns-empty-icon {
  font-size: 40px;
  line-height: 1;
}

.ns-empty-title {
  margin: 0;
  font-size: 17px;
  font-weight: 600;
  color: var(--ttce-text);
}

.ns-empty-desc {
  margin: 0 0 8px;
  font-size: 13px;
  line-height: 1.7;
  color: var(--ttce-text-muted);
}

.ns-book-list {
  list-style: none;
  margin: 0;
  padding: 14px 16px calc(20px + var(--ttce-safe-inset-bottom, 0px));
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  -webkit-overflow-scrolling: touch;
}

.ns-book-card {
  display: flex;
  align-items: stretch;
  gap: 6px;
  padding: 12px;
  border-radius: 14px;
  background: var(--ttce-bg-2);
  border: 1px solid var(--ttce-border);
}

.ns-book-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-align: left;
  background: transparent;
  border: none;
  padding: 2px 4px;
  color: inherit;
  cursor: pointer;
  font: inherit;
}

.ns-book-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--ttce-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ns-book-meta {
  font-size: 12px;
  color: var(--ttce-text-muted);
  line-height: 1.4;
}

.ns-book-actions {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  flex-shrink: 0;
}
</style>
