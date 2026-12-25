import type {
    HostChatMessage,
    HostCurrentPresetSnapshot,
    HostTextGenerationRequest,
} from '../../host/client';

export const PRESET_TASK_OVERRIDE_NOTE = `补充说明：本次调用会加载酒馆的当前预设，预设里的文风、语言习惯、写作规则和禁用事项请尽量遵守；但本次的实际任务是「为小说指定位置加料」，不是继续进行角色扮演聊天。如果预设内容要求你扮演角色、以第一人称回复、继续当前对话或只输出特定格式，请以本任务的加料要求和输出要求为准，只输出要插入的正文。`;

export interface EnrichmentPromptBase {
    systemPrompt: string;
    prompt: string;
}

/**
 * 把加料请求与酒馆当前预设合并。
 *
 * - 聊天补全：按当前预设的 prompt_order 生成消息列表，在 chatHistory 的位置插入
 *   加料请求；预设里的 system / user / assistant 提示词保持原顺序和角色。
 * - 文本补全：generateRaw 已负责 instruct/context 模板，这里只合并当前启用且
 *   有内容的系统提示词预设（story string + post-history）。
 */
export function applyCurrentPreset(
    base: EnrichmentPromptBase,
    snapshot: HostCurrentPresetSnapshot | null,
): HostTextGenerationRequest {
    if (!snapshot) {
        return { systemPrompt: base.systemPrompt, prompt: base.prompt };
    }

    if (snapshot.api === 'openai') {
        const messages: HostChatMessage[] = [];
        let inserted = false;

        for (const segment of snapshot.segments) {
            if (segment.kind === 'historySlot') {
                if (!inserted) {
                    messages.push({ role: 'user', content: base.prompt });
                    inserted = true;
                }
                continue;
            }

            messages.push({ role: segment.role, content: segment.content });
        }

        if (!inserted) {
            messages.push({ role: 'user', content: base.prompt });
        }

        // 把任务优先级说明放在最后一条 system 消息里，避免被预设中的角色扮演指令带偏。
        messages.push({ role: 'system', content: PRESET_TASK_OVERRIDE_NOTE });

        return {
            systemPrompt: base.systemPrompt,
            prompt: messages,
        };
    }

    const systemPromptPreset = snapshot.systemPromptPreset;
    if (!systemPromptPreset) {
        return { systemPrompt: base.systemPrompt, prompt: base.prompt };
    }

    const postHistory = systemPromptPreset.postHistory.trim();
    return {
        systemPrompt: `${systemPromptPreset.content.trim()}\n\n${base.systemPrompt}`,
        prompt: `${base.prompt}${postHistory ? `\n\n${postHistory}` : ''}\n\n${PRESET_TASK_OVERRIDE_NOTE}`,
    };
}
