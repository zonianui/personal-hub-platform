/* 策展知识卡片池 v1（48 张：AI / 设计 / 游戏 / 风景旅游 各 12 张）
   字段：id, domain, kind, title, alias, definition, context, example, related, terms, image, added
   domain: ai | design | game | travel；kind: 术语 | 黑话 | 方法 | 细节
   terms 中的词按 title/alias 匹配同池卡片，未命中时进入「待学」。
   本文件为纯静态本地数据，不依赖网络与后端。 */
window.AppCards = [
  /* ==================== AI 与前沿科技（12） ==================== */
  {
    id: 'A01', domain: 'ai', kind: '术语',
    title: '上下文窗口', alias: 'Context Window',
    definition: '模型单次推理时能同时处理的输入与输出总量，以 token 计。',
    context: '它决定一次对话能带多少资料。超出上限后最早的内容会被挤出，模型便不再记得开头的约定，长文档任务常因此「忘事」。',
    example: '把三万字需求文档一次贴进对话，若超过窗口容量，最初的角色设定可能失效；需要分段处理或先检索相关片段。',
    related: ['A03', 'A04'], terms: ['Token', '检索增强生成'],
    image: { type: 'svg', file: 'images/cards/a01-context-window.svg', caption: '窗口容量固定，新内容进入时旧内容从左端移出' },
    added: '2026-12-27'
  },
  {
    id: 'A02', domain: 'ai', kind: '术语',
    title: '幻觉', alias: 'Hallucination',
    definition: '模型生成了语气肯定、格式合理，但与事实或给定材料不符的内容。',
    context: '它不是程序崩溃，而是语言模型按概率续写时补出了不存在的引用、接口或数字。判断标准是「通顺」不等于「准确」。',
    example: '让模型总结一篇论文，它给出一条排版完全正确、但参考文献里并不存在的 DOI。',
    related: ['A01', 'A03'], terms: ['检索增强生成'],
    image: { type: 'svg', file: 'images/cards/a02-hallucination.svg', caption: '看似完整的答案中混入无出处的虚构引文' },
    added: '2026-12-27'
  },
  {
    id: 'A03', domain: 'ai', kind: '方法',
    title: '检索增强生成', alias: 'RAG',
    definition: '先按问题从外部资料中检索相关片段，再把片段连同问题交给模型生成答案。',
    context: '用于缓解知识过时与幻觉：答案有出处可核，也不必把全部资料塞进上下文窗口。检索质量往往比模型本身更决定效果。',
    example: '个人笔记助手先在你的几百篇笔记里找出三段相关内容，再据其作答，并附上来源笔记标题。',
    related: ['A01', 'A02', 'A12'], terms: ['上下文窗口', '幻觉', '向量嵌入'],
    image: { type: 'svg', file: 'images/cards/a03-rag.svg', caption: '问题 → 检索 → 片段 → 生成 → 带出处的答案' },
    added: '2026-12-27'
  },
  {
    id: 'A04', domain: 'ai', kind: '术语',
    title: 'Token', alias: '词元',
    definition: '模型处理文本的最小单位，可能是一个汉字、一个词、半个单词或一个标点。',
    context: '计费、速度与上下文上限都按 token 算而不是按字数。中文通常一个汉字接近一个 token，英文一个常见词常为一个 token。',
    example: '同样是 1000 token，英文能放下约 750 个单词，中文约 700~1000 字；因此「按字数估算费用」容易偏差。',
    related: ['A01', 'A05'], terms: ['上下文窗口', '温度参数'],
    image: { type: 'svg', file: 'images/cards/a04-token.svg', caption: '同一段话被切分为长度不等的 token 序列' },
    added: '2026-12-27'
  },
  {
    id: 'A05', domain: 'ai', kind: '细节',
    title: '温度参数', alias: 'Temperature',
    definition: '控制生成时选词随机性的参数；数值越高，输出越发散，越低越稳定保守。',
    context: '它不改变模型知识，只改变「在多个候选词里如何挑」。事实抽取、代码补全适合低温；头脑风暴、文案变体适合较高温度。',
    example: '同一句开头，温度 0.2 几乎每次都补出同一个结尾；温度 0.9 则会给出不同风格的说法。',
    related: ['A04', 'A06'], terms: ['系统提示词'],
    image: { type: 'svg', file: 'images/cards/a05-temperature.svg', caption: '低温集中收敛，高温分布平缓' },
    added: '2026-12-27'
  },
  {
    id: 'A06', domain: 'ai', kind: '术语',
    title: '系统提示词', alias: 'System Prompt',
    definition: '在对话最前方设定的高层指令，用于规定角色、输出格式与边界，优先级高于普通用户输入。',
    context: '它相当于「工作守则」而非「具体任务」。写得越含糊，模型越容易自行补齐风格；写得过长又会挤占上下文窗口。',
    example: '设定「只依据给定材料回答，材料没有就说不知道」，可明显减少编造，但也会让开放讨论显得拘谨。',
    related: ['A01', 'A05'], terms: ['上下文窗口', '幻觉'],
    image: { type: 'svg', file: 'images/cards/a06-system-prompt.svg', caption: '系统提示词在上层约束整段对话' },
    added: '2026-12-27'
  },
  {
    id: 'A07', domain: 'ai', kind: '术语',
    title: '思维链', alias: 'Chain of Thought',
    definition: '让模型在给出结论前先输出中间推理步骤，以提升多步问题的正确率。',
    context: '对数学、逻辑、规划类任务有效，因为把中间状态写出来等于给后续步骤提供工作记忆；对简单事实问答只会增加延迟与啰嗦。',
    example: '算「三天共走多少公里」时，先分步列出每天里程再相加，比直接报总数更不易算错。',
    related: ['A08', 'A11'], terms: ['推理时计算'],
    image: { type: 'svg', file: 'images/cards/a07-chain-of-thought.svg', caption: '分步展开的中间节点通向最终答案' },
    added: '2026-12-27'
  },
  {
    id: 'A08', domain: 'ai', kind: '方法',
    title: '模型蒸馏', alias: 'Distillation',
    definition: '用大模型（教师）的输出训练小模型（学生），让小模型以更低成本逼近教师表现。',
    context: '核心不是压缩文件，而是迁移「怎么答」的分布与风格。小模型速度更快、可本地运行，但罕见知识与复杂推理仍会打折。',
    example: '把大模型的回答批量整理成样本，微调一个轻量模型用于手机端分类，延迟从秒级降到毫秒级。',
    related: ['A07', 'A10'], terms: ['微调'],
    image: { type: 'svg', file: 'images/cards/a08-distillation.svg', caption: '把大模型的输出分布迁移到更小的模型' },
    added: '2026-12-27'
  },
  {
    id: 'A09', domain: 'ai', kind: '术语',
    title: '混合专家', alias: 'MoE',
    definition: '把网络拆成多个「专家」子网络，每次推理只激活其中少数几个，而非全部参数参与计算。',
    context: '它让总参数量很大而单次计算量较小，是许多大模型兼顾容量与速度的做法；代价是显存占用仍按总参数计，且训练更难均衡。',
    example: '一个总参数 8 倍于常规模型的网络，每次只唤醒约 1/8 的专家，响应速度和较小模型接近。',
    related: ['A01', 'A11'], terms: ['推理时计算'],
    image: { type: 'svg', file: 'images/cards/a09-moe.svg', caption: '路由只点亮少数专家，其余保持休眠' },
    added: '2026-12-27'
  },
  {
    id: 'A10', domain: 'ai', kind: '方法',
    title: '微调', alias: 'Fine-tuning',
    definition: '在预训练模型基础上，用特定领域样本继续训练，使其适配固定风格或任务。',
    context: '适合格式严格、术语固定、样本充足的任务；若只是想让它「记住几段资料」，检索增强通常更便宜、也更容易更新。',
    example: '用上千条已标注的客服对话继续训练，使输出稳定遵循公司话术与退换货规则。',
    related: ['A03', 'A08'], terms: ['检索增强生成', '模型蒸馏'],
    image: { type: 'svg', file: 'images/cards/a10-fine-tuning.svg', caption: '通用底座经领域样本调整后输出更稳定' },
    added: '2026-12-27'
  },
  {
    id: 'A11', domain: 'ai', kind: '方法',
    title: '推理时计算', alias: 'Test-time Compute',
    definition: '不扩大模型体积，而是在回答时投入更多计算，例如多轮草稿、备选方案比较与自我校验。',
    context: '把「训练时多花算力」转为「回答时多花时间」，难题正确率可提升，但简单问题的延迟与费用也会上升，需要按难度分配。',
    example: '解一道复杂逻辑题时，模型先试三条思路、逐条验算再给出最终结论，耗时增加但更少一步错到底。',
    related: ['A07', 'A09'], terms: ['思维链', '混合专家'],
    image: { type: 'svg', file: 'images/cards/a11-test-time-compute.svg', caption: '同一模型在回答阶段展开多条验证路径' },
    added: '2026-12-27'
  },
  {
    id: 'A12', domain: 'ai', kind: '术语',
    title: '向量嵌入', alias: 'Embedding',
    definition: '把文本、图片等转成一组数字坐标，使语义相近的内容在向量空间里彼此靠近。',
    context: '它是语义检索的地基：搜索不再依赖字面相同，「怎么让猫跳过墙」也能命中「 feline obstacle avoidance 」这类表达。',
    example: '把每篇笔记转成向量后，输入一句口语化问题，就能按距离找出意思相近但用词完全不同的段落。',
    related: ['A03', 'A04'], terms: ['检索增强生成'],
    image: { type: 'svg', file: 'images/cards/a12-embedding.svg', caption: '语义相近的句子落在坐标空间中相邻位置' },
    added: '2026-12-27'
  },

  /* ==================== 设计与创意（12） ==================== */
  {
    id: 'D01', domain: 'design', kind: '术语',
    title: '视觉层级', alias: 'Visual Hierarchy',
    definition: '通过字号、字重、间距和位置，让读者按重要程度依次注意到各元素的排列方式。',
    context: '界面里最忌「全都加粗」：所有东西都强调，等于什么都没强调。层级主要靠尺寸与字重建立，而不是靠五颜六色。',
    example: '一屏里只用 34 px 大标题、17 px 正文、13 px 辅助说明，即便全是黑色，阅读顺序依然清楚。',
    related: ['D02', 'D10'], terms: ['网格系统', '视觉重量'],
    image: { type: 'svg', file: 'images/cards/d01-visual-hierarchy.svg', caption: '同样内容在「无层级」与「有层级」下的对比' },
    added: '2026-12-27'
  },
  {
    id: 'D02', domain: 'design', kind: '方法',
    title: '网格系统', alias: 'Grid System',
    definition: '用固定的列数、边距与间距尺度构成对齐骨架，让不同页面的元素落在同一套位置上。',
    context: '它解决的是「看着乱」而不是「不好看」。间距应来自统一尺度（如 4/8/12/16/20 px），而不是逐处目测微调。',
    example: '窄屏用 16 px 边距单列、宽屏用 20 px 边距双列，标题与卡片左边缘始终对齐，切换宽度时无需重排。',
    related: ['D01', 'D03'], terms: ['视觉层级', '连续曲率'],
    image: { type: 'svg', file: 'images/cards/d02-grid-system.svg', caption: '列与间距尺度叠加在卡片布局上' },
    added: '2026-12-27'
  },
  {
    id: 'D03', domain: 'design', kind: '细节',
    title: '连续曲率', alias: 'Continuous Corner / Squircle',
    definition: '圆角矩形在直边与弧线之间曲率连续过渡的轮廓，比普通四分之一圆更接近 Apple 系统的圆角。',
    context: '普通 border-radius 在直边切入圆弧处有一道可见的「折」；连续曲率把过渡摊开，卡片越大差别越明显。',
    example: '外层卡片半径 20 px、内嵌元素距边 4 px 时，内元素取 16 px，两道转角才同心而不显别扭。',
    related: ['D02', 'D11'], terms: ['网格系统', '材质分层'],
    image: { type: 'svg', file: 'images/cards/d03-continuous-corner.svg', caption: '普通圆角与连续曲率的转角放大对照' },
    added: '2026-12-27'
  },
  {
    id: 'D04', domain: 'design', kind: '术语',
    title: '负空间', alias: 'Negative Space',
    definition: '主体元素之外留出的空白区域，它本身承担分组、呼吸与引导视线的作用。',
    context: '空白不是「没填满」；把两组内容拉开距离，比给它们各加一个边框更能说明它们属于不同组别。',
    example: '两个按钮之间留 12 px、两组功能之间留 32 px，用户无需标题就能感知后者是不同层级。',
    related: ['D01', 'D05'], terms: ['视觉层级', '亲密性'],
    image: { type: 'svg', file: 'images/cards/d04-negative-space.svg', caption: '边框分组与留白分组的视觉差异' },
    added: '2026-12-27'
  },
  {
    id: 'D05', domain: 'design', kind: '术语',
    title: '亲密性', alias: 'Proximity',
    definition: '格式塔原则之一：彼此靠近的元素会被视为同一组，距离比边框更能表达归属关系。',
    context: '它是最省成本的分组手段。若标签离所属输入框比离上一个输入框更远，用户就会读错行。',
    example: '表单里把「标签 + 输入框」的纵向间距设为 6 px，而不同字段之间设为 20 px，归属关系一目了然。',
    related: ['D04', 'D02'], terms: ['负空间', '网格系统'],
    image: { type: 'svg', file: 'images/cards/d05-proximity.svg', caption: '间距变化如何改变字段的分组感知' },
    added: '2026-12-27'
  },
  {
    id: 'D06', domain: 'design', kind: '术语',
    title: '对比度', alias: 'Contrast Ratio',
    definition: '前景与背景亮度的比值，用于衡量文字和控件是否足够清晰可辨。',
    context: 'Apple 人机界面指南要求：17 pt 以下正文至少 4.5:1，18 pt 以上或粗体至少 3:1。浅灰小字看着「精致」，往往并不达标。',
    example: '#0088FF 作为小号蓝字落在白底上仅约 3.5:1；改用高对比蓝 #1A66E6 可达约 5.1:1。',
    related: ['D08', 'D01'], terms: ['语义色', '视觉层级'],
    image: { type: 'svg', file: 'images/cards/d06-contrast.svg', caption: '达标与不达标的文字对比度样本' },
    added: '2026-12-27'
  },
  {
    id: 'D07', domain: 'design', kind: '方法',
    title: '动态类型', alias: 'Dynamic Type',
    definition: '字号随系统「文字大小」设置整体缩放的排版机制，而不是写死像素值。',
    context: '视力较弱的用户会把文字放大到 200%。若布局按固定高度写死，放大后标题截断、按钮重叠就会立刻暴露。',
    example: '用 rem 与系统字体栈而非固定 px，标签与按钮高度随内容撑开，字号放大后界面仍然完整。',
    related: ['D01', 'D06'], terms: ['视觉层级', '对比度'],
    image: { type: 'svg', file: 'images/cards/d07-dynamic-type.svg', caption: '标准字号与 200% 字号下的同一行内容' },
    added: '2026-12-27'
  },
  {
    id: 'D08', domain: 'design', kind: '术语',
    title: '语义色', alias: 'Semantic Color',
    definition: '按用途而非色相命名的颜色令牌，如「标签色」「次级标签色」「强调色」，随浅色/深色自动取值。',
    context: '直接写 #fff/#000 会让深色模式与高对比模式处处返工；语义色把「浅深切换」收敛到一处定义。',
    example: '正文写 color: var(--label)，浅色下解析为近黑、深色下解析为近白，业务代码不用判断当前主题。',
    related: ['D06', 'D11'], terms: ['对比度', '材质分层'],
    image: { type: 'svg', file: 'images/cards/d08-semantic-color.svg', caption: '同一令牌在浅色与深色下解析为不同具体色值' },
    added: '2026-12-27'
  },
  {
    id: 'D09', domain: 'design', kind: '术语',
    title: '闭合性原则', alias: 'Law of Closure',
    definition: '格式塔原则之一：人脑会自动补全不完整的轮廓，把断开的线条看作一个完整图形。',
    context: '它让图标可以更简洁：不必画完整圆圈，几段弧线就足够被认出；但缺口过大或位置不准，就会变成「残缺」而非「留白」。',
    example: '加载指示器用三段旋转弧线而非闭合圆环，观感更轻，依然被读作圆环。',
    related: ['D04', 'D10'], terms: ['负空间', '视觉重量'],
    image: { type: 'svg', file: 'images/cards/d09-closure.svg', caption: '断开的弧线仍被大脑补成完整圆环' },
    added: '2026-12-27'
  },
  {
    id: 'D10', domain: 'design', kind: '术语',
    title: '视觉重量', alias: 'Visual Weight',
    definition: '一个元素在画面中「吸走注意力」的份量，由尺寸、色深、饱和度、密度与位置共同决定。',
    context: '平衡不是左右对称，而是重量均衡：一张高饱和小图可以压住一整列浅色文字。',
    example: '底部栏放一个实心强调按钮已是全屏最重元素，其余图标就该保持线性描边，避免互相抢焦点。',
    related: ['D01', 'D09'], terms: ['视觉层级', '负空间'],
    image: { type: 'svg', file: 'images/cards/d10-visual-weight.svg', caption: '大小不同的实心块与留白达成视觉平衡' },
    added: '2026-12-27'
  },
  {
    id: 'D11', domain: 'design', kind: '方法',
    title: '材质分层', alias: 'Material Layering',
    definition: '把界面明确分为「内容层」与「浮动的控件层」，只为后者使用玻璃、模糊与高光边缘。',
    context: '毛玻璃放在内容卡片上会让长文难读、滚动掉帧；让内容不透明、控件浮在其上，层次自然成立且性能更稳。',
    example: 'Tab Bar 与弹窗顶栏用玻璃，文章卡片用不透明分组底色；深色下再叠降低透明度降级。',
    related: ['D08', 'D03'], terms: ['语义色', '连续曲率'],
    image: { type: 'svg', file: 'images/cards/d11-material-layering.svg', caption: '浮动玻璃控件层与不透明内容层的剖面关系' },
    added: '2026-12-27'
  },
  {
    id: 'D12', domain: 'design', kind: '细节',
    title: '弹簧动效', alias: 'Spring Motion',
    definition: '以刚度、阻尼与质量描述运动的缓动方式，使界面变化像被真实力推动后自然停下。',
    context: '频繁操作应短促、几乎无回弹（约 200~300 ms）；只有带惯性的手势或强调时刻才给一点过冲。开启「减弱动态效果」时必须退化为淡入或无动画。',
    example: '弹窗升起用无过冲的平滑弹簧；点赞图标放大再回位可用轻微过冲，但不超过一次。',
    related: ['D10', 'D07'], terms: ['视觉重量', '动态类型'],
    image: { type: 'svg', file: 'images/cards/d12-spring-motion.svg', caption: '平滑、微过冲与高弹跳三条位移曲线' },
    added: '2026-12-27'
  },

  /* ==================== 游戏与互动（12） ==================== */
  {
    id: 'G01', domain: 'game', kind: '术语',
    title: '碰撞箱', alias: 'Hitbox / Hurtbox',
    definition: '用于判定接触或受击的不可见几何范围，可以与画面外形不同。',
    context: '游戏里「看起来碰到了却没判定」或「没挨到却掉血」，通常源于渲染外形与碰撞范围不一致，而不是引擎出错。攻击方判定叫 Hitbox，受击方叫 Hurtbox。',
    example: '2D 平台游戏把角色脚下的碰撞箱做得比立绘略窄，避免擦到墙角就误判落地或卡住。',
    related: ['G02', 'G03'], terms: ['土狼时间', '判定帧'],
    image: { type: 'svg', file: 'images/cards/g01-hitbox.svg', caption: '角色外形上叠加攻击判定与受击判定范围' },
    added: '2026-12-27'
  },
  {
    id: 'G02', domain: 'game', kind: '黑话',
    title: '土狼时间', alias: 'Coyote Time',
    definition: '角色离开平台后仍允许起跳的一小段宽限时间，常见 80~120 毫秒。',
    context: '玩家按跳的时机常比离地判定早几帧；加这段宽限，边缘起跳才不会「明明按了却没跳」，是平台跳跃手感的基本功。',
    example: '走出平台边缘后 100 ms 内按跳仍能起跳，超过该窗口才真正进入不可跳的下落状态。',
    related: ['G01', 'G03', 'G04'], terms: ['碰撞箱', '判定帧', '输入缓冲'],
    image: { type: 'svg', file: 'images/cards/g02-coyote-time.svg', caption: '离地 → 宽限窗口（仍可跳）→ 窗口关闭' },
    added: '2026-12-27'
  },
  {
    id: 'G03', domain: 'game', kind: '细节',
    title: '判定帧', alias: 'Frame Data',
    definition: '把一次攻击按帧拆成前摇（未生效）、有效帧（能命中）、后摇（收招不可行动）三段。',
    context: '动作与格斗游戏的公平感几乎都来自这三段配比；改动一两帧就会改变能否连招、能否反击。',
    example: '轻拳前摇 3 帧、有效 2 帧、后摇 7 帧，共 12 帧；在 60 fps 下整招约 0.2 秒。',
    related: ['G01', 'G02', 'G05'], terms: ['碰撞箱', '硬直'],
    image: { type: 'svg', file: 'images/cards/g03-frame-data.svg', caption: '前摇 / 有效帧 / 后摇的三段帧数条' },
    added: '2026-12-27'
  },
  {
    id: 'G04', domain: 'game', kind: '黑话',
    title: '输入缓冲', alias: 'Input Buffering',
    definition: '在动作尚未结束时提前记下玩家按键，等可执行的那一帧立即触发。',
    context: '和土狼时间是一对：前者补「太早按」，后者补「太晚按」。没有缓冲，连续操作会频繁吞键，手感发涩。',
    example: '落地前 120 ms 按下跳跃，角色不会立刻起跳，而是在触地那一帧自动弹出。',
    related: ['G02', 'G03'], terms: ['土狼时间', '判定帧'],
    image: { type: 'svg', file: 'images/cards/g04-input-buffer.svg', caption: '提前输入的按键被暂存，到可执行帧再消费' },
    added: '2026-12-27'
  },
  {
    id: 'G05', domain: 'game', kind: '黑话',
    title: '硬直', alias: 'Hitstun / Recovery',
    definition: '角色在受击或出招后短时间内无法接受移动、跳跃等指令的状态。',
    context: '它让命中「有分量」，也是连招能否成立的依据；硬直过长会显得迟钝，过短则打击感发飘。',
    example: '被重击后进入 18 帧硬直，攻击方后摇只有 10 帧，因此还能再补一击形成连段。',
    related: ['G03', 'G06'], terms: ['判定帧', '状态机'],
    image: { type: 'svg', file: 'images/cards/g05-hitstun.svg', caption: '受击硬直与攻击方后摇的时间重叠决定能否连段' },
    added: '2026-12-27'
  },
  {
    id: 'G06', domain: 'game', kind: '方法',
    title: '状态机', alias: 'State Machine',
    definition: '把角色行为拆成若干互斥状态（站立、跑、跳、受击等），并明确定义状态之间的可跳转条件。',
    context: '角色动画错乱、空中能二段冲刺之类 bug，多数来自状态切换没有写清约束；先画状态图再写代码可省大量返工。',
    example: '仅在「站立」状态允许起跳；进入「受击」状态后屏蔽移动输入，硬直结束再回到站立或下落。',
    related: ['G05', 'G07'], terms: ['硬直', '固定时间步'],
    image: { type: 'svg', file: 'images/cards/g06-state-machine.svg', caption: '站立 / 跳跃 / 下落 / 受击之间的合法跳转' },
    added: '2026-12-27'
  },
  {
    id: 'G07', domain: 'game', kind: '细节',
    title: '固定时间步', alias: 'Fixed Timestep',
    definition: '把物理与判定按固定间隔（如每秒 60 次）更新，与显示器刷新率解耦。',
    context: '若直接按每帧耗时计算物理，120 Hz 屏幕与 60 Hz 屏幕上的跳跃高度会不同，碰撞还可能穿透；固定步长保证结果一致可复现。',
    example: '主循环累积真实时间，每满 16.67 ms 推进一次物理；渲染帧率再高也只改变画面更新次数。',
    related: ['G06', 'G08'], terms: ['状态机', '插值'],
    image: { type: 'svg', file: 'images/cards/g07-fixed-timestep.svg', caption: '不规则的渲染帧之间插入等距物理步' },
    added: '2026-12-27'
  },
  {
    id: 'G08', domain: 'game', kind: '术语',
    title: '插值', alias: 'Interpolation',
    definition: '在两个离散计算位置之间按比例推算中间位置，使低频率的模拟在高频屏幕上依然顺滑。',
    context: '固定时间步解决了物理一致性，插值负责画面顺滑度；两者配合才不会在高刷屏上看到一格一格的抖动。',
    example: '物理每 16.67 ms 更新一次，屏幕 120 Hz 渲染时用前后两帧位置按 alpha 混合出中间坐标。',
    related: ['G07', 'G12'], terms: ['固定时间步', '视差滚动'],
    image: { type: 'svg', file: 'images/cards/g08-interpolation.svg', caption: '两个物理采样点之间的中间渲染位置' },
    added: '2026-12-27'
  },
  {
    id: 'G09', domain: 'game', kind: '术语',
    title: '法线贴图', alias: 'Normal Map',
    definition: '用颜色通道记录表面各点朝向的纹理，让低模在不增加几何的情况下呈现凹凸光影。',
    context: '它只改变光照计算，不改轮廓：砖缝、布纹、划痕因此几乎零面数成本；但物体外轮廓仍是平的，近看会露馅。',
    example: '一面只有两个三角形的墙贴上法线贴图，侧光下能看出砖块凹凸，而墙体边缘依然笔直。',
    related: ['G10'], terms: ['烘焙光照'],
    image: { type: 'svg', file: 'images/cards/g09-normal-map.svg', caption: '同一平面在施加法线贴图前后的受光差异' },
    added: '2026-12-27'
  },
  {
    id: 'G10', domain: 'game', kind: '方法',
    title: '烘焙光照', alias: 'Baked Lighting',
    definition: '预先把静态光源的明暗与阴影计算好，写入贴图或光照图，运行时直接读取。',
    context: '适合不变的场景与静态物体，能把实时开销降到很低；代价是光源或物体移动后必须重烘，动态昼夜变化时不够灵活。',
    example: '室内场景把天窗投下的柔和阴影烘进光照贴图，手机上运行也不再实时算全局光照。',
    related: ['G09'], terms: ['法线贴图'],
    image: { type: 'svg', file: 'images/cards/g10-baked-lighting.svg', caption: '离线计算的光影结果作为贴图在运行时直接采样' },
    added: '2026-12-27'
  },
  {
    id: 'G11', domain: 'game', kind: '黑话',
    title: '状态标记', alias: 'Flag',
    definition: '一个布尔变量，用来记住「某件事是否已经发生过」，例如开关门、触发过剧情。',
    context: '叙事与解谜游戏靠它串联条件；标记一多且命名含糊，就会出现「为什么这段对话不再触发」的疑难杂症，需要集中管理。',
    example: '设置 met_keeper = true 后，再次进入村庄时守卫才会说出第二段台词。',
    related: ['G06'], terms: ['状态机'],
    image: { type: 'svg', file: 'images/cards/g11-flag.svg', caption: '开关标记控制剧情分支的解锁条件' },
    added: '2026-12-27'
  },
  {
    id: 'G12', domain: 'game', kind: '术语',
    title: '视差滚动', alias: 'Parallax Scrolling',
    definition: '让远近不同的图层以不同速度移动，模拟观察位置变化时的纵深错觉。',
    context: '远处山峦慢、近处草木快，是 2D 横版与景观动画制造空间感最直接的手段；速度差过大则会显得图层「脱节」。',
    example: '背景天空 0.1 倍速、远山 0.3 倍速、地面 1.0 倍速随镜头移动，画面立刻有了远近层次。',
    related: ['G08'], terms: ['插值'],
    image: { type: 'svg', file: 'images/cards/g12-parallax.svg', caption: '三层景深按不同速度平移形成纵深' },
    added: '2026-12-27'
  },

  /* ==================== 风景旅游（12） ==================== */
  {
    id: 'T01', domain: 'travel', kind: '术语',
    title: '借景', alias: 'Borrowed Scenery',
    definition: '园林或建筑设计中，有意把场地之外的远山、塔影、树冠纳入园内取景，使外景成为景观的一部分。',
    context: '《园冶》把借景列为造园要法，分远借、邻借、仰借、俯借、应时而借。它用视线组织扩大空间感，小院子也能显出深远。',
    example: '苏州拙政园与远处北寺塔之间的视线关系常被视为借景实例：塔影越过园墙，仿佛立在园内。',
    related: ['T02', 'T05'], terms: ['视廊', '框景'],
    image: { type: 'svg', file: 'images/cards/t01-borrowed-scenery.svg', caption: '园墙之外的高塔被纳入窗框，与园内景深连成一体' },
    added: '2026-12-27'
  },
  {
    id: 'T02', domain: 'travel', kind: '术语',
    title: '视廊', alias: 'View Corridor',
    definition: '从重要观景点到标志性景观之间必须保持通透的视线通道，沿途建筑高度与体量受控。',
    context: '城市与景区规划里，它决定「站在哪儿能看见什么」。一旦被高楼截断，再好的远景也会消失，且事后拆除代价极高。',
    example: '滨水步道到对面山脊之间划出一条视廊，控制沿线楼高，散步时山脊线始终完整可见。',
    related: ['T01', 'T11'], terms: ['借景', '动线'],
    image: { type: 'svg', file: 'images/cards/t02-view-corridor.svg', caption: '观景点与山脊之间的通透扇形通道' },
    added: '2026-12-27'
  },
  {
    id: 'T03', domain: 'travel', kind: '黑话',
    title: '黄金时刻', alias: 'Golden Hour',
    definition: '日出后与日落前太阳贴近地平线、光线柔和偏暖的一段拍摄时间。',
    context: '低角度阳光拉长阴影、降低反差，适合拍地貌纹理与建筑立面。同为「日落」，高纬度夏季的这段窗口可比低纬度长得多。',
    example: '夏季海边日落前约一小时拍沙丘线条，阴影斜长、层次清楚；正午同一机位则平淡且反差过硬。',
    related: ['T04', 'T08'], terms: ['蓝调时刻', '山脊线'],
    image: { type: 'svg', file: 'images/cards/t03-golden-hour.svg', caption: '太阳低角度时的暖色光与长阴影' },
    added: '2026-12-27'
  },
  {
    id: 'T04', domain: 'travel', kind: '黑话',
    title: '蓝调时刻', alias: 'Blue Hour',
    definition: '太阳落到地平线之下、天空呈深蓝且光源尚有余晖的短暂时段。',
    context: '此时天光与人造灯光亮度接近，最容易拍出冷暖平衡的城市与古镇夜景；窗口通常只有十几到几十分钟，需提前到位。',
    example: '日落后 15 分钟拍江边古镇，天空仍是均匀蓝色，灯笼与窗光刚好亮起，无需强行拉高曝光。',
    related: ['T03'], terms: ['黄金时刻'],
    image: { type: 'svg', file: 'images/cards/t04-blue-hour.svg', caption: '深蓝天光与暖色窗光亮度接近的短窗口' },
    added: '2026-12-27'
  },
  {
    id: 'T05', domain: 'travel', kind: '术语',
    title: '框景', alias: 'Enframed Scenery',
    definition: '利用门洞、漏窗、树枝或洞口把远景围成一幅「画」，限定观看范围与构图。',
    context: '与借景常配合使用：借景解决「借什么」，框景解决「怎么看」。框的边界越明确，平淡的远景越容易成为有主题的画面。',
    example: '透过圆形月洞门看院中一株老树与远处屋脊，圆框把散乱环境收束成一幅立轴。',
    related: ['T01', 'T06'], terms: ['借景', '对景与障景'],
    image: { type: 'svg', file: 'images/cards/t05-enframed-scenery.svg', caption: '月洞门把树与远屋收束为一幅画' },
    added: '2026-12-27'
  },
  {
    id: 'T06', domain: 'travel', kind: '术语',
    title: '对景与障景', alias: 'Opposing / Blocking Scenery',
    definition: '对景是在视线尽头安排主体景观，障景是用墙体、假山或树木挡住不佳视线并制造转折。',
    context: '二者一收一挡：中国园林讲「欲扬先抑」，先以障景遮住全貌，转过弯才见开阔主景，游览因此有节奏。',
    example: '入口处设一面影壁挡住园内直视，绕行后才看到主厅与水面，空间层次被拉长。',
    related: ['T05', 'T11'], terms: ['框景', '动线'],
    image: { type: 'svg', file: 'images/cards/t06-opposing-blocking.svg', caption: '先遮挡再转折，视线尽头落到主景' },
    added: '2026-12-27'
  },
  {
    id: 'T07', domain: 'travel', kind: '术语',
    title: '等高线', alias: 'Contour Line',
    definition: '地形图上连接相同海拔点的闭合曲线，用来表达地势起伏与坡度。',
    context: '看山先看等高线：线密即坡陡、线疏即坡缓；等高线在山谷处呈指向高处的 V 形，在山脊处则指向低处。',
    example: '徒步前看到路线后半段等高线明显变密，就知道最后两公里是连续陡坡，需预留体力与时间。',
    related: ['T08', 'T09'], terms: ['山脊线', '云海与逆温'],
    image: { type: 'svg', file: 'images/cards/t07-contour.svg', caption: '密陡疏缓与山谷/山脊的 V 形指向' },
    added: '2026-12-27'
  },
  {
    id: 'T08', domain: 'travel', kind: '术语',
    title: '山脊线', alias: 'Ridgeline',
    definition: '山体顶部沿分水岭延伸的棱线，也是从远处望见的最外层天际轮廓。',
    context: '它决定一座山「好不好认」：轮廓起伏有致，远看才有记忆点；登顶路线常沿山脊走，视野开阔但风大、暴露感强。',
    example: '清晨从对面山梁看主峰，连绵的锯齿状山脊线被侧光勾出，比正午顶光下更立体。',
    related: ['T02', 'T07'], terms: ['视廊', '等高线'],
    image: { type: 'svg', file: 'images/cards/t08-ridgeline.svg', caption: '山脊线作为天际轮廓与分水岭' },
    added: '2026-12-27'
  },
  {
    id: 'T09', domain: 'travel', kind: '术语',
    title: '云海与逆温', alias: 'Temperature Inversion / Sea of Clouds',
    definition: '近地面空气比上层更冷时形成逆温层，水汽被压在山谷低处凝结成云，远望如海。',
    context: '晴朗无风的秋冬季夜晚最容易形成：地面辐射降温把湿气留在谷底，日出后升温才会逐渐消散。因此看云海要早到，且看天气而非运气。',
    example: '高山观景台凌晨上山，谷底铺满平展云层、峰顶露出其上；到上午九点云层抬升散尽。',
    related: ['T07', 'T10'], terms: ['等高线', '微气候'],
    image: { type: 'svg', file: 'images/cards/t09-cloud-sea.svg', caption: '冷湿空气被逆温层压在谷底形成云海' },
    added: '2026-12-27'
  },
  {
    id: 'T10', domain: 'travel', kind: '术语',
    title: '微气候', alias: 'Microclimate',
    definition: '同一片区域内因坡向、海拔、水体与植被差异形成的小范围气候差别。',
    context: '它解释「山两边差一个季节」：阳坡干暖、阴坡湿冷，湖边昼夜温差小，谷地易积雾。穿衣与行程都应按微气候而非城市预报安排。',
    example: '同一座山，南坡的杜鹃已开、北坡仍覆残雪；山脚短袖、山脊需防风外套。',
    related: ['T09', 'T11'], terms: ['云海与逆温', '动线'],
    image: { type: 'svg', file: 'images/cards/t10-microclimate.svg', caption: '阳坡与阴坡在同一座山上的温湿差异' },
    added: '2026-12-27'
  },
  {
    id: 'T11', domain: 'travel', kind: '术语',
    title: '动线', alias: 'Circulation Route',
    definition: '人在空间中实际行走的路径及其节奏安排，包括入口、转折、停留点与出口。',
    context: '动线决定游览体验的「叙事顺序」：直线最省力，曲折则延长停留与期待。景区与展馆的拥挤，常源于动线交汇或缺少回流支路。',
    example: '园林把主路做成略弯的环路，每转一处换一个景；同时留一条直达出口的近路给赶时间的人。',
    related: ['T02', 'T06'], terms: ['视廊', '对景与障景'],
    image: { type: 'svg', file: 'images/cards/t11-circulation.svg', caption: '主环线、停留点与直达近路的组织' },
    added: '2026-12-27'
  },
  {
    id: 'T12', domain: 'travel', kind: '术语',
    title: '真实性', alias: 'Authenticity',
    definition: '文化遗产在材料、工艺、场所与历史信息上能被可信地追溯与辨认的程度。',
    context: '《奈良真实性文件》指出它不只看「是不是原件」，也关乎传统工艺、空间格局与地方记忆。因此全盘翻新的仿古街与原址修缮的差别，不只是新旧。',
    example: '一座古镇保留原街巷尺度与部分老宅，同时明确标注近年修缮部分，比整体推倒重建更能保留可读性。',
    related: ['T11'], terms: ['动线'],
    image: { type: 'svg', file: 'images/cards/t12-authenticity.svg', caption: '原存部分、修缮部分与新建部分的可辨识分层' },
    added: '2026-12-27'
  }
];
