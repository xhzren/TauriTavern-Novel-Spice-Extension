<script setup lang="ts">
import { computed, ref } from 'vue';
import type { NovelSpiceFeatureController } from '../controller';
import {
    formatChapterOptionLabel,
    getSelectableCharacterStates,
    resolveCharacterStateData,
    summarizeCharacterStateOverrides,
    type CharacterState,
    type NovelCharacter,
} from '../characters';
import type { DialogCharacterPlanItem } from '../controller';

const props = defineProps<{ controller: NovelSpiceFeatureController }>();

const dialog = computed(() => props.controller.state.dialog!);
const novel = computed(() => props.controller.state.activeNovel);
const chapterId = computed(() => dialog.value.target.chapterId);
const maxGap = computed(() => props.controller.state.settings.characterStateMaxGap);
const anyBusy = computed(() => Boolean(dialog.value.characterBusyId));

const addCharacterId = ref('');

const characterMap = computed(() => {
    const map = new Map<string, NovelCharacter>();
    for (const character of novel.value?.characters ?? []) {
        map.set(character.id, character);
    }
    return map;
});

const unplannedCharacters = computed(() => {
    const planned = new Set(dialog.value.characterPlan.map((item) => item.characterId));
    return (novel.value?.characters ?? []).filter((character) => !planned.has(character.id));
});

function getCharacter(characterId: string): NovelCharacter | null {
    return characterMap.value.get(characterId) ?? null;
}

function getStates(characterId: string): CharacterState[] {
    const character = getCharacter(characterId);
    const book = novel.value;
    if (!character || !book) {
        return [];
    }
    return getSelectableCharacterStates(character, book, chapterId.value);
}

function truncate(text: string, maxLength: number): string {
    const single = text.replace(/\s+/g, ' ').trim();
    return single.length > maxLength ? `${single.slice(0, maxLength)}…` : single;
}

function stateOptionLabel(characterId: string, state: CharacterState): string {
    const character = getCharacter(characterId);
    const book = novel.value;
    if (!character || !book) {
        return '';
    }
    const effective = resolveCharacterStateData(character, book, { stateId: state.id });
    const bits = [effective.status, effective.location].map((value) => value.trim()).filter(Boolean);
    const summary = bits.length > 0
        ? bits.join(' · ')
        : summarizeCharacterStateOverrides(state.data, 36);
    const chapterLabel = formatChapterOptionLabel(book, state.chapterId);
    return `${chapterLabel} · ${truncate(summary, 42)}`;
}

function resolvedLabel(item: DialogCharacterPlanItem): string {
    if (item.use === 'skip') {
        return '不注入此角色';
    }
    if (item.use === 'profile') {
        return '仅使用基础档案（不引用状态）';
    }
    const book = novel.value;
    const label = book && item.stateChapterId
        ? formatChapterOptionLabel(book, item.stateChapterId)
        : '未知章节';
    const gapText = item.gap === null ? '' : `，距当前 ${item.gap} 章`;
    return `使用 ${label}${gapText}${item.autoSelected ? ' · 自动选择' : ''}`;
}

function badgeLabel(item: DialogCharacterPlanItem): string {
    if (item.needsDecision) {
        return '需确认';
    }
    if (item.autoSelected) {
        return '自动使用';
    }
    return '已确认';
}

function badgeClass(item: DialogCharacterPlanItem): string {
    if (item.needsDecision) {
        return 'ns-char-badge--warn';
    }
    if (item.autoSelected) {
        return 'ns-char-badge--auto';
    }
    return 'ns-char-badge--ok';
}

function onSelectState(item: DialogCharacterPlanItem, event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    props.controller.setCharacterPlanStateSelection(item.characterId, value);
}

function busyText(item: DialogCharacterPlanItem): string {
    return `AI 正在建立「${item.characterName}」的角色状态，请稍候…`;
}

function addSelectedCharacter() {
    if (!addCharacterId.value) {
        return;
    }
    props.controller.addCharacterToDialogPlan(addCharacterId.value);
    addCharacterId.value = '';
}
</script>

