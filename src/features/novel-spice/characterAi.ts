import { clampAnchor, type NovelBook } from './model';
import {
    CHARACTER_STATE_FIELD_KEYS,
    CHARACTER_STATE_FIELD_LABELS,
    formatChapterOptionLabel,
    getChapterIndexById,
    getCharacterBaseStateData,
    getCharacterMentionTokens,
    getCharacterStateChapterIndex,
    getLatestCharacterStateAtChapter,
    hasCharacterStateOverrides,
    pickChangedCharacterStateFields,
    resolveCharacterStateData,
    type CharacterState,
    type CharacterStateData,
    type CharacterStateOverrides,
    type NovelCharacter,
} from './characters';

export const DEFAULT_CHARACTER_STATE_SYSTEM_PROMPT = `你是小说角色状态整理助手。请根据角色基础档案、上一状态（含所在章节）以及从上一状态到当前加料位置之间的原文，判断截至当前加料位置，该角色是否需要新增一条状态记录。

只输出一个 JSON 对象，格式二选一：
无需新建：{"needNewState": false, "reason": "简短原因"}
需要新建：{"needNewState": true, "reason": "简短原因", "state": {"status": "…", "...": "…"}}

规则：
1. 只记录有原文依据的变化，不要续写、不要补设定、不要猜测原文没有写明的内容。
2. 只返回相对上一状态发生变化的字段；没有变化的字段不要返回。每个字段填写变化后的完整描述，要能脱离上下文直接读懂。
3. state 只能使用这些字段：status（处境/健康）、location（位置）、identity（身份）、appearance（外貌/体征）、outfit（衣着）、personality（性格）、abilities（能力）、knowledge（已知信息）、goal（当前目标）、relations（与重要人物的关系）、notes（其他重要事项）。
4. 外貌、衣着、身份、性格、能力等都可能变化（受伤、换装、伪装、变身、成长等）；有变化就记录。
5. 只参考当前加料位置之前的原文，不要利用之后的情节，也不要在状态中提前写后续发展。
6. 没有上一状态时，根据已有的原文建立初始状态；若原文确实没有任何可用信息，返回 {"needNewState": false, "reason": "原文不足"}。
7. 不要输出 Markdown 代码块、解释、思考过程或任何 JSON 以外的文字。`;

export interface CharacterStatePromptOptions {
    book: NovelBook;
    character: NovelCharacter;
    previousState: CharacterState | null;
    currentChapterId: string;
    currentAnchor: number;
    maxContextChars: number;
    systemPrompt?: string;
}

export interface CharacterStatePrompt {
    systemPrompt: string;
    prompt: string;
    previousStateData: CharacterStateData;
    materialChars: number;
}

export interface CharacterStateParseResult {
    needNewState: boolean;
    reason: string;
    overrides: CharacterStateOverrides;
}

/* ------------------------------------------------------------------ */
/* 发送给 AI 的原文节选                                                 */
/* ------------------------------------------------------------------ */

interface MaterialSlice {
    chapterIndex: number;
    chapterId: string;
    chapterTitle: string;
    text: string;
}

function takeTail(text: string, limit: number): string {
    if (limit <= 0) {
        return '';
    }
    if (text.length <= limit) {
        return text;
    }
    let start = Math.max(0, text.length - limit);
    const newline = text.indexOf('\n', start);
    if (newline >= 0 && newline < text.length - 20) {
        start = newline + 1;
    }
    return `……${text.slice(start).trimStart()}`;
}

function buildRelevantExcerpt(text: string, tokens: string[], maxChars: number): string {
    if (maxChars <= 80) {
        return '';
    }
    const lines = text.split('\n').map((line) => line.trimEnd()).filter((line) => line.trim().length > 0);
    if (lines.length === 0) {
        return '';
    }
    const joined = lines.join('\n');
    if (joined.length <= maxChars) {
        return joined;
    }
    if (tokens.length === 0) {
        return takeTail(joined, maxChars);
    }

    const lowerTokens = tokens.map((token) => token.toLocaleLowerCase());
    const included = new Array(lines.length).fill(false);
    let matched = false;
    for (let index = 0; index < lines.length; index += 1) {
        const lower = lines[index].toLocaleLowerCase();
        if (lowerTokens.some((token) => lower.includes(token))) {
            matched = true;
            for (let cursor = Math.max(0, index - 1); cursor <= Math.min(lines.length - 1, index + 1); cursor += 1) {
                included[cursor] = true;
            }
        }
    }
    if (!matched) {
        return '';
    }

    const selectedLines = lines
        .map((line, index) => ({ line, index }))
        .filter((entry) => included[entry.index]);
    let total = selectedLines.reduce((sum, entry) => sum + entry.line.length + 1, 0);
    let dropCount = 0;
    while (total > maxChars && dropCount < selectedLines.length - 1) {
        total -= selectedLines[dropCount].line.length + 1;
        dropCount += 1;
    }

    const kept = selectedLines.slice(dropCount);
    let result = '';
    let previousIndex = -1;
    for (const entry of kept) {
        if (previousIndex >= 0 && entry.index > previousIndex + 1) {
            result += '\n……\n';
        }
        result += `${entry.line}\n`;
        previousIndex = entry.index;
    }
    result = result.trim();
    if (dropCount > 0) {
        result = `……${result}`;
    }
    return result;
}

