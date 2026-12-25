<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import type { NovelSpiceFeatureController } from '../controller';
import CharacterStateSetup from './CharacterStateSetup.vue';

const props = defineProps<{ controller: NovelSpiceFeatureController }>();

const dialog = computed(() => props.controller.state.dialog!);
const novelTitle = computed(() => props.controller.state.activeNovel?.title ?? '');
const chapterTitle = computed(() => {
    const active = props.controller.state.activeNovel;
    const chapterId = dialog.value.target.chapterId;
    return active?.chapters.find((entry) => entry.id === chapterId)?.title ?? '';
});
const isEditing = computed(() => Boolean(dialog.value.target.insertionId));
const showDraftSection = computed(() => Boolean(dialog.value.draft || dialog.value.manual));
const isDirty = computed(() => (
    dialog.value.draft !== dialog.value.originalDraft
    || dialog.value.draftSummary !== dialog.value.originalSummary
));
const isBusy = computed(() => dialog.value.isGenerating || Boolean(dialog.value.characterBusyId));
const characterPlan = computed(() => dialog.value.characterPlan ?? []);
const pendingCharacterCount = computed(() => characterPlan.value.filter((item) => item.needsDecision).length);
const hasCharacterLibrary = computed(() => (props.controller.state.activeNovel?.characters.length ?? 0) > 0);
const characterSummary = computed(() => characterPlan.value.map((item) => {
    if (item.use === 'skip') {
        return `${item.characterName}（不注入）`;
    }
    if (item.use === 'profile') {
        return `${item.characterName}（基础档案）`;
    }
    if (item.needsDecision) {
        return `${item.characterName}（待确认）`;
    }
    return `${item.characterName}（${item.autoSelected ? '自动' : '已选'}）`;
}).join('、'));

const closeConfirm = ref(false);
const deleteConfirm = ref(false);

const instructionEl = ref<HTMLTextAreaElement | null>(null);
const draftEl = ref<HTMLTextAreaElement | null>(null);
const feedbackEl = ref<HTMLTextAreaElement | null>(null);
let resizeFrame = 0;
let disposed = false;

function getTextareas(): HTMLTextAreaElement[] {
    return [instructionEl.value, draftEl.value, feedbackEl.value]
        .filter((element): element is HTMLTextAreaElement => Boolean(element));
}

function resizeTextarea(element: HTMLTextAreaElement) {
    const previousScrollTop = element.scrollTop;
    const borderHeight = element.offsetHeight - element.clientHeight;
    element.style.height = 'auto';
    element.style.height = `${element.scrollHeight + borderHeight}px`;
    element.scrollTop = previousScrollTop;
}

function resizeTextareas() {
    for (const element of getTextareas()) {
        resizeTextarea(element);
    }
}

function scheduleTextareaResize() {
    if (disposed || resizeFrame) {
        return;
    }
    if (typeof window === 'undefined') {
        return;
    }
    resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = 0;
        if (!disposed) {
            resizeTextareas();
        }
    });
}

function onTextareaInput(event: Event) {
    const element = event.target as HTMLTextAreaElement | null;
    if (element) {
        resizeTextarea(element);
    }
}

watch(
    () => [
        dialog.value?.instruction,
        dialog.value?.draft,
        dialog.value?.feedback,
        dialog.value?.manual,
        dialog.value?.rounds,
        showDraftSection.value,
    ],
    () => {
        nextTick(() => {
            if (getTextareas().length > 0) {
                scheduleTextareaResize();
            }
        });
    },
);

onMounted(() => {
    scheduleTextareaResize();
    window.addEventListener('resize', scheduleTextareaResize);
});

onBeforeUnmount(() => {
    disposed = true;
    window.removeEventListener('resize', scheduleTextareaResize);
    if (resizeFrame) {
        window.cancelAnimationFrame(resizeFrame);
        resizeFrame = 0;
    }
});

const chips = [
    '补充细节描写',
    '增加人物心理活动',
    '加入一段对话',
    '丰富环境与氛围',
    '补充动作细节',
    '更克制一些',
];

