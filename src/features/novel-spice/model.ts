import { normalizeNovelCharacter, type NovelCharacter } from './characters';

/**
 * 小说加料器核心数据模型与纯文本工具。
 *
 * 数据模型要点：
 * - 章节原文 `text` 永不改写；加料以「锚点 + 内容」的形式挂在章节上。
 * - `anchor` 是章节原文中的字符偏移（0..text.length）。多个加料可以落在同一位置，
 *   由 `order` 决定先后。
 * - 这样插入加料后，其他加料的锚点不需要重算，反复插入/编辑/删除都稳定。
 */

export interface Insertion {
    id: string;
    /** 原文字符偏移，表示加料插入在 text[anchor] 之前。 */
    anchor: number;
    /** 同一锚点上的排序号，越大越靠后。 */
    order: number;
    content: string;
    /** AI 生成的加料摘要（150-300 字），仅用于后续加料上下文，不在界面展示。 */
    summary?: string;
    createdAt: number;
    updatedAt: number;
}

export interface NovelChapter {
    id: string;
    title: string;
    /** 原始章节正文（不含加料）。 */
    text: string;
    insertions: Insertion[];
}

export interface NovelBook {
    id: string;
    title: string;
    createdAt: number;
    updatedAt: number;
    chapters: NovelChapter[];
    /** 本书自己的角色库；角色状态时间线保存在每个角色上。 */
    characters: NovelCharacter[];
    sourceFileName?: string;
}

export interface NovelSummary {
    id: string;
    title: string;
    chapterCount: number;
    wordCount: number;
    enrichmentCount: number;
    createdAt: number;
    updatedAt: number;
}

export interface NovelDialogMemory {
    chapterId: string;
    anchor: number;
    insertionId: string | null;
    selectedText: string;
    instruction: string;
    feedback: string;
    draft: string;
    /** 与 draft 对应的隐藏摘要。 */
    draftSummary: string;
    draftHistory: string[];
    /** 与 draftHistory 对齐的摘要历史。 */
    draftSummaryHistory: string[];
    rounds: number;
    manual: boolean;
}

export interface NovelMemory {
    bookId: string;
    lastChapterId: string | null;
    /** 章节滚动比例 0..1。 */
    scrollRatio: number;
    /** 屏幕顶部可见段落对应的原文字符偏移，用于回到同一段文本。 */
    scrollAnchor: number | null;
    dialog: NovelDialogMemory | null;
    updatedAt: number;
}

export const MAX_DIALOG_HISTORY = 30;

export function createNovelMemory(bookId: string): NovelMemory {
    return {
        bookId,
        lastChapterId: null,
        scrollRatio: 0,
        scrollAnchor: null,
        dialog: null,
        updatedAt: Date.now(),
    };
}

const ID_PATTERN = /^[A-Za-z0-9_-][A-Za-z0-9_.-]{0,79}$/;

export function createId(prefix: string): string {
    const random = Math.random().toString(36).slice(2, 8);
    return `${prefix}-${Date.now().toString(36)}-${random}`;
}

export function isValidStoreId(value: unknown): value is string {
    return typeof value === 'string' && ID_PATTERN.test(value);
}

function safeId(value: unknown, prefix: string): string {
    return isValidStoreId(value) ? value : createId(prefix);
}

function safeTimestamp(value: unknown): number {
    return typeof value === 'number' && Number.isFinite(value) && value > 0
        ? Math.floor(value)
        : Date.now();
}

export function normalizeText(text: string): string {
    return text
        .replace(/^\uFEFF/, '')
        .replace(/\r\n?/g, '\n')
        .replace(/\u0000/g, '');
}

export function clampAnchor(anchor: unknown, length: number): number {
    const numeric = typeof anchor === 'number' && Number.isFinite(anchor) ? Math.floor(anchor) : 0;
    return Math.max(0, Math.min(numeric, Math.max(0, length)));
}

export function sortInsertions(insertions: readonly Insertion[]): Insertion[] {
    return insertions.slice().sort((left, right) => (
        left.anchor - right.anchor
        || left.order - right.order
        || left.createdAt - right.createdAt
    ));
}

export function nextInsertionOrder(chapter: NovelChapter): number {
    let max = -1;
    for (const insertion of chapter.insertions) {
        if (insertion.order > max) {
            max = insertion.order;
        }
    }
    return max + 1;
}

