<script setup lang="ts">
import { computed, ref } from 'vue';
import type { NovelSpiceFeatureController } from '../controller';
import {
    CHARACTER_STATE_FIELD_KEYS,
    CHARACTER_STATE_FIELD_LABELS,
    createNovelCharacter,
    formatChapterOptionLabel,
    getOrderedCharacterStates,
    summarizeCharacterStateOverrides,
    type CharacterState,
    type CharacterStateFieldKey,
    type CharacterStateSource,
    type NovelCharacter,
} from '../characters';

const props = defineProps<{ controller: NovelSpiceFeatureController }>();

type ManagerView = 'list' | 'character' | 'state';
type PendingDiscard = 'state' | 'character' | 'close' | null;

interface CharacterStateForm {
    id: string;
    chapterId: string;
    anchor: number | null;
    source: CharacterStateSource;
    note: string;
    createdAt: number;
    updatedAt: number;
    data: Record<CharacterStateFieldKey, string>;
}

const STATE_FIELD_PLACEHOLDERS: Record<CharacterStateFieldKey, string> = {
    status: '例：左臂受伤，正在躲避追查',
    location: '例：城北旧书铺二楼',
    identity: '伪装、真实身份揭露等变化',
    appearance: '失明、变身、衰老、伤痕等变化',
    outfit: '换装、伪装服饰、配饰变化',
    personality: '性格或心态变化',
    abilities: '能力、技能、限制的变化',
    knowledge: '已知关键信息，或误信的信息',
    goal: '当前目标与打算',
    relations: '与重要人物的当前关系',
    notes: '其他必须记住的信息（物品、承诺、秘密等）',
};

const view = ref<ManagerView>('list');
const currentCharacterId = ref<string | null>(null);
const characterDraft = ref<NovelCharacter | null>(null);
const aliasesText = ref('');
const tagsText = ref('');
const characterBaseline = ref('');
const stateDraft = ref<CharacterStateForm | null>(null);
const stateBaseline = ref('');
const stateIsNew = ref(false);
const error = ref('');
const pendingDiscard = ref<PendingDiscard>(null);
const deleteCharacterConfirm = ref(false);
const deletingStateId = ref<string | null>(null);

const novel = computed(() => props.controller.state.activeNovel);
const characters = computed(() => novel.value?.characters ?? []);
const saving = computed(() => Boolean(props.controller.state.busyLabel));
const currentCharacter = computed<NovelCharacter | null>(() => {
    if (!novel.value || !currentCharacterId.value) {
        return null;
    }
    return novel.value.characters.find((entry) => entry.id === currentCharacterId.value) ?? null;
});

const characterDirty = computed(() => (
    Boolean(characterDraft.value) && characterSnapshot() !== characterBaseline.value
));

const stateDirty = computed(() => (
    Boolean(stateDraft.value) && JSON.stringify(stateDraft.value) !== stateBaseline.value
));

const timelineStates = computed<CharacterState[]>(() => {
    const character = currentCharacter.value;
    const book = novel.value;
    if (!character || !book) {
        return [];
    }
    return getOrderedCharacterStates(character, book).slice().reverse();
});

function splitList(text: string): string[] {
    return text
        .split(/[,，、\n;；]+/)
        .map((entry) => entry.trim())
        .filter(Boolean);
}

function cloneCharacter(character: NovelCharacter): NovelCharacter {
    return JSON.parse(JSON.stringify(character)) as NovelCharacter;
}

function characterSnapshot(): string {
    return JSON.stringify({
        character: characterDraft.value,
        aliasesText: aliasesText.value,
        tagsText: tagsText.value,
    });
}

function syncCharacterForm(character: NovelCharacter): void {
    characterDraft.value = cloneCharacter(character);
    aliasesText.value = character.aliases.join('，');
    tagsText.value = character.tags.join('，');
    currentCharacterId.value = character.id;
    characterBaseline.value = characterSnapshot();
}