<template>
  <section class="ns-char-setup" role="dialog" aria-label="角色状态设置">
    <header class="ns-modal-head">
      <div>
        <h3>角色状态设置</h3>
        <p class="ns-modal-sub">确认加料时要参考的角色状态</p>
      </div>
      <button
        class="ns-modal-close"
        aria-label="关闭角色状态设置"
        :disabled="anyBusy"
        @click="controller.closeCharacterSetup()"
      >
        ✕
      </button>
    </header>

    <div class="ns-modal-body">
      <p class="ns-setup-hint">
        最近状态在 {{ maxGap }} 章内会自动使用；超过这个间隔或尚无状态时，请选择历史状态，或基于当前章节让 AI 建立状态。
        AI 建立状态使用单独的角色状态提示词，只读取当前加料位置之前的原文。
      </p>

      <p v-if="dialog.characterError" class="ns-error">{{ dialog.characterError }}</p>
      <p v-if="dialog.characterMessage" class="ns-setup-message">{{ dialog.characterMessage }}</p>

      <div v-if="dialog.characterPlan.length === 0" class="ns-setup-empty">
        当前章节和加料要求里没有匹配到角色。
      </div>

      <div
        v-for="item in dialog.characterPlan"
        :key="item.characterId"
        class="ns-char-card"
        :class="{ 'ns-char-card--pending': item.needsDecision }"
      >
        <div class="ns-char-head">
          <strong class="ns-char-name">{{ item.characterName }}</strong>
          <span class="ns-char-badge" :class="badgeClass(item)">{{ badgeLabel(item) }}</span>
        </div>

        <template v-if="getCharacter(item.characterId)">
          <template v-if="item.needsDecision">
            <template v-if="getStates(item.characterId).length > 0">
              <label class="ns-label" :for="`ns-plan-state-${item.characterId}`">选择历史状态</label>
              <select
                :id="`ns-plan-state-${item.characterId}`"
                class="ns-setup-select"
                :value="item.stateId ?? ''"
                :disabled="anyBusy"
                @change="onSelectState(item, $event)"
              >
                <option v-for="state in getStates(item.characterId)" :key="state.id" :value="state.id">
                  {{ stateOptionLabel(item.characterId, state) }}
                </option>
              </select>
            </template>
            <p v-else class="ns-hint-line">尚无历史状态，可以让 AI 基于当前章节建立初始状态。</p>

            <div class="ns-char-actions">
              <button
                v-if="getStates(item.characterId).length > 0"
                class="ns-btn ns-btn--small ns-btn--primary"
                :disabled="anyBusy"
                @click="controller.confirmCharacterPlanChoice(item.characterId)"
              >
                使用所选状态
              </button>
              <button
                class="ns-btn ns-btn--small"
                :disabled="anyBusy"
                @click="controller.buildCharacterStateForDialog(item.characterId)"
              >
                基于当前章节建立状态
              </button>
              <button
                class="ns-btn ns-btn--small"
                :disabled="anyBusy"
                @click="controller.chooseCharacterProfile(item.characterId)"
              >
                仅用基础档案
              </button>
              <button
                class="ns-btn ns-btn--small"
                :disabled="anyBusy"
                @click="controller.skipCharacter(item.characterId)"
              >
                不注入
              </button>
            </div>
          </template>

          <template v-else>
            <p class="ns-char-status">{{ resolvedLabel(item) }}</p>
            <div class="ns-char-actions">
              <button
                class="ns-btn ns-btn--small"
                :disabled="anyBusy"
                @click="controller.reopenCharacterDecision(item.characterId)"
              >
                改选
              </button>
            </div>
          </template>

          <p v-if="dialog.characterBusyId === item.characterId" class="ns-char-busy">
            {{ busyText(item) }}
          </p>
        </template>
        <p v-else class="ns-hint-line">这个角色已不在角色库中。</p>
      </div>

      <div v-if="unplannedCharacters.length > 0" class="ns-setup-add">
        <label class="ns-label" for="ns-add-plan-character">手动补充角色（自动匹配未涵盖时）</label>
        <div class="ns-setup-add-row">
          <select
            id="ns-add-plan-character"
            v-model="addCharacterId"
            class="ns-setup-select"
            :disabled="anyBusy"
          >
            <option value="">选择角色…</option>
            <option v-for="character in unplannedCharacters" :key="character.id" :value="character.id">
              {{ character.name }}
            </option>
          </select>
          <button
            class="ns-btn ns-btn--small"
            :disabled="anyBusy || !addCharacterId"
            @click="addSelectedCharacter"
          >
            添加
          </button>
        </div>
      </div>

      <div v-else-if="(novel?.characters.length ?? 0) === 0" class="ns-setup-empty">
        这本书还没有角色。可以先在阅读页点「角色」建立角色库，再回来设置状态。
      </div>
    </div>

    <footer class="ns-modal-foot">
      <span class="ns-setup-foot-hint">
        {{ dialog.characterPlan.filter((item) => item.needsDecision).length > 0
          ? `还有 ${dialog.characterPlan.filter((item) => item.needsDecision).length} 个角色待确认`
          : '全部角色状态已确认' }}
      </span>
      <span class="ns-spacer"></span>
      <button
        class="ns-btn ns-btn--primary"
        :disabled="anyBusy"
        @click="controller.closeCharacterSetup()"
      >
        完成
      </button>
    </footer>
  </section>