export interface MergedTextOptions {
    /** 构建上下文时排除正在编辑的那条加料。 */
    excludeInsertionId?: string;
    /** 导出时用【加料开始】/【加料结束】包裹插入内容。 */
    markInsertions?: boolean;
}

export function getMergedChapterText(chapter: NovelChapter, options: MergedTextOptions = {}): string {
    const insertions = sortInsertions(chapter.insertions).filter(
        (insertion) => insertion.id !== options.excludeInsertionId,
    );
    const text = chapter.text;
    let output = '';
    let cursor = 0;

    for (const insertion of insertions) {
        const anchor = clampAnchor(insertion.anchor, text.length);
        if (anchor < cursor) {
            continue;
        }
        output += text.slice(cursor, anchor);
        output += options.markInsertions
            ? `\n【加料开始】\n${insertion.content}\n【加料结束】\n`
            : insertion.content;
        cursor = anchor;
    }

    output += text.slice(cursor);
    return output;
}

/**
 * 计算某个加料位置在「合并文本（含其他加料）」中的字符偏移。
 * 对于新加料，传入 `order = nextInsertionOrder(chapter)`。
 */
export function computeMergedOffset(
    chapter: NovelChapter,
    anchor: number,
    order: number,
    excludeInsertionId?: string,
): number {
    const insertionAnchor = clampAnchor(anchor, chapter.text.length);
    const insertions = sortInsertions(chapter.insertions).filter(
        (insertion) => insertion.id !== excludeInsertionId,
    );

    let insertedBefore = 0;
    for (const insertion of insertions) {
        const otherAnchor = clampAnchor(insertion.anchor, chapter.text.length);
        if (otherAnchor < insertionAnchor || (otherAnchor === insertionAnchor && insertion.order < order)) {
            insertedBefore += insertion.content.length;
        }
    }

    return insertionAnchor + insertedBefore;
}

export interface InsertionContext {
    /** 插入点前的原文（不含任何加料）。 */
    before: string;
    /** 插入点后的原文（不含任何加料）。 */
    after: string;
    anchorOffset: number;
    percent: number;
    paragraphIndex: number;
    paragraphCount: number;
    /** 原文上下文窗口内的已有加料（不含正在编辑的这条）。 */
    nearbyInsertions: Array<{
        insertion: Insertion;
        relation: 'before' | 'after' | 'anchor';
        distance: number;
    }>;
}

export interface InsertionContextOptions {
    beforeChars: number;
    afterChars: number;
    excludeInsertionId?: string;
}

/** 上下文里代表一条已有加料的摘要；没有摘要的旧数据用原文节选兜底。 */
export function getInsertionSummaryForContext(insertion: Insertion, maxChars = 300): string {
    const summary = insertion.summary?.trim() ?? '';
    if (summary) {
        return summary;
    }
    const content = insertion.content.trim();
    if (content.length <= maxChars) {
        return content;
    }
    return `${content.slice(0, Math.max(0, maxChars - 1))}…`;
}

export function extractInsertionContext(
    chapter: NovelChapter,
    anchor: number,
    options: InsertionContextOptions,
): InsertionContext {
    const text = chapter.text;
    const anchorOffset = clampAnchor(anchor, text.length);
    const beforeChars = Math.max(0, Math.floor(options.beforeChars));
    const afterChars = Math.max(0, Math.floor(options.afterChars));
    const windowStart = Math.max(0, anchorOffset - beforeChars);
    const windowEnd = Math.min(text.length, anchorOffset + afterChars);
    const before = text.slice(windowStart, anchorOffset);
    const after = text.slice(anchorOffset, windowEnd);
    const paragraphIndex = text.slice(0, anchorOffset).split('\n').length;
    const paragraphCount = text.split('\n').length;

    const nearbyInsertions: InsertionContext['nearbyInsertions'] = [];
    for (const insertion of sortInsertions(chapter.insertions)) {
        if (insertion.id === options.excludeInsertionId) {
            continue;
        }
        const insertionAnchor = clampAnchor(insertion.anchor, text.length);
        if (insertionAnchor < windowStart || insertionAnchor > windowEnd) {
            continue;
        }
        const relation = insertionAnchor < anchorOffset
            ? 'before'
            : (insertionAnchor > anchorOffset ? 'after' : 'anchor');
        nearbyInsertions.push({
            insertion,
            relation,
            distance: Math.abs(insertionAnchor - anchorOffset),
        });
    }

    return {
        before,
        after,
        anchorOffset,
        percent: text.length > 0 ? Math.round((anchorOffset / text.length) * 100) : 0,
        paragraphIndex,
        paragraphCount,
        nearbyInsertions,
    };
}