function clearMessages(): void {
    error.value = '';
    pendingDiscard.value = null;
    deleteCharacterConfirm.value = false;
    deletingStateId.value = null;
}

function stateCountLabel(character: NovelCharacter): string {
    const book = novel.value;
    if (!book || character.states.length === 0) {
        return '尚无状态';
    }
    const ordered = getOrderedCharacterStates(character, book);
    const latest = ordered[ordered.length - 1];
    return `${character.states.length} 条状态 · 最近 ${latest ? formatChapterOptionLabel(book, latest.chapterId) : '未知章节'}`;
}

function openCharacter(character: NovelCharacter): void {
    clearMessages();
    view.value = 'character';
    syncCharacterForm(character);
}

function newCharacter(): void {
    clearMessages();
    view.value = 'character';
    currentCharacterId.value = null;
    const draft = createNovelCharacter();
    characterDraft.value = draft;
    aliasesText.value = '';
    tagsText.value = '';
    characterBaseline.value = characterSnapshot();
}

function backToList(): void {
    clearMessages();
    view.value = 'list';
    currentCharacterId.value = null;
    characterDraft.value = null;
    stateDraft.value = null;
    aliasesText.value = '';
    tagsText.value = '';
}

function leaveStateEditor(): void {
    clearMessages();
    view.value = 'character';
    stateDraft.value = null;
    stateBaseline.value = '';
    stateIsNew.value = false;
}

function applyPendingDiscard(): void {
    const action = pendingDiscard.value;
    pendingDiscard.value = null;
    if (action === 'state') {
        leaveStateEditor();
    } else if (action === 'character') {
        backToList();
    } else if (action === 'close') {
        backToList();
        props.controller.closeCharacterManager();
    }
}

function requestBack(): void {
    if (view.value === 'state') {
        if (stateDirty.value) {
            pendingDiscard.value = 'state';
            return;
        }
        leaveStateEditor();
        return;
    }
    if (characterDirty.value) {
        pendingDiscard.value = 'character';
        return;
    }
    backToList();
}

function attemptClose(): void {
    if (saving.value) {
        return;
    }
    if ((view.value === 'state' && stateDirty.value) || (view.value === 'character' && characterDirty.value)) {
        pendingDiscard.value = 'close';
        return;
    }
    backToList();
    props.controller.closeCharacterManager();
}

async function saveCharacter(): Promise<void> {
    const draft = characterDraft.value;
    if (!draft) {
        return;
    }
    const name = draft.name.trim();
    if (!name) {
        error.value = '请填写角色名称。';
        return;
    }
    error.value = '';
    const characterForSave: NovelCharacter = {
        ...draft,
        name,
        aliases: splitList(aliasesText.value).filter((alias) => alias !== name),
        tags: splitList(tagsText.value),
        // 状态时间线以内存中当前角色为准，避免档案表单覆盖刚保存的状态。
        states: currentCharacter.value?.states ?? [],
    };
    const ok = await props.controller.saveCharacter(characterForSave);
    if (!ok) {
        return;
    }
    const saved = novel.value?.characters.find((entry) => entry.id === characterForSave.id);
    if (saved) {
        syncCharacterForm(saved);
    }
}

async function requestDeleteCharacter(): Promise<void> {
    if (!currentCharacterId.value || saving.value) {
        return;
    }
    if (!deleteCharacterConfirm.value) {
        deleteCharacterConfirm.value = true;
        return;
    }
    const ok = await props.controller.deleteCharacter(currentCharacterId.value);
    if (ok) {
        backToList();
    }
}

function emptyStateData(): Record<CharacterStateFieldKey, string> {
    const data = {} as Record<CharacterStateFieldKey, string>;
    for (const key of CHARACTER_STATE_FIELD_KEYS) {
        data[key] = '';
    }
    return data;
}

