# 衣价志 · 男装价格参考

按「品类 × 档次 × 城市 × 季度 × 活动」查看男装参考价格的交互式网页应用。以 Next.js（App Router）+ shadcn/ui 构建，数据为基于公开零售信息整理的参考估算，并叠加每季度从公开渠道抓取的在售价格样本（最近一次：2026-Q4，苏宁易购，593 条在售样本，由 Cloudflare Worker 定时抓取写入 D1），不是实时报价。

## 功能

- **价格阶梯**：9 大类（外套 / 上装 / 裤装 / 鞋履 / 配饰 / 内衣家居 / 正装 / 腕表 / 运动户外）、96 个细分品类 × 4 个档次（入门优选 / 大众中端 / 高端品质 / 奢侈殿堂），共 1258 条品牌报价。每档给出参考价格带、中位价、代表品牌与相邻档次倍数，支持对数刻度图表与表格两种视图。
- **季度与活动折扣**：4 个季度（Q1 冬春 / Q2 春夏 / Q3 夏秋 / Q4 秋冬）× 6 种活动情景（日常价 / 季末清仓 / 618 大促 / 双11 / 双12 / 年货节）。
  - 到手参考价 = 全国基准价 × 城市系数 × 季节系数 × 活动系数
  - 季节系数按商品季节类型（秋冬款 / 春夏款 / 春秋款 / 四季款）给出；活动系数按档次给出，再按品类折扣敏感度修正（腕表、正装等折扣浅，外套、上装等折扣深）。
  - 查价区展示「情景系数矩阵」、到手价带、常规价与活动降幅，图表/表格与数据说明中的系数表同步高亮当前所选季度与活动。
- **品类图鉴**：96 个品类各配一张商品示意图（`public/products/<id>.jpg`），按 9 大类分组；点击任意品类即选中并滚动到查价区。图片来自公开网络检索，仅作示例，版权归原作者/品牌所有。
- **城市系数**：10 座样本城市（东莞、广州、深圳、香港、上海、北京、杭州、成都、武汉、长沙）× 4 档系数矩阵。默认展示东莞；点击任意城市或色块，全页参考价随之调整。城市系数按各档次 10 城均值 = 1.00 归一。
- **季度抓取样本**：每个品类显示最近一次季度抓取的公开在售样本（关键词、在售条数、到手价区间、中位价、抓取日期），作为参考品牌区间之外的真实市场对照。
- **数据与来源**：价格口径、档次划分、城市系数、季度与活动系数表、季度抓取快照面板；8 类样本数据源（品牌官网、天猫 / 京东旗舰店、唯品会 / 奥莱、得物、线下门店、海外官网与汇率、公开财报与行业报告、季度公开抓取样本）；224 个国内外参考品牌库（附官网或旗舰店链接）；以及常见问题。
- 桌面端与移动端自适应；移动端使用无需横向滚动的紧凑图表，城市矩阵在 360px 以上宽度可完整显示四档。

## 运行

```bash
npm install
npm run dev             # http://localhost:3000
npm run build           # 生产构建
npm run start           # 启动生产服务
npm run build:static    # 静态导出到 out/（用于 Cloudflare Workers Static Assets）
npm run lint            # ESLint
npm run validate:data   # 校验品牌、品类、报价、图片、快照、系数与全部情景组合
npm run crawl           # 抓取一轮公开在售样本，写入 src/data/snapshots/<label>.json
```

## 在线地址

| 用途 | 地址 | 部署方式 |
| --- | --- | --- |
| 网站页面 | https://yijia.vexex.vip | Cloudflare Workers Static Assets（`wrangler.site.jsonc`） |
| 季度抓取 API | https://yijia-crawler.vexex.vip | Cloudflare Worker + D1（`worker/wrangler.jsonc`） |

网站是纯静态页面，重新部署只需在项目根目录执行：

```bash
npm run build:static
npx wrangler deploy --config wrangler.site.jsonc
```

`build:static` 通过 `NEXT_OUTPUT=export` 让 `next.config.ts` 切换为 `output: "export"` 并关闭 Cache Components / Partial Prefetching（静态导出不支持这两项）；`npm run dev` 与 `npm run build` 不受影响。站点只有静态资源，不占用 Workers 的 CPU 与子请求额度。