export type ChapterDisplayBlock =
    | {
        kind: 'text';
        key: string;
        text: string;
        /** 该文本块在原文章节中的起始偏移。 */
        origStart: number;
        origEnd: number;
        /** 在文本块末尾加料时的锚点。 */
        anchorAfter: number;
        /** 文本块是否从一行的中间开始（前一个字符不是换行）。 */
        continuation: boolean;
    }
    | {
        kind: 'insert';
        key: string;
        insertion: Insertion;
    };

/**
 * 把「原文 + 加料」拆成用于渲染的块：
 * 原文按行切分，加料块出现在它的锚点处。渲染时每个文本块自带
 * `data-orig-start`，选择文字时可以换算出原文字符偏移。
 */
export function buildDisplayBlocks(chapter: NovelChapter): ChapterDisplayBlock[] {
    const sorted = sortInsertions(chapter.insertions);
    const byAnchor = new Map<number, Insertion[]>();

    for (const insertion of sorted) {
        const anchor = clampAnchor(insertion.anchor, chapter.text.length);
        const list = byAnchor.get(anchor);
        if (list) {
            list.push(insertion);
        } else {
            byAnchor.set(anchor, [insertion]);
        }
    }

    const anchors = Array.from(byAnchor.keys()).sort((left, right) => left - right);
    const blocks: ChapterDisplayBlock[] = [];
    let cursor = 0;

    const pushTextGap = (from: number, to: number) => {
        if (to <= from) {
            return;
        }

        const gap = chapter.text.slice(from, to);
        const lines = gap.split('\n');
        let lineOffset = 0;

        for (const line of lines) {
            const start = from + lineOffset;
            const end = start + line.length;

            if (line.length > 0) {
                const prevChar = start > 0 ? chapter.text[start - 1] : '\n';
                blocks.push({
                    kind: 'text',
                    key: `t-${start}`,
                    text: line,
                    origStart: start,
                    origEnd: end,
                    anchorAfter: end,
                    continuation: prevChar !== '\n',
                });
            }

            lineOffset += line.length + 1; // + 换行符
        }
    };

    for (const anchor of anchors) {
        pushTextGap(cursor, anchor);
        for (const insertion of byAnchor.get(anchor) ?? []) {
            blocks.push({ kind: 'insert', key: `i-${insertion.id}`, insertion });
        }
        cursor = anchor;
    }

    pushTextGap(cursor, chapter.text.length);
    return blocks;
}

export function countTextChars(text: string): number {
    let count = 0;
    for (const char of text) {
        if (!/\s/.test(char)) {
            count += 1;
        }
    }
    return count;
}

export function countNovelChars(novel: NovelBook): number {
    let total = 0;
    for (const chapter of novel.chapters) {
        total += countTextChars(getMergedChapterText(chapter));
    }
    return total;
}

export function summarizeNovel(novel: NovelBook): NovelSummary {
    let enrichmentCount = 0;
    for (const chapter of novel.chapters) {
        enrichmentCount += chapter.insertions.length;
    }

    return {
        id: novel.id,
        title: novel.title,
        chapterCount: novel.chapters.length,
        wordCount: countNovelChars(novel),
        enrichmentCount,
        createdAt: novel.createdAt,
        updatedAt: novel.updatedAt,
    };
}

/* ------------------------------------------------------------------ */
/* 导入数据规范化                                                       */
/* ------------------------------------------------------------------ */

