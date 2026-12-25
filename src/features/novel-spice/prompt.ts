import {
    extractInsertionContext,
    getInsertionSummaryForContext,
    normalizeText,
    type InsertionContext,
    type NovelBook,
    type NovelChapter,
} from './model';

export const SUMMARY_MIN_CHARS = 150;
export const SUMMARY_MAX_CHARS = 300;

export const DEFAULT_SYSTEM_PROMPT = `你是一位资深的中文小说编辑兼创作者，擅长在不破坏原作风格和设定的前提下为小说“加料”（补写、扩写、润色）。

写作要求：
1. 严格只输出一个 JSON 对象，格式为 {"content":"要插入的最终文字","summary":"这段加料的摘要"}。content 只放要插入的正文；summary 用 150-300 字概括这段加料的内容、作用与关键信息。不要输出解释、标题、编号、注释，不要使用 Markdown 代码块，也不要复述原文。
2. 严格贴合小说已有的文风、人称、时态、语气、称呼和人物性格。
3. 内容要与插入点前后的文字自然衔接，不违反既有剧情设定；除非用户要求，不要引入突兀的大转折。
4. 若提供了“当前草稿”，请在保留其可取之处的基础上按要求继续优化，而不是另起炉灶。
5. 若提供了“作者关注的原文片段”，要有针对性地围绕它来写。
6. 可适当使用细节、动作、对话、心理和环境描写，但不要空泛堆砌形容词。
7. 若提供了“角色参考”，严格保持角色的身份、性格、说话方式、能力和当前状态一致；不要让角色知道其尚未获知的信息，也不要凭空改动设定。
8. 上下文中的已有加料会以【加料开始】/【加料结束】包裹并单独提供摘要。它们只是独立参考，不参与原文的上下文结构连贯性：不要把它们当作原文的前后句，也不要重复它们的内容。`;

export interface EnrichmentPromptOptions {
    novel: NovelBook;
    chapter: NovelChapter;
    anchor: number;
    instruction: string;
    draft?: string;
    feedback?: string;
    selectedText?: string;
    excludeInsertionId?: string;
    contextBefore: number;
    contextAfter: number;
    systemPrompt?: string;
    /** 已格式化好的角色参考块；为空则不注入角色信息。 */
    characterReference?: string;
}

export interface EnrichmentPrompt {
    systemPrompt: string;
    prompt: string;
}

export interface EnrichmentResponse {
    content: string;
    summary: string;
}

function describeNearbyInsertion(entry: InsertionContext['nearbyInsertions'][number]): string {
    if (entry.relation === 'anchor') {
        return '与插入点同位置';
    }
    const side = entry.relation === 'before' ? '前文' : '后文';
    return `位于插入点${side}，距插入点约 ${entry.distance} 字`;
}

