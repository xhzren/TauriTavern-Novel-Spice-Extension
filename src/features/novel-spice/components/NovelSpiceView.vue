<script setup lang="ts">
import { computed } from 'vue';
import type { NovelSpiceFeatureController } from '../controller';
import NovelShelf from './NovelShelf.vue';
import NovelReader from './NovelReader.vue';
import EnrichmentDialog from './EnrichmentDialog.vue';
import SettingsDialog from './SettingsDialog.vue';
import ConfirmDialog from './ConfirmDialog.vue';
import CharacterManager from './CharacterManager.vue';

const props = defineProps<{ controller: NovelSpiceFeatureController }>();

const dataImportMessage = computed(() => {
    const pending = props.controller.state.pendingDataImport;
    if (!pending) {
        return '';
    }
    return `将导入 ${pending.novelCount} 本小说${pending.hasSettings ? '及插件设置' : ''}。同 ID 的小说会被覆盖，其余保持不变。`;
});
</script>

<template>
  <div class="ns-view">
    <div v-if="!controller.state.ready && !controller.state.initError" class="ns-center">
      正在加载书架…
    </div>

    <div v-else-if="controller.state.initError" class="ns-init-error">
      <h3>本地存储不可用</h3>
      <p>{{ controller.state.initError }}</p>
      <p class="ns-muted">请确认在 TauriTavern 中运行，并且酒馆版本支持扩展持久化存储。</p>
      <button class="ns-btn ns-btn--primary" @click="controller.dismissInitError()">知道了</button>
    </div>

    <template v-else>
      <NovelShelf v-if="controller.state.view === 'shelf'" :controller="controller" />
      <NovelReader v-else :controller="controller" />
    </template>

    <EnrichmentDialog v-if="controller.state.dialog" :controller="controller" />
    <SettingsDialog v-if="controller.state.settingsDraft" :controller="controller" />
    <CharacterManager v-if="controller.state.characterManagerOpen" :controller="controller" />

    <ConfirmDialog
      v-if="controller.state.pendingDeleteNovel"
      title="删除小说"
      :message="`确定删除《${controller.state.pendingDeleteNovel.title}》吗？其中的加料也会一起删除，且无法恢复。`"
      confirm-label="删除"
      danger
      @confirm="controller.confirmDeleteNovel()"
      @cancel="controller.cancelDeleteNovel()"
    />

    <ConfirmDialog
      v-if="controller.state.pendingDataImport"
      title="导入插件数据"
      :message="dataImportMessage"
      confirm-label="开始导入"
      @confirm="controller.confirmDataImport()"
      @cancel="controller.cancelDataImport()"
    />

    <div v-if="controller.state.busyLabel" class="ns-busy-overlay">
      <div class="ns-busy-pill">{{ controller.state.busyLabel }}</div>
    </div>

    <Transition name="ns-toast">
      <button
        v-if="controller.state.toast"
        class="ns-toast"
        :class="`ns-toast--${controller.state.toast.tone}`"
        @click="controller.clearToast()"
      >
        {{ controller.state.toast.text }}
      </button>
    </Transition>
  </div>
</template>

<style scoped>
.ns-view {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  color: var(--ttce-text);
  font-family: var(--ttce-font-sans);
}

.ns-center {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  color: var(--ttce-text-muted);
}

.ns-init-error {
  margin: auto;
  max-width: 420px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  text-align: center;
}

.ns-init-error h3 {
  margin: 0;
  font-size: 18px;
}

.ns-init-error p {
  margin: 0;
  color: var(--ttce-text-muted);
  line-height: 1.6;
}

.ns-muted {
  color: var(--ttce-text-muted);
}

.ns-busy-overlay {
  position: absolute;
  inset: 0;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.35);
}

.ns-busy-pill {
  padding: 10px 18px;
  border-radius: 999px;
  background: var(--ttce-bg-2);
  border: 1px solid var(--ttce-border-strong);
  color: var(--ttce-text);
  font-size: 14px;
  box-shadow: var(--ttce-shadow-floating);
}

.ns-toast {
  position: absolute;
  left: 50%;
  bottom: calc(18px + var(--ttce-safe-inset-bottom, 0px));
  transform: translateX(-50%);
  z-index: 70;
  max-width: min(92%, 520px);
  padding: 10px 16px;
  border-radius: 12px;
  background: var(--ttce-bg-2);
  border: 1px solid var(--ttce-border-strong);
  color: var(--ttce-text);
  font-size: 13px;
  line-height: 1.5;
  text-align: left;
  box-shadow: var(--ttce-shadow-floating);
  cursor: pointer;
}

.ns-toast--success {
  border-color: var(--ttce-accent-green-soft-text);
}

.ns-toast--error {
  border-color: var(--ttce-accent-red-soft-border);
  color: var(--ttce-accent-red-soft-text);
}

.ns-toast-enter-active,
.ns-toast-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.ns-toast-enter-from,
.ns-toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(8px);
}

:deep(.ns-btn) {
  min-height: 40px;
  padding: 8px 14px;
  border-radius: 10px;
  border: 1px solid var(--ttce-control-border);
  background: var(--ttce-control-bg);
  color: var(--ttce-text);
  font-size: 14px;
  line-height: 1.3;
  cursor: pointer;
  touch-action: manipulation;
}

:deep(.ns-btn:disabled) {
  opacity: 0.45;
  cursor: default;
}

:deep(.ns-btn--primary) {
  background: var(--ttce-primary-bg);
  border-color: var(--ttce-primary-border);
  color: var(--ttce-primary-text);
}

:deep(.ns-btn--danger) {
  border-color: var(--ttce-accent-red-soft-border);
  color: var(--ttce-accent-red-soft-text);
}

:deep(.ns-btn--small) {
  min-height: 34px;
  padding: 5px 10px;
  font-size: 12px;
  border-radius: 8px;
}

:deep(.ns-btn--wide) {
  width: 100%;
}

:deep(.ns-label) {
  display: block;
  font-size: 12px;
  color: var(--ttce-text-muted);
  margin-bottom: 6px;
}

:deep(.ns-textarea) {
  width: 100%;
  box-sizing: border-box;
  resize: vertical;
  min-height: 64px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--ttce-control-border);
  background: var(--ttce-control-bg);
  color: var(--ttce-text);
  font-family: inherit;
  font-size: 14px;
  line-height: 1.6;
}

:deep(.ns-textarea:focus) {
  outline: none;
  border-color: var(--ttce-control-border-focus);
  box-shadow: var(--ttce-control-shadow-focus);
}

:deep(.ns-chip) {
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--ttce-border);
  background: var(--ttce-chip-bg);
  color: var(--ttce-text-muted);
  font-size: 12px;
  cursor: pointer;
}

:deep(.ns-chip:disabled) {
  opacity: 0.45;
}

:deep(.ns-error) {
  margin: 0;
  color: var(--ttce-accent-red-soft-text);
  font-size: 13px;
  line-height: 1.5;
}
</style>