export function normalizeNovel(raw: unknown): NovelBook | null {
    if (!raw || typeof raw !== 'object') {
        return null;
    }

    const record = raw as Record<string, unknown>;
    const rawChapters = Array.isArray(record.chapters) ? record.chapters : [];
    const chapters: NovelChapter[] = [];

    for (const rawChapter of rawChapters) {
        if (!rawChapter || typeof rawChapter !== 'object') {
            continue;
        }

        const chapterRecord = rawChapter as Record<string, unknown>;
        const text = typeof chapterRecord.text === 'string'
            ? normalizeText(chapterRecord.text)
            : '';
        const title = typeof chapterRecord.title === 'string' && chapterRecord.title.trim()
            ? chapterRecord.title.trim().slice(0, 160)
            : `第 ${chapters.length + 1} 章`;

        const insertions: Insertion[] = [];
        const rawInsertions = Array.isArray(chapterRecord.insertions) ? chapterRecord.insertions : [];

        for (const rawInsertion of rawInsertions) {
            if (!rawInsertion || typeof rawInsertion !== 'object') {
                continue;
            }

            const insertionRecord = rawInsertion as Record<string, unknown>;
            const content = typeof insertionRecord.content === 'string'
                ? normalizeText(insertionRecord.content)
                : '';

            if (!content.trim()) {
                continue;
            }

            const createdAt = safeTimestamp(insertionRecord.createdAt);
            const summary = typeof insertionRecord.summary === 'string'
                ? normalizeText(insertionRecord.summary).trim()
                : '';
            insertions.push({
                id: safeId(insertionRecord.id, 'ins'),
                anchor: clampAnchor(insertionRecord.anchor, text.length),
                order: typeof insertionRecord.order === 'number' && Number.isFinite(insertionRecord.order)
                    ? Math.floor(insertionRecord.order)
                    : insertions.length,
                content,
                summary,
                createdAt,
                updatedAt: typeof insertionRecord.updatedAt === 'number'
                    ? safeTimestamp(insertionRecord.updatedAt)
                    : createdAt,
            });
        }

        if (!text.trim() && insertions.length === 0) {
            continue;
        }

        chapters.push({
            id: safeId(chapterRecord.id, 'ch'),
            title,
            text,
            insertions,
        });
    }

    if (chapters.length === 0) {
        return null;
    }

    const createdAt = safeTimestamp(record.createdAt);
    const title = typeof record.title === 'string' && record.title.trim()
        ? record.title.trim().slice(0, 160)
        : '未命名小说';
    const chapterIds = new Set(chapters.map((chapter) => chapter.id));
    const rawCharacters = Array.isArray(record.characters) ? record.characters : [];
    const characters: NovelCharacter[] = [];
    const usedCharacterIds = new Set<string>();
    for (const rawCharacter of rawCharacters) {
        const character = normalizeNovelCharacter(rawCharacter);
        if (!character) {
            continue;
        }
        if (usedCharacterIds.has(character.id)) {
            character.id = createId('char');
        }
        usedCharacterIds.add(character.id);
        character.states = character.states.filter((state) => chapterIds.has(state.chapterId));
        characters.push(character);
    }

    return {
        id: safeId(record.id, 'novel'),
        title,
        createdAt,
        updatedAt: typeof record.updatedAt === 'number' ? safeTimestamp(record.updatedAt) : createdAt,
        chapters,
        characters,
        sourceFileName: typeof record.sourceFileName === 'string' ? record.sourceFileName : undefined,
    };
}

/* ------------------------------------------------------------------ */
/* 阅读与加料记忆                                                       */
/* ------------------------------------------------------------------ */

function readMemoryText(value: unknown): string {
    return typeof value === 'string' ? normalizeText(value) : '';
}

