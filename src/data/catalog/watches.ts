import type { ProductDraft } from "../types";
import { offers } from "./shared";

export const WATCHES: ProductDraft[] = [
  {
    id: "everyday-watch",
    categoryId: "watches",
    name: "通勤腕表",
    en: "EVERYDAY WATCH",
    unit: "块",
    season: "all",
    blurb: "日常通勤腕表，从石英、电子到入门机械，机芯与品牌决定价格。",
    drivers: ["机芯（石英 / 机械）", "表壳材质", "防水深度", "品牌"],
    tip: "通勤选 38–40mm、蓝宝石镜面与 50m 以上防水；石英省心，机械更有把玩感但需保养。入门档卡西欧、天美时已足够耐用。",
    offers: offers(
      [
        ["casio", 290, 990, "Edifice / 复古电子表"],
        ["timex", 390, 1190, "Weekender / 通勤石英表"],
        ["swatch", 490, 1090, "Irony 金属石英表"],
        ["rossini", 390, 990, "商务石英表"],
      ],
      [
        ["seiko", 1500, 3900, "Seiko 5 / Presage 机械表"],
        ["citizen", 1500, 3900, "光动能通勤表"],
        ["tissot", 2100, 4900, "力洛克 / 经典机械表"],
        ["seagull", 1990, 4900, "国民系列机械表"],
      ],
      [
        ["longines", 9000, 18000, "名匠 / 优雅系列"],
        ["nomos", 16000, 30000, "Tangente / Club"],
        ["tudor", 25000, 42000, "1926 / Royal"],
        ["oris", 12000, 22000, "Artelier 正装表"],
      ]
    ),
  },
  {
    id: "dress-watch",
    categoryId: "watches",
    name: "正装表",
    en: "DRESS WATCH",
    unit: "块",
    season: "all",
    blurb: "正装表讲究纤薄、简洁与优雅，小三针、超薄机芯与贵金属材质决定价格。",
    drivers: ["机芯（手动 / 自动）", "表壳厚度与直径", "表盘工艺", "贵金属 / 钢"],
    tip: "正装表选 36–39mm、厚度 <10mm 的款式，能塞进衬衫袖口；皮表带比钢带更正式。第一块选大三针或小三针即可。",
    offers: offers(
      [
        ["rossini", 490, 1290, "超薄石英正装表"],
        ["timex", 490, 1290, "简约超薄石英表"],
        ["swatch", 590, 1290, "Skin 超薄石英表"],
      ],
      [
        ["seagull", 1990, 4900, "超薄机械正装表"],
        ["fiyta", 1500, 3900, "经典正装机械表"],
        ["tissot", 2100, 4900, "力洛克 / 卡森正装表"],
        ["mido", 4900, 9900, "贝伦赛丽正装表"],
      ],
      [
        ["longines", 9000, 18000, "名匠 / 瑰丽正装表"],
        ["nomos", 16000, 30000, "Tangente / Orion"],
        ["oris", 12000, 22000, "Artelier 正装表"],
        ["tudor", 22000, 38000, "1926 正装表"],
      ]
    ),
  },
  {
    id: "dive-watch",
    categoryId: "watches",
    name: "潜水表",
    en: "DIVE WATCH",
    unit: "块",
    season: "all",
    blurb: "潜水表看防水深度、旋转表圈与夜光，专业机芯与品牌溢价明显。",
    drivers: ["防水深度（200m+）", "表圈与夜光", "机芯", "品牌"],
    tip: "日常通勤 200m 防水足够；看陶瓷表圈、蓝宝石镜面与夜光涂层。高端档的保值率与售后网络也值得纳入考虑。",
    offers: offers(
      [
        ["casio", 590, 1490, "Duro 潜水风格表"],
        ["timex", 690, 1590, "Expedition / 潜水风格"],
        ["swatch", 690, 1490, "Scuba 潜水风格石英表"],
      ],
      [
        ["seiko", 2900, 6900, "Prospex 潜水表"],
        ["citizen", 2500, 5900, "Promaster 潜水表"],
        ["tissot", 3900, 6900, "Seastar 1000"],
      ],
      [
        ["longines", 11000, 19000, "HydroConquest 潜水表"],
        ["tudor", 30000, 48000, "Black Bay 潜水表"],
        ["oris", 12000, 22000, "Aquis 潜水表"],
        ["tagheuer", 15000, 29000, "Aquaracer 潜水表"],
      ]
    ),
  },
  {
    id: "chronograph",
    categoryId: "watches",
    name: "计时码表",
    en: "CHRONOGRAPH",
    unit: "块",
    season: "all",
    blurb: "计时码表结构复杂，机芯类型（石英 / 自动 / 手动）决定价格跨度。",
    drivers: ["机芯（自动 / 手动 / 石英）", "表盘布局", "表壳材质", "品牌"],
    tip: "入门选石英计时更省心；机械计时看机芯与打磨。表盘直径 40–42mm 适合多数手腕，购买前确认计时按钮手感。",
    offers: offers(
      [
        ["casio", 590, 1690, "Edifice 计时码表"],
        ["timex", 790, 1890, "Waterbury / 计时石英表"],
        ["swatch", 890, 1890, "Irony Chrono 计时表"],
      ],
      [
        ["seiko", 2500, 5500, "Prospex / 计时码表"],
        ["citizen", 2500, 5900, "Attesa / 计时码表"],
        ["hamilton", 5500, 10900, "Khaki 计时码表"],
        ["seagull", 2990, 6900, "计时码表"],
      ],
      [
        ["longines", 14000, 26000, "Conquest / 计时码表"],
        ["tudor", 35000, 52000, "Black Bay Chrono"],
        ["oris", 14000, 26000, "Divers / 计时码表"],
        ["tagheuer", 18000, 36000, "Carrera 计时码表"],
      ]
    ),
  },
  {
    id: "pilot-watch",
    categoryId: "watches",
    name: "飞行员表",
    en: "PILOT WATCH",
    unit: "块",
    season: "all",
    blurb: "飞行员表看大表盘、夜光与防磁，IWC 与百年灵是标杆，汉米尔顿是性价比之选。",
    drivers: ["机芯", "表盘与夜光", "防磁与抗冲击", "品牌"],
    tip: "日常选 40–42mm、简洁大三针的飞行员表；表带选做旧皮带更有味道。真飞行需求看防磁与 UTC 双时区。",
    offers: offers(
      [
        ["timex", 590, 1490, "Expedition 飞行员风格表"],
        ["casio", 590, 1690, "Edifice 飞行员风格表"],
        ["swatch", 690, 1490, "飞行员风格石英表"],
      ],
      [
        ["seagull", 1990, 4900, "飞行员机械表"],
        ["seiko", 2500, 5500, "Prospex 飞行员表"],
        ["citizen", 2500, 5900, "Promaster 飞行员表"],
        ["hamilton", 5500, 10900, "Khaki Pilot 飞行员表"],
      ],
      [
        ["oris", 14000, 26000, "Big Crown 飞行员表"],
        ["longines", 11000, 19000, "Avigation 飞行员表"],
        ["tagheuer", 15000, 29000, "Autavia 飞行员表"],
      ]
    ),
  },
  {
    id: "smartwatch",
    categoryId: "watches",
    name: "智能手表",
    en: "SMARTWATCH",
    unit: "块",
    season: "all",
    blurb: "智能手表看芯片、健康监测、续航与生态，价格从百元到数万元。",
    drivers: ["芯片与屏幕", "健康与运动监测", "续航", "系统生态"],
    tip: "手机同品牌生态体验最好；运动选双频 GPS 与长续航，商务选钛金属与蓝宝石款。数码产品更新快，按需买新不追高。",
    offers: offers(
      [
        ["xiaomi", 199, 899, "Redmi Watch / 小米手环"],
        ["amazfit", 299, 899, "Amazfit 运动智能手表"],
        ["honor", 299, 899, "荣耀手表 X 系列"],
      ],
      [
        ["huawei", 899, 2499, "HUAWEI WATCH GT 系列"],
        ["samsung", 1299, 2799, "Galaxy Watch 系列"],
        ["coros", 1499, 2999, "PACE 系列运动手表"],
      ],
      [
        ["apple", 1999, 6499, "Apple Watch Series / Ultra"],
        ["garmin", 2980, 6980, "Forerunner / Venu 系列"],
        ["suunto", 1990, 4990, "Race / Vertical 户外手表"],
      ]
    ),
  },
  {
    id: "digital-watch",
    categoryId: "watches",
    name: "电子表",
    en: "DIGITAL WATCH",
    unit: "块",
    season: "all",
    blurb: "电子表 / 数显表，从卡西欧小方块到高端数显，功能、材质与联名决定价格。",
    drivers: ["机芯与功能（太阳能 / 蓝牙）", "表壳材质（树脂 / 钢 / 钛）", "防水与防震", "联名与配色"],
    tip: "日常选 50m 防水与太阳能款，省心耐用；G-SHOCK 小方块与复古数显最百搭。高价联名款溢价高，量力而行。",
    offers: offers(
      [
        ["casio", 149, 599, "F-91W / 小方块电子表"],
        ["timex", 199, 599, "复古数显电子表"],
        ["decathlon", 99, 299, "运动电子表"],
      ],
      [
        ["citizen", 890, 2290, "复古电子 / 混合智能表"],
        ["seiko", 990, 2490, "复古数显 / 电子表"],
        ["fossil", 590, 1290, "复古数显 / 混合智能表"],
      ],
      [
        ["gshock", 990, 3990, "G-SHOCK 5600 / GA 系列"],
        ["garmin", 1980, 4980, "Instinct 户外数显表"],
        ["suunto", 1990, 4990, "Core / 户外数显表"],
      ]
    ),
  },
  {
    id: "sports-watch",
    categoryId: "watches",
    name: "户外运动表",
    en: "SPORTS WATCH",
    unit: "块",
    season: "all",
    blurb: "户外运动表看 GPS 定位、续航、防水与海拔气压计，佳明与颂拓是专业代表。",
    drivers: ["GPS 与双频定位", "续航与太阳能", "防水与军规认证", "海拔 / 气压计"],
    tip: "跑步选轻量 GPS 表，越野与登山选长续航带地图的款式。日常通勤不必买专业旗舰，功能过剩反而重。",
    offers: offers(
      [
        ["casio", 199, 699, "G-Shock 运动电子表"],
        ["timex", 299, 899, "Ironman 铁人三项运动表"],
        ["decathlon", 149, 499, "Kal 系列跑步手表"],
      ],
      [
        ["coros", 999, 2499, "PACE 系列跑步表"],
        ["huawei", 899, 2499, "HUAWEI WATCH GT Runner"],
        ["samsung", 1299, 2799, "Galaxy Watch 运动款"],
      ],
      [
        ["garmin", 2980, 7980, "Forerunner / Fenix 系列"],
        ["suunto", 2490, 5990, "Race / Vertical 户外表"],
        ["apple", 3999, 6499, "Apple Watch Ultra"],
      ]
    ),
  },
];
