export type HostUnsubscribe = () => void | Promise<void>;

export interface LayoutInsets {
    top: number;
    right: number;
    bottom: number;
    left: number;
}

export interface LayoutFrame {
    left: number;
    top: number;
    width: number;
    height: number;
    right: number;
    bottom: number;
}

export type LayoutImeKind = 'composer' | 'fixed-shell' | 'dialog';

export interface LayoutImeSnapshot {
    activeSurface: Element | null;
    kind: LayoutImeKind;
    bottom: number;
    viewportBottomInset: number;
    keyboardOffset: number;
}

export interface LayoutSnapshot {
    version: number;
    timestampMs: number;
    viewport: LayoutFrame;
    safeInsets: LayoutInsets;
    safeFrame: LayoutFrame;
    ime: LayoutImeSnapshot;
}

export interface TauriTavernLayoutApi {
    snapshot: () => LayoutSnapshot;
    subscribe: (handler: (snapshot: LayoutSnapshot) => void) => Promise<HostUnsubscribe>;
}

export interface ExtensionStoreLookup {
    namespace: string;
    key: string;
    table?: string;
}

export interface ExtensionStoreTableLookup {
    namespace: string;
    table?: string;
}

/**
 * `window.__TAURITAVERN__.api.extension.store` — TauriTavern's per-extension
 * persistent JSON storage. Only the JSON surface is used by this extension.
 */
export interface TauriTavernExtensionStoreApi {
    getJson: (options: ExtensionStoreLookup) => Promise<unknown>;
    tryGetJson: (options: ExtensionStoreLookup) => Promise<{ found: boolean; value?: unknown }>;
    setJson: (options: ExtensionStoreLookup & { value: unknown }) => Promise<void>;
    deleteJson: (options: ExtensionStoreLookup) => Promise<void>;
    listKeys: (options: ExtensionStoreTableLookup) => Promise<string[]>;
    listTables: (options: { namespace: string }) => Promise<string[]>;
    deleteTable: (options: { namespace: string; table: string }) => Promise<void>;
}

export interface TauriTavernHostApi {
    layout?: TauriTavernLayoutApi;
    extension?: {
        store?: TauriTavernExtensionStoreApi;
    };
}

/* ------------------------------------------------------------------ */
/* SillyTavern shared context (used for AI text generation)            */
/* ------------------------------------------------------------------ */

export interface SillyTavernChatMessage {
    role?: string;
    content?: string;
    name?: string;
    ignoreInstruct?: boolean;
}

export interface SillyTavernGenerateRawParams {
    /** The user prompt. Can be a string or a chat-style message array. */
    prompt: string | SillyTavernChatMessage[];
    systemPrompt?: string;
    responseLength?: number;
    trimNames?: boolean;
    prefill?: string;
    jsonSchema?: Record<string, unknown>;
    [key: string]: unknown;
}

export interface SillyTavernChatPrompt {
    identifier?: string;
    name?: string;
    role?: string;
    content?: string;
    marker?: boolean;
    system_prompt?: boolean;
    [key: string]: unknown;
}

export interface SillyTavernPromptOrderEntry {
    identifier?: string;
    enabled?: boolean;
}

export interface SillyTavernPromptOrder {
    character_id?: number | string;
    order?: SillyTavernPromptOrderEntry[];
}

export interface SillyTavernChatCompletionSettings {
    preset_settings_openai?: string;
    prompts?: SillyTavernChatPrompt[];
    prompt_order?: SillyTavernPromptOrder[];
    [key: string]: unknown;
}

export interface SillyTavernSystemPromptSettings {
    enabled?: boolean;
    name?: string;
    content?: string;
    post_history?: string;
    [key: string]: unknown;
}

export interface SillyTavernPowerUserSettings {
    sysprompt?: SillyTavernSystemPromptSettings;
    [key: string]: unknown;
}

export interface SillyTavernContext {
    generateRaw?: (params: SillyTavernGenerateRawParams) => Promise<string>;
    generateQuietPrompt?: (params: Record<string, unknown>) => Promise<string>;
    stopGeneration?: () => void;
    chatId?: string;
    name2?: string;
    /** Current main API id (`openai`, `textgenerationwebui`, …). */
    mainApi?: string;
    /** Live chat-completion settings (SillyTavern's `oai_settings`). */
    chatCompletionSettings?: SillyTavernChatCompletionSettings;
    /** Live power-user settings, including the system prompt preset. */
    powerUserSettings?: SillyTavernPowerUserSettings;
}

export interface SillyTavernGlobal {
    getContext?: () => SillyTavernContext;
}

// Ensure the window object typings exist
declare global {
    interface Window {
        __TAURITAVERN__?: {
            ready?: Promise<void> | null;
            api?: TauriTavernHostApi;
        };
        __TAURITAVERN_MAIN_READY__?: Promise<void>;
        SillyTavern?: SillyTavernGlobal;
    }
}

export function getHostApi(): TauriTavernHostApi | null {
    return window.__TAURITAVERN__?.api ?? null;
}

export async function waitForHostReady(): Promise<void> {
    const readyPromise = window.__TAURITAVERN__?.ready ?? window.__TAURITAVERN_MAIN_READY__;
    if (readyPromise) {
        await readyPromise;
    }
}

/**
 * TauriTavern keeps SillyTavern's `window.SillyTavern.getContext()` public
 * extension surface. It may appear a tick later than the TauriTavern API.
 */
export async function waitForSillyTavernContext(timeoutMs = 15000): Promise<SillyTavernContext | null> {
    const startedAt = Date.now();

    while (Date.now() - startedAt < timeoutMs) {
        const context = window.SillyTavern?.getContext?.();
        if (context) {
            return context;
        }

        await new Promise((resolve) => setTimeout(resolve, 100));
    }

    return window.SillyTavern?.getContext?.() ?? null;
}
