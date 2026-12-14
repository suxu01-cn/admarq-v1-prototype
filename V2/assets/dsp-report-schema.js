/* 应用链路分析报表字段：按用户提供的表头及定义保持原名和顺序。 */
window.AdmarqReportSchema={
  "source": {
    "sheet": "Creative Reporting",
    "headerRange": "B1:AN1",
    "definitionRange": "B2:AN2"
  },
  "currency": "CNY",
  "groups": [
    {
      "id": "identity",
      "label": "基本信息"
    },
    {
      "id": "delivery",
      "label": "投放表现"
    },
    {
      "id": "acquisition",
      "label": "安装与启用"
    },
    {
      "id": "registration",
      "label": "应用注册"
    },
    {
      "id": "monetization",
      "label": "广告变现"
    },
    {
      "id": "behavior",
      "label": "应用内链路"
    }
  ],
  "fields": [
    {
      "cell": "B1",
      "label": "报告开始日期",
      "definition": "",
      "id": "reportStart",
      "group": "identity",
      "numeric": false,
      "format": "text",
      "width": 142,
      "help": "本条报告记录对应的开始日期，统计时区为 UTC。"
    },
    {
      "cell": "C1",
      "label": "报告结束日期",
      "definition": "",
      "id": "reportEnd",
      "group": "identity",
      "numeric": false,
      "format": "text",
      "width": 142,
      "help": "本条报告记录对应的结束日期，统计时区为 UTC。"
    },
    {
      "cell": "D1",
      "label": "广告计划名称",
      "definition": "",
      "id": "campaign",
      "group": "identity",
      "numeric": false,
      "format": "text",
      "width": 190,
      "help": "广告计划名称，对应 DSP 中的广告计划；名称下方显示计划 ID。"
    },
    {
      "cell": "E1",
      "label": "广告组名称",
      "definition": "",
      "id": "group",
      "group": "identity",
      "numeric": false,
      "format": "text",
      "width": 190,
      "help": "广告组名称，名称下方显示广告组 ID。"
    },
    {
      "cell": "F1",
      "label": "广告名称",
      "definition": "",
      "id": "creative",
      "group": "identity",
      "numeric": false,
      "format": "text",
      "width": 190,
      "help": "广告名称，对应投放创意；名称下方显示广告 ID。"
    },
    {
      "cell": "H1",
      "label": "性别",
      "definition": "",
      "id": "gender",
      "group": "identity",
      "numeric": false,
      "format": "text",
      "width": 84,
      "help": "用户性别。未按性别拆分时显示当前记录覆盖的性别范围。"
    },
    {
      "cell": "I1",
      "label": "年龄",
      "definition": "",
      "id": "age",
      "group": "identity",
      "numeric": false,
      "format": "text",
      "width": 94,
      "help": "用户年龄范围。未按年龄拆分时显示当前记录覆盖的年龄范围。"
    },
    {
      "cell": "J1",
      "label": "国家",
      "definition": "",
      "id": "country",
      "group": "identity",
      "numeric": false,
      "format": "text",
      "width": 116,
      "help": "用户所在国家。可在筛选中多选，并选择是否按国家拆分。"
    },
    {
      "cell": "K1",
      "label": "网址",
      "definition": "",
      "id": "url",
      "group": "identity",
      "numeric": false,
      "format": "text",
      "width": 236,
      "help": "广告的目标网址；多个网址汇总时显示多个网址。"
    },
    {
      "cell": "L1",
      "label": "已花费金额",
      "definition": "广告系列、广告组或广告在投放期内的大概花费总额。\n\n计算方式：此指标用作计算所有单次操作费用或单次成效指标费用的分子。如果您的广告正在投放，这些数字可能只是近似值。",
      "id": "spend",
      "group": "delivery",
      "numeric": true,
      "format": "money",
      "width": 206,
      "help": "广告系列、广告组或广告在投放期内的大概花费总额。\n\n计算方式：此指标用作计算所有单次操作费用或单次成效指标费用的分子。如果您的广告正在投放，这些数字可能只是近似值。"
    },
    {
      "cell": "M1",
      "label": "展示次数",
      "definition": "你的广告在屏幕上展示的次数。\n\n计算方式：\n展示次数是指广告首次出现在用户屏幕上的次数。例如：如果广告显示在用户屏幕中，该用户继续向下滚动浏览，之后又向上滚动返回广告，则计为 1 次展示次数。如果广告在一天当中的不同时间 2 次显示在用户屏幕中，则展示次数计为 2 次。",
      "id": "impressions",
      "group": "delivery",
      "numeric": true,
      "format": "integer",
      "width": 126,
      "help": "你的广告在屏幕上展示的次数。\n\n计算方式：\n展示次数是指广告首次出现在用户屏幕上的次数。例如：如果广告显示在用户屏幕中，该用户继续向下滚动浏览，之后又向上滚动返回广告，则计为 1 次展示次数。如果广告在一天当中的不同时间 2 次显示在用户屏幕中，则展示次数计为 2 次。"
    },
    {
      "cell": "N1",
      "label": "覆盖人数",
      "definition": "看过你的广告至少一次的用户数量。覆盖用户数量与展示次数不同，后者可能存在相同用户多次浏览广告的情况。",
      "id": "reach",
      "group": "delivery",
      "numeric": true,
      "format": "integer",
      "width": 126,
      "help": "看过你的广告至少一次的用户数量。覆盖用户数量与展示次数不同，后者可能存在相同用户多次浏览广告的情况。"
    },
    {
      "cell": "O1",
      "label": "成效类型",
      "definition": "根据选中目标和设置，广告实现成效的类别。",
      "id": "resultType",
      "group": "delivery",
      "numeric": false,
      "format": "text",
      "width": 144,
      "help": "根据选中目标和设置，广告实现成效的类别。"
    },
    {
      "cell": "P1",
      "label": "成效",
      "definition": "根据选中目标和设置，广告实现成效的次数。",
      "id": "results",
      "group": "delivery",
      "numeric": true,
      "format": "integer",
      "width": 126,
      "help": "根据选中目标和设置，广告实现成效的次数。"
    },
    {
      "cell": "Q1",
      "label": "单次成效费用",
      "definition": "广告投放带来的每次成效的平均费用。\n\n该指标的计算方法是：已花费金额除以成效。",
      "id": "costPerResult",
      "group": "delivery",
      "numeric": true,
      "format": "money",
      "width": 136,
      "help": "广告投放带来的每次成效的平均费用。\n\n该指标的计算方法是：已花费金额除以成效。"
    },
    {
      "cell": "R1",
      "label": "频次",
      "definition": "每个 用户看到广告的平均次数。\n\n频次的计算方法为：展示次数除以覆盖人数。",
      "id": "frequency",
      "group": "delivery",
      "numeric": true,
      "format": "decimal",
      "width": 126,
      "help": "每个 用户看到广告的平均次数。\n\n频次的计算方法为：展示次数除以覆盖人数。"
    },
    {
      "cell": "S1",
      "label": "链接点击量",
      "definition": "前往广告主指定目标位置的广告链接点击量\n\n计算方式：用户对广告中链接的点击、滑动及其他手势操作的次数。",
      "id": "linkClicks",
      "group": "delivery",
      "numeric": true,
      "format": "integer",
      "width": 126,
      "help": "前往广告主指定目标位置的广告链接点击量\n\n计算方式：用户对广告中链接的点击、滑动及其他手势操作的次数。"
    },
    {
      "cell": "T1",
      "label": "单次链接点击费用",
      "definition": "每次链接点击的平均费用。\n\n此指标的计算方法为：已花费金额除以链接点击量。",
      "id": "costPerLinkClick",
      "group": "delivery",
      "numeric": true,
      "format": "money",
      "width": 164,
      "help": "每次链接点击的平均费用。\n\n此指标的计算方法为：已花费金额除以链接点击量。"
    },
    {
      "cell": "U1",
      "label": "点击率（全部）",
      "definition": "在总展示次数中，发生点击（全部） 的展示次数的百分比。\n\n此指标的计算方法为：点击量（全部）除以展示次数。",
      "id": "allCtr",
      "group": "delivery",
      "numeric": true,
      "format": "percent",
      "width": 150,
      "help": "在总展示次数中，发生点击（全部） 的展示次数的百分比。\n\n此指标的计算方法为：点击量（全部）除以展示次数。"
    },
    {
      "cell": "V1",
      "label": "CPM（千次展示费用）",
      "definition": "每展示 1,000 次的平均费用。\n\n千次展示费用的计算方式为：广告系列的已花费金额除以展示次数，再乘以 1,000。例如：如果您花费 $50，获得了 10,000 次展示，那么千次展示费用将为 $5。",
      "id": "cpm",
      "group": "delivery",
      "numeric": true,
      "format": "money",
      "width": 210,
      "help": "每展示 1,000 次的平均费用。\n\n千次展示费用的计算方式为：广告系列的已花费金额除以展示次数，再乘以 1,000。例如：如果您花费 $50，获得了 10,000 次展示，那么千次展示费用将为 $5。"
    },
    {
      "cell": "W1",
      "label": "应用下载量",
      "definition": "系统记录到广告带来的应用安装次数（可视为应用事件）。",
      "id": "installs",
      "group": "acquisition",
      "numeric": true,
      "format": "integer",
      "width": 126,
      "help": "系统记录到广告带来的应用安装次数（可视为应用事件）。"
    },
    {
      "cell": "X1",
      "label": "单次应用下载费用",
      "definition": "单次应用安装的平均费用。\n\n此指标的计算方法是：已花费金额除以应用安装次数。",
      "id": "costPerInstall",
      "group": "acquisition",
      "numeric": true,
      "format": "money",
      "width": 164,
      "help": "单次应用安装的平均费用。\n\n此指标的计算方法是：已花费金额除以应用安装次数。"
    },
    {
      "cell": "Y1",
      "label": "应用启用",
      "definition": "广告带来的应用启用次数\n\n该指标计算的是应用 SDK 追踪到的、由广告带来的应用启用事件数量。",
      "id": "activations",
      "group": "acquisition",
      "numeric": true,
      "format": "integer",
      "width": 126,
      "help": "广告带来的应用启用次数\n\n该指标计算的是应用 SDK 追踪到的、由广告带来的应用启用事件数量。"
    },
    {
      "cell": "Z1",
      "label": "单次应用启用费用",
      "definition": "单次启用应用的平均费用。\n\n此指标的计算方法是：已花费金额除以应用启用次数。",
      "id": "costPerActivation",
      "group": "acquisition",
      "numeric": true,
      "format": "money",
      "width": 164,
      "help": "单次启用应用的平均费用。\n\n此指标的计算方法是：已花费金额除以应用启用次数。"
    },
    {
      "cell": "AA1",
      "label": "应用启用转化价值",
      "definition": "根据互动目标，追踪到的启用应用总价值。\n\n该指标的计算方法是：将您为应用启用标准事件设置的价值参数相加。",
      "id": "activationValue",
      "group": "acquisition",
      "numeric": true,
      "format": "money",
      "width": 164,
      "help": "根据互动目标，追踪到的启用应用总价值。\n\n该指标的计算方法是：将您为应用启用标准事件设置的价值参数相加。"
    },
    {
      "cell": "AB1",
      "label": "应用注册量",
      "definition": "广告带来的完成注册次数\n\n这项指标计算的是由您的某一款业务追踪工具统计，且由广告带来的完成注册事件数。",
      "id": "registrations",
      "group": "registration",
      "numeric": true,
      "format": "integer",
      "width": 126,
      "help": "广告带来的完成注册次数\n\n这项指标计算的是由您的某一款业务追踪工具统计，且由广告带来的完成注册事件数。"
    },
    {
      "cell": "AC1",
      "label": "单次应用注册费用",
      "definition": "单次完成注册的平均费用。\n\n该指标的计算方法是：已花费金额除以完成注册数。",
      "id": "costPerRegistration",
      "group": "registration",
      "numeric": true,
      "format": "money",
      "width": 164,
      "help": "单次完成注册的平均费用。\n\n该指标的计算方法是：已花费金额除以完成注册数。"
    },
    {
      "cell": "AD1",
      "label": "单次应用注册转化价值",
      "definition": "根据客户开发目标，追踪到的完成注册总价值。\n\n该指标的计算方法是：将您为完成注册标准事件设置的价值参数相加。",
      "id": "registrationValue",
      "group": "registration",
      "numeric": true,
      "format": "money",
      "width": 192,
      "help": "根据客户开发目标，追踪到的完成注册总价值。\n\n该指标的计算方法是：将您为完成注册标准事件设置的价值参数相加。"
    },
    {
      "cell": "AE1",
      "label": "应用内广告展示价值",
      "definition": "应用内广告展示的总价值\n\n这一指标根据您在设置应用事件时分配的价值计算得出。",
      "id": "adImpressionValue",
      "group": "monetization",
      "numeric": true,
      "format": "money",
      "width": 178,
      "help": "应用内广告展示的总价值\n\n这一指标根据您在设置应用事件时分配的价值计算得出。"
    },
    {
      "cell": "AF1",
      "label": "应用内广告点击",
      "definition": "广告带来的移动应用应用内广告点击事件数量\n\n该指标根据从SDK接收到的信息计算归因于Admarq广告的应用内广告点击事件数。",
      "id": "inAppAdClicks",
      "group": "monetization",
      "numeric": true,
      "format": "integer",
      "width": 150,
      "help": "广告带来的移动应用应用内广告点击事件数量\n\n该指标根据从SDK接收到的信息计算归因于Admarq广告的应用内广告点击事件数。"
    },
    {
      "cell": "AG1",
      "label": "单次应用内广告点击费用",
      "definition": "单次应用内广告点击的平均费用。\n\n此指标的计算方法为：已花费金额除以应用内广告点击量。",
      "id": "costPerInAppAdClick",
      "group": "monetization",
      "numeric": true,
      "format": "money",
      "width": 206,
      "help": "单次应用内广告点击的平均费用。\n\n此指标的计算方法为：已花费金额除以应用内广告点击量。"
    },
    {
      "cell": "AH1",
      "label": "应用内加入购物车",
      "definition": "在你的移动应用中，系统记录到广告带来的加入购物车次数（可视为应用事件）\n\n这项指标统计的是由您的某款业务追踪工具统计，且由广告带来的移动应用加入购物车事件数。",
      "id": "addToCarts",
      "group": "behavior",
      "numeric": true,
      "format": "integer",
      "width": 164,
      "help": "在你的移动应用中，系统记录到广告带来的加入购物车次数（可视为应用事件）\n\n这项指标统计的是由您的某款业务追踪工具统计，且由广告带来的移动应用加入购物车事件数。"
    },
    {
      "cell": "AI1",
      "label": "应用内结账发起次数",
      "definition": "在你的移动应用中，系统记录到广告带来的发起结账次数（可视为应用事件）\n\n这项指标统计的是由您的某款业务追踪工具统计，且由广告带来的移动应用发起结账事件数。",
      "id": "checkouts",
      "group": "behavior",
      "numeric": true,
      "format": "integer",
      "width": 178,
      "help": "在你的移动应用中，系统记录到广告带来的发起结账次数（可视为应用事件）\n\n这项指标统计的是由您的某款业务追踪工具统计，且由广告带来的移动应用发起结账事件数。"
    },
    {
      "cell": "AJ1",
      "label": "应用内完成关卡",
      "definition": "在你的移动应用中，系统记录到广告带来的完成关卡次数（可视为应用事件）\n\n这项指标统计的是由您的某款业务追踪工具统计，且由广告带来的移动应用完成关卡事件数。",
      "id": "levelsCompleted",
      "group": "behavior",
      "numeric": true,
      "format": "integer",
      "width": 150,
      "help": "在你的移动应用中，系统记录到广告带来的完成关卡次数（可视为应用事件）\n\n这项指标统计的是由您的某款业务追踪工具统计，且由广告带来的移动应用完成关卡事件数。"
    },
    {
      "cell": "AK1",
      "label": "应用内完成关卡转化价值",
      "definition": "移动应用完成关卡回报的总价值。\n\n这项指标的计算方法是：将您为移动应用中的应用关卡完成转化标准事件设置的价值参数相加。",
      "id": "levelValue",
      "group": "behavior",
      "numeric": true,
      "format": "money",
      "width": 206,
      "help": "移动应用完成关卡回报的总价值。\n\n这项指标的计算方法是：将您为移动应用中的应用关卡完成转化标准事件设置的价值参数相加。"
    },
    {
      "cell": "AL1",
      "label": "应用内购物",
      "definition": "在你的移动应用中，系统记录到广告带来的购物次数（可视为应用事件）\n\n这项指标统计的是由您的某款业务追踪工具统计，且由广告带来的移动应用购物事件数。",
      "id": "purchases",
      "group": "behavior",
      "numeric": true,
      "format": "integer",
      "width": 126,
      "help": "在你的移动应用中，系统记录到广告带来的购物次数（可视为应用事件）\n\n这项指标统计的是由您的某款业务追踪工具统计，且由广告带来的移动应用购物事件数。"
    },
    {
      "cell": "AM1",
      "label": "应用内购物转化价值",
      "definition": "移动应用购物回报的总价值。\n\n这项指标的计算方法是：将您为移动应用上的购物标准事件设置的价值参数相加。\n移动应用购物由小游戏 SDK 自动记录，移动应用购物转化价值设为商品价值（由用户支付）。",
      "id": "purchaseValue",
      "group": "behavior",
      "numeric": true,
      "format": "money",
      "width": 178,
      "help": "移动应用购物回报的总价值。\n\n这项指标的计算方法是：将您为移动应用上的购物标准事件设置的价值参数相加。\n移动应用购物由小游戏 SDK 自动记录，移动应用购物转化价值设为商品价值（由用户支付）。"
    },
    {
      "cell": "AN1",
      "label": "应用内自定义事件",
      "definition": "在你的移动应用中，系统记录到广告带来的自定义转化事件数（可视为应用事件）。",
      "id": "customEvents",
      "group": "behavior",
      "numeric": true,
      "format": "integer",
      "width": 164,
      "help": "在你的移动应用中，系统记录到广告带来的自定义转化事件数（可视为应用事件）。"
    }
  ]
};
