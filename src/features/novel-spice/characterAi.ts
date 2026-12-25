import { clampAnchor, type NovelBook } from './model';
import {
    CHARACTER_STATE_FIELD_KEYS,
    CHARACTER_STATE_FIELD_LABELS,
    createNovelCharacter,
    formatChapterOptionLabel,
    getChapterIndexById,
    getCharacterBaseStateData,
    getCharacterMentionTokens,
    getCharacterStateChapterIndex,
    getLatestCharacterStateAtChapter,
    hasCharacterStateOverrides,
    normalizeNovelCharacter,
    pickChangedCharacterStateFields,
    resolveCharacterStateData,
    type CharacterState,
    type CharacterStateData,
    type CharacterStateOverrides,
    type NovelCharacter,
} from './characters';

export const DEFAULT_CHARACTER_STATE_SYSTEM_PROMPT = `你是小说角色状态整理助手。请根据角色基础档案、上一状态（含所在章节）以及从上一状态到目标位置（加料位置或所选章节末尾，以用户消息中的目标位置为准）之间的原文，判断截至该目标位置，该角色是否需要新增一条状态记录。

只输出一个 JSON 对象，格式二选一：
无需新建：{"needNewState": false, "reason": "简短原因"}
需要新建：{"needNewState": true, "reason": "简短原因", "state": {"status": "…", "...": "…"}}

规则：
1. 只记录有原文依据的变化，不要续写、不要补设定、不要猜测原文没有写明的内容。
2. 只返回相对上一状态发生变化的字段；没有变化的字段不要返回。每个字段填写变化后的完整描述，要能脱离上下文直接读懂。
3. state 只能使用这些字段：status（处境/健康）、location（位置）、identity（身份）、appearance（外貌/体征）、outfit（衣着）、personality（性格）、abilities（能力）、knowledge（已知信息）、goal（当前目标）、relations（与重要人物的关系）、notes（其他重要事项）。
4. 外貌、衣着、身份、性格、能力等都可能变化（受伤、换装、伪装、变身、成长等）；有变化就记录。
5. 只参考目标位置之前的原文，不要利用之后的情节，也不要在状态中提前写后续发展。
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
    /**
     * enrichment：为加料弹窗内的加料位置生成状态（默认）。
     * chapter：为角色库“添加状态”生成截至所选章节末尾的状态。
     */
    scope?: CharacterStateScope;
}

export type CharacterStateScope = 'enrichment' | 'chapter';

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
    const isChapterScope = options.scope === 'chapter';
    const previousStateData = previousState
        ? resolveCharacterStateData(character, book, { stateId: previousState.id })
        : getCharacterBaseStateData(character);
    const currentIndex = getChapterIndexById(book, options.currentChapterId);
    const currentChapter = currentIndex >= 0 ? book.chapters[currentIndex] : null;
    const currentAnchor = isChapterScope && currentChapter
        ? currentChapter.text.length
        : clampAnchor(options.currentAnchor, currentChapter?.text.length ?? 0);
    const material = buildCharacterStateMaterial({ ...options, currentAnchor });
    const currentLabel = currentChapter && currentIndex >= 0
        ? `第 ${currentIndex + 1} 章《${currentChapter.title}》`
        : '未知章节';
    const anchorPercent = currentChapter
        ? Math.round(currentAnchor / Math.max(1, currentChapter.text.length) * 100)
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

    sections.push(isChapterScope
        ? `【当前章节与位置】\n${currentLabel}，目标位置为所选章节末尾（只可参考该章节及之前的原文）。`
        : `【当前章节与位置】\n${currentLabel}，加料位置约在章节原文的 ${anchorPercent}% 处（只可参考该位置之前的原文）。`);
    sections.push(`【从上一状态到${isChapterScope ? '所选章节末尾' : '当前加料位置'}之间的相关原文】\n${material || '（没有可参考的区间原文）'}`);
    if (isChapterScope) {
        sections.push('【说明】\n本次是角色库的「添加状态」，目标位置是所选章节末尾；若系统提示词提到加料位置，按所选章节末尾理解。');
    }
    sections.push(isChapterScope
        ? '请判断截至所选章节末尾，该角色是否需要新增一条状态记录；只返回 JSON。'
        : '请判断截至当前加料位置，该角色是否需要建立新状态；只返回 JSON。');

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

/* ------------------------------------------------------------------ */
/* 新建角色：从章节识别与生成档案                                       */
/* ------------------------------------------------------------------ */

export const CHARACTER_CANDIDATE_SYSTEM_PROMPT = `你是小说角色识别助手。请从给出的章节原文节选中找出有名字或称呼的人物，输出可供用户创建新角色条目的候选列表。

