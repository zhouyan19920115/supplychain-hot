// 这个行业的分类体系：类别、标签词表、公司（主体）名录，以及防止张冠李戴的身份词典。
// 模型按这里的词表打标签，主题页（topics.json）按标签归类，筛选栏按类别分组。
// 换行业时：类别的 key 会出现在网址里（/all?category=…），上线后就不要再改；标签和名录可以随时增减。

/**
 * 网页上的类别（筛选栏、卡片角标、RSS 分类订阅）。key 是网址和接口里的身份，上线后不要改。
 * section 是日报里的分节标题（几个类别可以共用一节，按这里的顺序排）；guide 告诉结构抽取模型这一类收什么、
 * 和相邻类别的边界在哪（总的归类原则写在 prompts/structure.md 里）。
 * commentary 标出评论类（教程、观点）：日报写过的事又有评论类的后续报道，只占一行快讯（报道它的信源够多时除外）。
 * 没归上类的资料在日报里放进第一个 key 为 industry 的类别所在的节（没有就放最后一节）。
 * tagColor 是飞书推送卡片里跟在标题后面的这一类小标签的颜色（飞书 text_tag 的颜色名）。
 * feedLabel 是分类 RSS 标题里的名字（不写就用 label）。公开接口、RSS 和 MCP 里要把一类并进另一类发布，写在站点设置里（site/site.ts 的 PUBLIC_CATEGORIES）。
 */
export const CATEGORIES = [
  { key: "raw-materials", tagColor: "amber", label: "原材料", feedLabel: "原材料", section: "原材料行情", guide: "各类大宗商品、工业原料、农产品、能源（煤/油/气/电力）的价格、库存、产能、开采/供应变化。期货与现货行情属于原材料。价格波动、供应商停产、矿难、产量公报都归这里。" },
  { key: "manufacturing", tagColor: "blue", label: "生产制造", feedLabel: "生产制造", section: "生产制造", guide: "工厂产线动态、产能扩张或收缩、制造技术升级、工业自动化与机器人、工艺改进、OEM/ODM 合作、工厂关停迁。行业整体产能数据也归这里。" },
  { key: "logistics", tagColor: "turquoise", label: "物流航运", feedLabel: "物流航运", section: "物流与航运", guide: "海运、陆运（铁路/公路）、空运、内河航运、快递与配送的运力、价格、航线、港口拥堵、物流节点变化。仓储与配送中心建设归这里。" },
  { key: "distribution", tagColor: "orange", label: "分销渠道", feedLabel: "分销渠道", section: "分销与渠道", guide: "批发、经销、代理商渠道的变化；B2B 电商平台、产业互联网平台；渠道政策调整、经销网络扩张或收缩。零售端归 retail。" },
  { key: "digital-procurement", tagColor: "purple", label: "数字化采购", feedLabel: "数字化采购", section: "数字化与技术", guide: "S2P/SRM 系统、AI 采购、供应链管理软件、采购平台发布与重大更新；区块链供应链溯源、IoT 监控、供应链大数据平台、生成式 AI 在采购中的应用。" },
  { key: "supply-chain-finance", tagColor: "indigo", label: "供应链金融", feedLabel: "供应链金融", section: "供应链金融", guide: "保理、应收账款融资、订单融资、仓单质押、供应链金融平台发布或重大合作、支付结算工具、贸易金融政策变化。" },
  { key: "esg-compliance", tagColor: "green", label: "ESG与合规", feedLabel: "ESG 与合规", section: "ESG 与合规", guide: "碳排、绿色供应链、环保法规与审计、劳工标准、反贿赂、制裁合规、出口管制、产品安全召回。合规处罚、调查进展也归这里。" },
  { key: "policy-regulation", tagColor: "red", label: "政策法规", feedLabel: "政策法规", section: "政策与法规", guide: "进出口政策、关税调整、贸易战与制裁、行业标准与规范、重大监管政策、经济刺激或收紧政策。行业会议、官方表态也归这里。" },
  { key: "industry", tagColor: "gray", label: "行业动态", feedLabel: "行业动态", section: "行业动态", guide: "已发生的公司经营、融资并购、人事、合作、诉讼、数据报告及行业整体指标变化。新闻由当事人发帖、带有态度，也不因此变成观点。" },
  { key: "report-data", tagColor: "violet", label: "数据报告", feedLabel: "数据报告", section: "数据与报告", guide: "研究机构、咨询公司、行业协会发布的报告、数据或市场预测。单一公司的财报归 industry。" },
  { key: "case-practice", tagColor: "sky", label: "案例实践", feedLabel: "案例实践", section: "案例与实践", guide: "读者可以参考和复用的供应链实践、数字化落地案例、采购管理方法论复盘。重点是可复用的做法；产品发布归 digital-procurement。", commentary: true },
  { key: "opinion", tagColor: "purple", label: "观点", section: "观点与评论", guide: "重点是作者的解释、判断、主张、预测或评论。讨论市场不自动归行业，作者是名人不自动归观点。", commentary: true },
] as const satisfies ReadonlyArray<{ key: string; tagColor: string; label: string; feedLabel?: string; section: string; guide: string; commentary?: true }>;

