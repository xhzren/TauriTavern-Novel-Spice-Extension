<script setup lang="ts">
import { computed } from 'vue';
import { useCreatorApp } from '../../app/context';

const { registry, shell, i18n } = useCreatorApp();

const activeFeature = computed(() => registry.getActiveFeatures()[0] ?? null);
const panelTitle = computed(() => (
    activeFeature.value ? i18n.t(activeFeature.value.titleKey) : i18n.t('novelSpice.title')
));
const isReaderMode = computed(() => {
    const feature = activeFeature.value;
    if (!feature || feature.id !== 'novel-spice') {
        return false;
    }
    const state = (feature.controller as { state?: { view?: string } }).state;
    return state?.view === 'reader';
});
</script>

<template>
  <div class="main-panel-backdrop" @click="shell.closePanel()">
    <div class="main-panel-window" @click.stop>
      <header v-if="!isReaderMode" class="main-panel-header">
        <h2 class="main-panel-title">{{ panelTitle }}</h2>
        <button class="main-panel-close" aria-label="关闭" @click="shell.closePanel()">✕</button>
      </header>

      <div class="main-panel-body" :class="{ 'main-panel-body--reader': isReaderMode }">
        <component
          :is="activeFeature.component"
          v-if="activeFeature"
          :controller="activeFeature.controller"
        />
        <div v-else class="main-panel-empty">
          <p class="main-panel-empty-title">小说加料器没有启用</p>
          <p class="main-panel-empty-hint">请到酒馆的扩展设置里开启「小说加料器」。</p>
          <button class="main-panel-empty-btn" @click="shell.closePanel()">关闭</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.main-panel-backdrop {
    position: fixed;
    top: var(--ttce-viewport-top, 0px);
    left: var(--ttce-viewport-left, 0px);
    width: var(--ttce-viewport-width, 100vw);
    height: var(--ttce-viewport-height, 100vh);
    z-index: 99998;
    background: var(--ttce-backdrop);
    display: flex;
    align-items: stretch;
    justify-content: center;
    padding-top: var(--ttce-safe-inset-top, 0px);
    padding-right: var(--ttce-safe-inset-right, 0px);
    padding-bottom: var(--ttce-safe-inset-bottom, 0px);
    padding-left: var(--ttce-safe-inset-left, 0px);
    box-sizing: border-box;
}

.main-panel-window {
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: var(--ttce-bg-1);
    color: var(--ttce-text);
    font-family: var(--ttce-font-sans);
    box-shadow: var(--ttce-shadow-panel);
}

@media (min-width: 900px) {
    .main-panel-window {
        width: min(96%, 1180px);
        height: min(94%, 960px);
        margin: auto;
        border-radius: 14px;
        border: 1px solid var(--ttce-border);
    }
}

.main-panel-header {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-height: 52px;
    padding: 6px 8px 6px 16px;
    border-bottom: 1px solid var(--ttce-border);
    background: var(--ttce-bg-1);
    box-sizing: border-box;
}

.main-panel-title {
    margin: 0;
    font-size: 16px;
    font-weight: 700;
    color: var(--ttce-text);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.main-panel-close {
    flex-shrink: 0;
    width: 44px;
    height: 44px;
    border: none;
    border-radius: 12px;
    background: transparent;
    color: var(--ttce-text-muted);
    font-size: 17px;
    cursor: pointer;
    touch-action: manipulation;
}

.main-panel-close:hover {
    background: var(--ttce-surface-hover);
    color: var(--ttce-text);
}

.main-panel-body {
    flex: 1;
    min-height: 0;
    min-width: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
}

.main-panel-body > * {
    flex: 1;
    min-height: 0;
}

.main-panel-empty {
    margin: auto;
    padding: 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    text-align: center;
}

.main-panel-empty-title {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    color: var(--ttce-text);
}

.main-panel-empty-hint {
    margin: 0;
    font-size: 13px;
    color: var(--ttce-text-muted);
}

.main-panel-empty-btn {
    margin-top: 8px;
    min-height: 40px;
    padding: 8px 18px;
    border-radius: 10px;
    border: 1px solid var(--ttce-control-border);
    background: var(--ttce-control-bg);
    color: var(--ttce-text);
    font-size: 14px;
    cursor: pointer;
}
</style>
