/* 分析报表字段、说明、导出共用当前数据列表定义。 */
window.AdmarqReportSchema={
  "source": {
    "file": "Copy of Copy of 应用链路事件表头及其定义.xlsx",
    "sheet": "Creative Reporting",
    "headerRange": "B1:S1",
    "definitionRange": "B2:S2"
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
      "label": "下载表现"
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
      "cell": "G1",
      "label": "已花费金额",
      "definition": "广告系列， 广告组、广告维度下， 广告花费总金额",
      "id": "spend",
      "group": "delivery",
      "numeric": true,
      "format": "money",
      "width": 206,
      "help": "广告系列， 广告组、广告维度下， 广告花费总金额"
    },
    {
      "cell": "H1",
      "label": "展示次数",
      "definition": "曝光次数， 不去重",
      "id": "impressions",
      "group": "delivery",
      "numeric": true,
      "format": "integer",
      "width": 126,
      "help": "曝光次数， 不去重"
    },
    {
      "cell": "I1",
      "label": "成效类型",
      "definition": "订阅、下单、留咨等事件",
      "id": "resultType",
      "group": "delivery",
      "numeric": false,
      "format": "text",
      "width": 144,
      "help": "订阅、下单、留咨等事件"
    },
    {
      "cell": "J1",
      "label": "成效数量",
      "definition": "事件次数总和",
      "id": "results",
      "group": "delivery",
      "numeric": true,
      "format": "integer",
      "width": 150,
      "help": "事件次数总和"
    },
    {
      "cell": "K1",
      "label": "单次成效费用",
      "definition": "花费金额/成效次数",
      "id": "costPerResult",
      "group": "delivery",
      "numeric": true,
      "format": "money",
      "width": 136,
      "help": "花费金额/成效次数"
    },
    {
      "cell": "L1",
      "label": "频次",
      "definition": "展示曝光次数/覆盖人数",
      "id": "frequency",
      "group": "delivery",
      "numeric": true,
      "format": "decimal",
      "width": 126,
      "help": "展示曝光次数/覆盖人数"
    },
    {
      "cell": "M1",
      "label": "链接点击量",
      "definition": "click事件数总和（一定有触达，如打开广告url）",
      "id": "linkClicks",
      "group": "delivery",
      "numeric": true,
      "format": "integer",
      "width": 126,
      "help": "click事件数总和（一定有触达，如打开广告url）"
    },
    {
      "cell": "N1",
      "label": "单次链接点击费用",
      "definition": "已花费金额/链接点击量",
      "id": "costPerLinkClick",
      "group": "delivery",
      "numeric": true,
      "format": "money",
      "width": 164,
      "help": "已花费金额/链接点击量"
    },
    {
      "cell": "O1",
      "label": "点击率（全部）",
      "definition": "点击量/曝光量（展示次数）",
      "id": "allCtr",
      "group": "delivery",
      "numeric": true,
      "format": "percent",
      "width": 150,
      "help": "点击量/曝光量（展示次数）"
    },
    {
      "cell": "P1",
      "label": "CPM（千次展示费用）",
      "definition": "已花费金额/展示次数*1000",
      "id": "cpm",
      "group": "delivery",
      "numeric": true,
      "format": "money",
      "width": 210,
      "help": "已花费金额/展示次数*1000"
    },
    {
      "cell": "Q1",
      "label": "应用下载量",
      "definition": "下载次数总和",
      "id": "downloads",
      "group": "acquisition",
      "numeric": true,
      "format": "integer",
      "width": 126,
      "help": "下载次数总和"
    },
    {
      "cell": "R1",
      "label": "单次应用下载费用",
      "definition": "已花费金额/下载次数",
      "id": "costPerDownload",
      "group": "acquisition",
      "numeric": true,
      "format": "money",
      "width": 164,
      "help": "已花费金额/下载次数"
    },
    {
      "id": "downloadCvr",
      "group": "acquisition",
      "numeric": true,
      "format": "percent",
      "width": 228,
      "cell": "S1",
      "label": "应用下载转化率（CVR）",
      "definition": "应用下载量/点击量",
      "help": "应用下载量/点击量"
    }
  ],
  "primaryFields": [
    "reportStart",
    "reportEnd",
    "campaign",
    "group",
    "creative",
    "spend",
    "impressions",
    "resultType",
    "results",
    "costPerResult",
    "frequency",
    "linkClicks",
    "costPerLinkClick",
    "allCtr",
    "cpm",
    "downloads",
    "costPerDownload",
    "downloadCvr"
  ]
};