/**
 * 取上一状态所在位置到当前加料位置之间的原文。
 * 优先包含当前章节前半段（加料位置之前）以及提及该角色的段落；超长时按预算节选。
 */
export function buildCharacterStateMaterial(options: CharacterStatePromptOptions): string {
    const { book, character, previousState, currentChapterId } = options;
    const currentIndex = getChapterIndexById(book, currentChapterId);
    if (currentIndex < 0) {
        return '';
    }
    const previousIndex = previousState ? getChapterIndexById(book, previousState.chapterId) : -1;
    const startIndex = previousIndex >= 0 && previousIndex <= currentIndex ? previousIndex : 0;
    const currentAnchor = clampAnchor(options.currentAnchor, book.chapters[currentIndex].text.length);

    const slices: MaterialSlice[] = [];
    for (let index = startIndex; index <= currentIndex; index += 1) {
        const chapter = book.chapters[index];
        const text = chapter.text;
        const end = index === currentIndex ? currentAnchor : text.length;
        let start = 0;
        if (previousState && previousIndex === index) {
            if (previousState.anchor !== null) {
                start = clampAnchor(previousState.anchor, text.length);
            } else if (previousIndex < currentIndex) {
                start = text.length;
            }
        }
        if (end <= start) {
            continue;
        }
        const sliceText = text.slice(start, end);
        if (!sliceText.trim()) {
            continue;
        }
        slices.push({
            chapterIndex: index,
            chapterId: chapter.id,
            chapterTitle: chapter.title,
            text: sliceText,
        });
    }
    if (slices.length === 0) {
        return '';
    }

    const maxChars = Math.max(500, Math.floor(options.maxContextChars));
    const formatSlice = (slice: MaterialSlice, text: string, excerpt: boolean) => (
        `【第 ${slice.chapterIndex + 1} 章《${slice.chapterTitle}》${excerpt ? '（节选）' : ''}】\n${text}`
    );
    const fullText = slices.map((slice) => formatSlice(slice, slice.text, false)).join('\n\n');
    if (fullText.length <= maxChars) {
        return fullText;
    }

    const tokens = getCharacterMentionTokens(character);
    let remaining = maxChars;
    const selected = new Map<number, { slice: MaterialSlice; text: string; excerpt: boolean }>();
    const addSlice = (slice: MaterialSlice, text: string) => {
        const headerLength = formatSlice(slice, '', true).length;
        const cost = text.length + headerLength + 4;
        if (cost > remaining + 20) {
            return false;
        }
        selected.set(slice.chapterIndex, { slice, text, excerpt: text.trim() !== slice.text.trim() });
        remaining -= cost;
        return true;
    };

    const currentSlice = slices.find((slice) => slice.chapterIndex === currentIndex);
    if (currentSlice) {
        const currentLimit = Math.min(6000, Math.max(500, Math.floor(maxChars * 0.45)));
        const text = takeTail(currentSlice.text, currentLimit);
        addSlice(currentSlice, text);
    }

    for (let index = slices.length - 1; index >= 0; index -= 1) {
        if (remaining < 200) {
            break;
        }
        const slice = slices[index];
        if (slice.chapterIndex === currentIndex) {
            continue;
        }
        const excerpt = buildRelevantExcerpt(slice.text, tokens, Math.max(80, remaining - 80));
        if (!excerpt) {
            continue;
        }
        addSlice(slice, excerpt);
    }

    const hasEarlier = [...selected.values()].some((entry) => entry.slice.chapterIndex !== currentIndex);
    if (!hasEarlier && remaining > 300) {
        const previousSlice = slices.slice().reverse().find((slice) => slice.chapterIndex !== currentIndex);
        if (previousSlice) {
            addSlice(previousSlice, takeTail(previousSlice.text, Math.min(1000, remaining - 80)));
        }
    }

    return slices
        .filter((slice) => selected.has(slice.chapterIndex))
        .map((slice) => {
            const entry = selected.get(slice.chapterIndex)!;
            return formatSlice(slice, entry.text, entry.excerpt);
        })
        .join('\n\n');
}

