# 衣价志 · 东莞男装价格参考

只适配东莞、只写男装。站点的核心是 **96 个男装细分品类的品类搜索 + 三档到手参考价**；价格数据源只取 **在东莞有已核实门店的品牌**，同时保留东莞本地品牌、商圈市场、商场、门店等真实信息。

## 1）核心：品类搜索 + 三档到手参考价

- **9 大类 / 96 个男装细分品类**：外套、上装、裤装、鞋履、配饰、内衣家居、正装、腕表、运动户外。
- **到手参考价公式**：`到手参考价 = 近 3 个月公开零售参考价 × 东莞城市系数`
  - 近 3 个月公开零售参考价：按品牌公开零售区间整理（更新至 2026.12，非实时报价）。
  - 东莞城市系数：入门 `0.91` / 中端 `0.92` / 高端 `0.94`。
  - **不计季度（应季 / 反季）系数，也不叠加 618 / 双11 / 双12 / 年货节 / 季末清仓等活动折扣。**
- **参考数据源只取东莞有店品牌**：查价报价只保留在东莞有已核实门店的品牌（含本地品牌），共 67 个东莞真实品牌，产生 413 条报价。
  - 档位覆盖：入门 94/96、中端 91/96、高端 30/96；25 个品类三档齐全，71 个品类部分档位暂无样本。
  - 没有东莞门店的品牌只保留为原始品牌资料，**不会出现在任何报价里**。
  - 某档在东莞暂无在售样本时，页面如实显示「暂无参考」，不用外地品牌或编造价格凑三档。
- **品类检索**：搜索「羽绒服」「衬衫」「运动鞋」「西装」等，第一条结果即该品类，点击跳到查价模块并选中；品类图鉴 96 张卡片同样可点击查价。

## 2）东莞真实信息

- **东莞本地男装品牌（4）**：以纯 YISHION、松鹰 PINE&EAGLE、依米奴 EMINU、新虎威 NEWHUWEI（男鞋）。
- **在莞有门店的男装品牌（63）**：优衣库、海澜之家、JACK&JONES、GXG、利郎、七匹狼、九牧王、劲霸、柒牌、雅戈尔、罗蒙、比音勒芬、波司登、卡宾、森马、安踏、特步、361°、耐克、阿迪达斯、斯凯奇、回力、迪桑特、FILA、UR、ZARA、GAP、MUJI、卡西欧、天梭、飞亚达、浪琴、佳明、帝舵、华为、奥康、森达、金利来、萨洛蒙、COACH、凯乐石、ECCO、热风、Columbia、迪卡侬、LACOSTE、Tommy Hilfiger、Calvin Klein、Levi's、Champion、Clarks、小米、荣耀、Crocs、New Balance、Under Armour、匹克、Vans、MLB、New Era、ICICLE 之禾、三枪、恒源祥等。
- **商圈 / 市场 / 商场（19）**：虎门富民时装城、虎门黄河时装城、大朗毛织贸易中心；民盈·国贸城、松山湖万象汇、东城 / 长安 / 虎门 / 厚街万达、龙湾奥莱、汇一城、星河城、时代城广场、常平翔龙天地、长安万科广场、滨海湾万象购物村、旺南奥莱、虎门 / 长安天虹等。
- **门店记录（132 条）**：逐品牌在 360 地图核实的东莞门店 POI；含本地品牌以纯 1 条，门店清单展示其余 131 条 / 63 个在莞有门店品牌，覆盖 21 个镇街与园区。
- **来源（10 类）**：品牌官网、中服网、公开品牌资料、360 百科、东莞市政府网、360 地图 POI、OpenStreetMap 等。

> 价格整理至 2026.12；门店为地图可检索记录，不代表实时营业状态；实际成交以门店吊牌和品牌官方渠道为准。
>
> 关于小红书 / 微博 / 微信公众号等社交渠道：这些渠道有个人分享的到手价与商场活动，但普遍需要登录、限制自动访问，且单次叠券价波动大、口径不一；本次未将其作为 96 个品类三档报价的统一依据，页面 FAQ 也如实说明了这一点。

## 已移除 / 放弃的功能

- **AI 图片搜索（V2EX AI / coder-ds4）**：V2EX 拦截 Cloudflare Workers 出口且无浏览器 CORS，已彻底移除代码、Token 与线上接口。
- **季度与活动系数**：Q1–Q4 季节系数、618 / 双11 / 双12 / 年货节 / 季末清仓活动系数均已移除，不再参与价格计算。
- **苏宁季度抓取 Worker / D1 快照**：已移除。

## 目录

```
src/
  app/                  layout.tsx · page.tsx · globals.css
  components/
    hero.tsx            首屏：品类下拉 + 东莞近 3 个月三档到手参考价
    search-section.tsx  统一搜索（96 品类 + 67 东莞品牌 + 19 场所 + 132 门店 + 21 镇街）
    price-explorer.tsx  品类查价：分类 / 品类 / 东莞系数 / 报价明细
    range-chart.tsx     三档价格带对比图与表格
    product-gallery.tsx 96 品类图鉴
    local-brands-section.tsx · venues-section.tsx · stores-section.tsx
    tiers-section.tsx · sources-section.tsx · site-header.tsx · site-footer.tsx
    price-atlas.tsx     页面状态编排
  data/
    brands.ts           192 个品牌成员：67 个东莞真实品牌进入报价，其余仅作资料
    catalog/*.ts        96 品类 × 三档；只保留东莞有店品牌的报价，缺样本档位为空数组
    seasons.ts          仅保留品类季节标签（不参与计算）
    tiers.ts / cities.ts / types.ts
    venues.ts · stores.ts · towns.ts · sources.ts
  lib/
    pricing.ts          到手参考价 = 近 3 个月公开零售参考价 × 东莞城市系数
    search.ts           关键词搜索索引
public/products/        96 张品类示意图
scripts/validate-data.ts
```

## 开发与校验

```bash
npm install
npm run dev            # 本地开发
npm run validate:data  # 校验报价品牌必须为东莞有店/本地品牌、门店/场所/来源关系
npm run lint
npx tsc --noEmit
npm run build          # Node 服务端构建
npm run build:static   # 静态导出到 out/
```

## 部署

纯静态资源部署到 Cloudflare Workers Static Assets（`yijia.vexex.vip`）：

```bash
npm run build:static
npx wrangler deploy --config wrangler.site.jsonc
```
