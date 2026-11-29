// 第七幕全部上屏数据（价格、账期、交期、起订量等均为「示例」，不代表真实报价）

export const DEMAND = {
  agent: '客户 Agent · 欧美渠道商',
  text: '我需要开发一款一次性电子烟',
  constraints: ['欧美市场', '首单 10 万支', '西瓜口味']
};

// 六大代表性寻源线（同步覆盖硅胶密封、防伪标贴、合规检测与专线物流等全套配套；烟油候选数严格 ≤60）
export const LANES = [
  {
    id: 'liquid',
    name: '烟油配方',
    pool: 60,
    suppliers: ['烟油 A 厂', '烟油 B 厂', '烟油 C 厂'],
    terms: [
      ['需求', '清新西瓜 · 不含甜瓜醛 · TPD'],
      ['交付', '14 天'],
      ['条款', '30% 预付 · 70% 发货前']
    ]
  },
  {
    id: 'coil',
    name: '雾化芯',
    pool: 85,
    suppliers: ['陶瓷芯 A 厂', '陶瓷芯 B 厂', '陶瓷芯 C 厂'],
    terms: [
      ['需求', '1.2Ω 多孔陶瓷芯 · 防漏'],
      ['交付', '16 天'],
      ['条款', '月结 30 天']
    ]
  },
  {
    id: 'pcb',
    name: '方案板',
    pool: 68,
    suppliers: ['方案板 A 厂', '方案板 B 厂', '方案板 C 厂'],
    terms: [
      ['需求', '恒压主控 PCB · 气流开关'],
      ['交付', '15 天'],
      ['条款', '月结 30 天']
    ]
  },
  {
    id: 'battery',
    name: '电芯电池',
    pool: 96,
    suppliers: ['电池 A 厂', '电池 B 厂', '电池 C 厂'],
    terms: [
      ['需求', '400 mAh · UN38.3 认证'],
      ['交付', '21 天'],
      ['条款', '月结 30 天']
    ]
  },
  {
    id: 'shell',
    name: '壳料结构',
    pool: 128,
    suppliers: ['壳料 A 厂', '壳料 B 厂', '壳料 C 厂'],
    terms: [
      ['需求', 'PCTG 外壳 · 硅胶密封件'],
      ['交付', '18 天'],
      ['条款', '30% 预付 · 70% 发货前']
    ]
  },
  {
    id: 'oem',
    name: '包材与代工',
    pool: 74,
    suppliers: ['代工 A 厂', '代工 B 厂', '代工 C 厂'],
    terms: [
      ['需求', '合规彩盒 · 灌装组装 10 万支'],
      ['交付', '排期第 3 周起（读取 MES）'],
      ['条款', '30% 预付 · 70% 见提单']
    ]
  }
];

// 三套组合方案：pick[i] 为第 i 条线选中的候选（0 = A，1 = B，2 = C）
export const SCHEMES = [
  {
    code: '方案 1',
    focus: '交期最快',
    pick: [0, 1, 0, 1, 0, 2],
    mode: '主厂牵头协同（OEM）',
    payment: '30% 预付 · 70% 发货前',
    delivery: '35 天',
    moq: '30,000 支'
  },
  {
    code: '方案 2',
    focus: '分批交付灵活',
    pick: [2, 0, 1, 0, 1, 0],
    mode: '分料采购 + 弹性代工',
    payment: '30% 预付 · 70% 分批结算',
    delivery: '首批 28 天 / 全批 40 天',
    moq: '首批 2 万支起'
  },
  {
    code: '方案 3',
    focus: '账期与成本最优',
    pick: [1, 2, 1, 2, 2, 1],
    mode: 'ODM 联合开发',
    payment: '30% 预付 · 70% 见提单',
    delivery: '42 天',
    moq: '20,000 支'
  }
];

export const DEFAULT_SCHEME = 2;

// 交给人的确认单（6 组 × 3 项 = 18 项已确认，与第 6 拍配音完美闭合；groupIdx 对应下方分组标签，勾选后联动递增）
export const CONFIRM = {
  confirmed: 18,
  pending: [
    { q: '交期可提前 5 天，代工厂加价 3%', options: ['接受', '保持原交期'], groupIdx: 5 },
    { q: '电池尾款方式：见提单结清 / 月结 30 天（月结 +1.5%）', options: ['见提单', '月结 30 天'], groupIdx: 3 }
  ],
  groups: [
    ['烟油配方', 3],
    ['雾化芯', 3],
    ['方案板', 3],
    ['电芯电池', 3],
    ['壳料结构', 3],
    ['包材与代工', 3]
  ]
};

// 第 5 拍：Agent 对话演示（以总装代工厂为例；文案随所选方案变化，均为示例）
// from / to：client = 客户 Agent，mcp = MCP，factory = 工厂 Agent
export const DIALOG_START = 0.8;
export const DIALOG_STEP = 1.1;

export function buildDialogue(scheme) {
  const oemIdx = LANES.length - 1;
  const oem = LANES[oemIdx].suppliers[scheme.pick[oemIdx]];
  return [
    { from: 'client', to: 'mcp', role: '下单', text: `按${scheme.code}下单：10 万支 · ${scheme.delivery}交付 · 欧美市场` },
    { from: 'mcp', role: '查询', text: `${oem}资质有效 · 近 12 个月准时交付 96%` },
    { from: 'mcp', to: 'factory', role: '传递任务', text: `灌装组装 10 万支 · ${scheme.delivery} · ${scheme.payment}` },
    { from: 'factory', to: 'mcp', role: '回复', text: '已读取 MES：产线 2 可按期排产；如需提前 5 天，加价 3%' },
    { from: 'mcp', role: '确认', text: '交期与排期一致 ✓  价格在方案区间内 ✓  条款符合模板 ✓' },
    { from: 'mcp', to: 'client', role: '汇报', text: '代工厂核心项已谈妥；「提前 5 天加价 3%」留给您判断' }
  ];
}