function buildStateForm(state: CharacterState): CharacterStateForm {
    const data = emptyStateData();
    for (const key of CHARACTER_STATE_FIELD_KEYS) {
        data[key] = state.data[key] ?? '';
    }
    return {
        id: state.id,
        chapterId: state.chapterId,
        anchor: state.anchor,
        source: state.source,
        note: state.note,
        createdAt: state.createdAt,
        updatedAt: state.updatedAt,
        data,
    };
}

function addState(): void {
    if (characterDirty.value) {
        error.value = '请先保存角色档案，再编辑状态时间线。';
        return;
    }
    if (!currentCharacter.value || !novel.value) {
        error.value = '请先保存角色，再添加状态。';
        return;
    }
    clearMessages();
    const chapterId = novel.value.chapters.some((chapter) => chapter.id === props.controller.state.activeChapterId)
        ? props.controller.state.activeChapterId!
        : novel.value.chapters[novel.value.chapters.length - 1]?.id ?? '';
    stateDraft.value = {
        id: '',
        chapterId,
        anchor: null,
        source: 'manual',
        note: '',
        createdAt: Date.now(),
        updatedAt: Date.now(),
        data: emptyStateData(),
    };
    stateBaseline.value = JSON.stringify(stateDraft.value);
    stateIsNew.value = true;
    view.value = 'state';
}

function editState(state: CharacterState): void {
    if (characterDirty.value) {
        error.value = '请先保存角色档案，再编辑状态时间线。';
        return;
    }
    clearMessages();
    stateDraft.value = buildStateForm(state);
    stateBaseline.value = JSON.stringify(stateDraft.value);
    stateIsNew.value = false;
    view.value = 'state';
}

async function saveState(): Promise<void> {
    const draft = stateDraft.value;
    const characterId = currentCharacterId.value;
    if (!draft || !characterId) {
        return;
    }
    if (!draft.chapterId) {
        error.value = '请选择状态所属章节。';
        return;
    }
    const data: CharacterState['data'] = {};
    let changed = false;
    for (const key of CHARACTER_STATE_FIELD_KEYS) {
        const value = draft.data[key].trim();
        if (value) {
            data[key] = value;
            changed = true;
        }
    }
    if (!changed) {
        error.value = '至少填写一个发生变化的状态字段。留空表示继承上一状态或角色档案。';
        return;
    }
    error.value = '';
    const state: CharacterState = {
        id: draft.id,
        chapterId: draft.chapterId,
        anchor: draft.anchor,
        source: draft.source,
        note: draft.note.trim(),
        data,
        createdAt: draft.createdAt,
        updatedAt: Date.now(),
    };
    const ok = await props.controller.saveCharacterState(characterId, state);
    if (!ok) {
        return;
    }
    const savedCharacter = novel.value?.characters.find((entry) => entry.id === characterId);
    if (savedCharacter) {
        syncCharacterForm(savedCharacter);
    }
    leaveStateEditor();
}

async function deleteState(state: CharacterState): Promise<void> {
    const characterId = currentCharacterId.value;
    if (!characterId || saving.value) {
        return;
    }
    if (deletingStateId.value !== state.id) {
        deletingStateId.value = state.id;
        return;
    }
    const ok = await props.controller.deleteCharacterState(characterId, state.id);
    if (ok) {
        deletingStateId.value = null;
        const savedCharacter = novel.value?.characters.find((entry) => entry.id === characterId);
        if (savedCharacter) {
            syncCharacterForm(savedCharacter);
        }
    }
}

function stateNoteLabel(state: CharacterState): string {
    if (state.note.trim()) {
        return state.note.trim();
    }
    return state.source === 'ai' ? 'AI 建立' : '手动建立';
}
</script>

