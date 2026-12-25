import assert from 'node:assert/strict';
import { createId, createNovelFromText } from '../src/features/novel-spice/model.ts';
import { createNovelStore } from '../src/features/novel-spice/storage.ts';
import { createNovelCharacter, type NovelCharacter } from '../src/features/novel-spice/characters.ts';
import { createNovelSpiceController } from '../src/features/novel-spice/controller.ts';

function createMemoryStore() {
    const data = new Map<string, string>();
    const keyOf = (options: { namespace: string; table?: string; key: string }) =>
        `${options.namespace}/${options.table ?? 'main'}/${options.key}`;
    return {
        data,
        api: {
            async tryGetJson(options: any) {
                const key = keyOf(options);
                return data.has(key) ? { found: true, value: JSON.parse(data.get(key)!) } : { found: false };
            },
            async getJson(options: any) {
                const key = keyOf(options);
                if (!data.has(key)) throw new Error('missing');
                return JSON.parse(data.get(key)!);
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

const chapterTexts = Array.from({ length: 15 }, (_, index) => (
    `第${index + 1}章 标题${index + 1}\n林青、苏晴和小白在第${index + 1}章出现。\n这是第${index + 1}章的其他内容。`
)).join('\n\n');
const seedNovel = createNovelFromText(chapterTexts, '角色控制器测试.txt');
assert.equal(seedNovel.chapters.length, 15);
const seedStore = createNovelStore(host);
await seedStore.saveNovel(seedNovel);

const controller = createNovelSpiceController({ host } as any);
await controller.activate();
assert.equal(controller.state.settings.characterStateMaxGap, 10);
assert.ok(controller.state.settings.characterStateSystemPrompt.length > 50);
await controller.openNovel(seedNovel.id);

function makeCharacter(name: string, aliases: string[]): NovelCharacter {
    const character = createNovelCharacter();
    Object.assign(character, {
        name,
        aliases,
        role: '配角',
        summary: `${name}的摘要`,
        identity: `${name}的身份`,
        appearance: `${name}的基础外貌`,
        outfit: `${name}的默认衣着`,
        personality: '冷静',
        speechStyle: '简短',
        abilities: '观察',
        motivation: '查明真相',
        relations: '',
        notes: '',
    });
    return character;
}

async function addCharacter(character: NovelCharacter) {
    const ok = await controller.saveCharacter(character);
    assert.equal(ok, true, `save ${character.name}`);
    const saved = controller.state.activeNovel!.characters.find((entry) => entry.id === character.id);
    assert.ok(saved, `character ${character.name} should exist`);
    return saved!;
}

async function addState(character: NovelCharacter, chapterIndex: number, data: Record<string, string>, anchor: number | null = null) {
    const ok = await controller.saveCharacterState(character.id, {
        id: createId('cst'),
        chapterId: controller.state.activeNovel!.chapters[chapterIndex].id,
        anchor,
        source: 'manual',
        note: '测试状态',
        data,
        createdAt: Date.now(),
        updatedAt: Date.now(),
    } as any);
    assert.equal(ok, true, `save state for ${character.name}`);
    return controller.state.activeNovel!.characters.find((entry) => entry.id === character.id)!.states.at(-1)!;
}

const chapter2 = controller.state.activeNovel!.chapters[1];
const chapter12 = controller.state.activeNovel!.chapters[11];

// 林青：第 2 章状态，距当前第 12 章正好 10 章，应自动使用
const lin = await addCharacter(makeCharacter('林青', ['青儿']));
const linState = await addState(lin, 1, { status: '左臂受伤', location: '房间', appearance: '额头有伤' });
// 苏晴：第 1 章状态，距离 11 章，需要用户确认
const su = await addCharacter(makeCharacter('苏晴', []));
const suState = await addState(su, 0, { status: '警惕' });
// 小白：无状态，需要用户选择基础档案或建立状态
const bai = await addCharacter(makeCharacter('小白', []));
// 陈叔：不在当前章节文本中，稍后手动添加到角色参考
const chen = await addCharacter(makeCharacter('陈叔', []));
await addState(chen, 2, { status: '在茶馆' });

const openAnchor = chapter12.text.indexOf('出现。') + '出现。'.length;
controller.openCreateDialog(chapter12.id, openAnchor);
const dialog = controller.state.dialog!;
assert.equal(dialog.target.chapterId, chapter12.id);
const findItem = (id: string) => dialog.characterPlan.find((item) => item.characterId === id);
assert.equal(dialog.characterPlan.length, 3, 'auto matches 林青/苏晴/小白');
const linItem = findItem(lin.id)!;
assert.equal(linItem.use, 'state');
assert.equal(linItem.stateId, linState.id);
assert.equal(linItem.gap, 10);
assert.equal(linItem.needsDecision, false);
assert.equal(linItem.autoSelected, true);
const suItem = findItem(su.id)!;
assert.equal(suItem.use, 'state');
assert.equal(suItem.gap, 11);
assert.equal(suItem.needsDecision, true);
const baiItem = findItem(bai.id)!;
assert.equal(baiItem.use, 'profile');
assert.equal(baiItem.needsDecision, true);

// 手动补充一个不在文本中的角色，并跳过它
controller.addCharacterToDialogPlan(chen.id);
assert.equal(findItem(chen.id)!.use, 'state');
assert.equal(findItem(chen.id)!.autoSelected, true);
controller.skipCharacter(chen.id);
const chenItem = findItem(chen.id)!;
assert.equal(chenItem.use, 'skip');
assert.equal(chenItem.needsDecision, false);

// 未确认角色状态时，生成应被拦截且不调用 AI
dialog.instruction = '加一段心理描写';
await controller.generate('fresh');
assert.equal(calls.length, 0, 'must not call AI while character states are pending');
assert.equal(dialog.characterSetupOpen, true);
assert.ok(dialog.error?.includes('角色状态需要确认'));

// 苏晴确认使用最近状态；小白选择仅使用基础档案
controller.confirmCharacterPlanChoice(su.id);
assert.equal(findItem(su.id)!.needsDecision, false);
assert.equal(findItem(su.id)!.stateId, suState.id);
controller.chooseCharacterProfile(bai.id);
assert.equal(findItem(bai.id)!.use, 'profile');
assert.equal(findItem(bai.id)!.needsDecision, false);

// 现在可以生成加料，生成内容里应包含角色参考，且跳过的角色不出现
responses.push('她推开门，嗅到了雨后的潮气。');
await controller.generate('fresh');
assert.equal(calls.length, 1);
const generateRequest = calls[0];
assert.equal(typeof generateRequest.prompt, 'string');
assert.ok(generateRequest.prompt.includes('【角色参考'));
assert.ok(generateRequest.prompt.includes('● 林青'));
assert.ok(generateRequest.prompt.includes('状态章节：第 2 章'));
assert.ok(generateRequest.prompt.includes('当前处境：左臂受伤'));
assert.ok(generateRequest.prompt.includes('● 苏晴'));
assert.ok(generateRequest.prompt.includes('状态章节：第 1 章'));
assert.ok(generateRequest.prompt.includes('● 小白'));
assert.ok(generateRequest.prompt.includes('未引用角色状态，仅使用基础档案'));
assert.ok(!generateRequest.prompt.includes('● 陈叔'), 'skipped character must not be injected');
assert.equal(dialog.draft, '她推开门，嗅到了雨后的潮气。');
assert.equal(dialog.isGenerating, false);

// 让 AI 基于当前章节为小白建立状态
controller.state.settings.characterStateSystemPrompt = '自定义角色状态提示词';
controller.reopenCharacterDecision(bai.id);
assert.equal(findItem(bai.id)!.needsDecision, true);
responses.push(JSON.stringify({
    needNewState: true,
    reason: '本章首次登场，神情紧张',
    state: {
        status: '紧张，站在门外',
        location: '书铺门口',
        appearance: '被雨淋湿的短发',
        outfit: '',
        notes: '不变',
    },
}));
await controller.buildCharacterStateForDialog(bai.id);
assert.equal(dialog.characterBusyId, null);
assert.equal(dialog.characterError, null);
const baiSaved = controller.state.activeNovel!.characters.find((entry) => entry.id === bai.id)!;
assert.equal(baiSaved.states.length, 1);
assert.equal(baiSaved.states[0].source, 'ai');
assert.equal(baiSaved.states[0].chapterId, chapter12.id);
assert.equal(baiSaved.states[0].anchor, openAnchor);
assert.deepEqual(baiSaved.states[0].data, {
    status: '紧张，站在门外',
    location: '书铺门口',
    appearance: '被雨淋湿的短发',
});
const baiResolved = findItem(bai.id)!;
assert.equal(baiResolved.use, 'state');
assert.equal(baiResolved.stateId, baiSaved.states[0].id);
assert.equal(baiResolved.needsDecision, false);
assert.equal(baiResolved.autoSelected, false);
assert.ok(dialog.characterMessage?.includes('已为「小白」建立'));
const stateRequest = calls.at(-1);
assert.equal(stateRequest.systemPrompt, '自定义角色状态提示词');
assert.ok(stateRequest.prompt.includes('【角色】小白'));
assert.ok(stateRequest.prompt.includes('【上一状态】'));
assert.ok(stateRequest.prompt.includes('无历史状态'));
assert.ok(stateRequest.prompt.includes('林青、苏晴和小白在第12章出现。'));

// AI 判断无需为新状态：自动选择最近状态并告知用户
controller.reopenCharacterDecision(su.id);
assert.equal(findItem(su.id)!.needsDecision, true);
responses.push('{"needNewState": false, "reason": "本章没有新的变化"}');
await controller.buildCharacterStateForDialog(su.id);
const suResolved = findItem(su.id)!;
assert.equal(suResolved.needsDecision, false);
assert.equal(suResolved.use, 'state');
assert.equal(suResolved.stateId, suState.id);
assert.ok(dialog.characterMessage?.includes('无需为「苏晴」新建状态'));
assert.ok(dialog.characterMessage?.includes('最近状态'));
assert.equal(controller.state.activeNovel!.characters.find((entry) => entry.id === su.id)!.states.length, 1);

// 非法 AI 输出：报错且保留待确认状态
controller.reopenCharacterDecision(su.id);
responses.push('这不是 JSON');
await controller.buildCharacterStateForDialog(su.id);
assert.equal(findItem(su.id)!.needsDecision, true, 'invalid AI output must keep the item pending');
assert.ok(dialog.characterError?.includes('不是有效 JSON'));
assert.equal(dialog.characterBusyId, null);
controller.chooseCharacterProfile(su.id);

// 状态查询：距离 10 章内自动、11 章需确认的解析函数也在 controller 计划中验证过
assert.equal(controller.state.activeNovel!.chapters[1].id, chapter2.id);

// 手动更新/删除状态，删除角色，然后重启验证持久化
const linBefore = controller.state.activeNovel!.characters.find((entry) => entry.id === lin.id)!;
const updated = await controller.saveCharacterState(lin.id, {
    ...linBefore.states[0],
    data: { status: '左臂康复', appearance: '额头有伤' },
} as any);
assert.equal(updated, true);
assert.equal(controller.state.activeNovel!.characters.find((entry) => entry.id === lin.id)!.states[0].data.status, '左臂康复');

controller.closeDialog();
assert.equal(await controller.deleteCharacterState(lin.id, linState.id), true);
assert.equal(controller.state.activeNovel!.characters.find((entry) => entry.id === lin.id)!.states.length, 0);
assert.equal(await controller.deleteCharacter(chen.id), true);
assert.equal(controller.state.activeNovel!.characters.some((entry) => entry.id === chen.id), false);
assert.equal(await controller.saveCharacter({ ...createNovelCharacter(), name: '   ' }), false);

const controller2 = createNovelSpiceController({ host } as any);
await controller2.activate();
await controller2.openNovel(seedNovel.id);
assert.equal(controller2.state.activeNovel!.characters.length, 3);
const baiReloaded = controller2.state.activeNovel!.characters.find((entry) => entry.id === bai.id)!;
assert.equal(baiReloaded.states.length, 1);
assert.equal(baiReloaded.states[0].data.location, '书铺门口');
const linReloaded = controller2.state.activeNovel!.characters.find((entry) => entry.id === lin.id)!;
assert.equal(linReloaded.states.length, 0);

// 新建角色的 AI 识别与档案生成（纯调用，不自动保存）
responses.push(JSON.stringify([
    { name: '林青', aliases: ['阿青'], reason: '已有角色' },
    { name: '赵野', aliases: ['野哥'], reason: '新出现的人物' },
]));
const candidateList = await controller.identifyCharactersFromChapter(chapter12.id);
assert.deepEqual(candidateList.map((entry) => entry.name), ['赵野']);
const candidateRequest = calls.at(-1);
assert.ok(candidateRequest.prompt.includes('【已有角色（不要重复列出）】'));
assert.ok(candidateRequest.prompt.includes('林青'));
assert.ok(candidateRequest.prompt.includes('第 12 章'));
assert.ok(candidateRequest.prompt.includes(chapter12.title));
assert.ok(candidateRequest.systemPrompt.includes('角色识别助手'));

responses.push(JSON.stringify({
    found: true,
    name: '赵野',
    aliases: ['野哥', '老赵'],
    role: '配角',
    summary: '书中第 12 章出现的新角色',
    appearance: '高瘦，左眉有疤',
    personality: '玩世不恭',
    tags: ['新角色'],
    state: {
        status: '在书铺外等待',
        location: '旧书铺外',
        appearance: '高瘦，左眉有疤',
        outfit: '黑色雨衣',
    },
    reason: '第12章原文',
}));
const generated = await controller.generateCharacterProfile(chapter12.id, '赵野', ['野哥']);
assert.equal(generated.found, true);
assert.equal(generated.profile?.name, '赵野');
assert.deepEqual(generated.profile?.aliases, ['野哥', '老赵']);
assert.equal(generated.profile?.appearance, '高瘦，左眉有疤');
assert.equal(generated.profile?.role, '配角');
assert.equal(generated.stateOverrides.status, '在书铺外等待');
assert.equal(generated.stateOverrides.outfit, '黑色雨衣');
assert.equal(generated.stateOverrides.appearance, undefined);
const generationRequest = calls.at(-1);
assert.ok(generationRequest.prompt.includes('【目标角色】赵野（别名：野哥）'));
assert.ok(generationRequest.prompt.includes('【原文材料'));
assert.ok(generationRequest.prompt.includes('林青、苏晴和小白在第1章出现。'));
assert.ok(generationRequest.prompt.includes('【章节标题线索（截至目标章节）】'));
assert.ok(generationRequest.systemPrompt.includes('角色档案整理助手'));
await assert.rejects(
    () => controller.generateCharacterProfile(chapter12.id, '   ', []),
    /请先填写角色名称/,
);
assert.equal(
    controller.state.activeNovel!.characters.some((entry) => entry.name === '赵野'),
    false,
    'AI profile generation must not auto-save',
);

// 保存新角色时把 AI 初始状态一并写入
const zhaoCharacter = createNovelCharacter();
Object.assign(zhaoCharacter, {
    name: '赵野',
    aliases: ['野哥', '老赵'],
    role: '配角',
    summary: generated.profile?.summary,
    appearance: generated.profile?.appearance,
    states: [{
        id: createId('cst'),
        chapterId: chapter12.id,
        anchor: null,
        source: 'ai',
        note: 'AI 生成角色时的初始状态',
        data: generated.stateOverrides,
        createdAt: Date.now(),
        updatedAt: Date.now(),
    }],
});
assert.equal(await controller.saveCharacter(zhaoCharacter), true);
const savedZhao = controller.state.activeNovel!.characters.find((entry) => entry.name === '赵野');
assert.ok(savedZhao);
assert.equal(savedZhao!.states.length, 1);
assert.equal(savedZhao!.states[0].chapterId, chapter12.id);
assert.equal(savedZhao!.states[0].source, 'ai');

const controller3 = createNovelSpiceController({ host } as any);
await controller3.activate();
await controller3.openNovel(seedNovel.id);
const zhaoReloaded = controller3.state.activeNovel!.characters.find((entry) => entry.name === '赵野');
assert.ok(zhaoReloaded);
assert.equal(zhaoReloaded!.states.length, 1);
assert.equal(zhaoReloaded!.states[0].data.outfit, '黑色雨衣');

console.log('controller characters selftest ok:', {
    characters: controller3.state.activeNovel!.characters.length,
    planSize: dialog.characterPlan.length,
    aiCalls: calls.length,
    baiStates: baiReloaded.states.length,
    zhaoStates: zhaoReloaded!.states.length,
});