`npm run crawl` 可选参数（写在 `--` 之后）：

```bash
npm run crawl -- --limit 20 --city 025 --concurrency 4
npm run crawl -- --only down-jacket,hoodie --label 2026-Q4
```

- `--limit`：每个关键词最多取的 SKU 数（默认 20）
- `--city`：苏宁城市代码（默认 `025` 南京）
- `--concurrency`：并发关键词数（默认 4）
- `--only`：只抓指定品类 id（逗号分隔）
- `--label`：快照标签（默认当前季度，如 `2026-Q4`）

## 季度抓取：Cloudflare Workers + D1

定时任务部署在 Cloudflare Workers，数据存 D1；本地 CLI 与 Worker 共用同一份抓取逻辑 `worker/crawl-core.ts`。

### 当前部署

| 项目 | 值 |
| --- | --- |
| Worker | `yijia-crawler`，https://yijia-crawler.vexex.vip （自定义域名，`vexex.vip` 区域下自动建的 DNS 记录与证书） |
| D1 数据库 | `yijia-prices`（区域 WNAM，ID 见 `worker/wrangler.jsonc`，已建 4 张表） |
| 套餐 | Cloudflare Free（未购买 Workers Paid） |
| Cron | `0 2 1-10 1,4,7,10 *` |
| 变量 | `CRAWL_BATCH=12`、`CRAWL_CONCURRENCY=6`、`SUNING_CITY=025`、`SUNING_LIMIT=20` |
| 最近一轮 | 2026-12-27 01:48（北京时间），8 次 `POST /api/crawl` 抓完全部 96 个关键词：593 条在售样本、133 条命中参考品牌、0 个品类为空；`src/data/snapshots/2026-Q4.json` 即由 `/api/snapshots/latest` 导出 |

> `workers.dev` 域名在中国大陆被 DNS 污染、无法直连，所以绑定了自定义域名后部署时默认关闭了 workers.dev（只保留 `yijia-crawler.vexex.vip`）。如需同时保留 workers.dev，在 `wrangler.jsonc` 里加 `"workers_dev": true`。注意这个域名是抓取用的 API，不是网站页面：根路径返回 `{"error":"not found"}`，只有 `/health` 和 `/api/*` 有响应。

### 修改后重新部署

```bash
cd worker
npx wrangler deploy
# 可选：为手动触发接口设置令牌
npx wrangler secret put CRAWL_TOKEN
```

从零部署到新账号时：`npx wrangler d1 create yijia-prices` → 把返回的 `database_id` 填进 `wrangler.jsonc` → `npx wrangler d1 execute yijia-prices --remote --file=schema.sql` → `npx wrangler deploy`。

### 免费版额度与分批策略

Cloudflare 免费版限制：Workers 每次调用 **10 ms CPU、50 个子请求**，每天 10 万次请求，账户 5 个 cron 触发器；D1 每天 500 万行读、10 万行写，5 GB 存储。

- **子请求**：每个关键词 2 次抓取（搜索页 + 价格接口），`CRAWL_BATCH=12` → 每次 24 次，即使全部重试一次也只有 48 次 ≤ 50。实际一轮 8 次调用共 168 次子请求（部分关键词搜索页没有商品卡片，只发生 1 次抓取）。
- **CPU**：本地 Node 实测纯 JS 处理约 2 ms/批（解析搜索页 0.8 ms、解析价格 0.8 ms、品牌匹配 0.5 ms）；Cloudflare 分析面板里每次 12 关键词调用的 `cpuTime` 为 25–50 ms（含 D1 调用与运行时开销），8 次调用全部 `status=success`、0 错误。如果后续季度发现 CPU 超限，把 `CRAWL_BATCH` 降到 6（每次 12 个子请求）并把 cron 日期扩到 `1-20` 即可。
- **墙钟时间**：`CRAWL_CONCURRENCY=3` 时首批耗时 103 s（接近边缘 100 s 超时）；改成 `6` 后每批 7–14 s。并发只影响等待时间，不增加 CPU 和子请求数。
- **定时**：每季度首月 1–10 日每天 02:00 UTC（北京时间 10:00）各触发一次，共 10 次。游标存在 `crawl_state`（`cursor:2026-Q4` 这样的键），每次前进 12 个关键词，8 次覆盖全部 96 个品类；之后两次触发检测到游标已到末尾直接跳过，不产生新运行记录。
- **D1 用量**（2026-Q4 实际）：写 2,445 行、读 14,817 行、库大小 406 KB；快照 JSON 约 23 KB，远低于单行 1 MB 上限。
- **手动触发**：`POST /api/crawl` 默认按 `CRAWL_BATCH` 抓下一批并推进游标；传 `{"batch": 12, "offset": 0}` 可指定范围补抓，不会改动定时游标。
- **付费版**：把 `CRAWL_BATCH` 改为 `96`，cron 改回 `0 2 1 1,4,7,10 *`，一次跑完全部品类。

