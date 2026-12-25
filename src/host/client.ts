import {
    getHostApi,
    type HostUnsubscribe,
    type SillyTavernChatPrompt,
    type SillyTavernContext,
    type SillyTavernGenerateRawParams,
    type TauriTavernExtensionStoreApi,
    type TauriTavernHostApi,
} from './api';

export type HostCapability = 'layout' | 'extension.store' | 'ai';

export type HostChatRole = 'system' | 'user' | 'assistant';

export interface HostChatMessage {
    role: HostChatRole;
    content: string;
}

export interface HostTextGenerationRequest {
    systemPrompt?: string;
    prompt: string | HostChatMessage[];
    /** 0 / omitted = use the model's configured default. */
    responseLength?: number;
}

export type HostPresetSegment =
    | {
        kind: 'prompt';
        identifier: string;
        role: HostChatRole;
        content: string;
    }
    | {
        kind: 'historySlot';
    };

export interface HostSystemPromptPreset {
    name: string | null;
    content: string;
    postHistory: string;
}

export interface HostCurrentPresetSnapshot {
    /** Current main API id such as `openai` or `textgenerationwebui`. */
    api: string | null;
    chatPresetName: string | null;
    /** Enabled preset prompt entries in order, with chatHistory as a slot. */
    segments: HostPresetSegment[];
    /** Text-completion system prompt preset (only when enabled with content). */
    systemPromptPreset: HostSystemPromptPreset | null;
}

export interface HostClient {
    api: TauriTavernHostApi;
    capabilities: ReadonlySet<HostCapability>;
    supports(capability: HostCapability): boolean;
    supportsAll(capabilities: HostCapability[]): boolean;
    /** Persisted JSON storage (`api.extension.store`). Throws when unavailable. */
    getExtensionStore(): TauriTavernExtensionStoreApi;
    /** True when `getContext().generateRaw` can be resolved. */
    hasAiGeneration(): boolean;
    /** Sends a raw prompt through SillyTavern/TauriTavern's current model connection. */
    generateText(request: HostTextGenerationRequest): Promise<string>;
    /** Reads the currently selected SillyTavern preset from the live shared context. */
    getCurrentPresetSnapshot(): HostCurrentPresetSnapshot | null;
}

export function getSillyTavernContext(): SillyTavernContext | null {
    try {
        return window.SillyTavern?.getContext?.() ?? null;
    } catch {
        return null;
    }
}

export function hasSillyTavernGeneration(): boolean {
    const context = getSillyTavernContext();
    return typeof context?.generateRaw === 'function';
}

function collectCapabilities(api: TauriTavernHostApi): Set<HostCapability> {
    const capabilities = new Set<HostCapability>();

    if (api.layout) {
        capabilities.add('layout');
    }
    if (api.extension?.store) {
        capabilities.add('extension.store');
    }
    if (hasSillyTavernGeneration()) {
        capabilities.add('ai');
    }

    return capabilities;
}

const CHAT_HISTORY_IDENTIFIER = 'chatHistory';
const GLOBAL_PROMPT_ORDER_ID = 100001;
const LEGACY_GLOBAL_PROMPT_ORDER_ID = 100000;

function normalizePresetRole(role: unknown): HostChatRole {
    return role === 'user' || role === 'assistant' ? role : 'system';
}

function readPromptOrder(orders: unknown): Array<{ identifier?: string; enabled?: boolean }> {
    if (!Array.isArray(orders)) {
        return [];
    }

    const list = orders.filter((entry): entry is Record<string, unknown> => (
        typeof entry === 'object' && entry !== null
    ));
    const pick = (id: number) => list.find((entry) => Number(entry.character_id) === id);
    const picked = pick(GLOBAL_PROMPT_ORDER_ID)
        ?? pick(LEGACY_GLOBAL_PROMPT_ORDER_ID)
        ?? list[0];

    return Array.isArray(picked?.order)
        ? picked.order.filter((entry): entry is { identifier?: string; enabled?: boolean } => (
            typeof entry === 'object' && entry !== null
        ))
        : [];
}

