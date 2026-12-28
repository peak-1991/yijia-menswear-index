import type { Store } from "./types";

/**
 * 东莞男装门店清单：每条记录对应 360 地图上可检索到的一个 POI（2026.12 核对）。
 * 覆盖 21 个镇街 / 园区；地址按「镇街 + 商场 / 路段 + 楼层铺位」整理，商场店用 venueId 关联 venues.ts。
 * 其中 yishion-changan-zhenan 为本地品牌以纯的门店（门店清单仅展示 present 品牌，以纯在本地品牌卡说明）。
 * 地图 POI 仅代表检索时存在记录，门店经营状态可能变化，出发前请以品牌官方渠道为准。
 */
export const STORES: Store[] = [
  {
    "id": "yishion-changan-zhenan",
    "brandId": "yishion",
    "town": "长安镇",
    "place": "以纯（长安振安中路店）",
    "address": "振安中路 807 号",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "uniqlo-dongcheng-wanda",
    "brandId": "uniqlo",
    "venueId": "dongcheng-wanda",
    "town": "东城街道",
    "place": "优衣库（东城万达广场店）",
    "address": "东纵路 208 号东城万达广场 1F",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "uniqlo-changan-wanda",
    "brandId": "uniqlo",
    "venueId": "changan-wanda",
    "town": "长安镇",
    "place": "优衣库（长安万达广场店）",
    "address": "东门中路 1 号长安万达广场 1F",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "uniqlo-huiyicheng",
    "brandId": "uniqlo",
    "venueId": "huiyicheng",
    "town": "南城街道",
    "place": "优衣库（鸿福路 200 号店）",
    "address": "鸿福路 200 号（汇一城 / 第一国际商圈）",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "hla-dalang-songshanlake",
    "brandId": "hla",
    "town": "大朗镇",
    "place": "海澜之家（万科生活广场东莞松山湖店）",
    "address": "新竹路（万科生活广场）",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "hla-dongcheng-yinzhu",
    "brandId": "hla",
    "town": "东城街道",
    "place": "海澜之家（广东东莞银珠街店）",
    "address": "银珠街（主山下桥邮政所附近）",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "hla-houjie-kangle",
    "brandId": "hla",
    "town": "厚街镇",
    "place": "海澜之家（厚街康乐南路二店）",
    "address": "康乐西路与康乐南路交汇处（康帝俱乐部酒店东侧）",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "hla-tangxia-huayuan",
    "brandId": "hla",
    "town": "塘厦镇",
    "place": "海澜之家（塘厦花园街店）",
    "address": "花园街",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "jackjones-dongcheng-wanda",
    "brandId": "jackjones",
    "venueId": "dongcheng-wanda",
    "town": "东城街道",
    "place": "JACK&JONES（东城万达广场店）",
    "address": "东纵路 208 号东城万达广场 2 层 2017B",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "jackjones-guomao",
    "brandId": "jackjones",
    "venueId": "guomao-city",
    "town": "东城街道",
    "place": "JACK&JONES（民盈国贸城店）",
    "address": "鸿福东路 1 号民盈·国贸城 1 层 1041",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "gxg-longwan",
    "brandId": "gxg",
    "venueId": "longwan-outlet",
    "town": "万江街道",
    "place": "GXG（龙湾奥特莱斯店）",
    "address": "万道路万江段 27 号龙湾奥特莱斯",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "gxg-songshanlake",
    "brandId": "gxg",
    "venueId": "songshanlake-mixc",
    "town": "松山湖",
    "place": "GXG（松山湖万象汇店）",
    "address": "新城路 11 号松山湖万象汇 4 层 L405",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "lilanz-dalang",
    "brandId": "lilanz",
    "town": "大朗镇",
    "place": "利郎（大朗美景中路店）",
    "address": "美景中路",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "lilanz-houjie",
    "brandId": "lilanz",
    "town": "厚街镇",
    "place": "利郎（厚街康乐南路店）",
    "address": "康乐南路（康帝俱乐部酒店东北角）",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "septwolves-shidaicheng",
    "brandId": "septwolves",
    "venueId": "shidaicheng",
    "town": "南城街道",
    "place": "七匹狼（时代城广场店）",
    "address": "宏伟路 1 号时代城广场 1 楼",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "septwolves-humen-wanda",
    "brandId": "septwolves",
    "venueId": "humen-wanda",
    "town": "虎门镇",
    "place": "七匹狼（虎门万达广场店）",
    "address": "博涌社区连升北路 388 号万达广场 F2",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "joeone-dalang",
    "brandId": "joeone",
    "town": "大朗镇",
    "place": "九牧王（大朗美景中路店）",
    "address": "美景中路 381 号 -4 铺",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "joeone-houjie",
    "brandId": "joeone",
    "town": "厚街镇",
    "place": "九牧王（厚街康乐南路店）",
    "address": "康乐南路 84 号 101 号",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "kboxing-houjie",
    "brandId": "kboxing",
    "town": "厚街镇",
    "place": "劲霸男装（厚街康乐南路店）",
    "address": "康乐南路（康乐西路与康乐南路交汇处南）",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "kboxing-qiaotou",
    "brandId": "kboxing",
    "town": "桥头镇",
    "place": "劲霸男装（桥头店）",
    "address": "宏达四街与桥光大道交汇处（松景酒店西侧）",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "kboxing-qingxi",
    "brandId": "kboxing",
    "town": "清溪镇",
    "place": "劲霸男装（清溪清凤路店）",
    "address": "商业街与香芒东路交汇处附近（清凤路）",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "seven-changan-yian",
    "brandId": "seven",
    "town": "长安镇",
    "place": "柒牌（怡安百货店）",
    "address": "长安镇怡安百货 4 楼专店",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "seven-zhangmutou",
    "brandId": "seven",
    "town": "樟木头镇",
    "place": "柒牌（天和 city 店）",
    "address": "永宁路 1 号天和 city F4 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "youngor-guomao",
    "brandId": "youngor",
    "venueId": "guomao-city",
    "town": "东城街道",
    "place": "雅戈尔（民盈·国贸中心店）",
    "address": "鸿福东路 1 号民盈·国贸中心",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "youngor-songshanlake",
    "brandId": "youngor",
    "venueId": "songshanlake-mixc",
    "town": "松山湖",
    "place": "雅戈尔（松山湖万象汇店）",
    "address": "新城路 11 号松山湖万象汇 4 层 L421A",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "romon-shidaicheng",
    "brandId": "romon",
    "venueId": "shidaicheng",
    "town": "南城街道",
    "place": "罗蒙（时代城广场店）",
    "address": "宏伟路 1 号彩怡百货（南城店）F2 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "romon-changan-rainbow",
    "brandId": "romon",
    "venueId": "changan-rainbow",
    "town": "长安镇",
    "place": "罗蒙（长安天虹商场店）",
    "address": "德政中路 218 号天虹商场（长安店）2 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "biemlofen-humen-rainbow",
    "brandId": "biemlofen",
    "venueId": "humen-rainbow",
    "town": "虎门镇",
    "place": "比音勒芬（虎门天虹商场店）",
    "address": "连升中路 38 号天虹商场（虎门店）F3",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "bosideng-changping",
    "brandId": "bosideng",
    "town": "常平镇",
    "place": "波司登（常平八号广场店）",
    "address": "常朗路 38 号东南侧（八号广场）",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "bosideng-dalang",
    "brandId": "bosideng",
    "town": "大朗镇",
    "place": "波司登（大朗美景中路店）",
    "address": "美景中路 285 号 102 室附近",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "cabbeen-changan-vanke",
    "brandId": "cabbeen",
    "venueId": "changan-vanke-mall",
    "town": "长安镇",
    "place": "卡宾（长安万科广场店）",
    "address": "长青南路 1 号长安万科广场 F2",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "cabbeen-humen-tasha",
    "brandId": "cabbeen",
    "town": "虎门镇",
    "place": "卡宾专卖店（虎门太沙路）",
    "address": "太沙路 159 号",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "semir-longwan",
    "brandId": "semir",
    "venueId": "longwan-outlet",
    "town": "万江街道",
    "place": "森马（龙湾奥特莱斯店）",
    "address": "万道路万江段 27 号龙湾奥特莱斯 B1 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "semir-qingxi",
    "brandId": "semir",
    "town": "清溪镇",
    "place": "森马（清溪店）",
    "address": "香芒东路 25 号",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "anta-houjie-wanda",
    "brandId": "anta",
    "venueId": "houjie-wanda",
    "town": "厚街镇",
    "place": "安踏（厚街万达广场店）",
    "address": "体育路 8 号厚街万达广场 2 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "anta-tangxia",
    "brandId": "anta",
    "town": "塘厦镇",
    "place": "安踏（塘厦店）",
    "address": "塘兴大道与塘龙中路交叉口西北 40 米",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "xtep-changping",
    "brandId": "xtep",
    "town": "常平镇",
    "place": "特步（常平万和百货店）",
    "address": "金美路与塘角一街交汇处（源兴小商品批发市场西南角）",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "xtep-fenggang",
    "brandId": "xtep",
    "town": "凤岗镇",
    "place": "特步（凤岗永盛大街店）",
    "address": "永盛大街嘉润楼南侧约 80 米",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "361-humen-bomei",
    "brandId": "361",
    "town": "虎门镇",
    "place": "361° 专卖店（虎门博美市场路）",
    "address": "博美市场路 3 号",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "361-changan-wanda",
    "brandId": "361",
    "venueId": "changan-wanda",
    "town": "长安镇",
    "place": "361°（长安万达广场店）",
    "address": "东门中路 1 号长安万达广场 2 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "nike-shidaicheng",
    "brandId": "nike",
    "venueId": "shidaicheng",
    "town": "南城街道",
    "place": "耐克（时代城广场店）",
    "address": "宏伟一路与宏伟二路交汇处时代城广场",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "nike-changan",
    "brandId": "nike",
    "town": "长安镇",
    "place": "耐克（莞长换季优惠店）",
    "address": "东门中路 1 号",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "adidas-wangnan",
    "brandId": "adidas",
    "venueId": "wangnan-outlet",
    "town": "南城街道",
    "place": "阿迪达斯（汇胜奥特莱斯精品优惠店）",
    "address": "莞太路南城段 115 号旺南奥特莱斯",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "adidas-dalang",
    "brandId": "adidas",
    "town": "大朗镇",
    "place": "阿迪达斯（大朗美景中路店）",
    "address": "美景中路与长盛南路交汇处附近",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "skechers-huiyicheng",
    "brandId": "skechers",
    "venueId": "huiyicheng",
    "town": "南城街道",
    "place": "斯凯奇（东莞汇一城店）",
    "address": "鸿福路 200 号汇一城",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "skechers-guomao",
    "brandId": "skechers",
    "venueId": "guomao-city",
    "town": "东城街道",
    "place": "斯凯奇（民盈·国贸中心店）",
    "address": "鸿福东路 1 号民盈·国贸中心",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "warrior-dongcheng-wanda",
    "brandId": "warrior",
    "venueId": "dongcheng-wanda",
    "town": "东城街道",
    "place": "回力 1927（东莞东城万达店）",
    "address": "东纵路 208 号东城万达广场 F2",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "descente-songshanlake",
    "brandId": "descente",
    "venueId": "songshanlake-mixc",
    "town": "松山湖",
    "place": "迪桑特（东莞松山湖万象汇店）",
    "address": "新城路 11 号松山湖万象汇 1 层 L103",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "descente-binhai",
    "brandId": "descente",
    "venueId": "wanxiang-binhai",
    "town": "滨海湾新区",
    "place": "迪桑特（滨海湾店）",
    "address": "东湾大道滨海湾段 19 号滨海广场 15 栋 245 铺附近",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "fila-binhai",
    "brandId": "fila",
    "venueId": "wanxiang-binhai",
    "town": "滨海湾新区",
    "place": "FILA（万象滨海购物村店）",
    "address": "东湾大道滨海湾段 19 号万象滨海购物村 15 栋 L225",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "fila-guomao",
    "brandId": "fila",
    "venueId": "guomao-city",
    "town": "东城街道",
    "place": "FILA（国贸城店）",
    "address": "鸿福东路 1 号国贸城 5 楼",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "ur-songshanlake",
    "brandId": "ur",
    "venueId": "songshanlake-mixc",
    "town": "松山湖",
    "place": "URBAN REVIVO（松山湖万象汇店）",
    "address": "新城路 11 号松山湖万象汇 1 层 L128",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "ur-binhai",
    "brandId": "ur",
    "venueId": "wanxiang-binhai",
    "town": "滨海湾新区",
    "place": "URBAN REVIVO（滨海湾店）",
    "address": "东湾大道滨海湾段 19 号滨海广场 15 栋 245 铺附近",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "zara-xinghecheng",
    "brandId": "zara",
    "venueId": "xinghecheng",
    "town": "东城街道",
    "place": "ZARA（星河城店）",
    "address": "商业街路与东升路交汇处星河城",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "gap-huiyicheng",
    "brandId": "gap",
    "venueId": "huiyicheng",
    "town": "南城街道",
    "place": "GAP（汇一城购物中心店）",
    "address": "鸿福路 200 号汇一城购物中心",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "muji-changping-xianglong",
    "brandId": "muji",
    "venueId": "xianglong-plaza",
    "town": "常平镇",
    "place": "MUJI 无印良品（常平翔龙广场店）",
    "address": "常平大道 88 号常平翔龙广场 1 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "casio-songshanlake-mixc",
    "brandId": "casio",
    "venueId": "songshanlake-mixc",
    "town": "松山湖",
    "place": "CASIO 卡西欧（松山湖万象汇店）",
    "address": "新城路 11 号松山湖万象汇 B1 层 KB106",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "casio-haiya-nancheng",
    "brandId": "casio",
    "town": "南城街道",
    "place": "CASIO（海雅百货店）",
    "address": "鸿福西路曼哈顿时代 83 号海雅百货 1 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "casio-changan-vanke",
    "brandId": "casio",
    "venueId": "changan-vanke-mall",
    "town": "长安镇",
    "place": "CASIO（长安万科广场店）",
    "address": "富民路长安万科广场",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "casio-shidaicheng",
    "brandId": "casio",
    "venueId": "shidaicheng",
    "town": "南城街道",
    "place": "CASIO（彩怡百货店）",
    "address": "宏伟路 1 号时代城广场 F1 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "tissot-zhangmutou",
    "brandId": "tissot",
    "town": "樟木头镇",
    "place": "天梭（东莞天一城百货店）",
    "address": "樟木头镇樟罗西城路 23 号天一城 1 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "tissot-wanjiang-tianhe",
    "brandId": "tissot",
    "town": "万江街道",
    "place": "天梭表 TISSOT（华南 MALL 天和百货店）",
    "address": "万江街道万道路万江段 24 号华南 MALL 天和百货 1 层钟表区",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "tissot-guomao",
    "brandId": "tissot",
    "venueId": "guomao-city",
    "town": "东城街道",
    "place": "天梭表 TISSOT（国贸中心店）",
    "address": "鸿福东路民盈国贸城 1 楼 L1011B-L1013A 铺",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "fiyta-dalingshan",
    "brandId": "fiyta",
    "town": "大岭山镇",
    "place": "飞亚达（大岭山天和店）",
    "address": "大岭山镇教育路天和百货 1 层飞亚达专柜",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "longines-haiya-dongcheng",
    "brandId": "longines",
    "town": "东城街道",
    "place": "LONGINES 浪琴（海雅百货东城店）",
    "address": "东城路 283 号世博广场 A 区海雅百货 1 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "longines-guomao",
    "brandId": "longines",
    "venueId": "guomao-city",
    "town": "东城街道",
    "place": "浪琴表（民盈国贸城店）",
    "address": "鸿福东路 1 号民盈国贸城 1 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "garmin-guomao",
    "brandId": "garmin",
    "venueId": "guomao-city",
    "town": "东城街道",
    "place": "GARMIN 佳明（民盈国贸店）",
    "address": "鸿福东路民盈·国贸城负一楼 B1-NDG-02",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "tudor-haiya-dongcheng",
    "brandId": "tudor",
    "town": "东城街道",
    "place": "TUDOR 帝舵（海雅百货东城店）",
    "address": "东城大道 283 号世博广场 A 区海雅百货东城店首层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "huawei-liaobu",
    "brandId": "huawei",
    "town": "寮步镇",
    "place": "华为体验店（寮步红荔路店）",
    "address": "寮步镇红荔路与碧园路交汇处北侧",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "aokang-dalang",
    "brandId": "aokang",
    "town": "大朗镇",
    "place": "奥康（美景中路店）",
    "address": "大朗美景中路 433 号",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "aokang-guancheng",
    "brandId": "aokang",
    "town": "莞城街道",
    "place": "奥康（市桥路店）",
    "address": "莞城市桥路 13 号 103 室",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "aokang-liaobu",
    "brandId": "aokang",
    "town": "寮步镇",
    "place": "奥康（大坣街店）",
    "address": "寮步镇教育路与大坣街交汇处西",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "senda-wanjiang",
    "brandId": "senda",
    "town": "万江街道",
    "place": "森达（华南 MALL 天和百货店）",
    "address": "万江街道万道路万江段 24 号华南 MALL 天和百货内",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "senda-changan",
    "brandId": "senda",
    "town": "长安镇",
    "place": "森达（怡安百货店）",
    "address": "长安镇长青南路 303 号怡安百货 F1 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "goldlion-shilong",
    "brandId": "goldlion",
    "town": "石龙镇",
    "place": "金利来专卖店（绿化中路店）",
    "address": "石龙镇绿化中路 4 号",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "goldlion-changping",
    "brandId": "goldlion",
    "town": "常平镇",
    "place": "金利来专卖店（常平中元街店）",
    "address": "常平镇中元街 1 号",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "goldlion-huangjiang",
    "brandId": "goldlion",
    "town": "黄江镇",
    "place": "金利来专卖店（黄江大道店）",
    "address": "黄江镇黄江大道 107 号",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "salomon-songshanlake-mixc",
    "brandId": "salomon",
    "venueId": "songshanlake-mixc",
    "town": "松山湖",
    "place": "SALOMON 萨洛蒙（松山湖万象汇店）",
    "address": "新城路 11 号松山湖万象汇 L1",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "salomon-huiyicheng",
    "brandId": "salomon",
    "venueId": "huiyicheng",
    "town": "南城街道",
    "place": "SALOMON 萨洛蒙（海德汇一城店）",
    "address": "鸿福路 200 号汇一城三区 1F-B1146",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "coach-haiya-dongcheng",
    "brandId": "coach",
    "town": "东城街道",
    "place": "蔻驰 COACH（海雅百货东城店）",
    "address": "世博广场 A 座海雅百货 1 层 1S03 号铺",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "coach-junshang",
    "brandId": "coach",
    "town": "东城街道",
    "place": "COACH 蔻驰（东莞君尚店）",
    "address": "东纵大道 95 号君尚百货",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "kailas-junshang",
    "brandId": "kailas",
    "town": "东城街道",
    "place": "凯乐石 KAILAS（君尚百货店）",
    "address": "东纵大道 95 号君尚百货 F5 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "kailas-guomao",
    "brandId": "kailas",
    "venueId": "guomao-city",
    "town": "东城街道",
    "place": "凯乐石 KAILAS（民盈国贸城店）",
    "address": "鸿福东路 1 号民盈国贸城 3 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "ecco-guomao",
    "brandId": "ecco",
    "venueId": "guomao-city",
    "town": "东城街道",
    "place": "ECCO 爱步（民盈·国贸城店）",
    "address": "民盈国贸城 1 层 2 号门 7 号直梯旁",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "ecco-wanxiang-binhai",
    "brandId": "ecco",
    "venueId": "wanxiang-binhai",
    "town": "滨海湾新区",
    "place": "ECCO 爱步（万象滨海购物村店）",
    "address": "滨海湾大道辅路 MIXC VILLAGE 万象滨海购物村",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "hotwind-guomao",
    "brandId": "hotwind",
    "venueId": "guomao-city",
    "town": "东城街道",
    "place": "热风 hotwind（民盈国贸中心店）",
    "address": "东莞大道民盈国贸中心 B1053-1054 号",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "hotwind-dongcheng-wanda",
    "brandId": "hotwind",
    "venueId": "dongcheng-wanda",
    "town": "东城街道",
    "place": "热风 hotwind（东城万达广场店）",
    "address": "东纵路东城段 208 号东城万达广场 2 层 2026",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "hotwind-huiyicheng",
    "brandId": "hotwind",
    "venueId": "huiyicheng",
    "town": "南城街道",
    "place": "热风 hotwind（汇一城店）",
    "address": "元美东路第一国际汇一城 2 期 2 层 B2255 号铺",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "columbia-junshang",
    "brandId": "columbia",
    "town": "东城街道",
    "place": "哥伦比亚 COLUMBIA（君尚百货店）",
    "address": "东纵大道 95 号君尚百货 F5",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "columbia-guomao",
    "brandId": "columbia",
    "venueId": "guomao-city",
    "town": "东城街道",
    "place": "Columbia（民盈·国贸中心店）",
    "address": "东莞大道民盈·国贸中心底商",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "decathlon-dalang",
    "brandId": "decathlon",
    "town": "大朗镇",
    "place": "迪卡侬（大朗天麟时代广场店）",
    "address": "美景东路 72 号天麟时代广场 8 号楼 1 层 001 室",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "decathlon-wanjiang",
    "brandId": "decathlon",
    "town": "万江街道",
    "place": "迪卡侬（万江店）",
    "address": "金鳌大道北 1 号麦德龙内左侧",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "lacoste-wanxiang-binhai",
    "brandId": "lacoste",
    "venueId": "wanxiang-binhai",
    "town": "滨海湾新区",
    "place": "LACOSTE（万象滨海购物村店）",
    "address": "滨海湾新区 MIXC VILLAGE 万象滨海购物村",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "lacoste-huiyicheng",
    "brandId": "lacoste",
    "venueId": "huiyicheng",
    "town": "南城街道",
    "place": "LACOSTE（汇一城店）",
    "address": "鸿福路 200 号汇一城",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "tommy-longwan-outlet",
    "brandId": "tommy",
    "venueId": "longwan-outlet",
    "town": "万江街道",
    "place": "TOMMY HILFIGER（龙湾奥特莱斯店）",
    "address": "万道路万江段 27 号龙湾奥特莱斯",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "tommy-songshanlake-mixc",
    "brandId": "tommy",
    "venueId": "songshanlake-mixc",
    "town": "松山湖",
    "place": "TOMMY HILFIGER（松山湖万象汇店）",
    "address": "新城路 11 号松山湖万象汇",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "tommy-dongcheng-wanda",
    "brandId": "tommy",
    "venueId": "dongcheng-wanda",
    "town": "东城街道",
    "place": "TOMMY HILFIGER（东城万达广场店）",
    "address": "东纵路东城段 208 号东城万达广场 1 层 1046",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "ck-humen-rainbow",
    "brandId": "ck",
    "venueId": "humen-rainbow",
    "town": "虎门镇",
    "place": "Calvin Klein（虎门天虹购物中心店）",
    "address": "虎门镇金洲社区地标广场虎门天虹购物中心",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "ck-longwan-outlet",
    "brandId": "ck",
    "venueId": "longwan-outlet",
    "town": "万江街道",
    "place": "Calvin Klein（龙湾奥特莱斯店）",
    "address": "万道路万江段 27 号龙湾奥特莱斯",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "ck-wanxiang-binhai",
    "brandId": "ck",
    "venueId": "wanxiang-binhai",
    "town": "滨海湾新区",
    "place": "Calvin Klein（万象滨海购物村店）",
    "address": "MIXC VILLAGE 万象滨海购物村",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "levis-houjie",
    "brandId": "levis",
    "town": "厚街镇",
    "place": "LEVI'S（厚街康乐路店）",
    "address": "厚街镇康乐西路与康乐南路交汇处附近",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "levis-humen-tianhe",
    "brandId": "levis",
    "town": "虎门镇",
    "place": "LEVI'S（虎门天河城店）",
    "address": "虎门镇长德路与太沙路交汇处虎门天河城",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "levis-wanxiang-binhai",
    "brandId": "levis",
    "venueId": "wanxiang-binhai",
    "town": "滨海湾新区",
    "place": "Levi's（万象滨海购物村店）",
    "address": "滨海湾新区万象滨海购物村 15 栋 L225 号铺",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "champion-songshanlake-mixc",
    "brandId": "champion",
    "venueId": "songshanlake-mixc",
    "town": "松山湖",
    "place": "CHAMPION（松山湖万象汇店）",
    "address": "新城路 11 号松山湖万象汇 L1",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "champion-huiyicheng",
    "brandId": "champion",
    "venueId": "huiyicheng",
    "town": "南城街道",
    "place": "CHAMPION（汇一城店）",
    "address": "鸿福路 200 号汇一城三区 1 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "clarks-junshang",
    "brandId": "clarks",
    "town": "东城街道",
    "place": "其乐 Clarks（君尚百货东莞店）",
    "address": "东纵大道 95 号君尚百货 F1 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "xiaomi-dalingshan",
    "brandId": "xiaomi",
    "town": "大岭山镇",
    "place": "小米之家（大岭山领尚百货专卖店）",
    "address": "大岭山镇玉屏路 11 号 1019 领尚购物广场",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "xiaomi-changan",
    "brandId": "xiaomi",
    "town": "长安镇",
    "place": "小米之家（长安怡安百货店）",
    "address": "长安镇长青南路 303 号地王广场怡安百货 1 楼 104 号",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "xiaomi-mayong",
    "brandId": "xiaomi",
    "town": "麻涌镇",
    "place": "小米之家（麻涌创客坊专卖店）",
    "address": "麻涌镇古梅路创客坊 181 号 112 室",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "honor-zhangmutou",
    "brandId": "honor",
    "town": "樟木头镇",
    "place": "荣耀授权专卖店（樟洋社区店）",
    "address": "樟木头镇樟洋社区金洋街 4 号 102",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "honor-huangjiang",
    "brandId": "honor",
    "town": "黄江镇",
    "place": "荣耀授权专卖店（黄江环城路店）",
    "address": "黄江镇环城路 63 号 1251 室",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "crocs-songshanlake-mixc",
    "brandId": "crocs",
    "venueId": "songshanlake-mixc",
    "town": "松山湖",
    "place": "CROCS（松山湖万象汇店）",
    "address": "松山湖科技四路 16 号",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "crocs-changan",
    "brandId": "crocs",
    "town": "长安镇",
    "place": "CROCS（长安德政中路店）",
    "address": "长安镇德政中路与锦绣路交汇处附近",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "newbalance-songshanlake-mixc",
    "brandId": "newbalance",
    "venueId": "songshanlake-mixc",
    "town": "松山湖",
    "place": "NEW BALANCE（松山湖万象汇店）",
    "address": "新城路 11 号松山湖万象汇 1 层 L141 室",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "newbalance-fenggang",
    "brandId": "newbalance",
    "town": "凤岗镇",
    "place": "New Balance（凤岗铜锣湾店）",
    "address": "凤岗镇金凤步行街与凤岗永盛北路交叉口西 100 米",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "underarmour-guomao",
    "brandId": "underarmour",
    "venueId": "guomao-city",
    "town": "东城街道",
    "place": "UNDER ARMOUR 安德玛（民盈国贸城店）",
    "address": "鸿福东路 1 号民盈国贸城 1 层 L1-043",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "peak-changan-zhongnan",
    "brandId": "peak",
    "town": "长安镇",
    "place": "匹克体育（中南服装步行街店）",
    "address": "长安镇上沙社区中南北路 52 号",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "peak-changan-xiaobian",
    "brandId": "peak",
    "town": "长安镇",
    "place": "匹克体育（霄边大街店）",
    "address": "长安镇霄边大道中联楼首层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "peak-songshanlake-mixc",
    "brandId": "peak",
    "venueId": "songshanlake-mixc",
    "town": "松山湖",
    "place": "匹克（松山湖万象汇店）",
    "address": "松山湖万象汇（总部三路与科技二路交汇处附近）",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "vans-humen-wanda",
    "brandId": "vans",
    "venueId": "humen-wanda",
    "town": "虎门镇",
    "place": "VANS（虎门万达广场店）",
    "address": "连升北路 388 号虎门万达广场 1F",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "mlb-changan-vanke",
    "brandId": "mlb",
    "venueId": "changan-vanke-mall",
    "town": "长安镇",
    "place": "MLB（长安万科中心店）",
    "address": "长安镇长青南路 1 号万科广场",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "mlb-songshanlake-mixc",
    "brandId": "mlb",
    "venueId": "songshanlake-mixc",
    "town": "松山湖",
    "place": "MLB（松山湖万象汇店）",
    "address": "松山湖万象汇 1 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "mlb-huiyicheng",
    "brandId": "mlb",
    "venueId": "huiyicheng",
    "town": "南城街道",
    "place": "MLB（汇一城店）",
    "address": "鸿福路 200 号海德汇一城三区 1 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "newera-guomao",
    "brandId": "newera",
    "venueId": "guomao-city",
    "town": "东城街道",
    "place": "NEW ERA（民盈·国贸中心店）",
    "address": "鸿福东路 1 号民盈国贸中心 L1037B",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "newera-xinghecheng",
    "brandId": "newera",
    "venueId": "xinghecheng",
    "town": "东城街道",
    "place": "NEW ERA（星河城店）",
    "address": "东城东路 229 号星河城购物中心 1 楼 1019 号",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "icicle-haiya-dongcheng",
    "brandId": "icicle",
    "town": "东城街道",
    "place": "ICICLE 之禾（东莞海雅店）",
    "address": "东城路 283 号世博广场 A 区海雅百货 2 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "icicle-junshang",
    "brandId": "icicle",
    "town": "东城街道",
    "place": "之禾（君尚百货店）",
    "address": "东纵大道 95 号君尚百货 F2",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "threegun-caiyi",
    "brandId": "threegun",
    "town": "南城街道",
    "place": "三枪（彩怡百货店）",
    "address": "宏伟路 1 号彩怡百货 B1 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "threegun-changan-rainbow",
    "brandId": "threegun",
    "venueId": "changan-rainbow",
    "town": "长安镇",
    "place": "三枪（长安天虹商场店）",
    "address": "长安镇德政中路天虹商场 F2 层",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "hengyuanxiang-qiaotou",
    "brandId": "hengyuanxiang",
    "town": "桥头镇",
    "place": "恒源祥（桥头宏达一街店）",
    "address": "桥头镇宏达一街与宏达步行街交汇处东南",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "hengyuanxiang-dongcheng",
    "brandId": "hengyuanxiang",
    "town": "东城街道",
    "place": "恒源祥（东城福康路店）",
    "address": "东城街道福康路与圃园西路交汇处西南",
    "sourceIds": [
      "map360"
    ]
  },
  {
    "id": "hengyuanxiang-qingxi",
    "brandId": "hengyuanxiang",
    "town": "清溪镇",
    "place": "恒源祥（清溪香芒西路店）",
    "address": "清溪镇香芒西路南二街与香芒西路交汇处附近",
    "sourceIds": [
      "map360"
    ]
  }
];

export const STORE_MAP: Record<string, Store> = Object.fromEntries(
  STORES.map((store) => [store.id, store]),
);