/* ------------------------------------------------------------------ */
/* 提示词组装                                                           */
/* ------------------------------------------------------------------ */

function renderStateFields(data: CharacterStateData): string {
    const lines: string[] = [];
    for (const key of CHARACTER_STATE_FIELD_KEYS) {
        const value = data[key];
        if (value?.trim()) {
            lines.push(`${CHARACTER_STATE_FIELD_LABELS[key]}：${value.trim()}`);
        }
    }
    return lines.length > 0 ? lines.join('\n') : '（无）';
}

function renderBaseProfile(character: NovelCharacter): string {
    const lines: string[] = [];
    const push = (label: string, value: string) => {
        if (value.trim()) {
            lines.push(`${label}：${value.trim()}`);
        }
    };
    push('定位', character.role);
    push('摘要', character.summary);
    push('身份', character.identity);
    push('默认外貌', character.appearance);
    push('默认衣着', character.outfit);
    push('性格', character.personality);
    push('说话方式', character.speechStyle);
    push('能力', character.abilities);
    push('动机', character.motivation);
    push('关系', character.relations);
    push('备注', character.notes);
    push('标签', character.tags.join('、'));
    return lines.length > 0 ? lines.join('\n') : '（未填写基础档案）';
}

export function buildCharacterStatePrompt(options: CharacterStatePromptOptions): CharacterStatePrompt {
    const { book, character, previousState } = options;
    const previousStateData = previousState
        ? resolveCharacterStateData(character, book, { stateId: previousState.id })
        : getCharacterBaseStateData(character);
    const material = buildCharacterStateMaterial(options);
    const currentIndex = getChapterIndexById(book, options.currentChapterId);
    const currentChapter = currentIndex >= 0 ? book.chapters[currentIndex] : null;
    const currentLabel = currentChapter && currentIndex >= 0
        ? `第 ${currentIndex + 1} 章《${currentChapter.title}》`
        : '未知章节';
    const anchorPercent = currentChapter
        ? Math.round(clampAnchor(options.currentAnchor, currentChapter.text.length) / Math.max(1, currentChapter.text.length) * 100)
        : 0;
    const aliasText = character.aliases.length > 0 ? `（别名：${character.aliases.join('、')}）` : '';

    const sections: string[] = [
        `【角色】${character.name}${aliasText}`,
        `【角色基础档案】\n${renderBaseProfile(character)}`,
    ];

    if (previousState) {
        const previousLabel = formatChapterOptionLabel(book, previousState.chapterId);
        const note = previousState.note.trim() ? `\n建立说明：${previousState.note.trim()}` : '';
        sections.push(`【上一状态（${previousLabel}）】\n${renderStateFields(previousStateData)}${note}`);
    } else {
        sections.push('【上一状态】\n无历史状态。请根据角色基础档案和下方原文，建立当前章节的初始状态。');
    }

    sections.push(`【当前章节与位置】\n${currentLabel}，加料位置约在章节原文的 ${anchorPercent}% 处（只可参考该位置之前的原文）。`);
    sections.push(`【从上一状态到当前加料位置之间的相关原文】\n${material || '（没有可参考的区间原文）'}`);
    sections.push('请判断截至当前加料位置，该角色是否需要建立新状态；只返回 JSON。');

    return {
        systemPrompt: options.systemPrompt?.trim() || DEFAULT_CHARACTER_STATE_SYSTEM_PROMPT,
        prompt: sections.join('\n\n'),
        previousStateData,
        materialChars: material.length,
    };
}

/* ------------------------------------------------------------------ */
/* 解析 AI 返回的 JSON                                                  */
/* ------------------------------------------------------------------ */

function extractJsonObject(raw: string): unknown {
    let text = raw.trim();
    text = text.replace(/<(think|thinking|reasoning)>[\s\S]*?<\/\1>/gi, '').trim();
    const fenceMatch = text.match(/^```(?:json)?\s*\n?([\s\S]*?)\n?```$/i);
    if (fenceMatch) {
        text = fenceMatch[1].trim();
    }
    const first = text.indexOf('{');
    const last = text.lastIndexOf('}');
    if (first < 0 || last <= first) {
        throw new Error(`AI 返回的角色状态不是有效 JSON：${text.slice(0, 180)}`);
    }
    const objectText = text.slice(first, last + 1);
    try {
        return JSON.parse(objectText);
    } catch {
        throw new Error(`AI 返回的角色状态不是有效 JSON：${objectText.slice(0, 180)}`);
    }
}