<template>
  <div class="ns-modal-backdrop" @click.self="attemptClose">
    <div class="ns-modal ns-character-manager">
      <template v-if="view === 'list'">
        <header class="ns-modal-head">
          <div>
            <h3>角色库</h3>
            <p class="ns-modal-sub">《{{ novel?.title }}》 · 每本书独立角色库与状态时间线</p>
          </div>
          <button class="ns-modal-close" aria-label="关闭角色库" :disabled="saving" @click="attemptClose">✕</button>
        </header>

        <div class="ns-modal-body">
          <p class="ns-cm-hint">
            角色档案保存默认设定；状态时间线按章节记录变化（只保存变化的字段，互相继承），加料时会按章节使用对应状态。
          </p>
          <p v-if="error" class="ns-error">{{ error }}</p>

          <div class="ns-cm-list-head">
            <span class="ns-cm-meta">{{ characters.length }} 个角色</span>
            <button class="ns-btn ns-btn--small ns-btn--primary" :disabled="saving" @click="newCharacter">
              ＋ 新建角色
            </button>
          </div>

          <div v-if="characters.length === 0" class="ns-cm-empty">
            还没有角色。新建角色后，可以在加料前选择它的历史状态，或让 AI 基于当前章节建立状态。
          </div>

          <div v-else class="ns-cm-cards">
            <button
              v-for="character in characters"
              :key="character.id"
              class="ns-cm-card"
              @click="openCharacter(character)"
            >
              <div class="ns-cm-card-top">
                <strong class="ns-cm-name">{{ character.name }}</strong>
                <span v-if="character.role" class="ns-cm-role">{{ character.role }}</span>
              </div>
              <p v-if="character.aliases.length > 0" class="ns-cm-sub">
                别名：{{ character.aliases.join('、') }}
              </p>
              <p v-if="character.summary" class="ns-cm-summary">{{ character.summary }}</p>
              <span class="ns-cm-meta">{{ stateCountLabel(character) }}</span>
            </button>
          </div>
        </div>

        <footer class="ns-modal-foot">
          <span class="ns-spacer"></span>
          <button class="ns-btn" :disabled="saving" @click="attemptClose">关闭</button>
        </footer>
      </template>

      <template v-else-if="view === 'character' && characterDraft">
        <header class="ns-modal-head">
          <div class="ns-cm-title-row">
            <button class="ns-modal-close ns-cm-back" aria-label="返回角色列表" @click="requestBack">←</button>
            <div>
              <h3>{{ currentCharacter ? '编辑角色' : '新建角色' }}</h3>
              <p class="ns-modal-sub">{{ currentCharacter ? '档案与状态时间线' : '保存后可添加状态' }}</p>
            </div>
          </div>
          <button class="ns-modal-close" aria-label="关闭角色库" :disabled="saving" @click="attemptClose">✕</button>
        </header>

        <div class="ns-modal-body">
          <p v-if="error" class="ns-error">{{ error }}</p>
          <p class="ns-cm-hint">
            档案是默认值；身份、外貌、衣着、性格、能力、关系等可以在状态时间线里按章节覆盖。
          </p>

          <div class="ns-cm-grid">
            <label class="ns-cm-field">
              <span class="ns-label">名称 *</span>
              <input v-model="characterDraft.name" class="ns-cm-input" maxlength="120" placeholder="例如：林青" :disabled="saving">
            </label>
            <label class="ns-cm-field">
              <span class="ns-label">定位</span>
              <input v-model="characterDraft.role" class="ns-cm-input" maxlength="80" placeholder="主角 / 配角 / 反派…" :disabled="saving">
            </label>
            <label class="ns-cm-field">
              <span class="ns-label">别名 / 称呼</span>
              <input v-model="aliasesText" class="ns-cm-input" placeholder="青儿、阿青（逗号或顿号分隔）" :disabled="saving">
            </label>
            <label class="ns-cm-field">
              <span class="ns-label">标签</span>
              <input v-model="tagsText" class="ns-cm-input" placeholder="用逗号分隔" :disabled="saving">
            </label>
          </div>

          <label class="ns-cm-field">
            <span class="ns-label">摘要 / 一句话定位</span>
            <textarea v-model="characterDraft.summary" class="ns-cm-textarea" rows="2" :disabled="saving"></textarea>
          </label>
          <label class="ns-cm-field">
            <span class="ns-label">身份 / 出身 / 所属</span>
            <textarea v-model="characterDraft.identity" class="ns-cm-textarea" rows="2" :disabled="saving"></textarea>
          </label>
          <label class="ns-cm-field">
            <span class="ns-label">默认外貌 / 体征</span>
            <textarea v-model="characterDraft.appearance" class="ns-cm-textarea" rows="2" :disabled="saving"></textarea>
          </label>
          <label class="ns-cm-field">
            <span class="ns-label">默认衣着</span>
            <textarea v-model="characterDraft.outfit" class="ns-cm-textarea" rows="2" :disabled="saving"></textarea>
          </label>
          <label class="ns-cm-field">
            <span class="ns-label">性格 / 行为准则</span>
            <textarea v-model="characterDraft.personality" class="ns-cm-textarea" rows="2" :disabled="saving"></textarea>
          </label>
          <label class="ns-cm-field">
            <span class="ns-label">说话方式 / 口头禅</span>
            <textarea v-model="characterDraft.speechStyle" class="ns-cm-textarea" rows="2" :disabled="saving"></textarea>
          </label>
          <label class="ns-cm-field">
            <span class="ns-label">能力 / 技能 / 弱点</span>
            <textarea v-model="characterDraft.abilities" class="ns-cm-textarea" rows="2" :disabled="saving"></textarea>
          </label>
          <label class="ns-cm-field">
            <span class="ns-label">目标 / 动机 / 恐惧</span>
            <textarea v-model="characterDraft.motivation" class="ns-cm-textarea" rows="2" :disabled="saving"></textarea>
          </label>
          <label class="ns-cm-field">
            <span class="ns-label">关系</span>
            <textarea v-model="characterDraft.relations" class="ns-cm-textarea" rows="2" :disabled="saving"></textarea>
          </label>
          <label class="ns-cm-field">
            <span class="ns-label">备注</span>
            <textarea v-model="characterDraft.notes" class="ns-cm-textarea" rows="2" :disabled="saving"></textarea>
          </label>

          <section class="ns-cm-timeline">
            <div class="ns-cm-timeline-head">
              <div>
                <h4>状态时间线（{{ currentCharacter?.states.length ?? 0 }}）</h4>
                <p class="ns-cm-hint">
                  状态只保存相对上一状态发生变化的字段；没有填写的字段继承上一状态或角色档案。
                </p>
              </div>
              <button
                class="ns-btn ns-btn--small"
                :disabled="saving || characterDirty || !currentCharacter"
                @click="addState"
              >
                ＋ 添加状态
              </button>
            </div>
            <p v-if="characterDirty" class="ns-cm-hint">保存角色档案后才能修改状态时间线。</p>
            <p v-if="!currentCharacter" class="ns-cm-hint">请先保存角色，再添加状态。</p>
            <p v-else-if="timelineStates.length === 0" class="ns-cm-empty">
              还没有状态。可以在加料时让 AI 建立，也可以手动添加。
            </p>
            <div v-else class="ns-cm-state-list">
              <div v-for="state in timelineStates" :key="state.id" class="ns-cm-state">
                <div class="ns-cm-state-head">
                  <strong>{{ novel ? formatChapterOptionLabel(novel, state.chapterId) : '未知章节' }}</strong>
                  <span class="ns-cm-source">{{ state.source === 'ai' ? 'AI' : '手动' }}</span>
                </div>
                <p class="ns-cm-state-note">{{ stateNoteLabel(state) }}</p>
                <p class="ns-cm-state-summary">{{ summarizeCharacterStateOverrides(state.data, 100) }}</p>
                <div class="ns-cm-state-actions">
                  <button
                    class="ns-btn ns-btn--small"
                    :disabled="saving || characterDirty"
                    @click="editState(state)"
                  >
                    编辑
                  </button>
                  <button
                    class="ns-btn ns-btn--small ns-btn--danger"
                    :disabled="saving || characterDirty"
                    @click="deleteState(state)"
                  >
                    {{ deletingStateId === state.id ? '再点确认' : '删除' }}
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>

        <footer class="ns-modal-foot">
          <button
            v-if="currentCharacter"
            class="ns-btn ns-btn--danger"
            :disabled="saving"
            @click="requestDeleteCharacter"
          >
            {{ deleteCharacterConfirm ? '再点确认删除' : '删除角色' }}
          </button>
          <span class="ns-spacer"></span>
          <button class="ns-btn" :disabled="saving" @click="requestBack">返回列表</button>
          <button class="ns-btn ns-btn--primary" :disabled="saving" @click="saveCharacter">保存角色</button>
        </footer>
      </template>

      <template v-else-if="view === 'state' && stateDraft">
        <header class="ns-modal-head">
          <div class="ns-cm-title-row">
            <button class="ns-modal-close ns-cm-back" aria-label="返回角色" @click="requestBack">←</button>
            <div>
              <h3>{{ stateIsNew ? '添加角色状态' : '编辑角色状态' }}</h3>
              <p class="ns-modal-sub">{{ currentCharacter?.name }} · {{ stateDraft.source === 'ai' ? 'AI 建立' : '手动建立' }}</p>
            </div>
          </div>
          <button class="ns-modal-close" aria-label="关闭角色库" :disabled="saving" @click="attemptClose">✕</button>
        </header>

        <div class="ns-modal-body">
          <p v-if="error" class="ns-error">{{ error }}</p>
          <label class="ns-cm-field">
            <span class="ns-label">所属章节</span>
            <select v-model="stateDraft.chapterId" class="ns-cm-input" :disabled="saving">
              <option v-for="(chapter, index) in novel?.chapters ?? []" :key="chapter.id" :value="chapter.id">
                第 {{ index + 1 }} 章《{{ chapter.title }}》
              </option>
            </select>
          </label>
          <label class="ns-cm-field">
            <span class="ns-label">说明 / 判断依据（可选）</span>
            <textarea
              v-model="stateDraft.note"
              class="ns-cm-textarea"
              rows="2"
              placeholder="为什么在这里记录这条状态"
              :disabled="saving"
            ></textarea>
          </label>
          <p class="ns-cm-hint">
            留空表示不改变（继承上一状态或角色档案）。每个填写的字段请写变化后的完整内容。
          </p>

          <div class="ns-cm-state-fields">
            <label v-for="key in CHARACTER_STATE_FIELD_KEYS" :key="key" class="ns-cm-field">
              <span class="ns-label">{{ CHARACTER_STATE_FIELD_LABELS[key] }}</span>
              <textarea
                v-model="stateDraft.data[key]"
                class="ns-cm-textarea"
                rows="2"
                :placeholder="STATE_FIELD_PLACEHOLDERS[key]"
                :disabled="saving"
              ></textarea>
            </label>
          </div>
        </div>

        <footer class="ns-modal-foot">
          <span class="ns-spacer"></span>
          <button class="ns-btn" :disabled="saving" @click="requestBack">取消</button>
          <button class="ns-btn ns-btn--primary" :disabled="saving" @click="saveState">保存状态</button>
        </footer>
      </template>

      <div v-if="pendingDiscard" class="ns-cm-confirm">
        <div class="ns-cm-confirm-card">
          <h4>放弃未保存的更改？</h4>
          <p>当前角色档案或状态还没有保存，丢弃后无法恢复。</p>
          <div class="ns-cm-confirm-actions">
            <button class="ns-btn" @click="pendingDiscard = null">继续编辑</button>
            <button class="ns-btn ns-btn--danger-solid" @click="applyPendingDiscard">丢弃</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ns-character-manager {
  position: relative;
  width: min(100%, 640px);
  max-height: 100%;
}

