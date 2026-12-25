import type { NovelBook } from './model';

/**
 * 角色库与状态时间线。
 *
 * 设计要点：
 * - 角色基础档案保存「初登场 / 默认值」。
 * - 状态记录（CharacterState）按章节追加，只保存相对上一状态的**稀疏覆盖字段**；
 *   每个被覆盖的字段保存变化后的完整文本，未填写的字段继承上一状态或基础档案。
 * - 这样修正基础档案会作用到所有未覆盖该字段的章节，外貌、身份、性格、能力等也可随剧情变化。
 */

const ID_PATTERN = /^[A-Za-z0-9_-][A-Za-z0-9_.-]{0,79}$/;

export const CHARACTER_STATE_FIELD_KEYS = [
    'status',
    'location',
    'identity',
    'appearance',
    'outfit',
    'personality',
    'abilities',
    'knowledge',
    'goal',
    'relations',
    'notes',
] as const;

export type CharacterStateFieldKey = (typeof CHARACTER_STATE_FIELD_KEYS)[number];

export type CharacterStateData = Record<CharacterStateFieldKey, string>;

export type CharacterStateOverrides = Partial<Record<CharacterStateFieldKey, string>>;

export type CharacterStateSource = 'manual' | 'ai';

export const CHARACTER_STATE_FIELD_LABELS: Record<CharacterStateFieldKey, string> = {
    status: '处境/健康',
    location: '位置',
    identity: '身份',
    appearance: '外貌',
    outfit: '衣着',
    personality: '性格',
    abilities: '能力',
    knowledge: '已知信息',
    goal: '目标',
    relations: '关系',
    notes: '其他',
};

export interface CharacterState {
    id: string;
    chapterId: string;
    /** 创建该状态时的章节内插入位置（可选）。 */
    anchor: number | null;
    source: CharacterStateSource;
    /** 建立原因 / 变化摘要 / AI 判断说明。 */
    note: string;
    /** 相对上一状态的稀疏覆盖；空字段表示继承。 */
    data: CharacterStateOverrides;
    createdAt: number;
    updatedAt: number;
}

export interface NovelCharacter {
    id: string;
    name: string;
    aliases: string[];
    role: string;
    summary: string;
    /** 以下为默认 / 初登场档案；状态时间线可覆盖其中的同名动态字段。 */
    identity: string;
    appearance: string;
    outfit: string;
    personality: string;
    speechStyle: string;
    abilities: string;
    motivation: string;
    relations: string;
    notes: string;
    tags: string[];
    states: CharacterState[];
    createdAt: number;
    updatedAt: number;
}

export const DEFAULT_CHARACTER_STATE_MAX_GAP = 10;
export const DEFAULT_CHARACTER_STATE_CONTEXT_CHARS = 12000;
export const MIN_CHARACTER_STATE_CONTEXT_CHARS = 2000;
export const MAX_CHARACTER_STATE_CONTEXT_CHARS = 60000;

/* ------------------------------------------------------------------ */
/* 基础工具                                                             */
/* ------------------------------------------------------------------ */

function createCharacterId(prefix: string): string {
    const random = Math.random().toString(36).slice(2, 8);
    return `${prefix}-${Date.now().toString(36)}-${random}`;
}

function normalizeCharacterText(text: string): string {
    return text
        .replace(/^\uFEFF/, '')
        .replace(/\r\n?/g, '\n')
        .replace(/\u0000/g, '');
}

function readText(value: unknown): string {
    return typeof value === 'string' ? normalizeCharacterText(value).trim() : '';
}

function readLongText(value: unknown): string {
    return typeof value === 'string' ? normalizeCharacterText(value).trim() : '';
}

function readStringList(value: unknown, limit = 30): string[] {
    if (!Array.isArray(value)) {
        return [];
    }
    const result: string[] = [];
    const seen = new Set<string>();
    for (const entry of value) {
        if (typeof entry !== 'string') {
            continue;
        }
        const text = normalizeCharacterText(entry).trim();
        if (!text || seen.has(text)) {
            continue;
        }
        seen.add(text);
        result.push(text);
        if (result.length >= limit) {
            break;
        }
    }
    return result;
}

function readTimestamp(value: unknown): number {
    return typeof value === 'number' && Number.isFinite(value) && value > 0
        ? Math.floor(value)
        : Date.now();
}

function readFiniteNumber(value: unknown): number | null {
    return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function safeId(value: unknown, prefix: string): string {
    return typeof value === 'string' && ID_PATTERN.test(value) ? value : createCharacterId(prefix);
}

/* ------------------------------------------------------------------ */
/* 创建与规范化                                                         */
/* ------------------------------------------------------------------ */

export function createNovelCharacter(): NovelCharacter {
    const now = Date.now();
    return {
        id: createCharacterId('char'),
        name: '',
        aliases: [],
        role: '',
        summary: '',
        identity: '',
        appearance: '',
        outfit: '',
        personality: '',
        speechStyle: '',
        abilities: '',
        motivation: '',
        relations: '',
        notes: '',
        tags: [],
        states: [],
        createdAt: now,
        updatedAt: now,
    };
}

export function normalizeCharacterStateOverrides(value: unknown): CharacterStateOverrides {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
        return {};
    }
    const record = value as Record<string, unknown>;
    const data: CharacterStateOverrides = {};
    for (const key of CHARACTER_STATE_FIELD_KEYS) {
        const text = readLongText(record[key]);
        if (text) {
            data[key] = text;
        }
    }
    return data;
}

