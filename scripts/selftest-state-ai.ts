import assert from 'node:assert/strict';
import { createNovelFromText } from '../src/features/novel-spice/model.ts';
import { createNovelStore } from '../src/features/novel-spice/storage.ts';
import {
    createNovelCharacter,
    normalizeCharacterState,
} from '../src/features/novel-spice/characters.ts';
import { buildCharacterStatePrompt } from '../src/features/novel-spice/characterAi.ts';
import { createNovelSpiceController } from '../src/features/novel-spice/controller.ts';

function createMemoryStore() {
    const data = new Map<string, string>();
    const keyOf = (options: any) => `${options.namespace}/${options.table ?? 'main'}/${options.key}`;
    return {
        data,
        api: {
            async tryGetJson(options: any) {
                const value = data.get(keyOf(options));
                return value === undefined ? { found: false } : { found: true, value: JSON.parse(value) };
            },
            async getJson(options: any) {
                const value = data.get(keyOf(options));
                if (value === undefined) throw new Error('missing');
                return JSON.parse(value);
            },
            async setJson(options: any) {
                data.set(keyOf(options), JSON.stringify(options.value));
            },
            async deleteJson(options: any) {
                data.delete(keyOf(options));
            },
            async listKeys(options: any) {
                const prefix = `${options.namespace}/${options.table ?? 'main'}/`;
                return [...data.keys()].filter((key) => key.startsWith(prefix)).map((key) => key.slice(prefix.length));
            },
            async listTables(options: any) {
                const prefix = `${options.namespace}/`;
                return [...new Set([...data.keys()].filter((key) => key.startsWith(prefix)).map((key) => key.split('/')[1]))];
            },
            async deleteTable(options: any) {
                const prefix = `${options.namespace}/${options.table}/`;
                for (const key of [...data.keys()]) if (key.startsWith(prefix)) data.delete(key);
            },
        },
    };
}

const memory = createMemoryStore();
const calls: any[] = [];
const responses: string[] = [];
const host: any = {
    getExtensionStore: () => memory.api,
    getCurrentPresetSnapshot: () => null,
    generateText: async (request: any) => {
        calls.push(request);
        const next = responses.shift();
        if (next === undefined) {
            throw new Error('测试没有准备 AI 回复');
        }
        return next;
    },
    supports: () => true,
    supportsAll: () => true,
    hasAiGeneration: () => true,
};

const novel = createNovelFromText(
    '第一章 相遇\n林青在甲镇。林青离开了甲镇。\n\n第二章 路上\n林青来到乙城。\n\n第三章 冲突\n林青在乙城受伤。\n\n第四章 后续\n林青养伤。',
    '角色状态AI测试.txt',
);
const [chapter1, chapter2, chapter3, chapter4] = novel.chapters;
assert.equal(novel.chapters.length, 4);

const lin = createNovelCharacter();
lin.name = '林青';
lin.appearance = '黑发青年';
lin.identity = '旅人';
lin.states = [normalizeCharacterState({
    id: 'cst-lin-1',
    chapterId: chapter1.id,
    anchor: 6,
    source: 'manual',
    note: '离开甲镇前',
    data: { status: '健康', location: '甲镇' },
})!];
novel.characters = [lin];

const other = createNovelCharacter();
other.name = '苏晴';
novel.characters.push(other);

const store = createNovelStore(host);
await store.saveNovel(novel);

const controller = createNovelSpiceController({ host } as any);
await controller.activate();
await controller.openNovel(novel.id);
controller.state.settings.characterStateSystemPrompt = '自定义章节状态系统词';

// 1. 直接调用提示词构造：scope=chapter 时忽略传入的锚点，读取到所选章节末尾
const directPrompt = buildCharacterStatePrompt({
    book: novel,
    character: lin,
    previousState: lin.states[0],
    currentChapterId: chapter3.id,
    currentAnchor: 0,
    maxContextChars: 12000,
    systemPrompt: '自定义章节状态系统词',
    scope: 'chapter',
});
assert.ok(directPrompt.prompt.includes('上一状态（第 1 章《第一章 相遇》）'));
assert.ok(directPrompt.prompt.includes('目标位置为所选章节末尾（只可参考该章节及之前的原文）'));
assert.ok(directPrompt.prompt.includes('【从上一状态到所选章节末尾之间的相关原文】'));
assert.ok(directPrompt.prompt.includes('林青在乙城受伤。'), 'must include text to the end of target chapter');
assert.ok(!directPrompt.prompt.includes('加料位置约在'));

// 2. 控制器：从上一状态到所选章节末尾取相关原文，调用 AI 并解析状态（不自动保存）
responses.push(JSON.stringify({
    needNewState: true,
    reason: '在乙城受伤',
    state: {
        status: '受伤',
        location: '乙城',
        notes: '因为冲突负伤',
    },
}));
const result = await controller.generateCharacterStateForChapter(lin.id, chapter3.id);
assert.equal(result.needNewState, true);
assert.equal(result.reason, '在乙城受伤');
assert.equal(result.previousStateId, 'cst-lin-1');
assert.equal(result.previousChapterId, chapter1.id);
assert.deepEqual(result.overrides, {
    status: '受伤',
    location: '乙城',
    notes: '因为冲突负伤',
});
assert.equal(calls.length, 1);
const request = calls[0];
assert.equal(request.systemPrompt, '自定义章节状态系统词');
assert.ok(request.prompt.includes('【角色】林青'));
assert.ok(request.prompt.includes('【上一状态（第 1 章《第一章 相遇》）】'));
assert.ok(request.prompt.includes('林青离开了甲镇。'), 'material starts after the previous state position');
assert.ok(request.prompt.includes('林青来到乙城。'));
assert.ok(request.prompt.includes('林青在乙城受伤。'));
assert.ok(!request.prompt.includes('林青养伤。'), 'must not include chapters after the target chapter');
assert.ok(request.prompt.includes('目标位置为所选章节末尾'));
assert.ok(request.prompt.includes('请判断截至所选章节末尾，该角色是否需要新增一条状态记录；只返回 JSON。'));
assert.equal(controller.state.activeNovel!.characters.find((entry) => entry.id === lin.id)!.states.length, 1, 'AI result must not be saved automatically');

// 3. 无历史状态：从开头到所选章节末尾取原文，并提示无历史状态
responses.push('{"needNewState": false, "reason": "原文不足"}');
const initialResult = await controller.generateCharacterStateForChapter(other.id, chapter2.id);
assert.equal(initialResult.needNewState, false);
assert.equal(initialResult.previousStateId, null);
const initialRequest = calls.at(-1);
assert.ok(initialRequest.prompt.includes('无历史状态'));
assert.ok(initialRequest.prompt.includes('林青在甲镇。林青离开了甲镇。'));
assert.ok(initialRequest.prompt.includes('林青来到乙城。'));
assert.ok(!initialRequest.prompt.includes('林青在乙城受伤。'));
assert.equal(controller.state.activeNovel!.characters.find((entry) => entry.id === other.id)!.states.length, 0);

// 4. 非法章节与重复章节状态不会破坏数据
await assert.rejects(() => controller.generateCharacterStateForChapter(lin.id, 'missing-chapter'), /没有找到这个章节/);
assert.equal(calls.length, 2);

console.log('state AI selftest ok:', {
    requests: calls.length,
    materialChars: result.materialChars,
    overrides: Object.keys(result.overrides),
    chapter4Excluded: chapter4.id !== chapter3.id,
});