/**
 * 这个行业最受关注的一类发布（采购供应链行业是重大价格异动或产能变化）：日报报头的"N 个新要事"、改分类后修订已出的报告都按它数。
 * category 是类别，tag 是标签，两者都对上才算；unit 接在数字后面。
 * 没有这样一类的行业设成 null，报头就不显示这个数。
 */
export const RELEASE: { category: string; tag: string; unit: string } | null = { category: "raw-materials", tag: "价格异动", unit: "件异动" };

/** 周报月报的总述可以直接写、不必在报道里找到出处的行业通用词（小写）。站名会自动算进去。 */
export const PLAIN_TERMS: readonly string[] = ["esg", "sr", "carbon", "supply chain", "procurement", "import", "export", "tariff", "inflation"];

/**
 * 内容理解一步给每篇资料判的"内容类型"（写在 prompts/content-understanding.md 里，改了类型要同步改那份提示词）。
 * 评分提示词（prompts/selection-score.md）按类型给五个维度不同的权重。
 */
export const ITEM_TYPES = [
  "price_movement",
  "capacity_change",
  "logistics_news",
  "industry_event",
  "product_launch",
  "digital_tool",
  "policy_change",
  "report_data",
  "case_practice",
  "opinion_analysis",
] as const;

// ── 标签词表 ────────────────────────────────────────────────────────────────────────────

/** 每篇资料的第一个标签必须是这些"分类标签"之一。 */
export const CATEGORY_TAGS = [
  "价格异动", "产能变化", "物流动态", "贸易政策", "供应链金融", "数字化/AI",
  "ESG/绿色", "合规/处罚", "数据报告", "行业动态", "案例/实践", "观点/分析",
  "其他",
] as const;

/** 可选的主题标签。 */
export const TOPIC_TAGS = [
  "海运", "陆运", "空运", "港口", "仓储", "港口拥堵",
  "铁矿石", "铜", "铝", "原油", "天然气", "煤炭", "粮食", "稀土", "锂",
  "半导体供应链", "新能源", "钢铁", "化工", "农产品",
  "关税", "制裁", "贸易战", "出口管制", "进口替代", "产能出海",
  "碳排", "绿色供应链", "可追溯",
  "AI采购", "区块链溯源", "IoT监控", "大数据分析",
  "保理", "订单融资", "仓单质押",
] as const;

/** 可选的实体标签（主要公司、机构、平台）。 */
export const ENTITY_TAGS = [
  "马士基 Maersk", "MSC", "达飞 CMA CGM", "中远海运", "地中海航运",
  "中国宝武", "中国五矿", "中粮集团", "中石油", "中石化", "国家电网",
  "嘉能可 Glencore", "必和必拓 BHP", "力拓 Rio Tinto", "淡水河谷 Vale",
  "台积电 TSMC", "富士康 Foxconn", "比亚迪 BYD", "宁德时代 CATL",
  "亚马逊 AWS", "京东物流", "菜鸟", "顺丰", "圆通",
] as const;

