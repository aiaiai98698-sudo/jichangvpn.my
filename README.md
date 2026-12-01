<div align="center">

<img src="./public/images/avatar.webp" alt="机场VPN · Dual Connect Intelligence" width="88" height="88" style="border-radius: 50%;" />

# 机场VPN · Dual Connect Intelligence

**比较每一种连接，选择更适合自己的网络服务。**

[![Website](https://img.shields.io/badge/Website-jichangvpn.my-172C46?style=for-the-badge)](https://jichangvpn.my)
[![VitePress](https://img.shields.io/badge/VitePress-1.6-3975B9?style=for-the-badge&logo=vitepress&logoColor=white)](https://vitepress.dev/)
[![Vue 3](https://img.shields.io/badge/Vue-3.5-397C75?style=for-the-badge&logo=vue.js&logoColor=white)](https://vuejs.org/)
[![Pagefind](https://img.shields.io/badge/Search-Pagefind%20ZH-059669?style=for-the-badge)](https://pagefind.app/)
[![Pages](https://img.shields.io/badge/Static%20Pages-102%20HTML-172C46?style=for-the-badge)](#核心数据规模)

</div>

---

## 项目简介

**机场VPN（Dual Connect Intelligence）** 是面向中文用户的**机场订阅服务与传统商业 VPN 双体系比较研究中心、结构化品牌数据库、网络实验室与消费决策平台**，正式域名为 [https://jichangvpn.my](https://jichangvpn.my)。

不同于传统的单边推荐博客或默认文档模板，本项目坚持**唯一数据源（Single Source of Truth）**、**商业展示顺序与客观数据排序分离**、以及**严格六级证据状态标注（`verified` / `reported` / `unverified` / `conditional` / `historical` / `conflicted`）**。

---

## 核心特性与数据规模

| 模块 | 当前规模 | 说明 |
|---|---|---|
| **静态页面规模** | **102 页 HTML** | 首页 + 10 大一级专题 + 35 个二级专题 + 12 篇三级长尾实战 + 32 家机场品牌页 + 5 篇深度横向对比 |
| **机场品牌数据库** | **32 家品牌** | 12 家重点商业推荐（第一主推：光速云）+ 16 家常规品牌库 + 4 家历史扩展档案隔离管理 |
| **标准化套餐库** | **219 档套餐** | 完整记录实际付款、折算月价、每月重置 / 全年总流量 / 一次性不限时与原始条款 |
| **VPN 与工具研究** | **8 类实体** | 严格区分个人商业 VPN（Proton VPN、NordVPN）、免费 P2P/广告警示、虚拟局域网（Radmin）与企业接入（FortiClient） |
| **第三方客户端库** | **24 款去重实体** | 覆盖 Windows、macOS、Android、iOS、Linux、OpenWrt 六大平台及 32 品牌兼容矩阵 |
| **交互式决策工具** | **10 项交互模块** | Compare Studio 双体系对比台 + 品牌检索器 + 8 大消费决策工具（纯前端本地运行，零隐私采集） |
| **Dark Network Observatory** | **4 类实验室报告** | Performance Monitoring / Service Availability Matrix / Network Path Observatory / Infrastructure Snapshot |
| **SEO / GEO 基础设施** | **0 异常通过** | 101 条规范 Sitemap URL、自引用 Canonical、按页类型 JSON-LD、Pagefind 正文精准中文索引（18,884 词）、Apache `.htaccess` |

---

## 项目目录结构

```text
jichangvpn.my/
├── .vitepress/
│   ├── config.ts                  # 全站导航、侧边栏、Sitemap、JSON-LD 与 Pagefind 正文标记
│   └── theme/
│       ├── Layout.vue             # 面包屑、Pagefind 搜索、透明度声明与移动端吸底决策栏
│       ├── styles/design-tokens.css
│       └── components/            # HomeWorkbench / CompareStudio / BrandDirectory /
│                                  # PricingLeaderboard / DecisionToolbox / NetworkLabReport /
│                                  # ClientMatrix / PagefindSearch / AffiliateCta / MobileDecisionBar
├── data/                          # 统一结构化 JSON 数据底座 + keywords/ 长尾词库
├── public/                        # robots.txt / .htaccess / favicon.svg / avatar.webp / og-cover.png / 实测素材
├── airport/  vpn/  compare/       # 机场推荐、VPN研究、Compare Studio 与品牌横向对比
├── brands/   pricing/  clients/   # 32家机场品牌档案、价格排行榜、6大平台客户端百科
├── scenarios/  lab/  help/        # AI与流媒体场景、Dark Network Observatory、教程/排障/风险
├── articles/                      # 12篇三级长尾实战文章集群
├── scripts/                       # 数据导入、品牌页生成、SEO/断链自动化验收与 IndexNow 脚本
├── seo/  reports/                 # SEO 关键词规划与一/二/三级审计验收报告（已通过 srcExclude 排除公开构建）
└── index.md                       # Dual Connect Studio 双体系首页
```

---

## 快速开始

### 环境要求

- **Node.js** `>= 20`（当前验证环境：`v24.19.0`）
- **npm** `>= 10`

### 安装与运行

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务器
npm run dev

# 3. 执行完整生产构建（数据校验 → VitePress 构建 → Pagefind 中文索引 → 产物与 0 断链校验）
npm run build

# 4. 本地预览生产构建
npm run preview
```

### 常用维护命令

```bash
# 从源数据重建统一 JSON 数据库与 SEO 映射
npm run data:build

# 生成非手工精写的品牌档案页（自动保护 7 家手工精写旗舰评测）
npm run content:generate

# 运行上线前 101 页全量 SEO 体检（Title / Description / H1 / Canonical / Robots / Schema / Sitemap）
node scripts/validation/seo-prelaunch-audit.mjs
```

---

## 搜索引擎验证与部署

- **Apache 静态部署**：直接将 `.vitepress/dist/` 内全部文件（含隐藏文件 `.htaccess`）上传至站点根目录，详细步骤见 [DEPLOYMENT.md](./DEPLOYMENT.md)。
- **站长平台验证码注入（可选）**：构建前按需设置以下环境变量即可在静态 HTML `<head>` 中原样输出对应 `<meta>` 标签：
  - `SEO_GOOGLE_VERIFY`（Google Search Console）
  - `SEO_BING_VERIFY`（Bing Webmaster Tools）
  - `SEO_SHENMA_VERIFY`（神马站长平台）
  - `SEO_BAIDU_VERIFY`（百度搜索资源平台）

---

## 核心治理与审计文档

- [SITE_DNA.md](./SITE_DNA.md) — 站点定位与 Dual Connect Studio 视觉设计系统
- [SOURCE_INVENTORY.md](./SOURCE_INVENTORY.md) — 原始资料来源清单
- [DATA_DICTIONARY.md](./DATA_DICTIONARY.md) — 统一数据字典与六级证据状态规范
- [BRAND_DATA_CONFLICTS.md](./BRAND_DATA_CONFLICTS.md) — 品牌数据冲突与核实追踪表
- [QA_REPORT.md](./QA_REPORT.md) — 构建与最终验收报告

---

## 商业披露与联系

- 本站为第三方信息整理与对比研究平台，部分外链为商业推广链接（统一标注 `rel="nofollow sponsored noopener"` 并披露佣金关系），客观数据排序不受商业权重干预。
- **Telegram**：[@XXFF555333](https://t.me/XXFF555333)
