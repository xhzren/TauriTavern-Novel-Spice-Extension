import {
    getHostApi,
    type HostUnsubscribe,
    type SillyTavernContext,
    type SillyTavernGenerateRawParams,
    type TauriTavernExtensionStoreApi,
    type TauriTavernHostApi,
} from './api';

export type HostCapability = 'layout' | 'extension.store' | 'ai';

export interface HostTextGenerationRequest {
    systemPrompt?: string;
    prompt: string;
    /** 0 / omitted = use the model's configured default. */
    responseLength?: number;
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