export function parseCharacterStateResponse(
    raw: string,
    previousStateData: CharacterStateData,
): CharacterStateParseResult {
    const parsed = extractJsonObject(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('AI 返回的角色状态不是 JSON 对象。');
    }
    const record = parsed as Record<string, unknown>;
    const flag = record.needNewState;
    let needNewState: boolean;
    if (typeof flag === 'boolean') {
        needNewState = flag;
    } else if (flag === 'true' || flag === 'false') {
        needNewState = flag === 'true';
    } else if (flag === undefined && record.state && typeof record.state === 'object') {
        // 兼容省略 needNewState、只返回 state 的模型输出。
        needNewState = true;
    } else {
        throw new Error('AI 返回的角色状态缺少布尔字段 needNewState。');
    }
    const reason = typeof record.reason === 'string' ? record.reason.trim() : '';
    if (!needNewState) {
        return { needNewState: false, reason, overrides: {} };
    }
    if (!record.state || typeof record.state !== 'object' || Array.isArray(record.state)) {
        throw new Error('AI 返回了 needNewState=true，但缺少 state 对象。');
    }

    const overrides = pickChangedCharacterStateFields(record.state, previousStateData);
    if (!hasCharacterStateOverrides(overrides)) {
        return {
            needNewState: false,
            reason: reason || '与上一状态相比没有字段变化',
            overrides: {},
        };
    }
    return { needNewState: true, reason, overrides };
}

/* ------------------------------------------------------------------ */
/* 加料时注入的角色参考                                                 */
/* ------------------------------------------------------------------ */

function pushLine(lines: string[], label: string, value: string): void {
    const text = value.trim();
    if (text) {
        lines.push(`${label}：${text}`);
    }
}

/**
 * 生成给加料 AI 的单个角色参考块。state 为 null 表示仅使用基础档案。
 */
export function buildCharacterReferenceBlock(
    book: NovelBook,
    character: NovelCharacter,
    state: CharacterState | null,
): string {
    const effective = state
        ? resolveCharacterStateData(character, book, { stateId: state.id })
        : getCharacterBaseStateData(character);
    const aliasText = character.aliases.length > 0 ? `（别名：${character.aliases.join('、')}）` : '';
    const roleText = character.role.trim() ? `｜定位：${character.role.trim()}` : '';
    const lines: string[] = [`● ${character.name}${aliasText}${roleText}`];
    pushLine(lines, '摘要', character.summary);
    pushLine(lines, '身份', effective.identity);
    pushLine(lines, '外貌', effective.appearance);
    pushLine(lines, '衣着', effective.outfit);
    pushLine(lines, '性格', effective.personality);
    pushLine(lines, '说话方式', character.speechStyle);
    pushLine(lines, '能力', effective.abilities);
    pushLine(lines, '动机', character.motivation);
    pushLine(lines, '关系', effective.relations);

    if (state) {
        const stateIndex = getChapterIndexById(book, state.chapterId);
        const stateChapter = stateIndex >= 0 ? book.chapters[stateIndex] : null;
        const label = stateChapter
            ? `第 ${stateIndex + 1} 章《${stateChapter.title}》`
            : '未知章节';
        pushLine(lines, '状态章节', label);
        pushLine(lines, '当前处境', effective.status);
        pushLine(lines, '当前位置', effective.location);
        pushLine(lines, '已知信息', effective.knowledge);
        pushLine(lines, '当前目标', effective.goal);
        pushLine(lines, '其他', effective.notes);
    } else {
        pushLine(lines, '状态章节', '未引用角色状态，仅使用基础档案');
    }

    return lines.join('\n');
}

/**
 * 从角色状态时间线里找当前可用的最近状态，以及它离当前章节有多远。
 */
export function findLatestCharacterStateInfo(
    character: NovelCharacter,
    book: NovelBook,
    currentChapterId: string,
): { latest: CharacterState | null; gap: number | null; chapterIndex: number | null } {
    const latest = getLatestCharacterStateAtChapter(character, book, currentChapterId);
    if (!latest) {
        return { latest: null, gap: null, chapterIndex: null };
    }
    const currentIndex = getChapterIndexById(book, currentChapterId);
    const stateIndex = getCharacterStateChapterIndex(book, latest);
    return {
        latest,
        gap: currentIndex >= 0 && stateIndex >= 0 ? currentIndex - stateIndex : null,
        chapterIndex: stateIndex >= 0 ? stateIndex : null,
    };
}