</template>

<style scoped>
.ns-char-setup {
  position: absolute;
  inset: 0;
  z-index: 8;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
  background: var(--ttce-bg-2);
  color: var(--ttce-text);
}

.ns-setup-hint {
  margin: 0;
  font-size: 12px;
  line-height: 1.65;
  color: var(--ttce-text-muted);
}

.ns-setup-message {
  margin: 0;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid var(--ttce-accent-green-soft-text);
  color: var(--ttce-accent-green-soft-text);
  font-size: 12px;
  line-height: 1.55;
}

.ns-setup-empty {
  padding: 18px 12px;
  border-radius: 12px;
  border: 1px dashed var(--ttce-border);
  font-size: 13px;
  line-height: 1.6;
  color: var(--ttce-text-muted);
  text-align: center;
}

.ns-char-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid var(--ttce-border);
  background: var(--ttce-bg-1);
}

.ns-char-card--pending {
  border-color: var(--ttce-accent-amber-soft-text);
}

.ns-char-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ns-char-name {
  min-width: 0;
  font-size: 14px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ns-char-badge {
  flex-shrink: 0;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  line-height: 1.5;
}

.ns-char-badge--warn {
  background: var(--ttce-accent-amber-soft-bg);
  color: var(--ttce-accent-amber-soft-text);
}

.ns-char-badge--auto {
  background: var(--ttce-accent-blue-soft-bg);
  color: var(--ttce-accent-blue-soft-text);
}

.ns-char-badge--ok {
  background: var(--ttce-accent-green-soft-bg);
  color: var(--ttce-accent-green-soft-text);
}

.ns-setup-select {
  width: 100%;
  min-height: 38px;
  padding: 6px 8px;
  border-radius: 9px;
  border: 1px solid var(--ttce-control-border);
  background: var(--ttce-control-bg);
  color: var(--ttce-text);
  font-size: 13px;
  box-sizing: border-box;
}

.ns-char-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.ns-char-status {
  margin: 0;
  font-size: 13px;
  line-height: 1.55;
  color: var(--ttce-text);
}

.ns-char-busy {
  margin: 0;
  font-size: 12px;
  color: var(--ttce-text-muted);
}

.ns-setup-add {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ns-setup-add-row {
  display: flex;
  gap: 8px;
  align-items: center;
}

.ns-setup-add-row .ns-setup-select {
  flex: 1;
  min-width: 0;
}

.ns-setup-foot-hint {
  font-size: 12px;
  color: var(--ttce-text-muted);
}

.ns-hint-line {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--ttce-text-muted);
}
</style>
