import { createServer } from 'vite';
import { createSSRApp, h, reactive } from 'vue';
import { renderToString } from '@vue/server-renderer';

const server = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
});

const { default: NovelSpiceView } = await server.ssrLoadModule('/src/features/novel-spice/components/NovelSpiceView.vue');

function makeController(stateOverrides = {}) {
    const state = reactive({
        ready: true,
        initError: null,
        busyLabel: null,
        novels: [],
        activeNovel: null,
        activeChapterId: null,
        view: 'shelf',
        characterManagerOpen: false,
        memory: null,
        pendingScrollRatio: 0,
        pendingScrollAnchor: null,
        scrollRestoreToken: 0,
        settings: {
            contextBefore: 1200,
            contextAfter: 600,
            responseLength: 0,
            systemPrompt: 'x',
            markInsertionsOnExport: false,
            applyCurrentPreset: true,
            characterStateSystemPrompt: '角色状态提示词',
            characterStateMaxGap: 10,
            characterStateContextChars: 12000,
        },
        settingsDraft: null,
        dialog: null,
        pendingDeleteNovel: null,
        pendingDataImport: null,
        toast: null,
        ...stateOverrides,
    });
    const noop = async () => {};
    return new Proxy({ state }, {
        get(target, prop) {
            if (prop in target) return target[prop];
            return () => {};
        },
        has() { return true; },
    });
}

const chapter = {
    id: 'ch-1',
    title: '第一章 开端',
    text: '他推开门。\n门后一片漆黑。\n\n桌上放着一封信。',
    insertions: [
        { id: 'ins-1', anchor: 5, order: 0, content: '门轴发出轻微的响声。', summary: '隐藏摘要-不应出现在界面-SUMMARY-ONLY', createdAt: Date.now(), updatedAt: Date.now() },
    ],
};
const characterStates = {
    'char-1': [
        {
            id: 'cst-1', chapterId: 'ch-1', anchor: 3, source: 'ai', note: 'AI 建立',
            data: { status: '健康', location: '房间', appearance: '黑色短发' }, createdAt: 1, updatedAt: 1,
        },
    ],
    'char-2': [
        {
            id: 'cst-2', chapterId: 'ch-1', anchor: 4, source: 'manual', note: '',
            data: { status: '警惕', location: '门后' }, createdAt: 2, updatedAt: 2,
        },
    ],
};
const characters = [
    {
        id: 'char-1', name: '林青', aliases: ['青儿'], role: '主角', summary: '故事的主角',
        identity: '学生', appearance: '黑发黑眼', outfit: '校服', personality: '冷静',
        speechStyle: '简短', abilities: '推理', motivation: '查明真相', relations: '与苏晴是朋友',
        notes: '', tags: ['主角'], states: characterStates['char-1'], createdAt: 1, updatedAt: 1,
    },
    {
        id: 'char-2', name: '苏晴', aliases: [], role: '配角', summary: '林青的朋友',
        identity: '学生', appearance: '短发', outfit: '外套', personality: '直率',
        speechStyle: '直接', abilities: '观察', motivation: '帮助朋友', relations: '与林青是朋友',
        notes: '', tags: [], states: characterStates['char-2'], createdAt: 2, updatedAt: 2,
    },
];
const novel = {
    id: 'novel-1',
    title: '测试小说',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    chapters: [chapter],
    characters,
};
const novelSummary = {
    id: novel.id,
    title: novel.title,
    chapterCount: 1,
    wordCount: 4200,
    enrichmentCount: 1,
    createdAt: 1,
    updatedAt: Date.now(),
};

const baseDialog = {
    target: { chapterId: 'ch-1', anchor: 5, insertionId: 'ins-1' },
    instruction: '加入一段心理描写',
    feedback: '',
    draft: '门轴发出轻微的响声。她屏住呼吸。',
    draftSummary: 'AI 摘要-不应出现在界面',
    originalDraft: '门轴发出轻微的响声。',
    originalSummary: '隐藏摘要-不应出现在界面-SUMMARY-ONLY',
    draftHistory: ['门轴发出轻微的响声。'],
    draftSummaryHistory: ['旧摘要'],
    rounds: 1,
    isGenerating: false,
    manual: false,
    error: null,
    context: { before: '他推开门。', after: '门后一片漆黑。', percent: 30, paragraphIndex: 2, paragraphCount: 4 },
    characterPlan: [],
    characterSetupOpen: false,
    characterBusyId: null,
    characterError: null,
    characterMessage: null,
};

