import type { Brand, TierId } from "./types";

/**
 * 统一品牌库（共 192 个成员）：
 * - 带 scope 的 67 个是「东莞真实品牌」：本地 4 个（官网 / 公开资料核实）+ 在莞有门店 63 个（360 地图 POI 逐店核实）；
 * - 其余 125 个只保留原始品牌资料，用于溯源参考口径；
 *   ⚠ 它们不在东莞有已核实门店，因此不出现在任何查价报价里（catalog 只保留有 scope 的品牌）。
 */
export const BRANDS: Brand[] = [
  {
    "id": "uniqlo",
    "name": "优衣库",
    "zh": "优衣库",
    "en": "UNIQLO",
    "origin": "日本",
    "tier": "entry",
    "site": "https://www.uniqlo.cn/",
    "note": "基础款与功能面料，尺码稳定",
    "scope": "present",
    "intro": "日本快时尚品牌，以基础款与功能性面料见长，男装涵盖 T 恤、衬衫、针织、外套、裤装与羽绒服等日常全品类。",
    "lines": [
      "基础款",
      "功能性面料",
      "全品类男装"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "gu",
    "name": "GU",
    "zh": "GU",
    "en": "GU",
    "origin": "日本",
    "tier": "entry",
    "site": "https://www.gu-global.com/",
    "note": "迅销集团平价线，紧跟趋势"
  },
  {
    "id": "hla",
    "name": "海澜之家",
    "zh": "海澜之家",
    "en": "HLA",
    "origin": "江苏 · 江阴",
    "tier": "entry",
    "site": "https://www.hla.com.cn/",
    "note": "国民男装，门店覆盖广",
    "scope": "present",
    "intro": "国内大众男装连锁品牌，以商务休闲与日常通勤男装为主，覆盖茄克、衬衫、T 恤、针织、西服与裤装，在东莞多个镇街开有门店。",
    "lines": [
      "商务休闲",
      "日常通勤",
      "全品类男装"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "semir",
    "name": "森马",
    "zh": "森马",
    "en": "SEMIR",
    "origin": "浙江 · 温州",
    "tier": "entry",
    "site": "https://www.semir.com/",
    "note": "大众休闲，促销频繁",
    "scope": "present",
    "intro": "大众休闲服品牌，男装线主打 T 恤、卫衣、休闲裤与外套等日常款；东莞在龙湾奥特莱斯与清溪镇设有门店。",
    "lines": [
      "休闲男装",
      "日常基础款"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "hotwind",
    "name": "热风",
    "zh": "热风",
    "en": "Hotwind",
    "origin": "中国",
    "tier": "entry",
    "site": "http://www.hotwind.net/",
    "note": "快时尚鞋服与配饰",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "快时尚鞋服与配饰。在东莞已核实到 3 家门店（东城街道、南城街道）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "camel",
    "name": "骆驼",
    "zh": "骆驼",
    "en": "CAMEL",
    "origin": "中国",
    "tier": "entry",
    "site": "https://www.camel.com.cn/",
    "note": "户外休闲，入门功能款"
  },
  {
    "id": "decathlon",
    "name": "迪卡侬",
    "zh": "迪卡侬",
    "en": "Decathlon",
    "origin": "法国",
    "tier": "entry",
    "site": "https://www.decathlon.com.cn/",
    "note": "运动户外性价比",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "运动户外性价比。在东莞已核实到 2 家门店（大朗镇、万江街道）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "toread",
    "name": "探路者",
    "zh": "探路者",
    "en": "TOREAD",
    "origin": "中国",
    "tier": "entry",
    "site": "https://www.toread.com.cn/",
    "note": "国产户外，入门冲锋衣"
  },
  {
    "id": "warrior",
    "name": "回力",
    "zh": "回力",
    "en": "WARRIOR",
    "origin": "上海",
    "tier": "entry",
    "site": "https://www.warriorshoes.com/",
    "note": "经典国货帆布鞋",
    "scope": "present",
    "intro": "老字号国民鞋履品牌，经典帆布鞋与休闲运动鞋是代表款；东莞门店位于东城万达广场（回力 1927）。",
    "lines": [
      "帆布鞋",
      "休闲鞋"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "feiyue",
    "name": "飞跃",
    "zh": "飞跃",
    "en": "Feiyue",
    "origin": "中国",
    "tier": "entry",
    "site": "https://www.fei-yue.com/",
    "note": "复古帆布鞋，百元档"
  },
  {
    "id": "aokang",
    "name": "奥康",
    "zh": "奥康",
    "en": "AOKANG",
    "origin": "中国",
    "tier": "entry",
    "site": "https://www.aokang.com/",
    "note": "国产皮鞋，通勤基础款",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "国产皮鞋，通勤基础款。在东莞已核实到 3 家门店（大朗镇、莞城街道、寮步镇）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "hongqingting",
    "name": "红蜻蜓",
    "zh": "红蜻蜓",
    "en": "Hongqingting",
    "origin": "中国",
    "tier": "entry",
    "site": "https://hongqingting.com/",
    "note": "国产商务休闲鞋"
  },
  {
    "id": "yearcon",
    "name": "意尔康",
    "zh": "意尔康",
    "en": "Yearcon",
    "origin": "中国",
    "tier": "entry",
    "site": "https://www.yearcon.com/",
    "note": "国产大众鞋履"
  },
  {
    "id": "yanxuan",
    "name": "网易严选",
    "zh": "网易严选",
    "en": "NetEase Yanxuan",
    "origin": "中国",
    "tier": "entry",
    "site": "https://you.163.com/",
    "note": "ODM 精选基础款"
  },
  {
    "id": "jingzao",
    "name": "京东京造",
    "zh": "京东京造",
    "en": "JD Jingzao",
    "origin": "中国",
    "tier": "entry",
    "site": "https://jingzao.jd.com/",
    "note": "电商自有品牌，去溢价"
  },
  {
    "id": "romon",
    "name": "罗蒙",
    "zh": "罗蒙",
    "en": "ROMON",
    "origin": "浙江 · 宁波",
    "tier": "mid",
    "site": "https://www.romon.com/",
    "note": "国产商务正装，性价比",
    "scope": "present",
    "intro": "国内西服与职业装品牌，覆盖西服、衬衫与商务休闲装；东莞门店见于南城时代城广场与长安天虹商场。",
    "lines": [
      "西服",
      "职业装",
      "衬衫"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "threegun",
    "name": "三枪",
    "zh": "三枪",
    "en": "THREEGUN",
    "origin": "中国",
    "tier": "entry",
    "site": "http://www.threegun.com/",
    "note": "国民内衣，棉质基础款",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "国民内衣，棉质基础款。在东莞已核实到 2 家门店（南城街道、长安镇）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "nanjiren",
    "name": "南极人",
    "zh": "南极人",
    "en": "Nanjiren",
    "origin": "中国",
    "tier": "entry",
    "site": "https://nanjiren.tmall.com/",
    "note": "大众内衣与保暖基础款"
  },
  {
    "id": "bananain",
    "name": "蕉内",
    "zh": "蕉内",
    "en": "Bananain",
    "origin": "中国",
    "tier": "entry",
    "site": "https://www.bananain.com/",
    "note": "体感科技内衣，基础款"
  },
  {
    "id": "casio",
    "name": "卡西欧",
    "zh": "卡西欧",
    "en": "CASIO",
    "origin": "日本",
    "tier": "entry",
    "site": "https://www.casio.com.cn/",
    "note": "电子与通勤石英表",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "电子与通勤石英表。在东莞已核实到 4 家门店（松山湖、南城街道、长安镇）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "timex",
    "name": "天美时",
    "zh": "天美时",
    "en": "Timex",
    "origin": "美国",
    "tier": "entry",
    "site": "https://www.timex.com/",
    "note": "美式实用通勤表"
  },
  {
    "id": "swatch",
    "name": "斯沃琪",
    "zh": "斯沃琪",
    "en": "Swatch",
    "origin": "瑞士",
    "tier": "entry",
    "site": "https://www.swatch.cn/",
    "note": "瑞士入门石英与时尚表"
  },
  {
    "id": "snowflying",
    "name": "雪中飞",
    "zh": "雪中飞",
    "en": "Snowflying",
    "origin": "中国",
    "tier": "entry",
    "site": "https://snowflying.tmall.com/",
    "note": "波司登旗下大众羽绒品牌"
  },
  {
    "id": "yaya",
    "name": "鸭鸭",
    "zh": "鸭鸭",
    "en": "YAYA",
    "origin": "中国",
    "tier": "entry",
    "site": "https://yaya.tmall.com/",
    "note": "国民羽绒服，电商爆款多"
  },
  {
    "id": "yaloo",
    "name": "雅鹿",
    "zh": "雅鹿",
    "en": "Yaloo",
    "origin": "中国",
    "tier": "entry",
    "site": "https://yaloo.tmall.com/",
    "note": "老牌羽绒服，性价比路线"
  },
  {
    "id": "qianrengang",
    "name": "千仞岗",
    "zh": "千仞岗",
    "en": "Qianrengang",
    "origin": "中国",
    "tier": "entry",
    "site": "https://qianrengang.tmall.com/",
    "note": "江苏老牌羽绒服，主打保暖实穿"
  },
  {
    "id": "anta",
    "name": "安踏",
    "zh": "安踏",
    "en": "ANTA",
    "origin": "福建 · 晋江",
    "tier": "entry",
    "site": "https://www.anta.cn/",
    "note": "国产运动龙头，跑步与篮球线齐全",
    "scope": "present",
    "intro": "国内运动品牌，男装线覆盖运动鞋、运动服、外套与配件；东莞门店见于厚街万达广场与塘厦镇。",
    "lines": [
      "运动鞋服",
      "运动休闲"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "lining",
    "name": "李宁",
    "zh": "李宁",
    "en": "LI-NING",
    "origin": "中国",
    "tier": "entry",
    "site": "https://www.lining.com/",
    "note": "国潮运动品牌，跑鞋与篮球线"
  },
  {
    "id": "xtep",
    "name": "特步",
    "zh": "特步",
    "en": "XTEP",
    "origin": "福建 · 晋江",
    "tier": "entry",
    "site": "https://www.xtep.com/",
    "note": "国产跑鞋见长，性价比高",
    "scope": "present",
    "intro": "国内运动品牌，男装以跑鞋、运动鞋、卫衣与运动裤为主；东莞门店见于常平镇与凤岗镇。",
    "lines": [
      "运动鞋服",
      "跑步",
      "运动休闲"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "361",
    "name": "361°",
    "zh": "361°",
    "en": "361°",
    "origin": "福建 · 晋江",
    "tier": "entry",
    "site": "https://www.361sport.com/",
    "note": "国产综合运动品牌",
    "scope": "present",
    "intro": "国内运动品牌，男装线覆盖运动鞋、运动服与休闲运动配件；东莞门店位于虎门镇博美市场路与长安万达广场。",
    "lines": [
      "运动鞋服",
      "运动休闲"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "peak",
    "name": "匹克",
    "zh": "匹克",
    "en": "PEAK",
    "origin": "中国",
    "tier": "entry",
    "site": "https://www.peaksport.com/",
    "note": "态极科技，篮球与休闲运动",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "态极科技，篮球与休闲运动。在东莞已核实到 3 家门店（长安镇、松山湖）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "erke",
    "name": "鸿星尔克",
    "zh": "鸿星尔克",
    "en": "ERKE",
    "origin": "中国",
    "tier": "entry",
    "site": "https://www.erke.com/",
    "note": "国民运动品牌，入门跑鞋"
  },
  {
    "id": "renben",
    "name": "人本",
    "zh": "人本",
    "en": "Renben",
    "origin": "中国",
    "tier": "entry",
    "site": "https://renben.tmall.com/",
    "note": "帆布鞋老牌，平价耐穿"
  },
  {
    "id": "mulinsen",
    "name": "木林森",
    "zh": "木林森",
    "en": "Mulinsen",
    "origin": "中国",
    "tier": "entry",
    "site": "https://www.mulinsen.com/",
    "note": "休闲皮鞋与工装靴，性价比"
  },
  {
    "id": "langsha",
    "name": "浪莎",
    "zh": "浪莎",
    "en": "Langsha",
    "origin": "中国",
    "tier": "entry",
    "site": "https://langsha.tmall.com/",
    "note": "袜业老牌，棉袜与商务袜"
  },
  {
    "id": "hengyuanxiang",
    "name": "恒源祥",
    "zh": "恒源祥",
    "en": "Hengyuanxiang",
    "origin": "中国",
    "tier": "entry",
    "site": "https://hengyuanxiang.tmall.com/",
    "note": "老字号针织与中式服装",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "老字号针织与中式服装。在东莞已核实到 3 家门店（桥头镇、东城街道、清溪镇）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "miiow",
    "name": "猫人",
    "zh": "猫人",
    "en": "Miiow",
    "origin": "中国",
    "tier": "entry",
    "site": "https://www.miiow.com.cn/",
    "note": "内衣家居服，科技面料"
  },
  {
    "id": "youkeshu",
    "name": "有棵树",
    "zh": "有棵树",
    "en": "Youkeshu",
    "origin": "中国",
    "tier": "entry",
    "site": "https://youkeshu.tmall.com/",
    "note": "新锐内衣品牌，基础款"
  },
  {
    "id": "fenteng",
    "name": "芬腾",
    "zh": "芬腾",
    "en": "Fenteng",
    "origin": "中国",
    "tier": "entry",
    "site": "https://www.fenteng.com/",
    "note": "家居服睡衣专业品牌"
  },
  {
    "id": "hodo",
    "name": "红豆",
    "zh": "红豆",
    "en": "Hodo",
    "origin": "中国",
    "tier": "entry",
    "site": "https://hongdou.tmall.com/",
    "note": "红豆集团，内衣与正装"
  },
  {
    "id": "rossini",
    "name": "罗西尼",
    "zh": "罗西尼",
    "en": "Rossini",
    "origin": "中国",
    "tier": "entry",
    "site": "https://rossini.tmall.com/",
    "note": "国产石英表，商务通勤"
  },
  {
    "id": "xiaomi",
    "name": "小米",
    "zh": "小米",
    "en": "Xiaomi",
    "origin": "中国",
    "tier": "entry",
    "site": "https://www.mi.com/",
    "note": "智能手表与手环，生态完善",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "智能手表与手环，生态完善。在东莞已核实到 3 家门店（大岭山镇、长安镇、麻涌镇）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "amazfit",
    "name": "跃我",
    "zh": "跃我",
    "en": "Amazfit",
    "origin": "中国",
    "tier": "entry",
    "site": "https://www.amazfit.com/",
    "note": "华米旗下智能穿戴"
  },
  {
    "id": "honor",
    "name": "荣耀",
    "zh": "荣耀",
    "en": "HONOR",
    "origin": "中国",
    "tier": "entry",
    "site": "https://www.honor.com/cn/",
    "note": "智能手表与手环",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "智能手表与手环。在东莞已核实到 2 家门店（樟木头镇、黄江镇）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "zara",
    "name": "ZARA",
    "zh": "ZARA",
    "en": "ZARA",
    "origin": "西班牙",
    "tier": "mid",
    "site": "https://www.zara.cn/",
    "note": "快时尚，趋势反应快",
    "scope": "present",
    "intro": "国际快时尚品牌，男装线覆盖都市休闲、通勤正装与潮流单品；东莞门店位于东城星河城。",
    "lines": [
      "快时尚",
      "都市休闲",
      "通勤"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "cos",
    "name": "COS",
    "zh": "COS",
    "en": "COS",
    "origin": "瑞典",
    "tier": "mid",
    "site": "https://www.cos.com/",
    "note": "极简剪裁与面料质感"
  },
  {
    "id": "massimodutti",
    "name": "Massimo Dutti",
    "zh": "Massimo Dutti",
    "en": "Massimo Dutti",
    "origin": "西班牙",
    "tier": "mid",
    "site": "https://www.massimodutti.com/",
    "note": "商务休闲，质感通勤"
  },
  {
    "id": "jackjones",
    "name": "杰克琼斯",
    "zh": "杰克琼斯",
    "en": "JACK&JONES",
    "origin": "丹麦",
    "tier": "mid",
    "site": "https://www.jackjones.com/",
    "note": "北欧休闲，年轻客群",
    "scope": "present",
    "intro": "丹麦 Bestseller 集团旗下男装品牌，主打都市休闲、牛仔与潮流外套，在东莞民盈·国贸城与东城万达广场均设有门店。",
    "lines": [
      "都市休闲",
      "牛仔",
      "外套"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "gxg",
    "name": "GXG",
    "zh": "GXG",
    "en": "GXG",
    "origin": "浙江 · 宁波",
    "tier": "mid",
    "site": "http://www.gxg.com/",
    "note": "都市通勤男装",
    "scope": "present",
    "intro": "国内中端都市男装品牌，风格偏通勤与时尚休闲，覆盖外套、衬衫、针织与裤装；在东莞松山湖万象汇与龙湾奥特莱斯设有门店。",
    "lines": [
      "都市休闲",
      "通勤",
      "时尚男装"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "peacebird",
    "name": "太平鸟",
    "zh": "太平鸟",
    "en": "PEACEBIRD",
    "origin": "中国",
    "tier": "mid",
    "site": "https://www.peacebird.com/",
    "note": "年轻化设计，折扣弹性大"
  },
  {
    "id": "lilanz",
    "name": "利郎",
    "zh": "利郎",
    "en": "LILANZ",
    "origin": "福建 · 晋江",
    "tier": "mid",
    "site": "https://www.lilanz.com/",
    "note": "商务休闲男装",
    "scope": "present",
    "intro": "国内商务男装品牌，以简约商务与轻商务系列为主，覆盖西服、茄克、衬衫与裤装；东莞门店见于大朗镇与厚街镇。",
    "lines": [
      "商务男装",
      "简约商务",
      "西服 / 茄克"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "g2000",
    "name": "G2000",
    "zh": "G2000",
    "en": "G2000",
    "origin": "中国香港",
    "tier": "mid",
    "site": "https://www.g2000.com.hk/",
    "note": "商务正装，性价比"
  },
  {
    "id": "joeone",
    "name": "九牧王",
    "zh": "九牧王",
    "en": "JOEONE",
    "origin": "福建 · 晋江",
    "tier": "mid",
    "site": "https://www.jiumuwang.com/",
    "note": "男裤专家",
    "scope": "present",
    "intro": "国内男裤起家的男装品牌，主打男裤、西服与商务休闲上装；东莞门店位于大朗镇美景中路与厚街镇康乐南路。",
    "lines": [
      "男裤",
      "西服",
      "商务男装"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "youngor",
    "name": "雅戈尔",
    "zh": "雅戈尔",
    "en": "YOUNGOR",
    "origin": "浙江 · 宁波",
    "tier": "mid",
    "site": "https://www.youngor.com/",
    "note": "衬衫西服全产业链",
    "scope": "present",
    "intro": "以衬衫、西服与商务正装见长的男装品牌；东莞门店位于民盈·国贸中心与松山湖万象汇。",
    "lines": [
      "商务正装",
      "衬衫",
      "西服"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "septwolves",
    "name": "七匹狼",
    "zh": "七匹狼",
    "en": "SEPTWOLVES",
    "origin": "福建 · 晋江",
    "tier": "mid",
    "site": "http://www.septwolves.com/",
    "note": "国民男装，茄克与配饰",
    "scope": "present",
    "intro": "国内商务休闲男装品牌，以茄克、西服与休闲裤见长；东莞门店位于南城时代城广场与虎门万达广场。",
    "lines": [
      "商务休闲",
      "茄克",
      "西服"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "goldlion",
    "name": "金利来",
    "zh": "金利来",
    "en": "Goldlion",
    "origin": "中国香港",
    "tier": "mid",
    "site": "https://www.goldlion.com/",
    "note": "商务男装与皮具",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "商务男装与皮具。在东莞已核实到 3 家门店（石龙镇、常平镇、黄江镇）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "levis",
    "name": "李维斯",
    "zh": "李维斯",
    "en": "Levi's",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.levi.com.cn/",
    "note": "牛仔裤鼻祖",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "牛仔裤鼻祖。在东莞已核实到 3 家门店（厚街镇、虎门镇、滨海湾新区）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "lee",
    "name": "Lee",
    "zh": "Lee",
    "en": "Lee",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.lee.com.cn/",
    "note": "经典牛仔与休闲"
  },
  {
    "id": "gstar",
    "name": "G-Star RAW",
    "zh": "G-Star RAW",
    "en": "G-Star RAW",
    "origin": "荷兰",
    "tier": "mid",
    "site": "https://www.g-star.com/",
    "note": "3D 丹宁，硬朗风格"
  },
  {
    "id": "dockers",
    "name": "Dockers",
    "zh": "Dockers",
    "en": "Dockers",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.dockers.com/",
    "note": "卡其裤代表品牌"
  },
  {
    "id": "champion",
    "name": "Champion",
    "zh": "Champion",
    "en": "Champion",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.champion.com/",
    "note": "运动卫衣与基础休闲",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "运动卫衣与基础休闲。在东莞已核实到 2 家门店（松山湖、南城街道）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "tommy",
    "name": "Tommy Hilfiger",
    "zh": "Tommy Hilfiger",
    "en": "Tommy Hilfiger",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.tommy.com/",
    "note": "美式学院风",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "美式学院风。在东莞已核实到 3 家门店（万江街道、松山湖、东城街道）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "lacoste",
    "name": "法国鳄鱼",
    "zh": "法国鳄鱼",
    "en": "LACOSTE",
    "origin": "法国",
    "tier": "mid",
    "site": "https://www.lacoste.com/",
    "note": "法式运动时尚，Polo 衫",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "法式运动时尚，Polo 衫。在东莞已核实到 2 家门店（滨海湾新区、南城街道）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "bosideng",
    "name": "波司登",
    "zh": "波司登",
    "en": "BOSIDENG",
    "origin": "江苏 · 常熟",
    "tier": "mid",
    "site": "https://www.bosideng.com/",
    "note": "国民羽绒服，向上拓展高端线",
    "scope": "present",
    "intro": "国内羽绒服龙头品牌，男装线以羽绒服、羽绒茄克与功能性外套为主；东莞门店分布于大朗镇与常平镇。",
    "lines": [
      "羽绒服",
      "功能外套"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "thenorthface",
    "name": "北面",
    "zh": "北面",
    "en": "The North Face",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.thenorthface.com.cn/",
    "note": "户外功能，入门专业线"
  },
  {
    "id": "columbia",
    "name": "哥伦比亚",
    "zh": "哥伦比亚",
    "en": "Columbia",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.columbiasportswear.com.cn/",
    "note": "美式户外性价比",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "美式户外性价比。在东莞已核实到 2 家门店（东城街道）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "kailas",
    "name": "凯乐石",
    "zh": "凯乐石",
    "en": "KAILAS",
    "origin": "中国",
    "tier": "mid",
    "site": "https://www.kailas.com.cn/",
    "note": "国产专业户外",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "国产专业户外。在东莞已核实到 2 家门店（东城街道）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "timberland",
    "name": "添柏岚",
    "zh": "添柏岚",
    "en": "Timberland",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.timberland.com.cn/",
    "note": "工装靴与户外"
  },
  {
    "id": "drmartens",
    "name": "马汀博士",
    "zh": "马汀博士",
    "en": "Dr. Martens",
    "origin": "英国",
    "tier": "mid",
    "site": "https://www.drmartens.com/",
    "note": "经典马丁靴"
  },
  {
    "id": "clarks",
    "name": "其乐",
    "zh": "其乐",
    "en": "Clarks",
    "origin": "英国",
    "tier": "mid",
    "site": "https://www.clarks.com.cn/",
    "note": "舒适正装休闲鞋",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "舒适正装休闲鞋。在东莞已核实到 1 家门店（东城街道）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "ecco",
    "name": "爱步",
    "zh": "爱步",
    "en": "ECCO",
    "origin": "丹麦",
    "tier": "mid",
    "site": "https://www.ecco.com/",
    "note": "舒适皮质鞋履",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "舒适皮质鞋履。在东莞已核实到 2 家门店（东城街道、滨海湾新区）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "samsonite",
    "name": "新秀丽",
    "zh": "新秀丽",
    "en": "Samsonite",
    "origin": "美国 / 卢森堡",
    "tier": "mid",
    "site": "https://www.samsonite.com.cn/",
    "note": "商务与旅行箱包"
  },
  {
    "id": "americantourister",
    "name": "美旅",
    "zh": "美旅",
    "en": "American Tourister",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.americantourister.com/",
    "note": "年轻旅行箱包"
  },
  {
    "id": "nike",
    "name": "耐克",
    "zh": "耐克",
    "en": "NIKE",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.nike.com.cn/",
    "note": "运动鞋服头部品牌",
    "scope": "present",
    "intro": "国际运动品牌，男装线涵盖跑步鞋、篮球鞋、运动服与运动休闲；东莞可检索到时代城广场门店与长安东门中路换季优惠店。",
    "lines": [
      "运动鞋服",
      "篮球 / 跑步"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "adidas",
    "name": "阿迪达斯",
    "zh": "阿迪达斯",
    "en": "ADIDAS",
    "origin": "德国",
    "tier": "mid",
    "site": "https://www.adidas.com.cn/",
    "note": "经典运动与复古鞋款",
    "scope": "present",
    "intro": "国际运动品牌，男装线涵盖运动鞋、运动服与三叶草休闲系列；东莞门店见于大朗镇美景中路与南城旺南奥特莱斯。",
    "lines": [
      "运动鞋服",
      "运动休闲"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "newbalance",
    "name": "New Balance",
    "zh": "New Balance",
    "en": "New Balance",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.newbalance.com.cn/",
    "note": "复古跑鞋",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "复古跑鞋。在东莞已核实到 2 家门店（松山湖、凤岗镇）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "fossil",
    "name": "化石",
    "zh": "化石",
    "en": "Fossil",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.fossil.com/",
    "note": "美式配饰与石英表"
  },
  {
    "id": "rayban",
    "name": "雷朋",
    "zh": "雷朋",
    "en": "Ray-Ban",
    "origin": "意大利",
    "tier": "mid",
    "site": "https://www.ray-ban.com/",
    "note": "经典太阳镜"
  },
  {
    "id": "oakley",
    "name": "欧克利",
    "zh": "欧克利",
    "en": "Oakley",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.oakley.com/",
    "note": "运动功能眼镜"
  },
  {
    "id": "carhartt",
    "name": "卡哈特",
    "zh": "卡哈特",
    "en": "Carhartt WIP",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.carhartt-wip.com/",
    "note": "工装裤与美式工装"
  },
  {
    "id": "birkenstock",
    "name": "勃肯",
    "zh": "勃肯",
    "en": "Birkenstock",
    "origin": "德国",
    "tier": "mid",
    "site": "https://www.birkenstock.com/",
    "note": "软木凉鞋与包头拖"
  },
  {
    "id": "teva",
    "name": "太瓦",
    "zh": "太瓦",
    "en": "Teva",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.teva.com/",
    "note": "户外运动凉鞋"
  },
  {
    "id": "londonfog",
    "name": "伦敦雾",
    "zh": "伦敦雾",
    "en": "London Fog",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.londonfog.com/",
    "note": "经典风衣，通勤防雨"
  },
  {
    "id": "merrell",
    "name": "迈乐",
    "zh": "迈乐",
    "en": "Merrell",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.merrell.com/",
    "note": "轻户外徒步鞋"
  },
  {
    "id": "ck",
    "name": "卡尔文·克莱恩",
    "zh": "卡尔文·克莱恩",
    "en": "Calvin Klein",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.calvinklein.cn/",
    "note": "内衣与基础休闲",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "内衣与基础休闲。在东莞已核实到 3 家门店（虎门镇、万江街道、滨海湾新区）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "schiesser",
    "name": "舒雅",
    "zh": "舒雅",
    "en": "Schiesser",
    "origin": "德国",
    "tier": "mid",
    "site": "https://www.schiesser.com/",
    "note": "德式内衣与家居服"
  },
  {
    "id": "aimer",
    "name": "爱慕先生",
    "zh": "爱慕先生",
    "en": "Aimer Men",
    "origin": "中国",
    "tier": "mid",
    "site": "https://www.aimer.com.cn/",
    "note": "国产中高端内衣"
  },
  {
    "id": "seiko",
    "name": "精工",
    "zh": "精工",
    "en": "Seiko",
    "origin": "日本",
    "tier": "mid",
    "site": "https://www.seiko.com.cn/",
    "note": "日系机械与潜水表"
  },
  {
    "id": "citizen",
    "name": "西铁城",
    "zh": "西铁城",
    "en": "Citizen",
    "origin": "日本",
    "tier": "mid",
    "site": "https://www.citizen.com.cn/",
    "note": "光动能与通勤表"
  },
  {
    "id": "tissot",
    "name": "天梭",
    "zh": "天梭",
    "en": "Tissot",
    "origin": "瑞士",
    "tier": "mid",
    "site": "https://www.tissotwatches.com/",
    "note": "瑞士入门机械表",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "瑞士入门机械表。在东莞已核实到 3 家门店（樟木头镇、万江街道、东城街道）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "hamilton",
    "name": "汉米尔顿",
    "zh": "汉米尔顿",
    "en": "Hamilton",
    "origin": "美国 / 瑞士",
    "tier": "mid",
    "site": "https://www.hamiltonwatch.cn/",
    "note": "美式军表风格"
  },
  {
    "id": "mido",
    "name": "美度",
    "zh": "美度",
    "en": "Mido",
    "origin": "瑞士",
    "tier": "mid",
    "site": "https://www.mido.com/",
    "note": "瑞士建筑灵感腕表"
  },
  {
    "id": "belle",
    "name": "百丽",
    "zh": "百丽",
    "en": "Belle",
    "origin": "中国",
    "tier": "mid",
    "site": "https://belle.tmall.com/",
    "note": "女鞋起家，男鞋正装与休闲线"
  },
  {
    "id": "senda",
    "name": "森达",
    "zh": "森达",
    "en": "Senda",
    "origin": "中国",
    "tier": "mid",
    "site": "https://senda.tmall.com/",
    "note": "老牌皮鞋，通勤正装",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "老牌皮鞋，通勤正装。在东莞已核实到 2 家门店（万江街道、长安镇）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "asics",
    "name": "亚瑟士",
    "zh": "亚瑟士",
    "en": "ASICS",
    "origin": "日本",
    "tier": "mid",
    "site": "https://www.asics.com.cn/",
    "note": "专业跑鞋，GEL 缓震"
  },
  {
    "id": "puma",
    "name": "彪马",
    "zh": "彪马",
    "en": "PUMA",
    "origin": "德国",
    "tier": "mid",
    "site": "https://puma.tmall.com/",
    "note": "运动潮流，足球与跑步线"
  },
  {
    "id": "underarmour",
    "name": "安德玛",
    "zh": "安德玛",
    "en": "Under Armour",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.underarmour.cn/",
    "note": "训练与篮球装备",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "训练与篮球装备。在东莞已核实到 1 家门店（东城街道）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "converse",
    "name": "匡威",
    "zh": "匡威",
    "en": "Converse",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.converse.com.cn/",
    "note": "帆布鞋经典 Chuck Taylor"
  },
  {
    "id": "vans",
    "name": "范斯",
    "zh": "范斯",
    "en": "Vans",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.vans.com.cn/",
    "note": "滑板鞋与 Old Skool",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "滑板鞋与 Old Skool。在东莞已核实到 1 家门店（虎门镇）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "skechers",
    "name": "斯凯奇",
    "zh": "斯凯奇",
    "en": "SKECHERS",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.skechers.cn/",
    "note": "舒适休闲鞋，健步鞋",
    "scope": "present",
    "intro": "以舒适休闲运动鞋闻名的品牌，男装线涵盖休闲鞋、运动鞋与服饰；东莞门店位于南城汇一城与民盈·国贸中心。",
    "lines": [
      "休闲鞋",
      "运动鞋"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "crocs",
    "name": "卡骆驰",
    "zh": "卡骆驰",
    "en": "Crocs",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.crocs.com/",
    "note": "洞洞鞋鼻祖",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "洞洞鞋鼻祖。在东莞已核实到 2 家门店（松山湖、长安镇）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "ugg",
    "name": "UGG",
    "zh": "UGG",
    "en": "UGG",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.ugg.cn/",
    "note": "雪地靴与羊皮毛一体"
  },
  {
    "id": "pelliot",
    "name": "伯希和",
    "zh": "伯希和",
    "en": "Pelliot",
    "origin": "中国",
    "tier": "mid",
    "site": "https://www.pelliot.com.cn/",
    "note": "国产户外，冲锋衣与防晒"
  },
  {
    "id": "beneunder",
    "name": "蕉下",
    "zh": "蕉下",
    "en": "Beneunder",
    "origin": "中国",
    "tier": "mid",
    "site": "https://www.beneunder.com/",
    "note": "防晒衣与轻户外"
  },
  {
    "id": "speedo",
    "name": "速比涛",
    "zh": "速比涛",
    "en": "Speedo",
    "origin": "英国",
    "tier": "mid",
    "site": "https://speedo.tmall.com/",
    "note": "专业泳装"
  },
  {
    "id": "seagull",
    "name": "海鸥",
    "zh": "海鸥",
    "en": "Sea-Gull",
    "origin": "中国",
    "tier": "mid",
    "site": "https://seagull.tmall.com/",
    "note": "国产机械表，陀飞轮与复刻"
  },
  {
    "id": "fiyta",
    "name": "飞亚达",
    "zh": "飞亚达",
    "en": "FIYTA",
    "origin": "中国",
    "tier": "mid",
    "site": "https://www.fiyta.com.cn/",
    "note": "国产腕表，航天表",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "国产腕表，航天表。在东莞已核实到 1 家门店（大岭山镇）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "huawei",
    "name": "华为",
    "zh": "华为",
    "en": "HUAWEI",
    "origin": "中国",
    "tier": "mid",
    "site": "https://consumer.huawei.com/cn/",
    "note": "智能手表与鸿蒙生态",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "智能手表与鸿蒙生态。在东莞已核实到 1 家门店（寮步镇）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "seven",
    "name": "柒牌",
    "zh": "柒牌",
    "en": "SEVEN",
    "origin": "福建 · 晋江",
    "tier": "mid",
    "site": "https://qipai.tmall.com/",
    "note": "闽派男装，中华立领",
    "scope": "present",
    "intro": "国内商务正装与茄克品牌，产品线涵盖西装、衬衫、茄克与休闲装；东莞门店见于长安镇怡安百货与樟木头镇天和 city。",
    "lines": [
      "商务正装",
      "茄克",
      "衬衫"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "kboxing",
    "name": "劲霸男装",
    "zh": "劲霸男装",
    "en": "K-BOXING",
    "origin": "福建 · 晋江",
    "tier": "mid",
    "site": "https://kboxing.tmall.com/",
    "note": "茄克专家，商务休闲",
    "scope": "present",
    "intro": "以茄克为核心的商务休闲男装品牌，产品覆盖茄克、西服、衬衫与裤装；东莞门店分布在厚街、桥头、清溪三镇。",
    "lines": [
      "茄克",
      "商务休闲",
      "商务男装"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "saintangelo",
    "name": "报喜鸟",
    "zh": "报喜鸟",
    "en": "Saint Angelo",
    "origin": "中国",
    "tier": "mid",
    "site": "https://www.saintangelo.com/",
    "note": "正装与职业装"
  },
  {
    "id": "mlb",
    "name": "MLB",
    "zh": "MLB",
    "en": "MLB",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.mlb.com/",
    "note": "棒球帽与潮流服饰",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "棒球帽与潮流服饰。在东莞已核实到 3 家门店（长安镇、松山湖、南城街道）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "newera",
    "name": "New Era",
    "zh": "New Era",
    "en": "New Era",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.neweracap.com/",
    "note": "专业棒球帽，59FIFTY",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "专业棒球帽，59FIFTY。在东莞已核实到 2 家门店（东城街道）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "dickies",
    "name": "迪凯斯",
    "zh": "迪凯斯",
    "en": "Dickies",
    "origin": "美国",
    "tier": "mid",
    "site": "https://www.dickies.com/",
    "note": "工装品牌，874 工装裤"
  },
  {
    "id": "coros",
    "name": "高驰",
    "zh": "高驰",
    "en": "COROS",
    "origin": "中国",
    "tier": "mid",
    "site": "https://www.coros.com/",
    "note": "专业运动手表，长续航"
  },
  {
    "id": "samsung",
    "name": "三星",
    "zh": "三星",
    "en": "Samsung",
    "origin": "韩国",
    "tier": "mid",
    "site": "https://www.samsung.com.cn/",
    "note": "Galaxy Watch 智能手表"
  },
  {
    "id": "theory",
    "name": "Theory",
    "zh": "Theory",
    "en": "Theory",
    "origin": "美国",
    "tier": "premium",
    "site": "https://www.theory.com/",
    "note": "都市极简，通勤剪裁"
  },
  {
    "id": "ralphlauren",
    "name": "拉夫·劳伦",
    "zh": "拉夫·劳伦",
    "en": "Polo Ralph Lauren",
    "origin": "美国",
    "tier": "premium",
    "site": "https://www.ralphlauren.com/",
    "note": "美式常春藤与老钱风"
  },
  {
    "id": "sandro",
    "name": "Sandro",
    "zh": "Sandro",
    "en": "Sandro",
    "origin": "法国",
    "tier": "premium",
    "site": "https://www.sandro-paris.com/",
    "note": "法式轻奢，利落剪裁"
  },
  {
    "id": "boss",
    "name": "HUGO BOSS",
    "zh": "HUGO BOSS",
    "en": "BOSS",
    "origin": "德国",
    "tier": "premium",
    "site": "https://www.hugoboss.com/",
    "note": "德式商务与都市，轻奢通勤"
  },
  {
    "id": "brooksbrothers",
    "name": "布克兄弟",
    "zh": "布克兄弟",
    "en": "Brooks Brothers",
    "origin": "美国",
    "tier": "premium",
    "site": "https://www.brooksbrothers.com/",
    "note": "经典美式正装"
  },
  {
    "id": "suitsupply",
    "name": "Suitsupply",
    "zh": "Suitsupply",
    "en": "Suitsupply",
    "origin": "荷兰",
    "tier": "premium",
    "site": "https://suitsupply.com/",
    "note": "意式面料，现代西装"
  },
  {
    "id": "johnsmedley",
    "name": "John Smedley",
    "zh": "John Smedley",
    "en": "John Smedley",
    "origin": "英国",
    "tier": "premium",
    "site": "https://www.johnsmedley.com/",
    "note": "精细针织，海岛棉"
  },
  {
    "id": "acne",
    "name": "Acne Studios",
    "zh": "Acne Studios",
    "en": "Acne Studios",
    "origin": "瑞典",
    "tier": "premium",
    "site": "https://www.acnestudios.com/",
    "note": "北欧设计，丹宁与卫衣"
  },
  {
    "id": "apc",
    "name": "A.P.C.",
    "zh": "A.P.C.",
    "en": "A.P.C.",
    "origin": "法国",
    "tier": "premium",
    "site": "https://www.apc.fr/",
    "note": "极简丹宁与基础款"
  },
  {
    "id": "nudie",
    "name": "Nudie Jeans",
    "zh": "Nudie Jeans",
    "en": "Nudie Jeans",
    "origin": "瑞典",
    "tier": "premium",
    "site": "https://www.nudiejeans.com/",
    "note": "有机丹宁，透明供应链"
  },
  {
    "id": "allsaints",
    "name": "AllSaints",
    "zh": "AllSaints",
    "en": "AllSaints",
    "origin": "英国",
    "tier": "premium",
    "site": "https://www.allsaints.com/",
    "note": "东伦敦机车皮衣"
  },
  {
    "id": "barbour",
    "name": "Barbour",
    "zh": "Barbour",
    "en": "Barbour",
    "origin": "英国",
    "tier": "premium",
    "site": "https://www.barbour.com/",
    "note": "英式油蜡夹克"
  },
  {
    "id": "ami",
    "name": "Ami Paris",
    "zh": "Ami Paris",
    "en": "Ami Paris",
    "origin": "法国",
    "tier": "premium",
    "site": "https://www.amiparis.com/",
    "note": "巴黎简约，爱心标识"
  },
  {
    "id": "stoneisland",
    "name": "Stone Island",
    "zh": "Stone Island",
    "en": "Stone Island",
    "origin": "意大利",
    "tier": "premium",
    "site": "https://www.stoneisland.com/",
    "note": "机能面料与户外工装"
  },
  {
    "id": "arcteryx",
    "name": "始祖鸟",
    "zh": "始祖鸟",
    "en": "Arc'teryx",
    "origin": "加拿大",
    "tier": "premium",
    "site": "https://www.arcteryx.com/",
    "note": "专业硬壳与羽绒"
  },
  {
    "id": "descente",
    "name": "迪桑特",
    "zh": "迪桑特",
    "en": "DESCENTE",
    "origin": "日本",
    "tier": "premium",
    "site": "https://www.descente.com/",
    "note": "高端运动与滑雪",
    "scope": "present",
    "intro": "高端运动时尚品牌（安踏集团在大中华区运营），男装线以滑雪、跑步、综训及运动休闲服饰为主；东莞门店位于松山湖万象汇与滨海湾。",
    "lines": [
      "高端运动",
      "滑雪 / 综训",
      "运动休闲"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "mammut",
    "name": "猛犸象",
    "zh": "猛犸象",
    "en": "Mammut",
    "origin": "瑞士",
    "tier": "premium",
    "site": "https://www.mammut.com/",
    "note": "专业户外硬壳"
  },
  {
    "id": "commonprojects",
    "name": "Common Projects",
    "zh": "Common Projects",
    "en": "Common Projects",
    "origin": "美国",
    "tier": "premium",
    "site": "https://www.commonprojects.com/",
    "note": "极简小白鞋，意大利制造"
  },
  {
    "id": "axelarigato",
    "name": "Axel Arigato",
    "zh": "Axel Arigato",
    "en": "Axel Arigato",
    "origin": "瑞典",
    "tier": "premium",
    "site": "https://www.axelarigato.com/",
    "note": "极简运动鞋"
  },
  {
    "id": "salomon",
    "name": "萨洛蒙",
    "zh": "萨洛蒙",
    "en": "Salomon",
    "origin": "法国",
    "tier": "premium",
    "site": "https://www.salomon.com/",
    "note": "越野跑与户外机能",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "越野跑与户外机能。在东莞已核实到 2 家门店（松山湖、南城街道）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "loake",
    "name": "Loake",
    "zh": "Loake",
    "en": "Loake 1880",
    "origin": "英国",
    "tier": "premium",
    "site": "https://www.loake.com/",
    "note": "北安普顿固特异皮鞋"
  },
  {
    "id": "crockettjones",
    "name": "Crockett & Jones",
    "zh": "Crockett & Jones",
    "en": "Crockett & Jones",
    "origin": "英国",
    "tier": "premium",
    "site": "https://www.crockettandjones.com/",
    "note": "北安普顿手工皮鞋"
  },
  {
    "id": "alden",
    "name": "Alden",
    "zh": "Alden",
    "en": "Alden",
    "origin": "美国",
    "tier": "premium",
    "site": "https://www.aldenshoes.com/",
    "note": "美式工装与正装鞋"
  },
  {
    "id": "trickers",
    "name": "Tricker's",
    "zh": "Tricker's",
    "en": "Tricker's",
    "origin": "英国",
    "tier": "premium",
    "site": "https://www.trickers.com/",
    "note": "乡村靴与手工鞋"
  },
  {
    "id": "redwing",
    "name": "红翼",
    "zh": "红翼",
    "en": "Red Wing",
    "origin": "美国",
    "tier": "premium",
    "site": "https://www.redwingshoes.com/",
    "note": "美式工装靴"
  },
  {
    "id": "incotex",
    "name": "Incotex",
    "zh": "Incotex",
    "en": "Incotex",
    "origin": "意大利",
    "tier": "premium",
    "site": "https://www.incotex.it/",
    "note": "高端休闲裤"
  },
  {
    "id": "coach",
    "name": "蔻驰",
    "zh": "蔻驰",
    "en": "Coach",
    "origin": "美国",
    "tier": "premium",
    "site": "https://www.coach.com/",
    "note": "轻奢皮具与配饰",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "轻奢皮具与配饰。在东莞已核实到 2 家门店（东城街道）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "montblanc",
    "name": "万宝龙",
    "zh": "万宝龙",
    "en": "Montblanc",
    "origin": "德国",
    "tier": "premium",
    "site": "https://www.montblanc.com/",
    "note": "商务皮具与配饰"
  },
  {
    "id": "tumi",
    "name": "途明",
    "zh": "途明",
    "en": "TUMI",
    "origin": "美国",
    "tier": "premium",
    "site": "https://www.tumi.com/",
    "note": "商务旅行箱包"
  },
  {
    "id": "sunspel",
    "name": "Sunspel",
    "zh": "Sunspel",
    "en": "Sunspel",
    "origin": "英国",
    "tier": "premium",
    "site": "https://www.sunspel.com/",
    "note": "英国精梳棉与内衣"
  },
  {
    "id": "armani",
    "name": "阿玛尼",
    "zh": "阿玛尼",
    "en": "Emporio Armani",
    "origin": "意大利",
    "tier": "premium",
    "site": "https://www.armani.cn/",
    "note": "意式轻奢内衣与休闲"
  },
  {
    "id": "cdlp",
    "name": "CDLP",
    "zh": "CDLP",
    "en": "CDLP",
    "origin": "瑞典",
    "tier": "premium",
    "site": "https://www.cdlp.com/",
    "note": "北欧设计内衣"
  },
  {
    "id": "drakes",
    "name": "Drake's",
    "zh": "Drake's",
    "en": "Drake's",
    "origin": "英国",
    "tier": "premium",
    "site": "https://www.drakes.com/",
    "note": "手工领带与围巾"
  },
  {
    "id": "eton",
    "name": "Eton",
    "zh": "Eton",
    "en": "Eton",
    "origin": "瑞典",
    "tier": "premium",
    "site": "https://eton.com/",
    "note": "免烫正装衬衫与领带"
  },
  {
    "id": "canali",
    "name": "Canali",
    "zh": "Canali",
    "en": "Canali",
    "origin": "意大利",
    "tier": "premium",
    "site": "https://www.canali.com/",
    "note": "意式经典西装"
  },
  {
    "id": "lululemon",
    "name": "lululemon",
    "zh": "lululemon",
    "en": "lululemon",
    "origin": "加拿大",
    "tier": "premium",
    "site": "https://www.lululemon.cn/",
    "note": "高端运动休闲"
  },
  {
    "id": "gentlemonster",
    "name": "Gentle Monster",
    "zh": "Gentle Monster",
    "en": "Gentle Monster",
    "origin": "韩国",
    "tier": "premium",
    "site": "https://www.gentlemonster.com/",
    "note": "先锋设计眼镜"
  },
  {
    "id": "mykita",
    "name": "MYKITA",
    "zh": "MYKITA",
    "en": "MYKITA",
    "origin": "德国",
    "tier": "premium",
    "site": "https://www.mykita.com/",
    "note": "柏林手工薄钢眼镜"
  },
  {
    "id": "persol",
    "name": "Persol",
    "zh": "Persol",
    "en": "Persol",
    "origin": "意大利",
    "tier": "premium",
    "site": "https://www.persol.com/",
    "note": "意式手工太阳镜"
  },
  {
    "id": "suicoke",
    "name": "Suicoke",
    "zh": "Suicoke",
    "en": "Suicoke",
    "origin": "日本",
    "tier": "premium",
    "site": "https://www.suicoke.com/",
    "note": "机能凉鞋"
  },
  {
    "id": "agsandals",
    "name": "古希腊凉鞋",
    "zh": "古希腊凉鞋",
    "en": "Ancient Greek Sandals",
    "origin": "希腊",
    "tier": "premium",
    "site": "https://www.ancient-greek-sandals.com/",
    "note": "希腊手工皮凉鞋"
  },
  {
    "id": "mephisto",
    "name": "马飞仕图",
    "zh": "马飞仕图",
    "en": "Mephisto",
    "origin": "法国",
    "tier": "premium",
    "site": "https://www.mephisto.com/",
    "note": "法式舒适皮鞋与凉鞋"
  },
  {
    "id": "oris",
    "name": "豪利时",
    "zh": "豪利时",
    "en": "Oris",
    "origin": "瑞士",
    "tier": "premium",
    "site": "https://www.oris.ch/",
    "note": "瑞士独立机械表"
  },
  {
    "id": "longines",
    "name": "浪琴",
    "zh": "浪琴",
    "en": "Longines",
    "origin": "瑞士",
    "tier": "premium",
    "site": "https://www.longines.cn/",
    "note": "优雅正装与潜水表",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "优雅正装与潜水表。在东莞已核实到 2 家门店（东城街道）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "nomos",
    "name": "诺莫斯",
    "zh": "诺莫斯",
    "en": "NOMOS Glashütte",
    "origin": "德国",
    "tier": "premium",
    "site": "https://nomos-glashuette.com/",
    "note": "包豪斯风格德系机械表"
  },
  {
    "id": "tudor",
    "name": "帝舵",
    "zh": "帝舵",
    "en": "Tudor",
    "origin": "瑞士",
    "tier": "premium",
    "site": "https://www.tudorwatch.com/",
    "note": "劳力士旗下运动腕表",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "劳力士旗下运动腕表。在东莞已核实到 1 家门店（东城街道）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "gofan",
    "name": "高梵",
    "zh": "高梵",
    "en": "GOFAN",
    "origin": "中国",
    "tier": "premium",
    "site": "https://gofan.tmall.com/",
    "note": "高端鹅绒服，黑金系列"
  },
  {
    "id": "kolonsport",
    "name": "可隆",
    "zh": "可隆",
    "en": "KOLON SPORT",
    "origin": "韩国",
    "tier": "premium",
    "site": "https://www.kolonsport.com.cn/",
    "note": "户外生活方式品牌"
  },
  {
    "id": "hoka",
    "name": "HOKA",
    "zh": "HOKA",
    "en": "HOKA",
    "origin": "美国",
    "tier": "premium",
    "site": "https://www.hoka.com/",
    "note": "厚底缓震跑鞋"
  },
  {
    "id": "onrunning",
    "name": "昂跑",
    "zh": "昂跑",
    "en": "On",
    "origin": "瑞士",
    "tier": "premium",
    "site": "https://www.on-running.com/",
    "note": "瑞士跑鞋，Cloud 科技"
  },
  {
    "id": "patagonia",
    "name": "巴塔哥尼亚",
    "zh": "巴塔哥尼亚",
    "en": "Patagonia",
    "origin": "美国",
    "tier": "premium",
    "site": "https://www.patagonia.com/",
    "note": "环保户外，抓绒与硬壳"
  },
  {
    "id": "hunter",
    "name": "Hunter",
    "zh": "Hunter",
    "en": "Hunter",
    "origin": "英国",
    "tier": "premium",
    "site": "https://www.hunterboots.com/",
    "note": "雨靴经典品牌"
  },
  {
    "id": "apple",
    "name": "苹果",
    "zh": "苹果",
    "en": "Apple",
    "origin": "美国",
    "tier": "premium",
    "site": "https://www.apple.com.cn/",
    "note": "Apple Watch 智能手表"
  },
  {
    "id": "garmin",
    "name": "佳明",
    "zh": "佳明",
    "en": "Garmin",
    "origin": "美国",
    "tier": "premium",
    "site": "https://www.garmin.com.cn/",
    "note": "专业运动与户外腕表",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "专业运动与户外腕表。在东莞已核实到 1 家门店（东城街道）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "suunto",
    "name": "颂拓",
    "zh": "颂拓",
    "en": "Suunto",
    "origin": "芬兰",
    "tier": "premium",
    "site": "https://www.suunto.com/",
    "note": "户外运动腕表"
  },
  {
    "id": "tagheuer",
    "name": "泰格豪雅",
    "zh": "泰格豪雅",
    "en": "TAG Heuer",
    "origin": "瑞士",
    "tier": "premium",
    "site": "https://www.tagheuer.com/cn/",
    "note": "瑞士运动腕表，计时与智能"
  },
  {
    "id": "bogner",
    "name": "博格纳",
    "zh": "博格纳",
    "en": "BOGNER",
    "origin": "德国",
    "tier": "premium",
    "site": "https://www.bogner.com/",
    "note": "德国滑雪服品牌"
  },
  {
    "id": "icicle",
    "name": "之禾",
    "zh": "之禾",
    "en": "ICICLE",
    "origin": "中国",
    "tier": "premium",
    "site": "https://www.icicle.com.cn/",
    "note": "自然系通勤，羊绒与亚麻",
    "scope": "present",
    "sourceIds": [
      "map360"
    ],
    "intro": "自然系通勤，羊绒与亚麻。在东莞已核实到 2 家门店（东城街道）。参考价采用其公开零售参考区间。"
  },
  {
    "id": "lampo",
    "name": "蓝豹",
    "zh": "蓝豹",
    "en": "LAMPO",
    "origin": "中国",
    "tier": "premium",
    "site": "https://lampo.tmall.com/",
    "note": "意式剪裁男装"
  },
  {
    "id": "gshock",
    "name": "G-SHOCK",
    "zh": "G-SHOCK",
    "en": "G-SHOCK",
    "origin": "日本",
    "tier": "premium",
    "site": "https://www.casio.com.cn/watches/gshock/",
    "note": "卡西欧抗震电子表系列"
  },
  {
    "id": "veja",
    "name": "VEJA",
    "zh": "VEJA",
    "en": "VEJA",
    "origin": "法国",
    "tier": "premium",
    "site": "https://www.veja-store.com/",
    "note": "环保材质法式板鞋"
  },
  {
    "id": "novesta",
    "name": "Novesta",
    "zh": "Novesta",
    "en": "Novesta",
    "origin": "斯洛伐克",
    "tier": "premium",
    "site": "https://www.novesta.sk/",
    "note": "手工硫化帆布鞋"
  },
  {
    "id": "converseaddict",
    "name": "Converse Addict",
    "zh": "Converse Addict",
    "en": "Converse Addict",
    "origin": "日本",
    "tier": "premium",
    "site": "https://converse.co.jp/",
    "note": "匡威日本高端复刻线"
  },
  {
    "id": "jordan",
    "name": "乔丹",
    "zh": "乔丹",
    "en": "JORDAN",
    "origin": "美国",
    "tier": "premium",
    "site": "https://www.nike.com/jordan",
    "note": "Nike 旗下篮球与潮流线"
  },
  {
    "id": "wade",
    "name": "韦德之道",
    "zh": "韦德之道",
    "en": "Way of Wade",
    "origin": "中国",
    "tier": "premium",
    "site": "https://www.lining.com/",
    "note": "李宁高端篮球线"
  },
  {
    "id": "antakt",
    "name": "安踏 KT",
    "zh": "安踏 KT",
    "en": "ANTA KT",
    "origin": "中国",
    "tier": "premium",
    "site": "https://www.anta.cn/",
    "note": "安踏汤普森签名篮球线"
  },
  {
    "id": "yishion",
    "name": "以纯",
    "zh": "以纯",
    "en": "YISHION",
    "scope": "local",
    "tier": "entry",
    "origin": "东莞 · 虎门",
    "founded": "1997",
    "company": "东莞市以纯集团有限公司",
    "site": "https://www.yishion.com.cn/",
    "intro": "1997 年成立于东莞的多品牌时尚集团，集设计、采购、生产及营销于一体，业务涵盖男装、女装、童装及潮流配衬。集团主张「时尚适穿主义」，旗下有 YISHION 以纯、Y:2、TEEBOX 等品牌，男装线覆盖外套、卫衣、T 恤、裤装与羽绒服等日常品类。",
    "lines": [
      "休闲男装",
      "日常基础款",
      "羽绒服",
      "潮流配衬"
    ],
    "localFootprint": "集团总部位于东莞；地图可检索到长安镇振安中路 807 号的「以纯」门店，更多门店可用官网「店铺查询」。",
    "sourceIds": [
      "yishion-about",
      "map360"
    ]
  },
  {
    "id": "songying",
    "name": "松鹰",
    "zh": "松鹰",
    "en": "PINE&EAGLE",
    "scope": "local",
    "tier": "mid",
    "origin": "东莞 · 虎门",
    "founded": "1987",
    "company": "东莞市松鹰实业有限公司",
    "intro": "1987 年创立的虎门男装品牌，生产基地位于虎门镇，品牌运营总部设在香港。以成熟商务与商务休闲男装为主，是虎门较早走出去的本土男装企业之一。",
    "lines": [
      "商务男装",
      "商务休闲",
      "茄克 / 外套"
    ],
    "localFootprint": "生产基地在虎门镇西雅二路一带，地图可检索到「东莞市松鹰实业有限公司」；本次未检索到独立零售门店 POI。",
    "sourceIds": [
      "songying-profile",
      "map360"
    ]
  },
  {
    "id": "eminu",
    "name": "依米奴",
    "zh": "依米奴",
    "en": "EMINU",
    "scope": "local",
    "tier": "entry",
    "origin": "东莞 · 虎门",
    "founded": "1996",
    "company": "东莞市星达实业有限公司（原东莞市鸿越服装有限公司）",
    "intro": "1996 年由东莞市鸿越服装有限公司（现星达实业）在虎门创立的快时尚休闲品牌，走「超值时尚」路线，以休闲服、卫衣、长袖 T 恤等男装单品打开市场，品牌运营中心设在虎门怀德社区星达工业园。",
    "lines": [
      "休闲男装",
      "快时尚",
      "卫衣 / T 恤"
    ],
    "localFootprint": "运营中心：虎门镇怀德社区怀林路 8 号星达工业园。地图在樟木头、黄江等地仍可检索到「依米奴」门店 POI，营业状态以到店为准，故未计入下方门店清单。",
    "sourceIds": [
      "eminu-efu",
      "map360"
    ]
  },
  {
    "id": "newhuwei",
    "name": "新虎威",
    "zh": "新虎威",
    "en": "NEWHUWEI",
    "scope": "local",
    "tier": "entry",
    "origin": "东莞 · 虎门",
    "founded": "1991",
    "company": "东莞市新虎威实业有限公司（原东莞虎威鞋业有限公司）",
    "intro": "1991 年在虎门创立的鞋履企业，前身为东莞虎威鞋业有限公司，主营男鞋，是东莞本地少数以男鞋为主业的自主品牌之一。",
    "lines": [
      "男鞋",
      "皮鞋 / 休闲鞋"
    ],
    "localFootprint": "虎门镇连升北路连升大厦南侧设有「东莞市新虎威科研设计大厦」（地图 POI）；本次未检索到独立零售门店 POI。",
    "sourceIds": [
      "xinhuwei-profile",
      "map360"
    ]
  },
  {
    "id": "biemlofen",
    "name": "比音勒芬",
    "zh": "比音勒芬",
    "en": "BIEMLFDLKK",
    "scope": "present",
    "tier": "premium",
    "origin": "广东 · 广州",
    "site": "https://www.biemlf.com/",
    "intro": "定位高尔夫休闲与高端商务的广东男装品牌，产品以高尔夫服饰、T 恤、外套与休闲裤为主；东莞门店位于虎门天虹商场。",
    "lines": [
      "高尔夫休闲",
      "高端商务",
      "T 恤 / 外套"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "cabbeen",
    "name": "卡宾",
    "zh": "卡宾",
    "en": "CABBEEN",
    "scope": "present",
    "tier": "mid",
    "origin": "福建 · 石狮",
    "site": "https://www.cabbeen.com/",
    "intro": "国内设计师休闲男装品牌，风格偏潮流与街头，覆盖茄克、卫衣、衬衫与裤装；东莞门店位于长安万科广场与虎门太沙路。",
    "lines": [
      "设计师男装",
      "潮流休闲",
      "茄克 / 卫衣"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "fila",
    "name": "斐乐",
    "zh": "斐乐",
    "en": "FILA",
    "scope": "present",
    "tier": "mid",
    "origin": "意大利（安踏集团运营）",
    "intro": "运动时尚品牌，男装线涵盖运动鞋、POLO 衫、卫衣与外套；东莞门店位于民盈·国贸城与滨海湾万象滨海购物村。",
    "lines": [
      "运动时尚",
      "POLO 衫",
      "运动鞋"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "ur",
    "name": "URBAN REVIVO",
    "zh": "URBAN REVIVO",
    "en": "UR",
    "scope": "present",
    "tier": "mid",
    "origin": "广东 · 广州",
    "intro": "快时尚品牌，男装线以都市休闲、通勤外套与潮流基础款为主；东莞门店位于松山湖万象汇与滨海湾。",
    "lines": [
      "快时尚",
      "都市休闲",
      "通勤"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "gap",
    "name": "GAP",
    "zh": "GAP",
    "en": "GAP",
    "scope": "present",
    "tier": "entry",
    "origin": "美国",
    "intro": "美式休闲服品牌，男装线以卫衣、T 恤、牛仔裤与外套等基础款为主；东莞门店位于南城汇一城购物中心。",
    "lines": [
      "美式休闲",
      "基础款"
    ],
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "muji",
    "name": "无印良品",
    "zh": "无印良品",
    "en": "MUJI",
    "scope": "present",
    "tier": "mid",
    "origin": "日本",
    "intro": "生活方式零售品牌，男装线以简约基础款衬衫、T 恤、针织、裤装与内衣为主；东莞门店位于常平翔龙广场。",
    "lines": [
      "简约基础款",
      "针织",
      "内衣"
    ],
    "sourceIds": [
      "map360"
    ]
  }
];

export const BRAND_MAP: Record<string, Brand> = Object.fromEntries(
  BRANDS.map((brand) => [brand.id, brand]),
);

/** 东莞真实品牌（本地 + 在莞有门店）。 */
export const DONGGUAN_BRANDS: Brand[] = BRANDS.filter((brand) => brand.scope);

export const LOCAL_BRANDS: Brand[] = BRANDS.filter(
  (brand) => brand.scope === "local",
);

export const PRESENT_BRANDS: Brand[] = BRANDS.filter(
  (brand) => brand.scope === "present",
);

export const BRANDS_BY_TIER: Record<TierId, Brand[]> = {
  entry: BRANDS.filter((brand) => brand.tier === "entry"),
  mid: BRANDS.filter((brand) => brand.tier === "mid"),
  premium: BRANDS.filter((brand) => brand.tier === "premium"),
};
