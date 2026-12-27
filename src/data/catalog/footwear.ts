import type { ProductDraft } from "../types";
import { offers } from "./shared";

export const FOOTWEAR: ProductDraft[] = [
  {
    id: "sneakers",
    categoryId: "footwear",
    name: "运动鞋",
    en: "SNEAKERS",
    unit: "双",
    season: "all",
    blurb: "从帆布鞋到高端品牌运动鞋，价格跨度很大，功能与品牌溢价并存。",
    drivers: ["鞋面材质", "中底科技", "产地", "品牌联名"],
    tip: "通勤选经典复古跑鞋或小白鞋；真运动看中底科技与楦型。高端品牌运动鞋的溢价主要在品牌与设计，舒适度未必优于专业运动品牌。",
    offers: offers(
      [
        ["warrior", 99, 259, "经典帆布鞋 / 休闲鞋"],
        ["feiyue", 69, 199, "复古帆布鞋"],
        ["decathlon", 129, 399, "基础跑步 / 训练鞋"],
      ],
      [
        ["nike", 499, 1299, "Air Force 1 / Dunk / 跑鞋"],
        ["adidas", 499, 1299, "Samba / Ultraboost"],
        ["newbalance", 599, 1299, "574 / 2002R"],
      ],
      [
        ["commonprojects", 2500, 4200, "Original Achilles 小白鞋"],
        ["salomon", 1290, 2490, "XT-6 / 越野跑鞋"],
        ["axelarigato", 1500, 2600, "Marathon 复古跑鞋"],
      ]
    ),
  },
  {
    id: "skate-shoes",
    categoryId: "footwear",
    name: "板鞋",
    en: "SKATE SHOES",
    unit: "双",
    season: "all",
    blurb: "板鞋看鞋面材质（皮革 / 帆布）、鞋底耐磨与经典鞋型。",
    drivers: ["鞋面材质", "鞋底耐磨与缓震", "经典鞋型", "联名与配色"],
    tip: "小白鞋选头层皮面更好打理；常穿选经典款黑白配色，百搭且不易过时。板鞋鞋楦偏窄，脚宽建议大半码。",
    offers: offers(
      [
        ["warrior", 99, 259, "经典帆布板鞋"],
        ["feiyue", 69, 199, "复古帆布板鞋"],
        ["renben", 79, 199, "帆布板鞋"],
        ["decathlon", 129, 299, "基础运动板鞋"],
      ],
      [
        ["nike", 499, 1099, "Air Force 1 / Dunk"],
        ["adidas", 499, 1099, "Samba / Superstar"],
        ["vans", 399, 799, "Old Skool / Knu Skool"],
        ["converse", 399, 799, "Chuck 70 板鞋"],
      ],
      [
        ["commonprojects", 2500, 4200, "Original Achilles 小白鞋"],
        ["axelarigato", 1500, 2600, "Marathon 板鞋"],
        ["acne", 1900, 3400, "BBall 板鞋"],
      ]
    ),
  },
  {
    id: "canvas-shoes",
    categoryId: "footwear",
    name: "帆布鞋",
    en: "CANVAS SHOES",
    unit: "双",
    season: "ss",
    blurb: "帆布鞋从几十元到上千元，差别在帆布克重、硫化工艺与品牌联名。",
    drivers: ["帆布克重与纱支", "硫化 / 冷粘工艺", "鞋垫缓震", "品牌联名"],
    tip: "经典高帮或低帮选纯棉帆布 + 橡胶大底；新鞋磨脚可垫后跟贴。高价帆布鞋多为联名与设计溢价，日常穿百元档足够。",
    offers: offers(
      [
        ["warrior", 79, 199, "经典高帮帆布鞋"],
        ["feiyue", 69, 169, "少林魂帆布鞋"],
        ["renben", 59, 159, "低帮帆布鞋"],
        ["hotwind", 99, 229, "基础帆布鞋"],
      ],
      [
        ["converse", 399, 799, "Chuck Taylor 1970 高帮"],
        ["vans", 399, 749, "Authentic / Era 帆布鞋"],
        ["lacoste", 490, 990, "Marcel 帆布鞋"],
      ],
      [
        ["converseaddict", 1200, 2400, "Chuck Taylor Addict 高帮"],
        ["veja", 790, 1490, "V-10 / Campo 帆布鞋"],
        ["novesta", 690, 1290, "Star Master 帆布鞋"],
      ]
    ),
  },
  {
    id: "dress-shoes",
    categoryId: "footwear",
    name: "正装皮鞋",
    en: "DRESS SHOES",
    unit: "双",
    season: "all",
    blurb: "固特异沿条、皮料与产地（北安普顿 / 意大利 / 中国）是价格核心。",
    drivers: ["皮料（小牛皮）", "固特异沿条", "产地", "手工擦色"],
    tip: "看是否固特异或 Blake 缝制；正装选黑色牛津 / 德比，日常通勤选乐福更轻松。英国北安普顿产是 2,000–8,000 元档的性价比锚点。",
    offers: offers(
      [
        ["aokang", 329, 799, "德比 / 乐福通勤皮鞋"],
        ["hongqingting", 359, 899, "头层牛皮商务鞋"],
        ["yearcon", 329, 799, "系带正装皮鞋"],
      ],
      [
        ["ecco", 1299, 2499, "Biom / 商务休闲皮鞋"],
        ["clarks", 899, 1899, "商务休闲皮鞋"],
        ["goldlion", 899, 1999, "商务正装皮鞋"],
      ],
      [
        ["loake", 2200, 3800, "1880 系列固特异皮鞋"],
        ["crockettjones", 4500, 8000, "Benchgrade 手工皮鞋"],
        ["alden", 5000, 9000, "美式工装德比 / 乐福"],
      ]
    ),
  },
  {
    id: "loafers",
    categoryId: "footwear",
    name: "乐福鞋",
    en: "LOAFERS",
    unit: "双",
    season: "all",
    blurb: "一脚蹬乐福鞋，皮料、沿条工艺与楦型决定舒适与档次。",
    drivers: ["皮料（小牛皮 / 麂皮）", "沿条工艺", "楦型", "产地"],
    tip: "通勤选便士乐福或马衔扣款；小牛皮更正式，麂皮更休闲。高端档以上看是否固特异或 Blake 缝制，以及鞋楦是否贴合脚背。",
    offers: offers(
      [
        ["aokang", 299, 699, "牛皮便士乐福鞋"],
        ["hongqingting", 329, 799, "套脚商务乐福鞋"],
        ["yearcon", 299, 699, "休闲乐福鞋"],
      ],
      [
        ["ecco", 1099, 2299, "Vitrus / 商务乐福鞋"],
        ["clarks", 799, 1699, "经典便士乐福鞋"],
        ["goldlion", 799, 1699, "商务乐福鞋"],
      ],
      [
        ["loake", 2200, 3800, "Brighton / 便士乐福"],
        ["crockettjones", 4500, 8000, "Harvard / 乐福鞋"],
        ["alden", 5000, 9000, "Leisure Handsewn 乐福"],
      ]
    ),
  },
  {
    id: "boots",
    categoryId: "footwear",
    name: "工装靴",
    en: "WORK BOOTS",
    unit: "双",
    season: "aw",
    blurb: "工装靴看皮料、沿条工艺与鞋底（Vibram 等），耐穿可换底是核心价值。",
    drivers: ["皮料（头层牛皮 / 油蜡皮）", "沿条工艺", "鞋底（Vibram 等）", "产地"],
    tip: "工装靴看固特异沿条与可换底结构；经典大黄靴与 Red Wing 比潮流款更耐看，也更容易转售保值。",
    offers: offers(
      [
        ["camel", 399, 899, "工装 / 户外靴"],
        ["mulinsen", 299, 699, "头层牛皮工装靴"],
        ["hotwind", 399, 799, "复古工装靴"],
      ],
      [
        ["timberland", 1299, 2299, "经典 6 寸大黄靴"],
        ["carhartt", 899, 1799, "防水工装靴"],
        ["dickies", 599, 1299, "钢头工装靴"],
      ],
      [
        ["redwing", 2200, 3800, "Iron Ranger 工装靴"],
        ["trickers", 4500, 8000, "Bourton 乡村靴"],
        ["crockettjones", 5000, 9000, "Coniston 工装靴"],
      ]
    ),
  },
  {
    id: "chelsea-boots",
    categoryId: "footwear",
    name: "切尔西靴",
    en: "CHELSEA BOOTS",
    unit: "双",
    season: "aw",
    blurb: "切尔西靴看皮料（小牛皮 / 麂皮）、松紧带与楦型，通勤与休闲皆宜。",
    drivers: ["皮料（小牛皮 / 麂皮）", "松紧带与提耳", "沿条工艺", "楦型"],
    tip: "选弹性好、回弹快的侧松紧带；小牛皮更正式，麂皮更休闲。裤脚选九分或微收口，露出靴筒线条更利落。",
    offers: offers(
      [
        ["hotwind", 299, 699, "仿皮 / 牛皮切尔西靴"],
        ["aokang", 399, 899, "商务切尔西短靴"],
        ["yearcon", 399, 899, "套脚切尔西靴"],
        ["hla", 499, 999, "牛皮商务短靴"],
      ],
      [
        ["clarks", 999, 1899, "沙漠靴 / 切尔西靴"],
        ["ecco", 1299, 2499, "商务切尔西靴"],
        ["drmartens", 1299, 2199, "2976 切尔西靴"],
        ["goldlion", 899, 1899, "商务切尔西靴"],
      ],
      [
        ["loake", 2200, 3800, "Chelsea 切尔西靴"],
        ["crockettjones", 5000, 9000, "Chelsea 切尔西靴"],
        ["commonprojects", 2500, 4200, "Chelsea 切尔西靴"],
      ]
    ),
  },
  {
    id: "martin-boots",
    categoryId: "footwear",
    name: "马丁靴",
    en: "MARTIN BOOTS",
    unit: "双",
    season: "aw",
    blurb: "马丁靴以 Dr. Martens 为代表，皮料（光面 / 荔枝纹 / 麂皮）与鞋底决定价格。",
    drivers: ["皮料（光面 / 麂皮）", "鞋底与沿条", "孔数（8 孔 / 10 孔）", "产地"],
    tip: "第一双选 1460 八孔黑色光面皮，百搭耐穿；新靴偏硬，穿厚袜磨合。荔枝纹更软更舒适，麂皮需防水护理。",
    offers: offers(
      [
        ["camel", 299, 699, "复古马丁靴"],
        ["hotwind", 299, 699, "八孔马丁靴"],
        ["mulinsen", 299, 699, "牛皮马丁靴"],
      ],
      [
        ["drmartens", 1299, 2199, "1460 八孔马丁靴"],
        ["belle", 699, 1499, "牛皮马丁靴"],
        ["senda", 599, 1399, "复古马丁靴"],
      ],
      [
        ["trickers", 4500, 8000, "Bourton 工装靴"],
        ["crockettjones", 5000, 9000, "Coniston 靴"],
        ["redwing", 2200, 3800, "Iron Ranger 工装靴"],
      ]
    ),
  },
  {
    id: "hiking-shoes",
    categoryId: "footwear",
    name: "徒步鞋",
    en: "HIKING SHOES",
    unit: "双",
    season: "all",
    blurb: "中高帮徒步鞋，防水膜、大底与支撑结构决定专业度。",
    drivers: ["防水透气膜", "大底（Vibram 等）", "支撑与中底", "鞋面材质"],
    tip: "轻徒步选低帮或中帮、防水膜与抓地大底；重装再上高帮硬底。日常通勤不必追求专业重装款，重量与磨合成本更高。",
    offers: offers(
      [
        ["camel", 299, 699, "防泼水徒步鞋"],
        ["decathlon", 249, 599, "MH100 / 防水徒步鞋"],
        ["toread", 349, 799, "中帮徒步鞋"],
      ],
      [
        ["merrell", 699, 1490, "Moab 系列徒步鞋"],
        ["kailas", 799, 1690, "低帮 / 中帮徒步鞋"],
        ["columbia", 599, 1290, "Newton Ridge 徒步鞋"],
      ],
      [
        ["salomon", 1290, 2490, "Quest / X Ultra 徒步鞋"],
        ["mammut", 1500, 2900, "Ducan / 防水徒步鞋"],
        ["arcteryx", 2200, 4200, "Aerios 徒步鞋"],
      ]
    ),
  },
  {
    id: "snow-boots",
    categoryId: "footwear",
    name: "雪地靴",
    en: "SNOW BOOTS",
    unit: "双",
    season: "aw",
    blurb: "雪地靴看皮毛一体、防水与保暖内里，UGG 是价格锚点。",
    drivers: ["皮毛一体 / 羊毛内里", "防水与防滑大底", "筒高", "产地"],
    tip: "真皮毛一体保暖透气但怕水，仿毛款便宜但不耐穿；北方冰雪路面看防滑大底，南方通勤选短筒即可。",
    offers: offers(
      [
        ["camel", 299, 699, "加绒防滑雪地靴"],
        ["decathlon", 199, 499, "防水保暖雪地靴"],
        ["mulinsen", 299, 699, "加绒雪地靴"],
        ["hotwind", 299, 699, "短筒雪地靴"],
      ],
      [
        ["ugg", 990, 1990, "经典短筒雪地靴"],
        ["timberland", 1299, 2299, "防水雪地靴"],
        ["skechers", 499, 999, "加绒保暖雪地靴"],
        ["clarks", 799, 1699, "皮毛一体短靴"],
      ],
      [
        ["mephisto", 1500, 2900, "皮毛一体雪地靴"],
        ["mammut", 1500, 2900, "保暖雪地靴"],
        ["bogner", 2900, 5900, "雪地靴"],
      ]
    ),
  },
  {
    id: "sandals",
    categoryId: "footwear",
    name: "凉鞋",
    en: "SANDALS",
    unit: "双",
    season: "ss",
    blurb: "夏季凉鞋与凉拖，鞋床支撑、皮料与品牌设计决定价格。",
    drivers: ["鞋床材质（软木 / EVA）", "皮料", "鞋底抓地", "品牌设计"],
    tip: "日常通勤选软木鞋床或皮质凉拖；户外选速干织带与防滑大底。高端档凉鞋溢价在设计，建议试穿确认鞋床贴合度。",
    offers: offers(
      [
        ["hotwind", 99, 259, "基础凉拖 / 沙滩鞋"],
        ["decathlon", 79, 199, "速干运动凉鞋"],
        ["camel", 129, 299, "户外凉鞋"],
      ],
      [
        ["birkenstock", 499, 1190, "Arizona / Boston 凉拖"],
        ["ecco", 599, 1290, "皮质凉鞋"],
        ["teva", 399, 899, "Hurricane 运动凉鞋"],
      ],
      [
        ["suicoke", 1200, 2400, "机能凉鞋"],
        ["mephisto", 1500, 2900, "皮质凉鞋"],
        ["agsandals", 1400, 2800, "手工皮凉鞋"],
      ]
    ),
  },
  {
    id: "clogs",
    categoryId: "footwear",
    name: "洞洞鞋",
    en: "CLOGS",
    unit: "双",
    season: "ss",
    blurb: "洞洞鞋看发泡材质（Croslite / EVA）、鞋床支撑与联名设计。",
    drivers: ["发泡材质", "鞋床与足弓支撑", "透气孔设计", "联名与配色"],
    tip: "正品 Croslite 更轻、回弹好；通勤选纯色基础款，洞洞鞋配长袜已成潮流穿法。注意防滑，雨天瓷砖地面小心。",
    offers: offers(
      [
        ["decathlon", 79, 199, "EVA 轻便洞洞鞋"],
        ["warrior", 99, 229, "洞洞鞋"],
        ["peak", 129, 299, "态极洞洞鞋"],
        ["erke", 99, 229, "轻便洞洞鞋"],
      ],
      [
        ["crocs", 299, 699, "Classic Clog 经典洞洞鞋"],
        ["skechers", 299, 599, "Foamies 洞洞鞋"],
        ["puma", 299, 599, "洞洞鞋"],
      ],
      [
        ["suicoke", 1200, 2400, "Bower 机能洞洞鞋"],
        ["hoka", 590, 1190, "Ora Recovery 恢复鞋"],
        ["mephisto", 990, 1990, "皮质洞洞鞋"],
      ]
    ),
  },
  {
    id: "slippers",
    categoryId: "footwear",
    name: "拖鞋",
    en: "SLIPPERS",
    unit: "双",
    season: "all",
    blurb: "拖鞋看鞋床材质（EVA / 软木 / 皮毛）、防滑与品牌设计，居家外穿两相宜。",
    drivers: ["鞋床材质", "防滑大底", "是否可外穿", "品牌设计"],
    tip: "浴室选速干防滑 EVA，外穿选勃肯风格软木鞋床或运动恢复拖鞋；皮毛一体款冬天更暖但不可沾水。",
    offers: offers(
      [
        ["hotwind", 49, 129, "EVA 居家拖鞋"],
        ["decathlon", 39, 99, "速干防滑拖鞋"],
        ["warrior", 59, 149, "外穿休闲拖鞋"],
        ["peak", 79, 169, "态极拖鞋"],
      ],
      [
        ["nike", 199, 499, "Benassi / 运动拖鞋"],
        ["adidas", 199, 499, "Adilette 拖鞋"],
        ["teva", 299, 599, "速干户外拖鞋"],
        ["skechers", 199, 399, "记忆棉拖鞋"],
      ],
      [
        ["suicoke", 990, 1990, "机能凉拖"],
        ["mephisto", 990, 1990, "皮毛一体拖鞋"],
        ["agsandals", 1200, 2400, "手工皮拖鞋"],
        ["hoka", 590, 1190, "Ora Recovery 恢复拖鞋"],
      ]
    ),
  },
  {
    id: "rain-boots",
    categoryId: "footwear",
    name: "雨靴",
    en: "RAIN BOOTS",
    unit: "双",
    season: "mid",
    blurb: "雨靴看材质（天然橡胶 / PVC）、防水高度与防滑纹路，Hunter 是经典代表。",
    drivers: ["天然橡胶 / PVC", "筒高与防水", "防滑大底", "品牌"],
    tip: "通勤选短筒切尔西雨靴，好穿脱；户外与积水路段选中筒防滑款。天然橡胶更柔韧但较重，PVC 轻便但透气差。",
    offers: offers(
      [
        ["decathlon", 99, 249, "防滑雨靴"],
        ["camel", 149, 349, "中筒防滑雨靴"],
        ["hotwind", 129, 299, "短筒切尔西雨靴"],
      ],
      [
        ["timberland", 899, 1799, "防水雨靴"],
        ["crocs", 399, 799, "雨靴"],
        ["belle", 499, 1099, "切尔西雨靴"],
      ],
      [
        ["hunter", 990, 1990, "Original 短筒雨靴"],
        ["barbour", 990, 1990, "Wellies 防水雨靴"],
        ["mephisto", 990, 1990, "防水雨靴"],
      ]
    ),
  },
];
