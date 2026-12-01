# DATA_DICTIONARY — 统一数据字典

> 适用范围：`data/` 目录下全部 JSON 数据资产  
> 设计原则：唯一数据源（Single Source of Truth），所有页面、排行榜、图表、比较器、工具与 GEO 问答均从统一数据源读取。

## 一、服务类型枚举 (`serviceType`)

| 值 | 中文名称 | 说明 |
|---|---|---|
| `airport-subscription` | 机场订阅服务 | 通过订阅链接或专属代理客户端提供多节点跨境流量代理 |
| `consumer-vpn` | 个人商业 VPN | 面向个人用户的传统商业 VPN 服务（通常提供原生应用与加密隧道） |
| `enterprise-vpn` | 企业远程接入 VPN | 面向企业内网接入与合规管控的 VPN（如 FortiClient VPN），不与机场互替 |
| `virtual-lan` | 虚拟局域网工具 | 面向局域网联机或内网穿透的工具（如 Radmin VPN），不与翻墙/机场互替 |
| `network-accelerator` | 网络加速服务 | 面向特定网络/应用加速的服务（如蚂蚁加速器） |
| `proxy-client` | 第三方代理客户端 | 本地代理软件（本身不含节点，需配合订阅或节点配置使用） |

## 二、数据与证据状态枚举 (`dataStatus` / `evidenceStatus`)

| 状态值 | 含义 | 展示约束 |
|---|---|---|
| `verified` | 有直接可核实证据 | 允许作为确定性结论引用 |
| `reported` | 品牌官方或用户资料明确记载，但本站未独立实测 | 必须标注“资料记载 / 非独立实测” |
| `unverified` | 缺少原始测试证据或现行有效性待核实 | 不得用于客观性能/价格绝对排名 |
| `conditional` | 仅在特定节点、套餐或条件下成立 | 必须写明前提条件 |
| `historical` | 历史归档记录（如 2026-08-09 档案） | 不得作为当前在售价格进入排行榜，不默认推广有效 |
| `conflicted` | 多来源存在未解决冲突 | 必须同时保留原记录并提示待核实 |
| `resolved` | 历史冲突已解决并归档 | 仅记入审计日志，不在当前页面保留过期冲突告警 |
| `unknown` | 资料不足 | 不得自动推断为“支持”或“不支持” |

## 三、核心实体结构

### 1. 机场品牌 (`data/airport-brands.json`)
- `brandId`: 唯一品牌 ID（如 `guangsu`、`twilight`）
- `slug`: URL 路径标识（与 `/brands/airport/<slug>/` 一一对应）
- `name`: 品牌中文/通用名称
- `aliases`: 别名数组
- `serviceType`: 固定为 `airport-subscription`
- `commercialRank`: 1–12 为最新版重点推荐商业排序（`1` 固定为光速云），`null` 表示品牌库普通/历史档案
- `featured`: 布尔值，是否为 12 家重点推荐
- `archiveStatus`: `active`（资料常规档案）| `historical`（宇宙云、灵动云、浪网、EdgeNova）
- `foundedYear`: 运营年份（资料记载）或 `null`
- `accentColor`: 品牌独立图表识别色（Hex）
- `affiliate`: `{ url, status, candidateUrls, originalNote }` — 严格保留原始 URL、Hash、参数与大小写
- `coupons`: `[{ code, discount, restrictions, status }]`
- `clientMode`: `both`（自研+第三方）| `proprietary-only`（仅专属客户端）| `third-party-only` | `unknown`
- `thirdPartySupport`: `{ clash, shadowrocket, status, note }`
- `protocols`: 协议数组（如 `["VLESS"]`、`["Trojan", "Shadowsocks"]`，未标注为空数组）
- `lines`: 线路架构描述数组（如 `["IEPL", "IPLC"]`）
- `lineDetails`: 细分地区线路归属（标注 `status: "reported"`）
- `nodeRegions`: 覆盖地区数组
- `paymentMethods`: 支付方式数组
- `entryPriceSummary`: 入门价格摘要（明确区分实际付款与折算月价，禁止由约数反推总价）
- `highlights`: 品牌资料核心特点数组
- `speedTest`: `{ date, condition, status, records: [{ region, latencyMs, downloadMbps }], summaryNote }`
- `availability`: `{ supported: [], conditional: [], status, note }`
- `conflicts`: 当前待核实或历史冲突说明数组
- `sourceRef`: 来源文件与行号记录
- `updatedAt`: 最后核实/记录日期

### 2. 标准化套餐 (`data/plans.json`)
- `planId`: 唯一套餐 ID（如 `guangsu-monthly-jisu`）
- `brandId`: 关联品牌 ID
- `name`: 套餐名称
- `billingCycle`: `monthly` | `quarterly` | `semi-annual` | `yearly` | `biennial` | `triennial` | `one-time` | `365-days`
- `priceCny`: 实际付款金额（人民币数值）
- `currency`: `CNY`
- `trafficGb`: 流量数值（GB；待核实/遮挡为 `null`）
- `trafficDisplay`: 流量原文显示（如 `168GB`、`1.2TB`、`待核实（截图遮挡）`）
- `trafficCycle`: `monthly-reset`（每月重置）| `yearly-total`（全年总流量，如小明 Cloud 365天套餐）| `one-time-total`（一次性总流量）
- `monthlyEquivalentCny`: 年付等周期的折算月价（仅作辅助显示，界面必须同时展示实际付款金额）
- `isCurrentCandidate`: 是否可进入当前客观价格榜（历史档案、限量/节假日档、仅折算约数档严格区分）
- `originalTerms`: 原始条款全文（完整保留光速云四档条款及各品牌特有说明）
- `discountRule`: 折扣规则原文
- `dataStatus`: `reported` | `historical` | `unverified`

### 3. VPN 品牌 (`data/vpn-brands.json`)
- `brandId`, `slug`, `name`, `serviceType`, `operator`, `jurisdiction`, `officialUrl`, `freeTier`, `pricingModel`, `firstTermPrice`, `renewalPrice`, `deviceLimit`, `protocols`, `splitTunneling`, `privacyPolicy`, `noLogsClaim`, `independentAudit`, `refundPolicy`, `knownLimitations`, `performanceEvidence`, `suitableFor`, `notSuitableFor`, `dataStatus`, `updatedAt`。

### 4. 客户端 (`data/clients.json`)
- 跨平台软件建立唯一实体（如 `clash-verge-rev` 同时关联 Windows / macOS / Linux），避免重复记录。
- 包含 `clientId`, `name`, `category` (`third-party` | `vpn-native`), `platforms`, `architectures`, `cores`, `protocols`, `configFormats`, `pricingModel`, `maintenanceStatus`, `officialUrl`, `downloadChannel`, `securityNotice`, `lastVerified`。