/** 模型常写的近义词，统一成词表里的写法。 */
export const TAG_SYNONYMS: Readonly<Record<string, string>> = {
  涨价: "价格异动", 降价: "价格异动", 价格波动: "价格异动", 期货: "价格异动", 现货: "价格异动",
  停产: "产能变化", 扩产: "产能变化", 减产: "产能变化", 投产: "产能变化", 关停: "产能变化", 产能: "产能变化",
  港口: "物流动态", 航运: "物流动态", 海运: "物流动态", 货运: "物流动态", 运输: "物流动态", 物流: "物流动态", 拥堵: "物流动态",
  进出口: "贸易政策", 关税: "贸易政策", 制裁: "贸易政策", 贸易战: "贸易政策", 出口管制: "贸易政策", 贸易: "贸易政策",
  保理: "供应链金融", 融资: "供应链金融", 支付: "供应链金融", "金融: "供应链金融",
  AI: "数字化/AI", 人工智能: "数字化/AI", 数字化: "数字化/AI", 智能化: "数字化/AI", 区块链: "数字化/AI", 大数据: "数字化/AI", IoT: "数字化/AI",
  绿色: "ESG/绿色", 碳排: "ESG/绿色", ESG: "ESG/绿色", 环保: "ESG/绿色", 碳中和: "ESG/绿色", 可持续: "ESG/绿色",
  处罚: "合规/处罚", 合规: "合规/处罚", 召回: "合规/处罚", 调查: "合规/处罚", 违规: "合规/处罚", 制裁合规: "合规/处罚",
  报告: "数据报告", 数据: "数据报告", 调研: "数据报告", 统计: "数据报告", 白皮书: "数据报告",
  收购: "行业动态", 并购: "行业动态", 融资: "行业动态", 合作: "行业动态", 诉讼: "行业动态", 人事: "行业动态", 公司动态: "行业动态",
  案例: "案例/实践", 实践: "案例/实践", 方法: "案例/实践", 经验: "案例/实践", 方法论: "案例/实践",
  观点: "观点/分析", 分析: "观点/分析", 评论: "观点/分析", 判断: "观点/分析", 预测: "观点/分析",
};

/** 网页前端展示的标签名：把内部写法换成自然短词，null 表示不对读者展示（存储、接口与后台仍保留原标签）。 */
export const TAG_DISPLAY: Readonly<Record<string, string | null>> = {
  "数字化/AI": "数字化",
  "ESG/绿色": "ESG",
  "合规/处罚": "合规",
  "案例/实践": "案例",
  "观点/分析": "观点",
};

// ── 公司与主体 ──────────────────────────────────────────────────────────────────────────

/**
 * 公司主题：id → 显示名、卡片上显示的标签（null 表示只用 entity:<id> 归类）、别名。
 * aliases 给结构抽取模型看；orgNames 是这家公司发消息时开头用的组织名（公司、实验室、团队），
 * 在它自己的主题页上读者知道说的是谁，可以省去；otherNames 是公司的其他称呼（官方账号名、子品牌）；
 * ownerOnly 表示只用于信源官方身份与主体名识别，不拼入结构抽取提示词（避免改变提示词哈希或膨胀 subjects 词表）。
 * 所有这些名字都用来认出说的是哪家公司，比如把事实的主体对到发布方。
 */