只输出一个 JSON 数组（不要 Markdown 代码块、不要解释、不要思考过程），最多 8 项，按在本段原文中的重要程度排序：
[{"name": "最常用的名字", "aliases": ["别名", "称呼"], "reason": "一句话依据（30 字以内）"}]

规则：
1. 只列出原文中明确出现、可以指认的人物；不要把地名、组织名、物品名当作人物。
2. 排除“已有角色”名单里的人物（包括其别名）；如果没有可列出的新人物，输出 []。
3. 只根据原文，不要猜测没有出现的设定。
4. name 优先使用全名；没有全名时使用原文中最稳定的称呼。`;

export const DEFAULT_CHARACTER_GENERATION_SYSTEM_PROMPT = `你是小说角色档案整理助手。请根据“目标角色”和下方提供的章节原文节选，为该角色生成角色档案，并给出截至目标章节末尾的初始状态。只能使用原文中有依据的信息；没有依据的字段留空字符串，不要编造。

只输出一个 JSON 对象（不要 Markdown 代码块、不要解释或思考过程）：
{
  "found": true,
  "name": "角色名",
  "aliases": ["别名"],
  "role": "定位（主角/配角/反派等）",
  "summary": "1-2 句概括",
  "identity": "身份/出身/所属",
  "appearance": "基础外貌/体征",
  "outfit": "常见衣着",
  "personality": "性格/行为准则",
  "speechStyle": "说话方式/口头禅",
  "abilities": "能力/技能/弱点",
  "motivation": "目标/动机/恐惧",
  "relations": "与重要人物的关系",
  "notes": "其他补充",
  "tags": ["标签"],
  "state": {
    "status": "处境/健康",
    "location": "位置",
    "identity": "身份",
    "appearance": "外貌",
    "outfit": "衣着",
    "personality": "性格",
    "abilities": "能力",
    "knowledge": "已知信息",
    "goal": "当前目标",
    "relations": "关系",
    "notes": "其他重要事项"
  },
  "reason": "简短依据"
}
如果提供的原文中没有该角色，返回 {"found": false, "reason": "原文中没有找到该角色"}。