### D1 表结构（`worker/schema.sql`）

| 表 | 用途 |
| --- | --- |
| `crawl_runs` | 每次抓取运行：季度、起止时间、状态、关键词进度、样本数、命中数 |
| `price_samples` | 原始样本：品类 id、平台、SKU、标题、命中品牌与档次、到手价、划线价、链接、抓取时间 |
| `snapshots` | 每季度快照 JSON（结构同 `src/data/snapshots/2026-Q4.json`） |
| `crawl_state` | 游标（按季度记录下一次从第几个关键词开始） |

### HTTP API

| 方法与路径 | 说明 |
| --- | --- |
| `GET /health` | 健康检查 |
| `GET /api/snapshots/latest` | 最新季度快照（完整 JSON，可保存后替换 `src/data/snapshots/2026-Q4.json` 让站点读取线上快照） |
| `GET /api/runs?limit=10` | 最近的抓取运行记录 |
| `GET /api/samples?product=down-jacket&limit=20` | 某品类的最近原始样本 |
| `POST /api/crawl` | 手动触发；不传 Body 时按 `CRAWL_BATCH` 抓下一批并推进游标，传 `{"batch": 12, "offset": 0}` 可指定范围且不改游标；设置了 `CRAWL_TOKEN` 时需带 `Authorization: Bearer <token>` |

### 抓取口径与局限

- 数据源为苏宁易购公开搜索页与价格接口（`search.suning.com` + `ds.suning.com`），只统计有货且能取到价格的商品；价格优先取「到手价」，没有时取「易购价」。
- 品牌命中：商品标题包含参考品牌库中的中文名或英文名（≥3 字符）即归入对应档次；未命中品牌也计入总体区间与中位数。
- 只抓取公开页面，不含登录、领券或会员价；苏宁以外的渠道（京东、得物、唯品会等）目前有反爬或需要浏览器渲染，未接入。
- 样本以国产与大众品牌为主，国际高端与奢侈品牌覆盖有限，仅作为参考品牌区间的真实市场对照，不替代区间估算。
- 在售库存随时变化，个别关键词某次抓取可能为 0 条（本地 CLI 早先一轮里 `t-shirt` 曾为 0 条；Worker 这一轮 96 个关键词都有样本）。

## 目录结构