export function readCurrentPresetSnapshot(context: SillyTavernContext): HostCurrentPresetSnapshot {
    const chatSettings = context.chatCompletionSettings;
    const segments: HostPresetSegment[] = [];

    if (chatSettings) {
        const prompts: SillyTavernChatPrompt[] = Array.isArray(chatSettings.prompts)
            ? chatSettings.prompts
            : [];
        const promptByIdentifier = new Map<string, SillyTavernChatPrompt>();
        for (const prompt of prompts) {
            if (prompt && typeof prompt.identifier === 'string') {
                promptByIdentifier.set(prompt.identifier, prompt);
            }
        }

        for (const entry of readPromptOrder(chatSettings.prompt_order)) {
            if (typeof entry.identifier !== 'string') {
                continue;
            }
            if (entry.identifier === CHAT_HISTORY_IDENTIFIER) {
                segments.push({ kind: 'historySlot' });
                continue;
            }
            if (entry.enabled !== true) {
                continue;
            }

            const prompt = promptByIdentifier.get(entry.identifier);
            if (!prompt || prompt.marker) {
                continue;
            }

            const content = typeof prompt.content === 'string' ? prompt.content.trim() : '';
            if (!content) {
                continue;
            }

            segments.push({
                kind: 'prompt',
                identifier: entry.identifier,
                role: normalizePresetRole(prompt.role),
                content,
            });
        }
    }

    const systemPrompt = context.powerUserSettings?.sysprompt;
    const systemPromptPreset = systemPrompt?.enabled === true
        && typeof systemPrompt.content === 'string'
        && systemPrompt.content.trim()
        ? {
            name: typeof systemPrompt.name === 'string' ? systemPrompt.name : null,
            content: systemPrompt.content,
            postHistory: typeof systemPrompt.post_history === 'string' ? systemPrompt.post_history : '',
        }
        : null;

    return {
        api: typeof context.mainApi === 'string' ? context.mainApi : null,
        chatPresetName: typeof chatSettings?.preset_settings_openai === 'string'
            ? chatSettings.preset_settings_openai
            : null,
        segments,
        systemPromptPreset,
    };
}

export function createHostClient(api: TauriTavernHostApi = getHostApi() as TauriTavernHostApi): HostClient {
    if (!api) {
        throw new Error('TauriTavern host API is unavailable.');
    }

    const capabilities = collectCapabilities(api);

    return {
        api,
        capabilities,
        supports(capability) {
            return capabilities.has(capability);
        },
        supportsAll(requiredCapabilities) {
            return requiredCapabilities.every((capability) => capabilities.has(capability));
        },
        getExtensionStore() {
            const store = api.extension?.store;
            if (!store) {
                throw new Error('当前酒馆版本不支持扩展持久化存储（api.extension.store）。');
            }
            return store;
        },
        hasAiGeneration() {
            return hasSillyTavernGeneration();
        },
        getCurrentPresetSnapshot() {
            const context = getSillyTavernContext();
            return context ? readCurrentPresetSnapshot(context) : null;
        },
        async generateText({ systemPrompt, prompt, responseLength }) {
            const context = getSillyTavernContext();
            const generateRaw = context?.generateRaw;

            if (typeof generateRaw !== 'function') {
                throw new Error('未找到酒馆生成接口（SillyTavern.getContext().generateRaw）。请确认在 TauriTavern 中运行并已配置模型。');
            }

            const params: SillyTavernGenerateRawParams = {
                prompt,
                trimNames: true,
            };

            if (systemPrompt) {
                params.systemPrompt = systemPrompt;
            }
            if (typeof responseLength === 'number' && responseLength > 0) {
                params.responseLength = Math.floor(responseLength);
            }

            const result = await generateRaw.call(context, params);
            const text = typeof result === 'string' ? result : '';

            if (!text.trim()) {
                throw new Error('AI 返回了空内容。');
            }

            return text;
        },
    };
}

export type { HostUnsubscribe };