规则：
1. 档案描述要归纳原文，不要大段照抄；无法确定的字段留空，不要补写臆测设定。
2. state 表示截至目标章节末尾（以提供的原文为准）的当前状态。同名状态字段如与档案不同，填写当前值；与档案相同或没有信息时可以留空。
3. 参考“章节标题线索”和原文节选；原文被省略的部分不要凭空补完。
4. 只使用目标章节及之前的内容，不要提前写之后的发展。`;

export interface CharacterCandidate {
    name: string;
    aliases: string[];
    reason: string;
}

export type CharacterGenerationProfile = Pick<
    NovelCharacter,
    | 'name'
    | 'aliases'
    | 'role'
    | 'summary'
    | 'identity'
    | 'appearance'
    | 'outfit'
    | 'personality'
    | 'speechStyle'
    | 'abilities'
    | 'motivation'
    | 'relations'
    | 'notes'
    | 'tags'
>;

export interface CharacterGenerationResult {
    found: boolean;
    reason: string;
    profile: CharacterGenerationProfile | null;
    stateOverrides: CharacterStateOverrides;
}

export interface CharacterCandidatePromptOptions {
    book: NovelBook;
    chapterId: string;
    existingNames: string[];
    maxContextChars: number;
    /** 当前阅读位置（章节内字符偏移），用于超长章节的节选窗口。 */
    focusAnchor?: number | null;
}

export interface CharacterCandidatePrompt {
    systemPrompt: string;
    prompt: string;
    materialChars: number;
}

export interface CharacterProfilePromptOptions {
    book: NovelBook;
    targetChapterId: string;
    name: string;
    aliases?: string[];
    maxContextChars: number;
}

export interface CharacterProfilePrompt {
    systemPrompt: string;
    prompt: string;
    materialChars: number;
}

export interface CharacterProfileMaterialOptions {
    book: NovelBook;
    targetChapterId: string;
    tokens: string[];
    maxChars: number;
}

function normalizeMaterialTokens(tokens: string[]): string[] {
    return [...new Set(tokens.map((token) => token.trim().toLocaleLowerCase()).filter(Boolean))];
}

function chapterContainsAnyToken(text: string, tokens: string[]): boolean {
    const haystack = text.toLocaleLowerCase();
    return tokens.some((token) => haystack.includes(token));
}

/**
 * 识别角色时只需要目标章节本身。章节过长时只截取当前阅读位置附近的一段。
 */
export function buildCharacterCandidateMaterial(
    book: NovelBook,
    chapterId: string,
    maxChars: number,
    focusAnchor: number | null = null,
): string {
    const index = getChapterIndexById(book, chapterId);
    if (index < 0) {
        return '';
    }
    const chapter = book.chapters[index];
    const header = (excerpt: boolean) => `【第 ${index + 1} 章《${chapter.title}》${excerpt ? '（节选）' : ''}】`;
    const budget = Math.max(600, Math.floor(maxChars));
    const text = chapter.text;
    if (text.length + header(false).length + 2 <= budget) {
        return `${header(false)}\n${text}`;
    }

    const limit = Math.max(300, budget - header(true).length - 4);
    let start = 0;
    let end = text.length;
    if (focusAnchor !== null && focusAnchor > 0) {
        const anchor = clampAnchor(focusAnchor, text.length);
        start = Math.max(0, anchor - Math.floor(limit * 0.35));
        const lineStart = text.lastIndexOf('\n', start);
        if (lineStart >= 0) {
            start = lineStart + 1;
        }
        end = Math.min(text.length, start + limit);
        if (end >= text.length - 20) {
            end = text.length;
            if (end - start > limit) {
                start = Math.max(0, end - limit);
            }
        }
    } else {
        end = Math.min(text.length, limit);
    }
    let excerpt = text.slice(start, end);
    if (start > 0) {
        excerpt = `……${excerpt}`;
    }
    if (end < text.length) {
        excerpt = `${excerpt}……`;
    }
    return `${header(true)}\n${excerpt}`;
}

function formatChapterMaterial(book: NovelBook, index: number, text: string, excerpt: boolean): string {
    const chapter = book.chapters[index];
    return `【第 ${index + 1} 章《${chapter.title}》${excerpt ? '（节选）' : ''}】\n${text}`;
}

function buildTargetChapterExcerpt(text: string, tokens: string[], limit: number): string {
    if (text.length <= limit) {
        return text;
    }
    const relevantLimit = Math.max(200, Math.floor(limit * 0.7));
    let head = tokens.length > 0 ? buildRelevantExcerpt(text, tokens, relevantLimit) : '';
    if (!head) {
        return takeTail(text, limit);
    }
    const remaining = limit - head.length - 10;
    if (remaining > 300) {
        const tail = takeTail(text, remaining);
        const tailCore = tail.replace(/^……/, '').trimEnd().slice(-120);
        if (tailCore && !head.includes(tailCore)) {
            const combined = `${head}\n……\n${tail}`;
            if (combined.length <= limit + 40) {
                head = combined;
            }
        }
    }
    return head.length > limit + 60 ? `……${head.slice(-limit)}` : head;
}

/**
 * 为新角色生成档案挑选原文：
 * - 短篇能装下时发送目标章节及之前全部原文；
 * - 超长时优先完整保留目标章节，再保留角色首次出场章节与最近出现的章节节选，
 *   每个节选带前后段落，章节之间用标题分隔；省略处由目录与“……”提示。
 */
export function buildCharacterProfileMaterial(options: CharacterProfileMaterialOptions): string {
    const { book } = options;
    const targetIndex = getChapterIndexById(book, options.targetChapterId);
    if (targetIndex < 0) {
        return '';
    }
    const tokens = normalizeMaterialTokens(options.tokens);
    const maxChars = Math.max(800, Math.floor(options.maxChars));
    const chapters = book.chapters.slice(0, targetIndex + 1);
    const fullText = chapters
        .map((chapter, index) => formatChapterMaterial(book, index, chapter.text, false))
        .join('\n\n');
    if (fullText.length <= maxChars) {
        return fullText;
    }

    const selected = new Map<number, { text: string; excerpt: boolean }>();
    let remaining = maxChars;
    const tryAdd = (index: number, text: string, excerpt: boolean): boolean => {
        if (!text.trim()) {
            return false;
        }
        const cost = formatChapterMaterial(book, index, text, excerpt).length + 4;
        if (cost > remaining) {
            return false;
        }
        selected.set(index, { text, excerpt });
        remaining -= cost;
        return true;
    };

    const targetChapter = book.chapters[targetIndex];
    const targetHeaderCost = formatChapterMaterial(book, targetIndex, '', true).length + 4;
    const targetBudget = Math.max(300, Math.min(maxChars - targetHeaderCost, Math.floor(maxChars * 0.6)));
    const targetText = targetChapter.text.length <= targetBudget
        ? targetChapter.text
        : buildTargetChapterExcerpt(targetChapter.text, tokens, targetBudget);
    tryAdd(targetIndex, targetText, targetText.trim() !== targetChapter.text.trim());

    if (tokens.length > 0) {
        const mentionIndices: number[] = [];
        for (let index = 0; index < targetIndex; index += 1) {
            if (chapterContainsAnyToken(book.chapters[index].text, tokens)) {
                mentionIndices.push(index);
            }
        }

        const addMention = (index: number, cap: number) => {
            if (selected.has(index) || remaining < 400) {
                return;
            }
            const headerCost = formatChapterMaterial(book, index, '', true).length + 4;
            const limit = Math.min(cap, remaining - headerCost);
            if (limit < 200) {
                return;
            }
            const excerpt = buildRelevantExcerpt(book.chapters[index].text, tokens, limit);
            if (excerpt) {
                tryAdd(index, excerpt, true);
            }
        };

        if (mentionIndices.length > 0) {
            // 首次出场章节保留角色身份/外貌等基础信息
            addMention(mentionIndices[0], 3000);
            // 再从最近出现的章节往前填充
            for (let cursor = mentionIndices.length - 1; cursor >= 1; cursor -= 1) {
                if (remaining < 400) {
                    break;
                }
                addMention(mentionIndices[cursor], 2500);
            }
        }

        const hasEarlierMention = [...selected.keys()].some((index) => index !== targetIndex);
        if (!hasEarlierMention && targetIndex > 0 && remaining > 500) {
            const prevIndex = targetIndex - 1;
            const headerCost = formatChapterMaterial(book, prevIndex, '', true).length + 4;
            const limit = Math.min(1000, remaining - headerCost);
            if (limit > 0) {
                tryAdd(prevIndex, takeTail(book.chapters[prevIndex].text, limit), true);
            }
        }
    } else if (targetIndex > 0) {
        const prevIndex = targetIndex - 1;
        const headerCost = formatChapterMaterial(book, prevIndex, '', true).length + 4;
        const limit = Math.min(2000, remaining - headerCost);
        if (limit > 0) {
            tryAdd(prevIndex, takeTail(book.chapters[prevIndex].text, limit), true);
        }
    }

    return [...selected.entries()]
        .sort((left, right) => left[0] - right[0])
        .map(([index, entry]) => formatChapterMaterial(book, index, entry.text, entry.excerpt))
        .join('\n\n');
}

function buildChapterTitleClue(book: NovelBook, targetIndex: number): string {
    const lines = book.chapters
        .slice(0, targetIndex + 1)
        .map((chapter, index) => `第 ${index + 1} 章《${chapter.title}》`);
    const text = lines.join('；');
    return text.length > 1500 ? `${text.slice(0, 1500)}……` : text;
}

export function buildCharacterCandidatePrompt(options: CharacterCandidatePromptOptions): CharacterCandidatePrompt {
    const chapterIndex = getChapterIndexById(options.book, options.chapterId);
    const material = buildCharacterCandidateMaterial(
        options.book,
        options.chapterId,
        options.maxContextChars,
        options.focusAnchor ?? null,
    );
    const chapter = chapterIndex >= 0 ? options.book.chapters[chapterIndex] : null;
    const chapterLabel = chapter && chapterIndex >= 0
        ? `第 ${chapterIndex + 1} 章《${chapter.title}》`
        : '未知章节';
    const existing = options.existingNames.map((name) => name.trim()).filter(Boolean);
    const existingText = existing.length > 0
        ? existing.slice(0, 100).join('、') + (existing.length > 100 ? ' 等' : '')
        : '（无）';
    return {
        systemPrompt: CHARACTER_CANDIDATE_SYSTEM_PROMPT,
        prompt: [
            `【书名】《${options.book.title}》`,
            `【章节】${chapterLabel}`,
            `【已有角色（不要重复列出）】\n${existingText}`,
            `【本章原文（可能是节选；……表示省略）】\n${material || '（无）'}`,
            '请列出可新建为角色条目的候选人物，只返回 JSON 数组。',
        ].join('\n\n'),
        materialChars: material.length,
    };
}

export function buildCharacterProfilePrompt(options: CharacterProfilePromptOptions): CharacterProfilePrompt {
    const targetIndex = getChapterIndexById(options.book, options.targetChapterId);
    const aliases = (options.aliases ?? []).map((alias) => alias.trim()).filter(Boolean);
    const material = buildCharacterProfileMaterial({
        book: options.book,
        targetChapterId: options.targetChapterId,
        tokens: [options.name, ...aliases],
        maxChars: options.maxContextChars,
    });
    const chapter = targetIndex >= 0 ? options.book.chapters[targetIndex] : null;
    const chapterLabel = chapter && targetIndex >= 0
        ? `第 ${targetIndex + 1} 章《${chapter.title}》`
        : '未知章节';
    const aliasText = aliases.length > 0 ? `（别名：${aliases.join('、')}）` : '';
    const titleClue = targetIndex >= 0 ? buildChapterTitleClue(options.book, targetIndex) : '（无）';
    return {
        systemPrompt: DEFAULT_CHARACTER_GENERATION_SYSTEM_PROMPT,
        prompt: [
            `【书名】《${options.book.title}》`,
            `【目标角色】${options.name}${aliasText}`,
            `【目标章节】${chapterLabel}（初始状态的时间点：该章末尾）`,
            `【章节标题线索（截至目标章节）】\n${titleClue}`,
            `【原文材料（含目标章节；超长时为角色相关章节节选，……表示省略）】\n${material || '（没有找到该角色的相关原文）'}`,
            '请根据以上原文生成角色档案与初始状态，只返回 JSON 对象。',
        ].join('\n\n'),
        materialChars: material.length,
    };
}

function stripAiJsonWrapping(raw: string): string {
    let text = raw.trim();
    text = text.replace(/<(think|thinking|reasoning)>[\s\S]*?<\/\1>/gi, '').trim();
    const fenceMatch = text.match(/^```(?:json)?\s*\n?([\s\S]*?)\n?```$/i);
    if (fenceMatch) {
        text = fenceMatch[1].trim();
    }
    return text;
}

function parseJsonPayload(raw: string): unknown {
    const text = stripAiJsonWrapping(raw);
    const firstObject = text.indexOf('{');
    const firstArray = text.indexOf('[');
    let start = -1;
    let closing = '}';
    if (firstObject >= 0 && (firstArray < 0 || firstObject < firstArray)) {
        start = firstObject;
        closing = '}';
    } else if (firstArray >= 0) {
        start = firstArray;
        closing = ']';
    }
    if (start < 0) {
        throw new Error(`AI 返回的内容不是有效 JSON：${text.slice(0, 180)}`);
    }
    const end = text.lastIndexOf(closing);
    if (end <= start) {
        throw new Error(`AI 返回的内容不是有效 JSON：${text.slice(0, 180)}`);
    }
    const payload = text.slice(start, end + 1);
    try {
        return JSON.parse(payload);
    } catch {
        throw new Error(`AI 返回的内容不是有效 JSON：${payload.slice(0, 180)}`);
    }
}

function readShortString(value: unknown): string {
    return typeof value === 'string' ? value.trim() : '';
}

function readStringList(value: unknown): string[] {
    if (!Array.isArray(value)) {
        return [];
    }
    const result: string[] = [];
    const seen = new Set<string>();
    for (const entry of value) {
        if (typeof entry !== 'string') {
            continue;
        }
        const text = entry.trim();
        if (!text || seen.has(text)) {
            continue;
        }
        seen.add(text);
        result.push(text);
    }
    return result;
}

export function parseCharacterCandidateResponse(raw: string): CharacterCandidate[] {
    const parsed = parseJsonPayload(raw);
    let list: unknown[] | null = null;
    if (Array.isArray(parsed)) {
        list = parsed;
    } else if (parsed && typeof parsed === 'object' && Array.isArray((parsed as Record<string, unknown>).characters)) {
        list = (parsed as Record<string, unknown>).characters as unknown[];
    }
    if (!list) {
        throw new Error('AI 返回的角色候选不是 JSON 数组。');
    }

    const candidates: CharacterCandidate[] = [];
    const seen = new Set<string>();
    for (const entry of list) {
        if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
            continue;
        }
        const record = entry as Record<string, unknown>;
        const name = readShortString(record.name).slice(0, 120);
        if (!name || seen.has(name)) {
            continue;
        }
        seen.add(name);
        candidates.push({
            name,
            aliases: readStringList(record.aliases).filter((alias) => alias !== name).slice(0, 20),
            reason: readShortString(record.reason),
        });
        if (candidates.length >= 8) {
            break;
        }
    }
    return candidates;
}

export function parseCharacterGenerationResponse(
    raw: string,
    fallback: { name: string; aliases?: string[] },
): CharacterGenerationResult {
    const parsed = parseJsonPayload(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('AI 返回的角色档案不是 JSON 对象。');
    }
    const record = parsed as Record<string, unknown>;
    const flag = record.found;
    let found: boolean;
    if (typeof flag === 'boolean') {
        found = flag;
    } else if (flag === 'true' || flag === 'false') {
        found = flag === 'true';
    } else if (flag === undefined) {
        const hasProfile = ['name', 'summary', 'identity', 'appearance', 'personality'].some((key) => (
            readShortString(record[key]).length > 0
        )) || Boolean(record.state);
        found = hasProfile;
    } else {
        throw new Error('AI 返回的角色档案缺少布尔字段 found。');
    }

    const reason = readShortString(record.reason);
    if (!found) {
        return {
            found: false,
            reason: reason || '原文中没有找到该角色',
            profile: null,
            stateOverrides: {},
        };
    }

    const fallbackName = fallback.name.trim();
    const rawName = readShortString(record.name);
    const name = fallbackName || rawName;
    if (!name) {
        return {
            found: false,
            reason: reason || 'AI 没有返回可用的角色名',
            profile: null,
            stateOverrides: {},
        };
    }

    const fallbackAliases = (fallback.aliases ?? []).map((alias) => alias.trim()).filter(Boolean);
    const rawAliases = readStringList(record.aliases);
    const template = createNovelCharacter();
    const normalized = normalizeNovelCharacter({
        ...record,
        id: template.id,
        name,
        aliases: [...fallbackAliases, ...rawAliases],
        states: [],
    });
    if (!normalized) {
        return {
            found: false,
            reason: reason || 'AI 返回的角色档案无法解析',
            profile: null,
            stateOverrides: {},
        };
    }

    const profile: CharacterGenerationProfile = {
        name: normalized.name,
        aliases: normalized.aliases,
        role: normalized.role,
        summary: normalized.summary,
        identity: normalized.identity,
        appearance: normalized.appearance,
        outfit: normalized.outfit,
        personality: normalized.personality,
        speechStyle: normalized.speechStyle,
        abilities: normalized.abilities,
        motivation: normalized.motivation,
        relations: normalized.relations,
        notes: normalized.notes,
        tags: normalized.tags,
    };

    const stateOverrides = record.state && typeof record.state === 'object' && !Array.isArray(record.state)
        ? pickChangedCharacterStateFields(record.state, getCharacterBaseStateData(normalized))
        : {};

    return {
        found: true,
        reason,
        profile,
        stateOverrides,
    };
}