```
public/
  products/            96 张品类示意图（<productId>.jpg）
src/
  app/                 layout / page / globals.css（主题令牌与字体）
  components/
    price-atlas.tsx    客户端状态编排（当前品类、城市、季度与活动情景）
    hero.tsx           首屏与即时查价卡
    price-explorer.tsx 价格阶梯：筛选、情景切换、档次卡片、季度抓取样本行、价差速读
    range-chart.tsx    对数刻度价格带图表（宽屏完整版 + 窄屏紧凑版）与表格
    product-gallery.tsx 品类图鉴（96 品类图片网格）
    city-section.tsx   城市系数热力矩阵与城市画像
    sources-section.tsx 数据口径、季节/活动系数表、季度抓取快照、样本数据源、品牌库、FAQ
    site-header.tsx / site-footer.tsx / section-heading.tsx / selectors.tsx / category-icon.tsx
    ui/                shadcn/ui 组件
  data/
    types.ts           类型定义
    tiers.ts           四档定义（名称、文案、有序色阶）
    seasons.ts         季度、季节系数、活动、档次折扣系数与品类敏感度
    catalog/           9 大类、96 个细分品类与 1258 条品牌报价（按大类分文件）
    brands.ts          224 个参考品牌
    cities.ts          10 座城市及四档城市系数
    sources.ts         8 类样本数据源与口径说明
    snapshots/         季度抓取快照 JSON（2026-Q4.json）与读取/格式化工具
  lib/
    pricing.ts         价格计算（含情景系数）、格式化、对数坐标、热力色阶
scripts/
  validate-data.ts     数据一致性校验脚本
  crawl-prices.ts      本地季度抓取脚本（写入 src/data/snapshots/）
  build-static.mjs     静态导出脚本（NEXT_OUTPUT=export 后调用 next build）
wrangler.site.jsonc    网站静态资源 Worker 配置（yijia.vexex.vip）
worker/
  index.ts             Cloudflare Worker 入口（fetch API + scheduled 定时任务）
  crawl-core.ts        抓取与聚合核心（搜索页解析、价格接口、品牌匹配、统计）
  keywords.ts          96 个品类对应的搜索关键词
  schema.sql           D1 表结构
  wrangler.jsonc       Worker 配置（cron、D1 绑定、环境变量）
```

## 价格模型

- 每个「细分品类 × 档次」收录 3–4 个代表品牌的全国参考价区间。
- 档次全国基准价格带 = 各品牌报价区间的最小值与最大值；档次中位价 = 各品牌区间中点的中位数（偶数个取中间两个的平均）。
- 城市参考价（常规价）= 全国基准价 × 该城市该档次系数，并按价位四舍五入（≥10000 取 500，≥1000 取 50，≥100 取 10）。
- 到手参考价 = 常规价 × 季节系数 × 活动系数（活动系数已按品类敏感度修正），同样按上述规则取整。
- 季节系数（应季常规价为 1.00×，低于 1 表示反季或季末更便宜）：

  | 季节类型 | Q1 冬春 | Q2 春夏 | Q3 夏秋 | Q4 秋冬 |
  | --- | --- | --- | --- | --- |
  | 秋冬款 AW | 0.92 | 0.78 | 0.72 | 1.00 |
  | 春夏款 SS | 0.80 | 1.00 | 0.95 | 0.78 |
  | 春秋款 MID | 0.96 | 0.90 | 1.00 | 0.94 |
  | 四季款 ALL | 1.00 | 1.00 | 1.00 | 1.00 |

- 活动系数（典型到手折扣 × 档次，未计品类敏感度；实际系数 = 1 − (1 − 表中系数) × 品类敏感度）：

  | 活动 | 入门 | 中端 | 高端 | 奢侈 |
  | --- | --- | --- | --- | --- |
  | 日常价 | 1.00 | 1.00 | 1.00 | 1.00 |
  | 季末清仓 | 0.60 | 0.68 | 0.78 | 0.92 |
  | 618 大促 | 0.72 | 0.80 | 0.88 | 0.98 |
  | 双11 | 0.68 | 0.76 | 0.85 | 0.96 |
  | 双12 | 0.72 | 0.80 | 0.88 | 0.97 |
  | 年货节 | 0.75 | 0.82 | 0.90 | 0.98 |

- 品类折扣敏感度：外套 / 上装 / 裤装 / 内衣家居 1.0，鞋履 0.9，运动户外 0.9，配饰 0.8，正装 0.75，腕表 0.45。
- 默认情景：Q4 秋冬 + 双12。
- 东莞系数：入门 0.91×、中端 0.92×、高端 0.94×、奢侈 0.97×。

## 数据声明

价格区间、城市系数、季节与活动系数均为参考估算，用于比较不同档次、城市、季度与活动之间的相对价格水平，不代表任何品牌的官方定价或实时报价。季度抓取样本为抓取时刻的公开在售价格，库存与价格随时变化。商品示意图来自公开网络检索，仅作示例用途，版权归原作者或品牌所有。实际价格以品牌官网、旗舰店与线下门店为准。