const states = {
    loading: makeController({ ready: false }),
    initError: makeController({ initError: '测试错误' }),
    shelf: makeController({ novels: [novelSummary] }),
    shelfEmpty: makeController({ novels: [] }),
    reader: makeController({
        view: 'reader',
        activeNovel: novel,
        activeChapterId: 'ch-1',
        novels: [novelSummary],
        memory: {
            bookId: novel.id,
            lastChapterId: 'ch-1',
            scrollRatio: 0.42,
            scrollAnchor: 0,
            dialog: null,
            updatedAt: 1,
        },
        pendingScrollRatio: 0.42,
    }),
    readerMemory: makeController({
        view: 'reader',
        activeNovel: novel,
        activeChapterId: 'ch-1',
        novels: [novelSummary],
        memory: {
            bookId: novel.id,
            lastChapterId: 'ch-1',
            scrollRatio: 0.3,
            scrollAnchor: 0,
            dialog: {
                chapterId: 'ch-1',
                anchor: 5,
                insertionId: null,
                selectedText: '门',
                instruction: '加一段心理描写',
                feedback: '',
                draft: '她盯着门，迟迟没有动。',
                draftHistory: [],
                rounds: 1,
                manual: false,
            },
            updatedAt: 2,
        },
    }),
    dialogNew: makeController({
        view: 'reader',
        activeNovel: novel,
        activeChapterId: 'ch-1',
        dialog: {
            ...baseDialog,
            target: { chapterId: 'ch-1', anchor: 5, selectedText: '门' },
            draft: '',
            originalDraft: '',
            draftHistory: [],
            rounds: 0,
        },
    }),
    dialogDraft: makeController({
        view: 'reader',
        activeNovel: novel,
        activeChapterId: 'ch-1',
        dialog: baseDialog,
    }),
    settings: makeController({
        novels: [novelSummary],
        settingsDraft: {
            contextBefore: 1200,
            contextAfter: 600,
            responseLength: 0,
            systemPrompt: 'sys',
            markInsertionsOnExport: false,
            applyCurrentPreset: true,
            characterStateSystemPrompt: '角色状态提示词',
            characterStateMaxGap: 10,
            characterStateContextChars: 12000,
        },
    }),
    dialogCharacters: makeController({
        view: 'reader',
        activeNovel: novel,
        activeChapterId: 'ch-1',
        dialog: {
            ...baseDialog,
            draft: '',
            originalDraft: '',
            characterPlan: [
                {
                    characterId: 'char-1', characterName: '林青', use: 'state', stateId: 'cst-1',
                    stateChapterId: 'ch-1', stateChapterIndex: 0, gap: 0,
                    needsDecision: false, autoSelected: true,
                },
                {
                    characterId: 'char-2', characterName: '苏晴', use: 'state', stateId: 'cst-2',
                    stateChapterId: 'ch-1', stateChapterIndex: 0, gap: 0,
                    needsDecision: true, autoSelected: false,
                },
            ],
            characterSetupOpen: true,
        },
    }),
    characterManager: makeController({
        view: 'reader',
        activeNovel: novel,
        activeChapterId: 'ch-1',
        characterManagerOpen: true,
    }),
    confirmDelete: makeController({ novels: [novelSummary], pendingDeleteNovel: novelSummary }),
    confirmImport: makeController({
        novels: [novelSummary],
        pendingDataImport: { fileName: 'a.json', payload: {}, novelCount: 2, hasSettings: true },
    }),
    toastBusy: makeController({
        novels: [novelSummary],
        toast: { id: 1, text: '已导入小说', tone: 'success' },
        busyLabel: '正在保存…',
    }),
};

let failures = 0;
for (const [name, controller] of Object.entries(states)) {
    try {
        const app = createSSRApp({ render: () => h(NovelSpiceView, { controller }) });
        app.config.warnHandler = (msg) => {
            if (msg.includes('Component is missing template or render function')) return;
            console.warn(`[warn:${name}]`, msg);
        };
        const html = await renderToString(app);
        console.log(`ssr ok: ${name} (${html.length} chars)`);
        if (name === 'reader') {
            if (!html.includes('data-orig-start="0"')) throw new Error('missing data-orig-start');
            if (!html.includes('＋加料')) throw new Error('missing inline plus button');
            if (!html.includes('门轴发出轻微的响声。')) throw new Error('missing insertion content');
            if (html.includes('隐藏摘要-不应出现在界面')) throw new Error('hidden summary leaked into reader UI');
            if (!html.includes('ns-topbar') || !html.includes('ns-aa-btn')) throw new Error('missing reader topbar controls');
            if (!html.includes('ns-reading-progress')) throw new Error('missing reading progress');
            if (!html.includes('--ns-font-size:21px')) throw new Error('missing reader typography style variables');
            if (!html.includes('ns-insert-toggle')) throw new Error('missing insertion fold toggle');
            if (!html.includes('data-reader-bg="auto"')) throw new Error('missing reader background marker');
        }
        if (name === 'dialogDraft' && !html.includes('保存修改')) throw new Error('missing save label');
        if (name === 'dialogDraft' && (html.includes('隐藏摘要-不应出现在界面') || html.includes('旧摘要'))) {
            throw new Error('hidden summary leaked into dialog UI');
        }
        if (name === 'confirmDelete' && !html.includes('删除小说')) throw new Error('missing delete confirm');
        if (name === 'readerMemory') {
            if (!html.includes('上次加料')) throw new Error('missing remembered enrichment bar');
            if (!html.includes('她盯着门，迟迟没有动。')) throw new Error('missing remembered draft preview');
        }
        if (name === 'settings' && !html.includes('自动套用酒馆当前预设')) throw new Error('missing preset toggle');
        if (name === 'settings' && !html.includes('角色状态提示词')) throw new Error('missing character state settings');
        if (name === 'dialogCharacters') {
            if (!html.includes('角色状态设置')) throw new Error('missing character setup panel');
            if (!html.includes('基于当前章节建立状态')) throw new Error('missing create state button');
            if (!html.includes('需确认')) throw new Error('missing pending character badge');
        }
        if (name === 'characterManager' && !html.includes('角色库')) throw new Error('missing character manager');
    } catch (error) {
        failures += 1;
        console.error(`ssr FAIL: ${name}`, error);
    }
}

await server.close();
if (failures > 0) {
    process.exit(1);
}
console.log('ssr check ok');