export function normalizeCharacterState(raw: unknown): CharacterState | null {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
        return null;
    }
    const record = raw as Record<string, unknown>;
    const chapterId = readText(record.chapterId);
    if (!chapterId) {
        return null;
    }

    const anchorValue = readFiniteNumber(record.anchor);
    const createdAt = readTimestamp(record.createdAt);
    return {
        id: safeId(record.id, 'cst'),
        chapterId,
        anchor: anchorValue !== null && anchorValue >= 0 ? Math.floor(anchorValue) : null,
        source: record.source === 'ai' ? 'ai' : 'manual',
        note: readLongText(record.note),
        data: normalizeCharacterStateOverrides(record.data),
        createdAt,
        updatedAt: typeof record.updatedAt === 'number'
            ? readTimestamp(record.updatedAt)
            : createdAt,
    };
}

export function normalizeNovelCharacter(raw: unknown): NovelCharacter | null {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
        return null;
    }
    const record = raw as Record<string, unknown>;
    const name = readText(record.name).slice(0, 120);
    if (!name) {
        return null;
    }

    const createdAt = readTimestamp(record.createdAt);
    const rawStates = Array.isArray(record.states) ? record.states : [];
    const states: CharacterState[] = [];
    const usedStateIds = new Set<string>();
    for (const rawState of rawStates) {
        const state = normalizeCharacterState(rawState);
        if (!state) {
            continue;
        }
        while (usedStateIds.has(state.id)) {
            state.id = createCharacterId('cst');
        }
        usedStateIds.add(state.id);
        states.push(state);
    }

    return {
        id: safeId(record.id, 'char'),
        name,
        aliases: readStringList(record.aliases).filter((alias) => alias !== name),
        role: readText(record.role).slice(0, 80),
        summary: readLongText(record.summary),
        identity: readLongText(record.identity),
        appearance: readLongText(record.appearance),
        outfit: readLongText(record.outfit),
        personality: readLongText(record.personality),
        speechStyle: readLongText(record.speechStyle),
        abilities: readLongText(record.abilities),
        motivation: readLongText(record.motivation),
        relations: readLongText(record.relations),
        notes: readLongText(record.notes),
        tags: readStringList(record.tags),
        states,
        createdAt,
        updatedAt: typeof record.updatedAt === 'number'
            ? readTimestamp(record.updatedAt)
            : createdAt,
    };
}

/* ------------------------------------------------------------------ */
/* 章节索引与状态解析                                                   */
/* ------------------------------------------------------------------ */

export function getChapterIndexById(book: NovelBook, chapterId: string | null | undefined): number {
    if (!chapterId) {
        return -1;
    }
    return book.chapters.findIndex((chapter) => chapter.id === chapterId);
}

export function getCharacterStateChapterIndex(book: NovelBook, state: CharacterState): number {
    return getChapterIndexById(book, state.chapterId);
}

/**
 * 按章节顺序、创建时间升序排列角色状态；引用不存在章节的状态会被忽略。
 */
export function getOrderedCharacterStates(character: NovelCharacter, book: NovelBook): CharacterState[] {
    return character.states
        .map((state, index) => ({
            state,
            index,
            chapterIndex: getCharacterStateChapterIndex(book, state),
        }))
        .filter((entry) => entry.chapterIndex >= 0)
        .sort((left, right) => (
            left.chapterIndex - right.chapterIndex
            || left.state.createdAt - right.state.createdAt
            || left.index - right.index
        ))
        .map((entry) => entry.state);
}

export function getCharacterBaseStateData(character: NovelCharacter): CharacterStateData {
    return {
        status: '',
        location: '',
        identity: character.identity,
        appearance: character.appearance,
        outfit: character.outfit,
        personality: character.personality,
        abilities: character.abilities,
        knowledge: '',
        goal: '',
        relations: character.relations,
        notes: character.notes,
    };
}

function applyStateOverrides(data: CharacterStateData, overrides: CharacterStateOverrides): void {
    for (const key of CHARACTER_STATE_FIELD_KEYS) {
        const value = overrides[key];
        if (typeof value === 'string' && value.trim()) {
            data[key] = value.trim();
        }
    }
}

export type CharacterStateResolutionTarget =
    | { chapterId: string }
    | { stateId: string };

/**
 * 解析某个章节（包含该章节内所有状态）或某个具体状态之后的完整有效状态。
 * 未覆盖的字段继承上一状态，再回退到基础档案。
 */