export const ENTITIES: Record<string, { name: string; displayTag: string | null; aliases: string[]; orgNames?: string[]; otherNames?: string[]; ownerOnly?: true }> = {
  // ── 航运与物流 ──
  maersk: { name: "马士基 Maersk", displayTag: "Maersk", aliases: ["Maersk", "马士基", "Mærsk"], orgNames: ["A.P. Moller–Maersk", "Maersk"] },
  msc: { name: "MSC 地中海航运", displayTag: "MSC", aliases: ["MSC", "Mediterranean Shipping Company", "地中海航运"] },
  cma-cgm: { name: "达飞 CMA CGM", displayTag: "CMA CGM", aliases: ["CMA CGM", "达飞", "Compagnie Générale Maritime et Financière"] },
  cosco: { name: "中远海运", displayTag: "中远海运", aliases: ["COSCO", "中远", "中远海运", "COSCO Shipping"], orgNames: ["中远海运集团", "COSCO Shipping"] },
  yang-ming: { name: "阳明海运", displayTag: null, aliases: ["Yang Ming", "阳明", "阳明海运"] },
  evergreen: { name: "长荣海运", displayTag: null, aliases: ["Evergreen", "长荣", "长荣海运"] },
  // ── 能源与大宗商品 ──
  glencore: { name: "嘉能可 Glencore", displayTag: "Glencore", aliases: ["Glencore", "嘉能可"] },
  bhp: { name: "必和必拓 BHP", displayTag: "BHP", aliases: ["BHP", "必和必拓", "BHP Group"] },
  rio-tinto: { name: "力拓 Rio Tinto", displayTag: "Rio Tinto", aliases: ["Rio Tinto", "力拓"] },
  vale: { name: "淡水河谷 Vale", displayTag: "Vale", aliases: ["Vale", "淡水河谷"] },
  cnooc: { name: "中海油", displayTag: null, aliases: ["中海油", "CNOOC", "中国海洋石油"] },
  petrochina: { name: "中石油", displayTag: null, aliases: ["中石油", "PetroChina", "中国石油"] },
  sinopec: { name: "中石化", displayTag: null, aliases: ["中石化", "Sinopec", "中国石化"] },
  state-grid: { name: "国家电网", displayTag: null, aliases: ["国家电网", "State Grid"] },
  // ── 金属与矿产 ──
  baowu: { name: "中国宝武", displayTag: null, aliases: ["中国宝武", "宝武钢铁", "宝钢", "Baowu", "Baosteel"] },
  minmetals: { name: "中国五矿", displayTag: null, aliases: ["中国五矿", "五矿", "China Minmetals"] },
  chinalco: { name: "中铝", displayTag: null, aliases: ["中铝", "中国铝业", "Chalco", "Aluminum Corporation of China"] },
  // ── 粮食与农业 ──
  cofco: { name: "中粮集团", displayTag: null, aliases: ["中粮", "中粮集团", "COFCO"] },
  archer-daniels-midland: { name: "ADM", displayTag: null, aliases: ["ADM", "Archer Daniels Midland"] },
  cargill: { name: "嘉吉 Cargill", displayTag: null, aliases: ["Cargill", "嘉吉"] },
  // ── 科技供应链 ──
  tsmc: { name: "台积电 TSMC", displayTag: "TSMC", aliases: ["TSMC", "台积电", "Taiwan Semiconductor", "TSMC"] },
  foxconn: { name: "富士康 Foxconn", displayTag: "Foxconn", aliases: ["Foxconn", "富士康", "鸿海", "Hon Hai", "Hon Hai Precision"] },
  byd: { name: "比亚迪 BYD", displayTag: "BYD", aliases: ["BYD", "比亚迪"] },
  catl: { name: "宁德时代 CATL", displayTag: "CATL", aliases: ["CATL", "宁德时代", "Contemporary Amperex Technology"] },
  // ── 零售与电商物流 ──
  amazon: { name: "亚马逊 Amazon", displayTag: "Amazon", aliases: ["Amazon", "亚马逊"], orgNames: ["Amazon", "亚马逊"] },
  jd: { name: "京东", displayTag: null, aliases: ["京东", "JD", "JD.com", "京东物流"], orgNames: ["京东", "JD.com"] },
  cainiao: { name: "菜鸟", displayTag: null, aliases: ["菜鸟", "Cainiao", "菜鸟网络"] },
  sf-express: { name: "顺丰", displayTag: null, aliases: ["顺丰", "SF Express", "顺丰速运"] },
  // ── 数字化采购与软件 ──
  ariba: { name: "Ariba", displayTag: null, aliases: ["Ariba", "SAP Ariba"] },
  coupa: { name: "Coupa", displayTag: null, aliases: ["Coupa"] },
  sap: { name: "SAP", displayTag: "SAP", aliases: ["SAP", "思爱普"] },
  oracle: { name: "Oracle", displayTag: "Oracle", aliases: ["Oracle", "甲骨文"] },
  // ── 港口 ──
  singapore-ports: { name: "新加坡港", displayTag: null, aliases: ["新加坡港", "PSA", "Port of Singapore", "Singapore"] },
  shanghai-ports: { name: "上海港", displayTag: null, aliases: ["上海港", "Port of Shanghai"] },
  los-angeles-ports: { name: "洛杉矶港", displayTag: null, aliases: ["洛杉矶港", "LA Port", "Port of Los Angeles"] },
  rotterdam-ports: { name: "鹿特丹港", displayTag: null, aliases: ["鹿特丹港", "Port of Rotterdam", "Rotterdam"] },
};

/**
 * 身份词典：摘要和标题里出现的公司，必须在原文里也出现过，否则退回原标题、丢掉摘要（防止模型张冠李戴）。
 * 行业没有这个问题时可以留空数组。
 */