export function normalizeNovelMemory(raw: unknown, bookId?: string): NovelMemory | null {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
        return null;
    }

    const record = raw as Record<string, unknown>;
    const resolvedBookId = typeof bookId === 'string' && bookId.trim()
        ? bookId.trim()
        : (typeof record.bookId === 'string' ? record.bookId.trim() : '');
    if (!resolvedBookId) {
        return null;
    }

    const ratio = record.scrollRatio;
    const scrollRatio = typeof ratio === 'number' && Number.isFinite(ratio)
        ? Math.max(0, Math.min(1, ratio))
        : 0;

    const anchor = record.scrollAnchor;
    const scrollAnchor = typeof anchor === 'number' && Number.isFinite(anchor) && anchor >= 0
        ? Math.floor(anchor)
        : null;

    const lastChapterId = typeof record.lastChapterId === 'string' && record.lastChapterId.trim()
        ? record.lastChapterId
        : null;

    let dialog: NovelDialogMemory | null = null;
    const dialogRecord = record.dialog;
    if (dialogRecord && typeof dialogRecord === 'object' && !Array.isArray(dialogRecord)) {
        const rawDialog = dialogRecord as Record<string, unknown>;
        if (typeof rawDialog.chapterId === 'string' && rawDialog.chapterId.trim()) {
            const rawAnchor = rawDialog.anchor;
            const anchorValue = typeof rawAnchor === 'number' && Number.isFinite(rawAnchor)
                ? Math.max(0, Math.floor(rawAnchor))
                : 0;
            const rawHistory = Array.isArray(rawDialog.draftHistory) ? rawDialog.draftHistory : [];
            const draftHistory = rawHistory
                .filter((entry): entry is string => typeof entry === 'string')
                .map((entry) => normalizeText(entry))
                .filter((entry) => entry.trim().length > 0)
                .slice(-MAX_DIALOG_HISTORY);
            const rawSummaryHistory = Array.isArray(rawDialog.draftSummaryHistory)
                ? rawDialog.draftSummaryHistory
                : [];
            const draftSummaryHistory = rawSummaryHistory
                .filter((entry): entry is string => typeof entry === 'string')
                .map((entry) => normalizeText(entry))
                .slice(-MAX_DIALOG_HISTORY);
            const rawRounds = rawDialog.rounds;
            const rounds = typeof rawRounds === 'number' && Number.isFinite(rawRounds)
                ? Math.max(0, Math.floor(rawRounds))
                : 0;

            dialog = {
                chapterId: rawDialog.chapterId,
                anchor: anchorValue,
                insertionId: typeof rawDialog.insertionId === 'string' && rawDialog.insertionId
                    ? rawDialog.insertionId
                    : null,
                selectedText: readMemoryText(rawDialog.selectedText),
                instruction: readMemoryText(rawDialog.instruction),
                feedback: readMemoryText(rawDialog.feedback),
                draft: readMemoryText(rawDialog.draft),
                draftSummary: readMemoryText(rawDialog.draftSummary),
                draftHistory,
                draftSummaryHistory,
                rounds,
                manual: Boolean(rawDialog.manual),
            };
        }
    }

    const updatedAt = typeof record.updatedAt === 'number' && Number.isFinite(record.updatedAt) && record.updatedAt > 0
        ? Math.floor(record.updatedAt)
        : Date.now();

    return {
        bookId: resolvedBookId,
        lastChapterId,
        scrollRatio,
        scrollAnchor,
        dialog,
        updatedAt,
    };
}

/* ------------------------------------------------------------------ */
/* 上传文本解析                                                         */
/* ------------------------------------------------------------------ */

export interface ParsedChapter {
    title: string;
    text: string;
}

export interface ParsedNovel {
    title: string;
    chapters: ParsedChapter[];
}

const CHAPTER_HEADING_PATTERNS: RegExp[] = [
    /^第\s*[0-9０-９零〇一二三四五六七八九十百千万两]+\s*[章节回卷篇集部幕话].{0,60}$/,
    /^(?:chapter|chap\.?|ch\.?)\s*[0-9ivxlcdm]+(?:\s*[:：.\-—]?\s*.{0,60})?$/i,
    /^(?:序章|序言|楔子|引子|前言|尾声|终章|后记|番外[0-9一二三四五六七八九十]*|外传)(?:\s.*|[:：、.．\-—].*)?$/,
];

const MAX_HEADING_LENGTH = 80;
const PREFACE_CHAPTER_THRESHOLD = 200;
const NOVEL_CHUNK_SIZE = 6000;
const CHAPTER_CHUNK_SIZE = 30000;