function requestClose() {
    if (isBusy.value) {
        return;
    }
    if (isDirty.value) {
        closeConfirm.value = true;
        return;
    }
    props.controller.closeDialog();
}

function discardAndClose() {
    closeConfirm.value = false;
    props.controller.discardDialog();
}

async function generateFresh() {
    closeConfirm.value = false;
    await props.controller.generate('fresh');
}

async function optimize() {
    await props.controller.generate('optimize');
}

async function saveDraft() {
    await props.controller.commitDraft();
}

async function removeInsertion() {
    if (!isEditing.value) {
        return;
    }
    if (!deleteConfirm.value) {
        deleteConfirm.value = true;
        return;
    }
    await props.controller.deleteDialogInsertion();
}
</script>

<template>
  <div class="ns-modal-backdrop" @click.self="requestClose">
    <div class="ns-modal ns-enrich">
      <header class="ns-modal-head">
        <div class="ns-enrich-title">
          <h3>{{ isEditing ? '编辑加料' : '在这里加料' }}</h3>
          <p class="ns-modal-sub">《{{ novelTitle }}》 · {{ chapterTitle }}</p>
        </div>
        <button
          class="ns-modal-close"
          aria-label="关闭"
          :disabled="isBusy"
          @click="requestClose"
        >
          ✕
        </button>
      </header>

      <div class="ns-modal-body">
        <section class="ns-location">
          <div class="ns-location-row">
            <span class="ns-label">插入位置</span>
            <span class="ns-location-text">
              第 {{ dialog.context.paragraphIndex }} 段附近 · 约全文 {{ dialog.context.percent }}%
            </span>
          </div>
          <div v-if="dialog.target.selectedText" class="ns-selected-text">
            <span class="ns-label">你选中的原文片段</span>
            <p>{{ dialog.target.selectedText }}</p>
          </div>
          <details class="ns-context-details">
            <summary>
              查看插入点原文上下文（前文 {{ dialog.context.before.length }} 字 / 后文 {{ dialog.context.after.length }} 字）
            </summary>
            <div class="ns-context-grid">
              <div>
                <span class="ns-label">前文</span>
                <pre class="ns-context-text">{{ dialog.context.before || '（无）' }}</pre>
              </div>
              <div>
                <span class="ns-label">后文</span>
                <pre class="ns-context-text">{{ dialog.context.after || '（无）' }}</pre>
              </div>
            </div>
          </details>
        </section>

        <section v-if="hasCharacterLibrary" class="ns-character-strip">
          <div class="ns-character-strip-head">
            <span class="ns-label">角色参考</span>
            <button
              class="ns-btn ns-btn--small"
              :disabled="isBusy"
              @click="controller.openCharacterSetup()"
            >
              设置
            </button>
          </div>
          <p v-if="characterPlan.length === 0" class="ns-hint-line">
            当前章节和加料要求里没有匹配到角色，可点「设置」手动添加。
          </p>
          <p v-else class="ns-character-summary">{{ characterSummary }}</p>
          <p v-if="pendingCharacterCount > 0" class="ns-character-warning">
            有 {{ pendingCharacterCount }} 个角色状态待确认，生成前需要先选择或建立状态。
          </p>
        </section>

        <section>
          <label class="ns-label" for="ns-instruction">加料要求</label>
          <textarea
            id="ns-instruction"
            ref="instructionEl"
            v-model="dialog.instruction"
            class="ns-textarea ns-textarea--grow"
            rows="3"
            placeholder="例如：在这里加入一段女主发现信件后的心理活动，语气克制，带一点不安。"
            :disabled="isBusy"
            @input="onTextareaInput"
          ></textarea>
          <div class="ns-chips">
            <button
              v-for="chip in chips"
              :key="chip"
              class="ns-chip"
              :disabled="isBusy"
              @click="controller.appendInstruction(chip)"
            >
              {{ chip }}
            </button>
          </div>
          <p v-if="isEditing" class="ns-hint-line">
            可以不填要求，直接让 AI 优化现有内容；也可以先写要求再点「重新生成」。
          </p>
        </section>

        <section v-if="!showDraftSection" class="ns-generate-block">
          <button
            class="ns-btn ns-btn--primary ns-btn--wide"
            :disabled="isBusy"
            @click="generateFresh"
          >
            {{ dialog.isGenerating ? 'AI 正在写…' : '调用酒馆 AI 生成加料' }}
          </button>
          <p v-if="controller.state.settings.applyCurrentPreset" class="ns-preset-hint">
            会同时加载酒馆当前的提示词预设；可在设置里关闭。
          </p>
          <button
            class="ns-manual-link"
            :disabled="isBusy"
            @click="controller.startManualDraft()"
          >
            不调用 AI，直接手动填写
          </button>
        </section>

        <section v-else class="ns-draft-section">
          <div class="ns-draft-head">
            <label class="ns-label" for="ns-draft">加料内容（可以直接手动修改）</label>
            <span v-if="dialog.rounds > 0" class="ns-rounds">已完成 {{ dialog.rounds }} 轮 AI</span>
          </div>
          <textarea
            id="ns-draft"
            ref="draftEl"
            v-model="dialog.draft"
            class="ns-textarea ns-textarea--grow ns-draft-textarea"
            rows="8"
            placeholder="直接在这里写要插入的正文…"
            :disabled="isBusy"
            @input="onTextareaInput"
          ></textarea>

          <div class="ns-feedback">
            <label class="ns-label" for="ns-feedback">优化方向（可选）</label>
            <textarea
              id="ns-feedback"
              ref="feedbackEl"
              v-model="dialog.feedback"
              class="ns-textarea ns-textarea--grow"
              rows="2"
              placeholder="例如：再克制一点，少用形容词；或：把对话写得更口语化"
              :disabled="isBusy"
              @input="onTextareaInput"
            ></textarea>
          </div>

          <div class="ns-draft-actions">
            <button
              class="ns-btn ns-btn--primary"
              :disabled="isBusy || !dialog.draft.trim()"
              @click="optimize"
            >
              {{ dialog.isGenerating ? 'AI 优化中…' : '让 AI 继续优化' }}
            </button>
            <button class="ns-btn" :disabled="isBusy" @click="generateFresh">
              重新生成
            </button>
            <button
              class="ns-btn"
              :disabled="isBusy || dialog.draftHistory.length === 0"
              @click="controller.undoDraft()"
            >
              撤销上一步
            </button>
          </div>
          <p v-if="dialog.isGenerating" class="ns-generating-hint">
            酒馆正在用当前模型生成，请稍候…
          </p>
        </section>

        <p v-if="dialog.error" class="ns-error">{{ dialog.error }}</p>
      </div>

      <footer class="ns-modal-foot">
        <button
          v-if="isEditing"
          class="ns-btn ns-btn--danger"
          :disabled="isBusy"
          @click="removeInsertion"
        >
          {{ deleteConfirm ? '再点一次确认删除' : '删除这条加料' }}
        </button>
        <span class="ns-spacer"></span>
        <button class="ns-btn" :disabled="isBusy" @click="requestClose">取消</button>
        <button
          class="ns-btn ns-btn--primary"
          :disabled="isBusy || !dialog.draft.trim()"
          @click="saveDraft"
        >
          {{ isEditing ? '保存修改' : '插入到这里' }}
        </button>
      </footer>

      <CharacterStateSetup
        v-if="dialog.characterSetupOpen"
        :controller="controller"
      />

      <div v-if="closeConfirm" class="ns-subconfirm">
        <div class="ns-subconfirm-card">
          <h4>放弃未保存的内容？</h4>
          <p>当前加料内容还没有{{ isEditing ? '保存' : '插入' }}，关闭后会丢失。</p>
          <div class="ns-subconfirm-actions">
            <button class="ns-btn" @click="closeConfirm = false">继续编辑</button>
            <button class="ns-btn ns-btn--danger-solid" @click="discardAndClose">丢弃并关闭</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ns-enrich {
  width: min(100%, 640px);
  position: relative;
}