export const IDENTITY_LEXICON: ReadonlyArray<{ id: string; name: string; patterns: RegExp[] }> = [
  { id: "maersk", name: "马士基", patterns: [/maersk|马士基/i] },
  { id: "msc", name: "MSC 地中海航运", patterns: /\bMSC\b|地中海航运|Mediterranean Shipping/i },
  { id: "cosco", name: "中远海运", patterns: /\bCOSCO\b|中远(海运)?|中远海运/i },
  { id: "glencore", name: "嘉能可", patterns: /glencore|嘉能可/i },
  { id: "bhp", name: "必和必拓", patterns: /\bBHP\b|必和必拓|BHP Group/i },
  { id: "rio-tinto", name: "力拓", patterns: /rio\s*tinto|力拓/i },
  { id: "vale", name: "淡水河谷", patterns: /\bVale\b|淡水河谷/i },
  { id: "baowu", name: "中国宝武", patterns: /中国宝武|宝武|宝钢|Baowu|Baosteel/i },
  { id: "cofco", name: "中粮", patterns: /\bCOFCO\b|中粮(集团)?/i },
  { id: "tsmc", name: "台积电", patterns: /\bTSMC\b|台积电|Taiwan Semiconductor/i },
  { id: "catl", name: "宁德时代", patterns: /\bCATL\b|宁德时代/i },
  { id: "byd", name: "比亚迪", patterns: /\bBYD\b|比亚迪/i },
  { id: "amazon", name: "亚马逊", patterns: /\bAmazon\b|亚马逊/i },
  { id: "jd", name: "京东", patterns: /京东|\bJD(\.com)?\b/i },
  { id: "cainiao", name: "菜鸟", patterns: /菜鸟|Cainiao/i },
];

/** 这些域名上的文章，发布方就是对应的公司（托管平台如 GitHub、arXiv 不算）。 */
export const PUBLISHER_DOMAINS: ReadonlyArray<{ entityId: string; domains: readonly string[] }> = [
  { entityId: "maersk", domains: ["maersk.com"] },
  { entityId: "glencore", domains: ["glencore.com"] },
  { entityId: "tsmc", domains: ["tsmc.com"] },
  { entityId: "byd", domains: ["byd.com"] },
  { entityId: "catl", domains: ["catl.com"] },
  { entityId: "amazon", domains: ["amazon.com", "aws.amazon.com"] },
  { entityId: "sap", domains: ["sap.com"] },
  { entityId: "oracle", domains: ["oracle.com"] },
];

/** 原文里的这些写法也算提到了对应公司。 */
export const IDENTITY_CONTEXT_ALIASES: ReadonlyArray<{ entityId: string; pattern: RegExp }> = [];

/**
 * 行业事件聚簇词表（注入共享引擎 packages/backend/src/events/signature.ts）。
 * 保持零 @aihot/* 反向依赖（@aihot/contracts 依赖 @aihot/industry），换行业时仅改此处配置即可。
 */