function cleanHeadingLine(line: string): string {
    return line
        .trim()
        .replace(/^#{1,6}\s+/, '')
        .replace(/^\*\*(.+)\*\*$/, '$1')
        .trim();
}

function looksLikeChapterHeading(line: string): boolean {
    const trimmed = cleanHeadingLine(line);
    if (!trimmed || trimmed.length > MAX_HEADING_LENGTH) {
        return false;
    }

    // 正文句子也可能以“第一章……”开头；带句内标点的长句不作为章节标题。
    if (/[。！？，；]/.test(trimmed)) {
        return false;
    }

    return CHAPTER_HEADING_PATTERNS.some((pattern) => pattern.test(trimmed));
}

function stripFileNameExtension(fileName: string): string {
    return fileName.replace(/\.[^.\\/]+$/, '').trim();
}

function splitLongText(text: string, maxChars: number): string[] {
    const pieces: string[] = [];
    let current = '';

    const pushCurrent = () => {
        if (current.trim()) {
            pieces.push(current);
        }
        current = '';
    };

    for (const paragraph of text.split('\n')) {
        if (paragraph.length > maxChars) {
            pushCurrent();
            for (let index = 0; index < paragraph.length; index += maxChars) {
                pieces.push(paragraph.slice(index, index + maxChars));
            }
            continue;
        }

        if (current.length > 0 && current.length + paragraph.length + 1 > maxChars) {
            pushCurrent();
        }

        current += (current.length > 0 ? '\n' : '') + paragraph;
    }

    pushCurrent();
    return pieces.filter((piece) => piece.trim().length > 0);
}

/**
 * 解析上传的纯文本小说。
 * - 识别常见章节标题（第X章 / Chapter N / 序章 / 番外 …）
 * - 无标题时按 6000 字切分为「第 N 部分」
 * - 过长的章节按 30000 字切分并标注（1/3）
 */
export function parseNovelText(rawText: string, fileName: string): ParsedNovel {
    const text = normalizeText(rawText);
    const lines = text.split('\n');
    const headingIndexes: number[] = [];

    for (let index = 0; index < lines.length; index += 1) {
        if (looksLikeChapterHeading(lines[index])) {
            headingIndexes.push(index);
        }
    }

    let title = stripFileNameExtension(fileName) || '未命名小说';
    let chapters: ParsedChapter[] = [];

    if (headingIndexes.length === 0) {
        const parts = splitLongText(text, NOVEL_CHUNK_SIZE);
        chapters = parts.map((part, index) => ({
            title: `第 ${index + 1} 部分`,
            text: part,
        }));
    } else {
        const preface = lines.slice(0, headingIndexes[0]).join('\n').trim();
        const prefaceLines = preface.split('\n').map((line) => cleanHeadingLine(line)).filter(Boolean);
        if (prefaceLines.length > 0 && prefaceLines[0].length <= 40) {
            title = prefaceLines[0].replace(/^《|》$/g, '');
        }

        if (preface.length >= PREFACE_CHAPTER_THRESHOLD) {
            chapters.push({ title: '简介 / 序', text: preface });
        }

        for (let index = 0; index < headingIndexes.length; index += 1) {
            const start = headingIndexes[index];
            const end = index + 1 < headingIndexes.length ? headingIndexes[index + 1] : lines.length;
            const chapterTitle = cleanHeadingLine(lines[start]);
            const body = lines.slice(start + 1, end).join('\n').trim();

            if (body) {
                chapters.push({ title: chapterTitle, text: body });
            }
        }
    }

    const chunked: ParsedChapter[] = [];
    for (const chapter of chapters) {
        if (chapter.text.length <= CHAPTER_CHUNK_SIZE) {
            chunked.push(chapter);
            continue;
        }

        const parts = splitLongText(chapter.text, CHAPTER_CHUNK_SIZE);
        parts.forEach((part, index) => {
            chunked.push({
                title: `${chapter.title}（${index + 1}/${parts.length}）`,
                text: part,
            });
        });
    }

    if (chunked.length === 0) {
        chunked.push({ title: '全文', text: text.trim() });
    }

    return { title, chapters: chunked };
}

export function createNovelFromText(rawText: string, fileName: string): NovelBook {
    const parsed = parseNovelText(rawText, fileName);
    const now = Date.now();

    return {
        id: createId('novel'),
        title: parsed.title,
        createdAt: now,
        updatedAt: now,
        chapters: parsed.chapters.map((chapter) => ({
            id: createId('ch'),
            title: chapter.title,
            text: chapter.text,
            insertions: [],
        })),
        characters: [],
        sourceFileName: fileName || undefined,
    };
}

/* ------------------------------------------------------------------ */
/* 整本导出                                                             */
/* ------------------------------------------------------------------ */

export interface NovelExportOptions {
    markInsertions?: boolean;
    includeTitle?: boolean;
}

export function buildNovelExportText(novel: NovelBook, options: NovelExportOptions = {}): string {
    const parts: string[] = [];

    if (options.includeTitle !== false) {
        parts.push(`《${novel.title}》`);
    }

    for (const chapter of novel.chapters) {
        const body = getMergedChapterText(chapter, { markInsertions: options.markInsertions });
        parts.push(`${chapter.title}\n\n${body.trim()}`);
    }

    return `${parts.join('\n\n\n').trim()}\n`;
}

/* ------------------------------------------------------------------ */
/* 文本选择偏移换算辅助                                                 */
/* ------------------------------------------------------------------ */

export function createParagraphPreview(text: string, anchor: number, maxChars = 40): string {
    const lineStart = text.lastIndexOf('\n', Math.max(0, anchor - 1)) + 1;
    let lineEnd = text.indexOf('\n', anchor);
    if (lineEnd === -1) {
        lineEnd = text.length;
    }
    const line = text.slice(lineStart, lineEnd).trim();
    if (line.length <= maxChars) {
        return line;
    }
    return `${line.slice(0, maxChars)}…`;
}
