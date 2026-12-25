import {
    extractInsertionContext,
    type NovelBook,
    type NovelChapter,
} from './model';

export const DEFAULT_SYSTEM_PROMPT = `你是一位资深的中文小说编辑兼创作者，擅长在不破坏原作风格和设定的前提下为小说“加料”（补写、扩写、润色）。

写作要求：
1. 只输出要插入的正文内容，不要输出解释、标题、编号、注释、Markdown 代码块，也不要复述原文。
2. 严格贴合小说已有的文风、人称、时态、语气、称呼和人物性格。
3. 内容要与插入点前后的文字自然衔接，不违反既有剧情设定；除非用户要求，不要引入突兀的大转折。
4. 若提供了“当前草稿”，请在保留其可取之处的基础上按要求继续优化，而不是另起炉灶。
5. 若提供了“作者关注的原文片段”，要有针对性地围绕它来写。
6. 可适当使用细节、动作、对话、心理和环境描写，但不要空泛堆砌形容词。
7. 若提供了“角色参考”，严格保持角色的身份、性格、说话方式、能力和当前状态一致；不要让角色知道其尚未获知的信息，也不要凭空改动设定。`;

export interface EnrichmentPromptOptions {
    novel: NovelBook;
    chapter: NovelChapter;
    anchor: number;
    order: number;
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

export function buildEnrichmentPrompt(options: EnrichmentPromptOptions): EnrichmentPrompt {
    const context = extractInsertionContext(options.chapter, options.anchor, options.order, {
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

    sections.push('请直接输出要插入的最终文字：');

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