.ns-enrich .ns-textarea--grow {
  resize: none;
  max-height: min(30vh, 320px);
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.ns-enrich .ns-draft-textarea {
  max-height: min(42vh, 420px);
}

.ns-enrich-title {
  min-width: 0;
}

.ns-enrich-title h3,
.ns-enrich-title .ns-modal-sub {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ns-location {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 12px;
  background: var(--ttce-chip-bg);
}

.ns-location-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
}

.ns-location-row .ns-label {
  margin-bottom: 0;
}

.ns-location-text {
  font-size: 13px;
  color: var(--ttce-text);
}

.ns-selected-text p {
  margin: 4px 0 0;
  padding: 8px 10px;
  border-left: 3px solid var(--ttce-primary-bg);
  border-radius: 6px;
  background: var(--ttce-bg-2);
  font-size: 13px;
  line-height: 1.6;
  color: var(--ttce-text);
  white-space: pre-wrap;
  word-break: break-word;
  max-height: 120px;
  overflow-y: auto;
}

.ns-context-details summary {
  cursor: pointer;
  font-size: 12px;
  color: var(--ttce-text-muted);
  padding: 2px 0;
}

.ns-context-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 8px;
}

@media (max-width: 560px) {
  .ns-context-grid {
    grid-template-columns: 1fr;
  }
}

