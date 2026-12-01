# QA_REPORT — 最终构建与验收报告

> 验收日期：2026-12-01  
> 站点域名：`https://jichangvpn.my`（机场VPN · Dual Connect Intelligence）  
> 构建环境：Node.js `v24.19.0` / npm `11.17.0` / VitePress `1.6.4` / Pagefind `1.6.0 (Extended)`

## 一、交付规模统计（实际构建统计）

| 指标 | 实际数量 | 验证方式 |
|---|---:|---|
| 静态 HTML 页面总数（含 `404.html`） | **87** | `npm run validate:dist` |
| `sitemap.xml` 收录规范 URL 数 | **86** | `npm run validate:dist` |
| Pagefind 中文全文索引页面 / 词数 | **86 页 / 8,139 词** | `pagefind --site .vitepress/dist --force-language zh` |
| 机场品牌实体 (`data/airport-brands.json`) | **32**（12重点 + 16品牌库 + 4历史档案） | `npm run validate:data` |
| 标准化套餐记录 (`data/plans.json`) | **219**（已去重，含光速云完整 7 档及原始条款） | `npm run validate:data` |
| VPN / 网络工具实体 (`data/vpn-brands.json`) | **8**（严格区分个人VPN、企业VPN、虚拟局域网、加速器） | `npm run validate:data` |
| 第三方代理客户端唯一实体 (`data/clients.json`) | **24**（覆盖 Windows/Android/iOS/macOS/Linux/OpenWrt） | `npm run validate:data` |
| 交互式消费决策与对比工具 | **10 项**（Compare Studio + 品牌筛选库 + 8大决策工具箱） | 源码构建与静态渲染验证 |
| 断链检查结果 | **0 条失效内部链接** | VitePress 死链检测 + `validate-dist.mjs` |

## 二、逐项验收检查表

| 验收项目 | 状态 | 说明 |
|---|---|---|
| 项目能够正常生产构建 | **通过** | `npm run build` 退出码 `0`（总耗时约 6s） |
| 原创 Site DNA 与双体系首页布局 | **通过** | Dual Connect Studio 简白对比工作台 + 12 模块首页 |
| 32 家机场品牌完整导入且无重复 ID | **通过** | `validate-data.mjs` 校验通过 |
| 12 家重点商业顺序完全一致 | **通过** | 1.光速云 … 12.二猫云；无忧链接与 Firefly 移出首页重点位并保留于品牌库 |
| 光速云七档套餐与原始条款完整 | **通过** | 年付 ¥99（折合 ¥8.25/月）、月付 ¥25/168GB、永久 ¥147/247GB 等 7 档及 4 档原文条款全部保留 |
| 光速云原始推广链接与属性 | **通过** | `https://sahude.gsyvipaff.com/#/?code=keqgvT5Y` 与 `rel="nofollow sponsored noopener"` 均在构建 HTML 中验证存在 |
| 历史测速冲突归档 | **通过** | 光速云与小明 Cloud 早期测速重复已更新为最新版并归档为 `resolved` |
| 候选链接与历史档案隔离 | **通过** | Firefly、云界线双候选推广链接不自动启用跳转；宇宙云、灵动云、浪网、EdgeNova 不进入当前在售价格榜 |
| 小明 Cloud 365 天全年总流量口径 | **通过** | 标注 `yearly-total` 并在排行榜与详情页高亮“全年总流量，非每月重置” |
| Pagefind 中文全文搜索索引 | **通过** | 已生成 `.vitepress/dist/pagefind/`，支持中英文、分类筛选与 `Ctrl+K` 快捷键 |
| Sitemap、Robots 与 HTML 网站地图 | **通过** | `robots.txt`、`sitemap.xml`、`/sitemap/index.html` 全部存在且域名一致 |
| Apache 静态部署配置 | **通过** | `public/.htaccess` 已构建输出至 `.vitepress/dist/.htaccess`（HTTPS/非www/404/缓存/压缩） |

## 三、构建过程中发现并修复的问题

1. **内部治理文档暴露风险与死链修复**：首次运行 `vitepress build` 时，根目录下 `README.md` 等内部治理文档被默认纳入构建并触发 `./QA_REPORT` 死链检测。已在 `.vitepress/config.ts` 中配置 `srcExclude`，将内部审计文档与 `seo/**` 从公开 HTML、Sitemap 和 Pagefind 索引中彻底排除；随后全量构建与校验一次性通过。

## 四、未执行项与待核实资料（如实披露）

1. **未执行外部在线探测**：本次验收未对 32 家机场推广链接、优惠码及国际 VPN 官网实时汇率进行在线 HTTP 探测；相关字段已按规范标记为 `unverified` 或“按官网当期结账页为准”。
2. **未执行真实无头浏览器视觉截图与 Lighthouse 跑分**：本次已完成完整静态构建、HTML 结构与链接校验，未虚构 Lighthouse 分数；部署至测试或生产服务器后建议使用 Chrome DevTools / Lighthouse 实测。
3. **待用户确认事项**：
   - `Firefly`（候选 A / 候选 B）与 `云界线`（候选 A / 候选 B）的最终生效推广链接确认。
   - 如需启用 IndexNow，请配置公开验证密钥文件并运行 `npm run indexnow`。