export function resolveCharacterStateData(
    character: NovelCharacter,
    book: NovelBook,
    target: CharacterStateResolutionTarget,
): CharacterStateData {
    const data = getCharacterBaseStateData(character);
    const ordered = getOrderedCharacterStates(character, book);

    if ('stateId' in target) {
        const index = ordered.findIndex((state) => state.id === target.stateId);
        if (index < 0) {
            return data;
        }
        for (let cursor = 0; cursor <= index; cursor += 1) {
            applyStateOverrides(data, ordered[cursor].data);
        }
        return data;
    }

    const chapterIndex = getChapterIndexById(book, target.chapterId);
    if (chapterIndex < 0) {
        return data;
    }
    for (const state of ordered) {
        if (getCharacterStateChapterIndex(book, state) > chapterIndex) {
            break;
        }
        applyStateOverrides(data, state.data);
    }
    return data;
}

/**
 * 不晚于当前章节的有效状态条目（按章节顺序升序）。
 */
export function getUsableCharacterStates(
    character: NovelCharacter,
    book: NovelBook,
    chapterId: string,
): CharacterState[] {
    const chapterIndex = getChapterIndexById(book, chapterId);
    if (chapterIndex < 0) {
        return [];
    }
    return getOrderedCharacterStates(character, book).filter((state) => (
        getCharacterStateChapterIndex(book, state) <= chapterIndex
    ));
}

export function getSelectableCharacterStates(
    character: NovelCharacter,
    book: NovelBook,
    chapterId: string,
): CharacterState[] {
    return getUsableCharacterStates(character, book, chapterId).slice().reverse();
}

export function getLatestCharacterStateAtChapter(
    character: NovelCharacter,
    book: NovelBook,
    chapterId: string,
): CharacterState | null {
    const usable = getUsableCharacterStates(character, book, chapterId);
    return usable.length > 0 ? usable[usable.length - 1] : null;
}

export function getCharacterStateGap(
    book: NovelBook,
    state: CharacterState,
    chapterId: string,
): number | null {
    const current = getChapterIndexById(book, chapterId);
    const stateIndex = getCharacterStateChapterIndex(book, state);
    if (current < 0 || stateIndex < 0) {
        return null;
    }
    return current - stateIndex;
}

/* ------------------------------------------------------------------ */
/* 状态差异与展示                                                       */
/* ------------------------------------------------------------------ */

const PLACEHOLDER_STATE_VALUES = new Set([
    '无变化',
    '不变',
    '同前',
    '同上',
    '与之前相同',
    '没有变化',
    '无更新',
]);

/**
 * 把 AI 给出的「变化后状态」与上一有效状态比较，只保留发生变化且有内容的字段。
 */
export function pickChangedCharacterStateFields(
    candidate: Partial<Record<CharacterStateFieldKey, unknown>> | unknown,
    previous: CharacterStateData,
): CharacterStateOverrides {
    if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
        return {};
    }
    const record = candidate as Record<string, unknown>;
    const overrides: CharacterStateOverrides = {};
    for (const key of CHARACTER_STATE_FIELD_KEYS) {
        const raw = record[key];
        if (typeof raw !== 'string') {
            continue;
        }
        const value = normalizeCharacterText(raw).trim();
        if (!value || PLACEHOLDER_STATE_VALUES.has(value)) {
            continue;
        }
        if (value === (previous[key] ?? '').trim()) {
            continue;
        }
        overrides[key] = value;
    }
    return overrides;
}

export function hasCharacterStateOverrides(overrides: CharacterStateOverrides): boolean {
    return CHARACTER_STATE_FIELD_KEYS.some((key) => Boolean(overrides[key]?.trim()));
}

export function summarizeCharacterStateOverrides(overrides: CharacterStateOverrides, maxLength = 120): string {
    const parts: string[] = [];
    for (const key of CHARACTER_STATE_FIELD_KEYS) {
        const value = overrides[key]?.trim();
        if (value) {
            const singleLine = value.replace(/\s+/g, ' ');
            parts.push(`${CHARACTER_STATE_FIELD_LABELS[key]}：${singleLine}`);
        }
    }
    if (parts.length === 0) {
        return '（未填写变化）';
    }
    const joined = parts.join('；');
    return joined.length > maxLength ? `${joined.slice(0, maxLength)}…` : joined;
}

export function formatChapterOptionLabel(book: NovelBook, chapterId: string): string {
    const index = getChapterIndexById(book, chapterId);
    if (index < 0) {
        return '未知章节';
    }
    const chapter = book.chapters[index];
    return `第 ${index + 1} 章《${chapter.title}》`;
}

/* ------------------------------------------------------------------ */
/* 角色识别与状态候选                                                   */
/* ------------------------------------------------------------------ */

export function getCharacterMentionTokens(character: NovelCharacter): string[] {
    const tokens = [character.name, ...character.aliases]
        .map((token) => token.trim().toLocaleLowerCase())
        .filter((token) => token.length >= 2);
    return [...new Set(tokens)];
}

export function textMentionsCharacter(text: string, character: NovelCharacter): boolean {
    const haystack = text.toLocaleLowerCase();
    return getCharacterMentionTokens(character).some((token) => haystack.includes(token));
}

export function findRelevantCharacters(characters: NovelCharacter[], text: string): NovelCharacter[] {
    if (!text.trim()) {
        return [];
    }
    return characters.filter((character) => textMentionsCharacter(text, character));
}