export function buildEnrichmentPrompt(options: EnrichmentPromptOptions): EnrichmentPrompt {
    const context = extractInsertionContext(options.chapter, options.anchor, {
        beforeChars: options.contextBefore,
        afterChars: options.contextAfter,
        excludeInsertionId: options.excludeInsertionId,
    });

    const sections: string[] = [
        `【书名】《${options.novel.title}》`,
        `【章节】${options.chapter.title}`,
        `【插入位置】第 ${context.paragraphIndex} 段附近，约全文 ${context.percent}% 处`,
        `【插入点前文】\n${context.before || '（无）'}`,
        `【插入点后文】\n${context.after || '（无）'}`,
    ];

    if (context.nearbyInsertions.length > 0) {
        const blocks = context.nearbyInsertions.map((entry) => {
            const summary = getInsertionSummaryForContext(entry.insertion);
            return [
                '【加料开始】',
                `位置：${describeNearbyInsertion(entry)}`,
                `摘要：${summary}`,
                '【加料结束】',
            ].join('\n');
        });
        sections.push([
            '【上下文中的已有加料摘要（独立参考，不属于原文）】',
            '以下内容由【加料开始】与【加料结束】包裹，是此前添加的加料摘要（没有摘要的旧加料会用原文节选代替），仅用于了解已有情节与设定。它们不参与原文的上下文结构连贯性：不要把它们当作原文的前后句，也不要重复它们的内容；续写时以【插入点前文】的末尾和【插入点后文】的开头自然衔接。',
            ...blocks,
        ].join('\n\n'));
    }

    const selectedText = options.selectedText?.trim();
    if (selectedText) {
        sections.push(`【作者关注的原文片段】\n${selectedText}`);
    }

    const characterReference = options.characterReference?.trim();
    if (characterReference) {
        sections.push(`【角色参考（来自角色库，请保持设定与状态一致）】\n${characterReference}`);
    }

    sections.push(`【加料要求】\n${options.instruction.trim() || '请根据上下文，在此处自然地补写一段内容。'}`);

    const draft = options.draft?.trim();
    if (draft) {
        sections.push(`【当前草稿（在此基础上修改）】\n${draft}`);
        sections.push(
            `【本轮优化方向】\n${
                options.feedback?.trim()
                || '请对当前草稿进行润色和优化，使其更贴合上下文与加料要求，并保持已经满意的部分。'
            }`,
        );
    }

    sections.push([
        '【输出格式（必须遵守）】',
        '请只返回一个 JSON 对象（不要使用 Markdown 代码块，也不要在 JSON 前后输出其他文字）：',
        '{"content":"要插入的最终文字","summary":"150-300字的加料内容摘要"}',
        'content 是要插入的最终正文；summary 只概括这段加料的内容要点及其在上下文中的作用，不要复述原文，也不要包含解释。',
    ].join('\n'));

    return {
        systemPrompt: options.systemPrompt?.trim() || DEFAULT_SYSTEM_PROMPT,
        prompt: sections.join('\n\n'),
    };
}

/**
 * 清理模型输出里常见的包装：思考块、整段代码围栏、开头的“加料内容：”前缀。
 */
export function cleanAiOutput(raw: string): string {
    let text = raw.trim();

    text = text.replace(/<(think|thinking|reasoning)>[\s\S]*?<\/\1>/gi, '').trim();

    const fenceMatch = text.match(/^```[^\n]*\n([\s\S]*?)\n```$/);
    if (fenceMatch) {
        text = fenceMatch[1].trim();
    }

    text = text.replace(/^(?:加料内容|加料结果|最终文字|输出)\s*[:：]\s*/, '').trim();

    return text;
}

function findFirstJsonObject(text: string): string | null {
    const start = text.indexOf('{');
    if (start < 0) {
        return null;
    }

    let depth = 0;
    let inString = false;
    let escaping = false;
    for (let index = start; index < text.length; index += 1) {
        const char = text[index];
        if (inString) {
            if (escaping) {
                escaping = false;
            } else if (char === '\\') {
                escaping = true;
            } else if (char === '"') {
                inString = false;
            }
            continue;
        }

        if (char === '"') {
            inString = true;
        } else if (char === '{') {
            depth += 1;
        } else if (char === '}') {
            depth -= 1;
            if (depth === 0) {
                return text.slice(start, index + 1);
            }
        }
    }

    return null;
}

function normalizeSummary(value: string): string {
    const summary = normalizeText(value).replace(/\s+/g, ' ').trim();
    if (summary.length > SUMMARY_MAX_CHARS) {
        return `${summary.slice(0, SUMMARY_MAX_CHARS - 1)}…`;
    }
    return summary;
}

/**
 * 解析加料 AI 输出。优先读取约定的 JSON（content + summary）；
 * 若模型没有按 JSON 输出，则把整段返回当作 content，summary 留空。
 */
export function parseEnrichmentResponse(raw: string): EnrichmentResponse {
    const text = raw
        .trim()
        .replace(/<(think|thinking|reasoning)>[\s\S]*?<\/\1>/gi, '')
        .trim();

    const objectText = findFirstJsonObject(text);
    if (objectText) {
        try {
            const parsed = JSON.parse(objectText) as unknown;
            if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
                const record = parsed as Record<string, unknown>;
                if (typeof record.content === 'string') {
                    const content = cleanAiOutput(record.content);
                    const summary = typeof record.summary === 'string'
                        ? normalizeSummary(record.summary)
                        : '';
                    if (content.trim()) {
                        return { content, summary };
                    }
                }
            }
        } catch {
            // 继续按纯文本兜底
        }
    }

    return { content: cleanAiOutput(text), summary: '' };
}
