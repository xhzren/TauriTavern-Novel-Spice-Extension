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
        memory: null,
        pendingScrollRatio: 0,
        pendingScrollAnchor: null,
        scrollRestoreToken: 0,
        settings: { contextBefore: 1200, contextAfter: 600, responseLength: 0, systemPrompt: 'x', markInsertionsOnExport: false, applyCurrentPreset: true },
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
        { id: 'ins-1', anchor: 5, order: 0, content: '门轴发出轻微的响声。', createdAt: Date.now(), updatedAt: Date.now() },
    ],
};
const novel = {
    id: 'novel-1',
    title: '测试小说',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    chapters: [chapter],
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
    originalDraft: '门轴发出轻微的响声。',
    draftHistory: ['门轴发出轻微的响声。'],
    rounds: 1,
    isGenerating: false,
    manual: false,
    error: null,
    context: { before: '他推开门。', after: '门后一片漆黑。', percent: 30, paragraphIndex: 2, paragraphCount: 4 },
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
        settingsDraft: { contextBefore: 1200, contextAfter: 600, responseLength: 0, systemPrompt: 'sys', markInsertionsOnExport: false, applyCurrentPreset: true },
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
        }
        if (name === 'dialogDraft' && !html.includes('保存修改')) throw new Error('missing save label');
        if (name === 'confirmDelete' && !html.includes('删除小说')) throw new Error('missing delete confirm');
        if (name === 'readerMemory') {
            if (!html.includes('上次加料')) throw new Error('missing remembered enrichment bar');
            if (!html.includes('她盯着门，迟迟没有动。')) throw new Error('missing remembered draft preview');
        }
        if (name === 'settings' && !html.includes('自动套用酒馆当前预设')) throw new Error('missing preset toggle');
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
