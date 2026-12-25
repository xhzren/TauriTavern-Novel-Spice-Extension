# 小说加料器（TauriTavern 扩展）

给 [TauriTavern](https://github.com/Darkatse/TauriTavern)（tt酒馆）用的第三方扩展：上传小说，逐章阅读，在任意位置调用酒馆当前配置的 AI 模型给小说「加料」，多轮优化后插入原位，并保存在本机。

基于 [TauriTavern-Creator-Extension](https://github.com/Darkatse/TauriTavern-Creator-Extension) 模板构建，使用 Vue 3 + Vite。

## 功能

- **导入小说**：支持 TXT / Markdown 纯文本，自动识别 UTF-8 / UTF-16 / GB18030 / Big5 编码。
- **章节管理**：按「第 X 章 / Chapter N / 序章 / 番外」等标题自动分章；没有标题时按 6000 字自动切分；超长章节（>30000 字）自动再切分。
- **逐章阅读**：章节目录下拉、上一章 / 下一章、字数和加料数量统计。
- **任意位置加料**：
  - 每个段落末尾有「＋加料」按钮，直接把加料锚定在该段之后；
  - 长按 / 拖选正文文字后，点底部浮条「对所选文字加料」，以选区结束位置作为插入点，并把选中的原文片段一起发给 AI 参考。
- **AI 生成与多轮优化**：
  - 弹窗里填写加料要求（可点快捷指令），调用酒馆当前模型连接（`SillyTavern.getContext().generateRaw`），不污染当前聊天；
  - 调用时自动套用酒馆当前预设：聊天补全按当前预设启用中的提示词条目和顺序组装消息，把加料请求放在 `chatHistory` 位置；文本补全则合并当前启用的系统提示词预设。可在设置里关闭；
  - 结果直接显示在可编辑文本框中，可以先手动修改，也可以写「优化方向」让 AI 继续优化 / 重新生成 / 撤销上一步；
  - 也可以不调用 AI，直接手动填写正文。
- **原位插入**：确认后插入到打开弹窗时的锚点处；点已有的加料块可以再次编辑、优化或删除。原文永远不会被改写，删除加料即可恢复原样。
- **角色库与角色状态时间线**：
  - 每本书有独立的角色库（阅读器顶部「角色」进入），可新建/编辑/删除角色，维护名称、别名、定位、身份、外貌、衣着、性格、说话方式、能力、动机、关系等基础档案；
  - 新建角色时可以点「AI 生成角色」：选择起始章节（默认当前阅读章节）。名称/别名为空时可先「从本章识别角色」得到候选（会排除角色库已有的名称和别名）；填好名称后，AI 会读取所选章节和之前与角色相关的章节，生成档案 JSON，并可选在保存角色时一并创建该章末尾的初始状态；
  - 相关内容挑选策略：原文不超过「角色 AI 发送的原文上限」（默认 12000 字）时发送所选章节及之前全部原文；超出时优先保留所选章节、角色首次出场章节、最近出场章节中与角色相关的段落及前后段落，并附上截至所选章节的完整章节目录，省略处用「……」标出。识别候选时只发送所选章节，超长章节围绕当前阅读位置截取。提示词要求 AI 只用原文中有依据的信息，没有依据的字段留空，避免编造和丢失关键设定；
  - 每个角色有按章节排列的状态时间线，可手动添加/编辑/删除，也可让 AI 从当前章节之前的原文建立；
  - 状态只保存相对上一状态发生变化的字段（稀疏覆盖），未填写字段继承上一状态或角色档案；因此外貌、衣着、身份、性格、能力等都可以随剧情变化，修改基础档案也会作用于未覆盖的章节；
  - 加料弹窗会按当前上下文和加料要求自动匹配出场角色：最近状态距离当前章节不超过 10 章时直接使用；超过 10 章或尚无状态时，在「角色状态设置」里列出历史状态供选择，也可让 AI 基于当前章节建立新状态、仅用基础档案或不注入该角色；支持手动补充未匹配到的角色；
  - 建立状态使用**单独的角色状态提示词**（设置里可改），发送上一状态及其章节，并节选上一状态到当前加料位置之间与该角色相关的原文（只取当前加料位置之前，避免剧透）；AI 返回 JSON 状态或判断无需新建状态，后者会自动选用最近状态并提示；
  - 角色参考会随加料请求一起发给 AI（与当前预设、上下文一起），可随时在「角色状态设置」里改选。
- **本地保存**：小说、加料、角色库（含状态时间线）、设置都保存在 TauriTavern 扩展持久化存储（`api.extension.store`，位于酒馆数据目录 `_tauritavern/extension-store/novel-spice/`）。
- **阅读与加料记忆**：
  - 每本书记住最后浏览的章节、章节内滚动位置（顶部可见段落 + 滚动比例）；
  - 记住上次选择的加料位置（章节、插入点、是否为编辑已有加料）以及输入的加料要求、草稿、优化方向、撤销历史和手动模式；
  - 再次打开这本书会自动回到上次章节和位置；点同一处「＋加料」或加料块会自动带出上次内容；阅读器顶部出现「上次加料」条，可一键继续（✕ 清除这条记忆）；
  - 记忆独立存放，滚动 / 打字时自动防抖保存，随「导出数据」备份与导入，删除小说时一并删除。
- **导入导出**：
  - 整本小说导出为 TXT（可选把加料用【加料开始】/【加料结束】标记）；
  - 插件数据导出为 JSON 备份（包含全部小说、加料、阅读记忆与设置），可再导入恢复；导入时同一本小说 ID 会覆盖，其余保留。
- **设置**：上下文前文 / 后文长度、回复长度上限（tokens，0 为模型默认）、系统提示词、是否自动套用当前预设、角色状态自动使用最大间隔、角色 AI 发送的原文上限（新建角色与建立状态共用）、单独的角色状态提示词、导出时是否标记加料。悬浮球 / 日夜主题 / 自定义图标等外壳设置仍沿用模板能力。

## 环境要求

- TauriTavern 的 SillyTavern 客户端版本 1.16.0 及以上（扩展声明 `minimum_client_version: 1.16.0`；运行时依赖扩展持久化存储 `api.extension.store` 与 `SillyTavern.getContext().generateRaw`，缺少时对应功能会被自动隐藏）。
- 在酒馆里已经配置好可用的文本生成 API（OpenAI 兼容、Claude、Gemini、本地文本补全等均可，只要能通过酒馆发消息）。
- 最低客户端版本写在 `manifest.json` 的 `minimum_client_version`。

## 安装

扩展的 `manifest.json` 必须在扩展目录根部，`js`/`css` 指向已构建的 `dist/index.js` 与 `dist/style.css`。仓库内已包含构建产物 `dist/`，复制文件夹后无需再构建即可使用。

### 方式一：直接放进扩展目录

把整个项目文件夹（至少包含 `manifest.json` 和 `dist/`）改名为 `novel-spice-extension`，放到 TauriTavern 数据目录下：

- 用户扩展：`<酒馆数据目录>/default-user/extensions/novel-spice-extension/`
- 全局扩展：`<酒馆数据目录>/extensions/third-party/novel-spice-extension/`

然后刷新酒馆页面或重启应用，在酒馆的「扩展设置」里找到「TauriTavern Creator Extension」抽屉，确认已勾选「小说加料器」。右下角会出现悬浮气泡，点开即可进入「小说书架」。

### 方式二：Git 安装

本仓库已托管在 GitHub（公开仓库，包含已构建的 `dist/`）：

<https://github.com/xhzren/TauriTavern-Novel-Spice-Extension>

在 TauriTavern 的扩展管理里新建安装，填入上面的仓库地址即可（`main` 分支里带有 `manifest.json` 和 `dist/`）。TauriTavern 只接受匿名 `http(s)` Git 仓库，因此仓库需要保持公开；如果 Fork 到自己的账号，也用 Fork 后的地址安装。

### 修改源码后

```bash
npm install
npm run build     # vue-tsc 类型检查 + vite 构建到 dist/
npm run test:logic  # 纯逻辑自测（章节解析、合并、存储、提示词）
```

构建完刷新酒馆页面（或在扩展管理里重新加载）即可。开发时也可以把仓库 clone 到扩展目录后直接 `npm run build`。

## 使用说明

1. 点右下角悬浮气泡打开「小说加料器」，进入「小说书架」。
2. 点「＋ 导入小说」选择本地 TXT / MD 文件；自动分章后进入阅读器。
3. 在阅读器切换章节。找到要加料的地方：
   - 点该段落右侧的「＋加料」，插入点在该段之后；
   - 或者长按 / 拖选一段文字，再点底部「对所选文字加料」，插入点在选择结束处，选中文字会作为参考一起发给 AI。
4. 在弹窗中填写加料要求（也可点快捷标签拼接），点「调用酒馆 AI 生成加料」。
5. AI 结果会显示在下方文本框中：
   - 可以直接在文本框里手动修改；
   - 也可以补充「优化方向」，点「让 AI 继续优化」，可反复多轮；
   - 可以「重新生成」「撤销上一步」。
6. 满意后点「插入到这里」（编辑已有加料时为「保存修改」）。阅读器中原位置会出现高亮的加料块，此后可随时点它继续编辑或删除。
7. 下次进入同一本书时会自动回到上次章节和滚动位置。之前选择并填写过加料时：
   - 点上次同一处「＋加料」（或上一次加料使用的插入位置）会自动带出上次的加料要求与草稿；
   - 阅读器顶部会出现「上次加料」条，点一下即可直接继续；点右端「✕」可清除记忆；
   - 点开已有加料块时，也会恢复上次未保存的修改、优化方向和撤销历史。
8. 书架页面提供：
   - 「导出 TXT」：导出整本（含已插入的加料）；阅读器顶部也有导出按钮；
   - 「导出数据」：导出包含全部小说和设置的 JSON 备份；
   - 「导入数据」：选择备份 JSON，确认后导入；
   - 「设置」：调整上下文长度、模型回复长度、系统提示词和导出标记。

### 角色库与角色状态

1. 在阅读器顶部点「角色」（显示当前书的角色数量），进入本书角色库。
2. 点「＋ 新建角色」有两种方式：
   - **手动填写**：填写基础档案（名称必填）并保存；
   - **AI 生成**：先选择「起始章节」（默认当前阅读章节）。想创建的角色已在名称/别名中填写时，直接点「根据名称生成档案」；名称为空时点「从本章识别角色」，AI 会列出本章中可新建的候选，点选候选会自动继续生成。生成的档案会填入表单，检查修改后保存；如果 AI 也返回了状态，可勾选「保存角色时同时创建该章节的初始状态」一并保存。
3. 保存后在角色编辑页下方可以查看「状态时间线」。状态时间线默认由 AI 在加料时建立，也可以点「＋ 添加状态」手动添加：选择所属章节，填写变化后的字段；留空字段表示继承上一状态或档案。
4. 回到阅读器，在要加料的位置点「＋加料」。弹窗里会出现「角色参考」摘要与「设置」按钮。
5. 在「角色状态设置」中：
   - 距离当前章节 10 章以内（设置可改）的最近状态会自动使用；
   - 超过间隔或没有状态的角色会标记「需确认」：可以下拉选择更早的历史状态，或点「基于当前章节建立状态」让 AI 根据原文建立，或选「仅用基础档案」「不注入」；
   - 自动匹配不到但需要参考的角色，可在底部手动添加。
6. 角色状态确认完成后，生成加料时会把这些角色参考一并发送给 AI。

> 角色状态的自动匹配只依据当前加料位置上下文（前文 / 后文）、选中片段和加料要求中的角色名或别名；单字名不会自动匹配，可在角色状态设置里手动添加。AI 建立状态只参考原文章节文本，不包含已插入的加料。

## 数据与备份

- 小说与设置通过宿主 `api.extension.store` 落到本机数据目录：
  - 索引：`data_root/_tauritavern/extension-store/novel-spice/kv/meta/index.json`
  - 设置：`data_root/_tauritavern/extension-store/novel-spice/kv/meta/settings.json`
  - 每本小说：`data_root/_tauritavern/extension-store/novel-spice/kv/novels/<novelId>.json`
  - 每本书的阅读 / 加料记忆：`data_root/_tauritavern/extension-store/novel-spice/kv/memory/<novelId>.json`
- 清理应用数据 / 更换数据目录会一起迁移这些文件；「导出数据」可用于手动备份或换设备迁移。
- 备份 JSON 结构：

```json
{
  "format": "novel-spice-backup",
  "version": 3,
  "exportedAt": 1798194878160,
  "settings": { "contextBefore": 1200, "contextAfter": 600, "responseLength": 0, "systemPrompt": "...", "markInsertionsOnExport": false, "applyCurrentPreset": true, "characterStateSystemPrompt": "...", "characterStateMaxGap": 10, "characterStateContextChars": 12000 },
  "novels": [ { "id": "novel-...", "title": "...", "chapters": [ { "id": "ch-...", "title": "...", "text": "...", "insertions": [ { "id": "ins-...", "anchor": 5, "order": 0, "content": "...", "createdAt": 1, "updatedAt": 1 } ] } ], "characters": [ { "id": "char-...", "name": "...", "aliases": [], "identity": "...", "appearance": "...", "states": [ { "id": "cst-...", "chapterId": "ch-...", "anchor": 5, "source": "ai", "note": "...", "data": { "status": "...", "appearance": "..." }, "createdAt": 1, "updatedAt": 1 } ] } ] } ],
  "memories": [ { "bookId": "novel-...", "lastChapterId": "ch-...", "scrollRatio": 0.42, "scrollAnchor": 12, "dialog": { "chapterId": "ch-...", "anchor": 5, "insertionId": null, "selectedText": "...", "instruction": "...", "feedback": "", "draft": "...", "draftHistory": [], "rounds": 1, "manual": false }, "updatedAt": 1 } ]
}
```

旧版（版本 1 / 2）备份没有 `characters`、新设置字段或缺 `memories`；导入时自动补空数组 / 默认值，原有小说、加料与设置照常恢复。

## 加料存储原理

章节原文 `text` 始终保持不变；每条加料记录 `{ anchor, order, content }`：

- `anchor` 是原文章节内的字符偏移（0 到 `text.length`），表示插在 `text[anchor]` 之前；
- 同一位置可以有多条加料，由 `order` 决定先后；
- 阅读、导出时按 `anchor + order` 把原文与加料合并；
- 因此插入/修改/删除加料不需要重算其他加料的锚点，删掉加料就回到原文。

## 分章规则

- 行首匹配（忽略行首空格、Markdown `#` 标题前缀）：
  - `第X章 / 第X节 / 第X回 / 第X卷 / 第X篇 / 第X集 / 第X部 / 第X幕 / 第X话`（支持阿拉伯数字和中文数字）
  - `Chapter N` / `Chap. N` / `Ch. N`
  - `序章 / 序言 / 楔子 / 引子 / 前言 / 尾声 / 终章 / 后记 / 番外 / 外传`
- 若第一个章节标题前有 200 字以上的文字，会保留为「简介 / 序」；只是一行短书名时用作小说标题。
- 没有匹配到任何章节标题时：按约 6000 字切成「第 N 部分」。
- 单章超过 30000 字时继续切分并标注「（1/3）」。

## 技术说明

- 宿主能力只通过 `src/host/` 访问：
  - `window.__TAURITAVERN__?.ready` / `__TAURITAVERN_MAIN_READY__` 等待宿主；
  - `window.__TAURITAVERN__.api.layout` 订阅内容视口（宿主已扣除系统栏和停靠键盘）；
  - `window.__TAURITAVERN__.api.extension.store` 持久化 JSON；
  - `window.SillyTavern.getContext().generateRaw({ prompt, systemPrompt, responseLength, trimNames })` 调用酒馆当前模型，不经过角色卡 / 世界书，也不会写入任何聊天记录；
  - `window.SillyTavern.getContext().chatCompletionSettings`（即 `oai_settings`）读取当前预设的 `prompts` 与 `prompt_order`，`powerUserSettings.sysprompt` 读取文本补全的系统提示词预设；`prompt_order` 优先取 `character_id = 100001`（全局顺序，兼容 100000），只保留 `enabled === true` 且非 marker 的提示词条目。
- 角色状态建立单独调用 `generateRaw({ systemPrompt: 角色状态提示词, prompt })`，不叠加酒馆聊天预设（避免角色扮演预设干扰 JSON 输出）；新建角色的候选识别与档案生成同样使用内置提示词且不叠加酒馆预设；加料流程仍按设置套用当前预设。
- 新建角色生成：候选识别只发送所选章节（超长时围绕当前阅读位置截取）；档案生成按名称/别名检索所选章节及之前章节：`buildCharacterProfileMaterial` 在预算内时发送全量原文，超出时优先保留所选章节（约 60% 预算）、首次出现章节（最多 3000 字）、再按最近章节倒序补充相关段落，并附带章节目录。AI 返回的 `state` 会与生成的档案比较，只保留发生变化的字段作为初始状态。
- 角色状态存储为 `CharacterState.data` 的稀疏覆盖对象；解析时按章节顺序应用覆盖，未覆盖字段回退到角色基础档案。AI 返回的状态会与上一有效状态做差异比较，只保存真正变化的字段。
- 下载文件使用 `<a download>` + `Blob URL`，TauriTavern 的下载桥会接管并弹出系统保存位置。
- 插件是纯前端 ES module，打包为 `dist/index.js` + `dist/style.css`（Vue 3 已打进去，无外部运行时依赖）。
- 测试脚本：
  - `scripts/selftest.ts`：分章 / Markdown 标题 / 合并 / 锚点偏移 / 上下文 / 提示词 / 清洗；
  - `scripts/selftest-storage.ts`：扩展存储读写、索引重建、备份导入导出、阅读记忆读写与旧备份兼容；
  - `scripts/selftest-controller.ts`：用内存扩展存储模拟「打开书 → 切章 → 滚动 → 填加料 → 关闭 → 重新进入」的记忆恢复流程；
  - `scripts/selftest-characters.ts`：角色规范化、状态解析/继承、章节间隔、角色匹配、状态提示词材料节选与 JSON 解析；
  - `scripts/selftest-controller-characters.ts`：角色 CRUD、10 章自动/需确认、选择历史状态、跳过/基础档案、AI 建立状态与无需新建状态、错误处理、持久化，以及新角色 AI 识别/生成与初始状态持久化；
  - `scripts/selftest-character-generation.ts`：新建角色的原文节选策略（全量 / 首次出场 / 最近章节 / 预算）、阅读位置窗口、候选与档案 JSON 解析、状态差异；
  - `scripts/ssr-check.mjs`：对所有界面状态做 SSR 渲染冒烟检查（需要 `@vitejs` 开发依赖，运行 `node scripts/ssr-check.mjs`）。

## 项目结构

```
manifest.json                   扩展清单（入口 dist/index.js + dist/style.css）
src/
├── index.ts                   挂载悬浮气泡与酒馆扩展设置面板
├── App.vue                    悬浮气泡 + 全屏面板
├── host/                      宿主 API 适配（唯一接触窗口全局对象的地方）
├── app/                       模板共享状态（外壳、布局、设置、上下文）
├── shell/                     悬浮气泡、主面板（已改为单功能全屏面板）
├── settings/ settings-page/   模板扩展设置界面
├── i18n/                      中文文案
└── features/novel-spice/
    ├── module.ts              功能模块注册
    ├── controller.ts          书架 / 阅读器 / 加料弹窗的状态与动作
    ├── model.ts               分章、锚点、合并、导出、导入规范化
    ├── prompt.ts              提示词组装与 AI 输出清洗
    ├── preset.ts              当前酒馆预设 → 生成请求（消息数组）
    ├── characters.ts          角色库、状态时间线、稀疏覆盖解析、角色匹配
    ├── characterAi.ts         角色状态与新建角色生成提示词 / 原文节选 / JSON 解析 / 加料角色参考
    ├── storage.ts             扩展存储封装（索引 / 设置 / 阅读记忆 / 备份）
    ├── download.ts            文件下载与上传编码识别
    └── components/            书架、阅读器、角色库、角色状态设置、加料弹窗、设置弹窗等
```

## 已知限制

- 只支持纯文本 TXT / MD；不解析 EPUB / PDF / DOCX。
- 上传文件上限 50 MB，备份文件上限 100 MB。
- 分章依赖标题启发式，非标准排版的文本可能需要手动确认章节结果；不接受单独修改章节标题。
- 每次修改都会重写该本小说的整份 JSON，特别大的单本小说可能保存稍慢。
- 每本书只保留最近一次阅读位置和最近一次加料弹窗内容；记忆写入有约 0.6 秒防抖，应用被强制终止时最后瞬间的滚动 / 输入可能来不及落盘。
- AI 生成依赖酒馆已配置的模型连接；生成期间请勿在酒馆里同时发送聊天消息。
- 新建角色的 AI 生成不会自动保存，生成的档案和初始状态在点「保存角色」时才会写入；初始状态只保留 AI 返回且与档案不同的字段，可在时间线里继续编辑。识别候选时只看所选章节；如果章节很长且角色不在阅读位置附近，请直接在名称中填写角色名再生成档案。
- 角色自动匹配只按名称/别名（至少两个字）出现在当前上下文、选中片段或加料要求中来判断；未匹配到可在「角色状态设置」手动添加。AI 建立角色状态的质量取决于模型与原文字量，可在状态时间线中手动修正。
- 每本书的角色库和状态存放在该书的 JSON 中，备份、导入导出、删除小说时会一起处理。
- 插件数据只在本机，不做云同步；跨设备请用「导出数据 / 导入数据」。
- 界面仅中文（`zh-Hans`）。

## 许可

MIT（继承自 TauriTavern-Creator-Extension 模板）。