.ns-cm-hint {
  margin: 0;
  font-size: 12px;
  line-height: 1.6;
  color: var(--ttce-text-muted);
}

.ns-cm-list-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ns-cm-empty {
  padding: 18px 12px;
  border-radius: 12px;
  border: 1px dashed var(--ttce-border);
  font-size: 13px;
  line-height: 1.6;
  color: var(--ttce-text-muted);
  text-align: center;
}

.ns-cm-cards {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ns-cm-card {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 3px;
  width: 100%;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid var(--ttce-border);
  background: var(--ttce-bg-1);
  color: var(--ttce-text);
  text-align: left;
  font: inherit;
  cursor: pointer;
}

.ns-cm-card:hover {
  border-color: var(--ttce-border-strong);
}

.ns-cm-card-top {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.ns-cm-name {
  font-size: 15px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ns-cm-role {
  flex-shrink: 0;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--ttce-chip-bg);
  font-size: 11px;
  color: var(--ttce-text-muted);
}

.ns-cm-sub,
.ns-cm-summary {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--ttce-text-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ns-cm-meta {
  font-size: 11px;
  color: var(--ttce-text-muted);
}

.ns-cm-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.ns-cm-back {
  font-size: 17px;
}

.ns-cm-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

@media (max-width: 520px) {
  .ns-cm-grid {
    grid-template-columns: 1fr;
  }
}

.ns-cm-field {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 5px;
}

.ns-cm-input,
.ns-cm-textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid var(--ttce-control-border);
  background: var(--ttce-control-bg);
  color: var(--ttce-text);
  font-family: inherit;
  font-size: 14px;
  line-height: 1.5;
}

.ns-cm-input {
  min-height: 38px;
}

.ns-cm-textarea {
  resize: vertical;
  min-height: 56px;
  line-height: 1.6;
}

.ns-cm-input:focus,
.ns-cm-textarea:focus {
  outline: none;
  border-color: var(--ttce-control-border-focus);
  box-shadow: var(--ttce-control-shadow-focus);
}

.ns-cm-timeline {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 6px;
  padding-top: 14px;
  border-top: 1px solid var(--ttce-border);
}

.ns-cm-timeline-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.ns-cm-timeline-head h4 {
  margin: 0 0 3px;
  font-size: 14px;
}

.ns-cm-state-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ns-cm-state {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid var(--ttce-border);
  background: var(--ttce-bg-1);
}

.ns-cm-state-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ns-cm-source {
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--ttce-chip-bg);
  color: var(--ttce-text-muted);
  font-size: 11px;
}

.ns-cm-state-note {
  margin: 0;
  font-size: 12px;
  color: var(--ttce-text-muted);
  line-height: 1.45;
}

.ns-cm-state-summary {
  margin: 0;
  font-size: 13px;
  line-height: 1.55;
  color: var(--ttce-text);
  word-break: break-word;
}

.ns-cm-state-actions {
  display: flex;
  gap: 6px;
  margin-top: 2px;
}

.ns-cm-state-fields {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ns-cm-confirm {
  position: absolute;
  inset: 0;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: var(--ttce-backdrop);
}

.ns-cm-confirm-card {
  width: min(100%, 320px);
  padding: 16px;
  border-radius: 14px;
  border: 1px solid var(--ttce-border-strong);
  background: var(--ttce-bg-2);
  box-shadow: var(--ttce-shadow-dialog);
}

.ns-cm-confirm-card h4 {
  margin: 0 0 6px;
  font-size: 15px;
}

.ns-cm-confirm-card p {
  margin: 0 0 12px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--ttce-text-muted);
}

.ns-cm-confirm-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
</style>