export const GROUPING_PACK = {
  entities: [
    // ── 航运与物流 ──
    { id: "maersk", pattern: /maersk|马士基/i },
    { id: "msc", pattern: /\bMSC\b|地中海航运/i },
    { id: "cma-cgm", pattern: /cma\s*cgm|达飞/i },
    { id: "cosco", pattern: /\bCOSCO\b|中远(海运)?/i },
    { id: "evergreen", pattern: /evergreen|长荣/i },
    { id: "yang-ming", pattern: /yang\s*ming|阳明/i },
    // ── 能源与大宗商品 ──
    { id: "glencore", pattern: /glencore|嘉能可/i },
    { id: "bhp", pattern: /\bBHP\b|必和必拓/i },
    { id: "rio-tinto", pattern: /rio\s*tinto|力拓/i },
    { id: "vale", pattern: /\bVale\b|淡水河谷/i },
    { id: "petrochina", pattern: /中石油|petrochina/i },
    { id: "sinopec", pattern: /中石化|sinopec/i },
    { id: "cnooc", pattern: /中海油|CNOOC/i },
    { id: "state-grid", pattern: /国家电网|State Grid/i },
    // ── 金属 ──
    { id: "baowu", pattern: /中国宝武|宝武|宝钢/i },
    { id: "minmetals", pattern: /中国五矿|五矿/i },
    { id: "chinalco", pattern: /中铝|中国铝业|chalco/i },
    // ── 粮食 ──
    { id: "cofco", pattern: /\bCOFCO\b|中粮/i },
    { id: "cargill", pattern: /cargill|嘉吉/i },
    { id: "adm", pattern: /\bADM\b|archer\s*daniels|adm/i },
    // ── 科技供应链 ──
    { id: "tsmc", pattern: /\bTSMC\b|台积电/i },
    { id: "foxconn", pattern: /foxconn|富士康|鸿海/i },
    { id: "byd", pattern: /\bBYD\b|比亚迪/i },
    { id: "catl", pattern: /\bCATL\b|宁德时代/i },
    // ── 零售与电商物流 ──
    { id: "amazon", pattern: /\bAmazon\b|亚马逊/i },
    { id: "jd", pattern: /京东|\bJD(\.com)?\b/i },
    { id: "cainiao", pattern: /菜鸟|cainiao/i },
    { id: "sf-express", pattern: /顺丰|SF Express/i },
    // ── 软件 ──
    { id: "sap", pattern: /\bSAP\b|思爱普/i },
    { id: "oracle", pattern: /\bOracle\b|甲骨文/i },
    { id: "ariba", pattern: /ariba/i },
    { id: "coupa", pattern: /coupa/i },
    // ── 港口 ──
    { id: "singapore-ports", pattern: /新加坡港|\bPSA\b|Port of Singapore/i },
    { id: "shanghai-ports", pattern: /上海港|Port of Shanghai/i },
    { id: "la-ports", pattern: /洛杉矶港|LA Port|Port of Los Angeles/i },
    { id: "rotterdam-ports", pattern: /鹿特丹港|Port of Rotterdam/i },
    // ── 机构与平台 ──
    { id: "wto", pattern: /\bWTO\b|世贸组织|World Trade Organization/i },
    { id: "imf", pattern: /\bIMF\b|国际货币基金组织/i },
    { id: "world-bank", pattern: /World Bank|世界银行/i },
    { id: "oecd", pattern: /\bOECD\b|经合组织/i },
    { id: "s&p", pattern: /S&P|标普/i },
    { id: "moody", pattern: /Moody'?s|穆迪/i },
  ],
  productFamilies: [
    "sr\\s*m",
    "s2p",
    "procurement\\s*cloud",
    "ariba",
    "coupa",
  ],
  familyAliases: {},
  ambiguousBareFamilies: [],
  hostSurfaces: [],
  benchmarks: [
    { id: "baltic-dry", pattern: /Baltic Dry Index|Bulk Dry Index|BDI/i },
    { id: "baltic-clean", pattern: /Baltic Clean Tanker Index|Clean Tanker|CTFI/i },
    { id: "scfi", pattern: /SCFI|Shanghai Containerized Freight Index|上海集装箱运价指数/i },
    { id: "fbx", pattern: /FBX|Freightos Baltic Index/i },
    { id: "crb", pattern: /CRB Index|Commodity Research Bureau/i },
    { id: "bci", pattern: /BCI|Bulk Commodity Index/i },
    { id: "bpi", pattern: /BPI|Bulk Price Index/i },
    { id: "pmi", pattern: /PMI|采购经理人指数/i },
    { id: "cpi", pattern: /CPI|消费者物价指数/i },
    { id: "ppi", pattern: /PPI|生产者物价指数/i },
    { id: "wti", pattern: /WTI|West Texas Intermediate/i },
    { id: "brent", pattern: /Brent|布伦特原油/i },
    { id: "lme", pattern: /LME|伦敦金属交易所/i },
    { id: "shfe", pattern: /SHFE|上海期货交易所/i },
  ],
  researchOrgs: [
    "麦肯锡", "McKinsey", "波士顿咨询", "BCG", "贝恩", "Bain",
    "Gartner", "Forrester", "IDC", "Canalys", "Omdia", "Counterpoint",
    "德勤", "Deloitte", "普华永道", "PwC", "安永", "EY", "毕马威", "KPMG",
    "中国物流与采购联合会", "中物联", "中国采购发展协会",
    "世界银行", "WTO", "OECD", "IMF",
  ],
  rollingUrlPrefixes: [],
} as const satisfies {
  readonly entities: ReadonlyArray<{ readonly id: string; readonly pattern: RegExp }>;
  readonly productFamilies: readonly string[];
  readonly familyAliases?: Readonly<Record<string, string>>;
  readonly ambiguousBareFamilies?: readonly string[];
  readonly hostSurfaces: readonly RegExp[];
  readonly benchmarks: ReadonlyArray<{ readonly id: string; readonly pattern: RegExp }>;
  readonly researchOrgs: readonly string[];
  readonly rollingUrlPrefixes: readonly string[];
};