.ns-context-text {
  margin: 4px 0 0;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid var(--ttce-border);
  background: var(--ttce-bg-1);
  font-family: inherit;
  font-size: 12px;
  line-height: 1.65;
  color: var(--ttce-text-muted);
  white-space: pre-wrap;
  word-break: break-word;
  max-height: 150px;
  overflow-y: auto;
}

.ns-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}

.ns-hint-line {
  margin: 8px 0 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--ttce-text-muted);
}

.ns-generate-block {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 2px;
}

.ns-manual-link {
  align-self: center;
  padding: 8px 10px;
  border: none;
  background: transparent;
  color: var(--ttce-text-muted);
  font-size: 13px;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.ns-preset-hint {
  margin: -2px 0 0;
  text-align: center;
  font-size: 11px;
  line-height: 1.5;
  color: var(--ttce-text-muted);
}

.ns-draft-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ns-draft-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.ns-draft-head .ns-label {
  margin-bottom: 0;
}

.ns-rounds {
  font-size: 11px;
  color: var(--ttce-text-muted);
}

.ns-draft-textarea {
  min-height: 150px;
  line-height: 1.75;
}

.ns-feedback {
  margin-top: 2px;
}

.ns-draft-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ns-generating-hint {
  margin: 0;
  font-size: 12px;
  color: var(--ttce-text-muted);
  animation: ns-pulse 1.4s ease-in-out infinite;
}

@keyframes ns-pulse {
  0%, 100% { opacity: 0.55; }
  50% { opacity: 1; }
}

.ns-character-strip {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid var(--ttce-border);
  background: var(--ttce-bg-2);
}

.ns-character-strip-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ns-character-strip-head .ns-label {
  margin-bottom: 0;
}

.ns-character-summary {
  margin: 0;
  font-size: 13px;
  line-height: 1.55;
  color: var(--ttce-text);
  word-break: break-word;
}

.ns-character-warning {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--ttce-accent-amber-soft-text);
}

.ns-subconfirm {
  position: absolute;
  inset: 0;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: var(--ttce-backdrop);
}

.ns-subconfirm-card {
  width: min(100%, 340px);
  padding: 16px;
  border-radius: 14px;
  border: 1px solid var(--ttce-border-strong);
  background: var(--ttce-bg-2);
  box-shadow: var(--ttce-shadow-dialog);
}

.ns-subconfirm-card h4 {
  margin: 0 0 6px;
  font-size: 15px;
}

.ns-subconfirm-card p {
  margin: 0 0 12px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--ttce-text-muted);
}

.ns-subconfirm-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
</style>
