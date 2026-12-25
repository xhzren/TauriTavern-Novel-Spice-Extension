<script setup lang="ts">
import { computed } from 'vue';
import type { NovelSpiceFeatureController } from '../controller';

const props = defineProps<{ controller: NovelSpiceFeatureController }>();

const draft = computed(() => props.controller.state.settingsDraft!);
const busy = computed(() => Boolean(props.controller.state.busyLabel));
</script>

<template>
  <div class="ns-modal-backdrop" @click.self="controller.cancelSettings()">
    <div class="ns-modal ns-settings">
      <header class="ns-modal-head">
        <div>
          <h3>加料设置</h3>
          <p class="ns-modal-sub">上下文长度、当前预设、角色状态与提示词</p>
        </div>
        <button class="ns-modal-close" aria-label="关闭" @click="controller.cancelSettings()">✕</button>
      </header>

      <div class="ns-modal-body">
        <div class="ns-field-grid">
          <label class="ns-field">
            <span class="ns-label">前文取多少字</span>
            <input v-model.number="draft.contextBefore" class="ns-input" type="number" min="200" max="8000" step="100">
          </label>
          <label class="ns-field">
            <span class="ns-label">后文取多少字</span>
            <input v-model.number="draft.contextAfter" class="ns-input" type="number" min="200" max="8000" step="100">
          </label>
          <label class="ns-field">
            <span class="ns-label">回复长度上限（tokens）</span>
            <input v-model.number="draft.responseLength" class="ns-input" type="number" min="0" max="32000" step="100">
            <span class="ns-hint">0 表示使用酒馆当前模型设置</span>
          </label>
        </div>
        <p class="ns-hint">
          前文/后文取字用于「加料」，修改保存后立即生效；加料弹窗会按这里的字数显示实际发送的上下文。
        </p>

        <label class="ns-field">
          <span class="ns-label">系统提示词</span>
          <textarea v-model="draft.systemPrompt" class="ns-textarea" rows="10" spellcheck="false"></textarea>
          <span class="ns-hint">清空后保存会自动恢复为内置默认提示词。</span>
        </label>

        <label class="ns-check-row">
          <input v-model="draft.applyCurrentPreset" type="checkbox">
          <span>调用 AI 时自动套用酒馆当前预设（聊天补全的提示词条目、文本补全的系统提示词）</span>
        </label>

        <section class="ns-settings-section">
          <h4>角色状态</h4>
          <div class="ns-field-grid">
            <label class="ns-field">
              <span class="ns-label">自动使用状态的最大章节间隔</span>
              <input
                v-model.number="draft.characterStateMaxGap"
                class="ns-input"
                type="number"
                min="0"
                max="999"
                step="1"
              >
              <span class="ns-hint">最近状态与当前章节相差不超过这么多章时自动使用</span>
            </label>
            <label class="ns-field">
              <span class="ns-label">角色 AI 发送的原文上限（字）</span>
              <input
                v-model.number="draft.characterStateContextChars"
                class="ns-input"
                type="number"
                min="2000"
                max="60000"
                step="1000"
              >
              <span class="ns-hint">用于新建角色与建立状态；超出时保留当前章节、首次出场章节和最近章节的相关节选</span>
            </label>
          </div>
          <label class="ns-field">
            <span class="ns-label">角色状态提示词</span>
            <textarea
              v-model="draft.characterStateSystemPrompt"
              class="ns-textarea"
              rows="12"
              spellcheck="false"
            ></textarea>
            <span class="ns-hint">只用于建立角色状态，不叠加酒馆聊天预设；清空保存后恢复默认。</span>
          </label>
        </section>

        <label class="ns-check-row">
          <input v-model="draft.markInsertionsOnExport" type="checkbox">
          <span>导出 TXT 时用【加料开始】/【加料结束】标记加料内容</span>
        </label>

        <p class="ns-hint">设置和小说数据都只保存在这台设备的酒馆扩展存储中。</p>
      </div>

      <footer class="ns-modal-foot">
        <button class="ns-btn" :disabled="busy" @click="controller.resetSettingsDraft()">恢复默认</button>
        <span class="ns-spacer"></span>
        <button class="ns-btn" :disabled="busy" @click="controller.cancelSettings()">取消</button>
        <button class="ns-btn ns-btn--primary" :disabled="busy" @click="controller.saveSettings()">保存</button>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.ns-settings {
  width: min(100%, 560px);
}

.ns-field-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

@media (max-width: 480px) {
  .ns-field-grid {
    grid-template-columns: 1fr;
  }
}

.ns-field {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.ns-settings-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--ttce-border);
}

.ns-settings-section h4 {
  margin: 0;
  font-size: 14px;
  color: var(--ttce-text);
}

.ns-field .ns-label {
  margin-bottom: 6px;
}

.ns-input {
  height: 40px;
  padding: 0 10px;
  border-radius: 10px;
  border: 1px solid var(--ttce-control-border);
  background: var(--ttce-control-bg);
  color: var(--ttce-text);
  font-size: 14px;
  box-sizing: border-box;
  width: 100%;
}

.ns-input:focus {
  outline: none;
  border-color: var(--ttce-control-border-focus);
  box-shadow: var(--ttce-control-shadow-focus);
}

.ns-hint {
  margin: 4px 0 0;
  font-size: 11px;
  line-height: 1.5;
  color: var(--ttce-text-muted);
}

.ns-check-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--ttce-text);
}

.ns-check-row input {
  margin-top: 3px;
  flex-shrink: 0;
}
</style>
