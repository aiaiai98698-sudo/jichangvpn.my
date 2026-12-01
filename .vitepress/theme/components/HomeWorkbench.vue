<script setup lang="ts">
import { computed } from 'vue'
import airportBrands from '../../../data/airport-brands.json'
import vpnBrands from '../../../data/vpn-brands.json'
import geoFacts from '../../../data/geo-facts.json'
import PricingLeaderboard from './PricingLeaderboard.vue'
import DecisionToolbox from './DecisionToolbox.vue'
import NetworkLabReport from './NetworkLabReport.vue'
import AffiliateCta from './AffiliateCta.vue'

const guangsu = computed(() => airportBrands.find((b) => b.slug === 'guangsu')!)
const featured12 = computed(() =>
  airportBrands
    .filter((b) => b.featured)
    .sort((a, b) => (a.commercialRank ?? 99) - (b.commercialRank ?? 99))
)

const COMPARISON_ROWS = [
  ['服务交付方式', '按流量或周期提供多地区代理节点订阅/客户端', '以系统级加密隧道与官方原生应用为主'],
  ['软件与客户端', '支持自研客户端及 Clash、Shadowrocket、v2rayN 等开源生态', '主要使用品牌官方专属应用，不支持导入第三方机场订阅'],
  ['底层协议', '常见 VLESS、Trojan、Shadowsocks、Hysteria 2', '常见 WireGuard、OpenVPN、IKEv2 及混淆衍生协议'],
  ['流量与计费', '按月付/年付/一次性流量分级，入门年付常见 ¥79–¥137', '多为 USD/EUR 不限流量订阅，首期优惠与续费原价落差大'],
  ['分流控制', '支持按域名、IP、GeoSite 精细分流，国内外互不干扰', '部分平台支持应用级 Split Tunneling，规则粒度较粗'],
  ['隐私与审计', '侧重传输加密与跨境连接体验，普遍缺少第三方公开安全审计', '头部国际品牌（如 Proton/Nord）公开管辖条款与独立审计摘要'],
  ['主要风险', '品牌存续、节点负载、现行价格与第三方订阅政策变动', '跨境直连可用性波动、自动续费高价、免费 P2P 隐私风险']
]

const SCENARIOS = [
  { title: '新手一键上手', desc: '优先对比提供全平台自研客户端的方案，免去手动配置 YAML 规则。', link: '/scenarios/#beginner' },
  { title: '学生与低预算', desc: '核算 12 个月真实扣款与每 GB 成本，警惕仅展示折算月价的误导。', link: '/scenarios/#budget' },
  { title: 'AI 办公工具', desc: 'ChatGPT / Claude / Gemini 地区限制与节点 IP 质量核实要点。', link: '/scenarios/#ai' },
  { title: '流媒体解锁', desc: 'Netflix / Disney+ / YouTube / TikTok 资料支持与实际波动边界。', link: '/scenarios/#streaming' },
  { title: '多设备与软路由', desc: '不限设备数套餐配合 OpenClash / Nikki / PassWall2 全屋分流。', link: '/clients/openwrt/' },
  { title: '低频备用网络', desc: '一次性不限时流量包核算与“不限时≠永久运营”风控指南。', link: '/pricing/one-time/' }
]
</script>

<template>
  <div class="dci-home">
    <!-- Module 1: Dual Hero -->
    <section class="dci-hero dci-animate">
      <div class="dci-hero-head">
        <span class="dci-badge dci-badge--primary">DUAL CONNECT INTELLIGENCE · 双体系网络服务决策中心</span>
        <h1>机场VPN：机场推荐、VPN评测与网络服务选择中心</h1>
        <p class="dci-hero-sub">
          机场还是VPN？比较每一种连接，选择更适合自己的网络服务。本站收录 <strong>32 家机场品牌档案</strong>、<strong>219 档标准化套餐</strong>、<strong>8 类 VPN/网络工具实体</strong>与 <strong>24 款六大系统客户端</strong>，坚持真实数据来源与透明证据分级。
        </p>
      </div>

      <div class="dci-dual-split">
        <div class="dci-split-card airport">
          <div class="split-k">SYSTEM A · 机场订阅服务</div>
          <h2>按流量与专线优化的跨境代理体系</h2>
          <ul>
            <li><strong>计费灵活：</strong>月付 / 年付 / 一次性不限时，清晰核算每 GB 成本</li>
            <li><strong>生态开放：</strong>兼容 Clash Verge Rev、Shadowrocket、FlClash 或自研客户端</li>
            <li><strong>适用场景：</strong>精细分流、AI 办公、多设备、跨境低延迟需求</li>
          </ul>
          <div class="split-actions">
            <a href="/airport/" class="dci-btn dci-btn--airport">探索机场推荐 →</a>
            <a href="/brands/airport/" class="dci-btn dci-btn--ghost">浏览 32 家品牌库</a>
          </div>
        </div>

        <div class="dci-split-card vpn">
          <div class="split-k">SYSTEM B · 传统商业 VPN</div>
          <h2>侧重隐私管辖与原生加密隧道的 VPN 体系</h2>
          <ul>
            <li><strong>产品独立：</strong>严格区分个人 VPN、企业接入（FortiClient）与虚拟局域网（Radmin）</li>
            <li><strong>透明核算：</strong>同步对比首期活动价与次年高额续费总成本</li>
            <li><strong>适用场景：</strong>瑞士/海外隐私管辖、公共 Wi-Fi 加密、官方免费档研究</li>
          </ul>
          <div class="split-actions">
            <a href="/vpn/" class="dci-btn dci-btn--vpn">探索 VPN 推荐 →</a>
            <a href="/compare/airport-vs-vpn/" class="dci-btn dci-btn--ghost">机场与VPN核心区别</a>
          </div>
        </div>
      </div>

      <div class="dci-hero-quickbar">
        <a href="/compare/">⚖️ 打开 Compare Studio 横向对比</a>
        <a href="#workbench">🧭 开始交互需求匹配</a>
        <a href="/pricing/airport/">💰 查看三大价格排行榜</a>
        <a href="/clients/">💻 客户端兼容性查询</a>
      </div>
    </section>

    <!-- Module 2: Interactive Service Selector Workbench -->
    <section id="workbench" class="dci-section">
      <div class="dci-sec-head">
        <div>
          <span class="dci-sec-k">MODULE 02 · DECISION WORKBENCH</span>
          <h2>网络服务选择工作台与消费决策工具</h2>
        </div>
        <a href="/help/tools/" class="dci-more">打开独立工具箱 →</a>
      </div>
      <DecisionToolbox />
    </section>

    <!-- Module 3: Guangsu #1 Hero Showcase -->
    <section class="dci-section">
      <div class="dci-guangsu-hero">
        <div class="gs-left">
          <div class="gs-badges">
            <span class="dci-badge dci-badge--primary">★ 本站第一商业主推品牌</span>
            <span class="dci-badge dci-badge--airport">资料记载 2020 年运营</span>
            <span class="dci-badge dci-badge--ok">自研客户端 + Clash / Shadowrocket</span>
          </div>
          <h2>光速云（Guangsu）— 老牌综合型专线机场档案</h2>
          <p>
            采用 IEPL 专线与企业级内网专线架构（极速版/定制版资料标注全球 IPLC），支持 VLESS 协议，覆盖香港×20、台湾×5、日本×10、新加坡×10、美国×10 及欧美多地节点。本站完整收录其 <strong>7 档套餐原文条款</strong>与 2026-10-19 历史测速资料（reported/unverified）。
          </p>
          <div class="gs-tiers">
            <div class="gs-tier">
              <div class="t-tag">主力月付 · 极速版</div>
              <div class="t-price dci-mono">¥25<span>/月</span></div>
              <div class="t-meta">168GB/月 · 全球IPLC · 1倍流量 · 半年9折/年付8折</div>
            </div>
            <div class="gs-tier highlight">
              <div class="t-tag">轻量入门 · 年付版</div>
              <div class="t-price dci-mono">¥99<span>/年</span></div>
              <div class="t-meta">69GB/月（折合 ¥8.25/月，需按年实付¥99，不打折）</div>
            </div>
            <div class="gs-tier">
              <div class="t-tag">一次性不限时 · 永久套餐</div>
              <div class="t-price dci-mono">¥147<span>一次性</span></div>
              <div class="t-meta">247GB 总流量（原文：不过期，不打折）</div>
            </div>
          </div>

          <AffiliateCta
            brandName="光速云"
            :url="guangsu.affiliate.url"
            :canPromote="guangsu.affiliate.canPromote"
            coupon="AMM"
            label="前往光速云推广注册入口 ↗"
          />

          <div class="gs-sub-links">
            <a href="/brands/airport/guangsu/">阅读光速云完整深度评测（含7档完整条款）→</a>
            <a href="/compare/guangsu-vs-twilight/">光速云 vs 暮光加速</a>
            <a href="/compare/guangsu-vs-flycat/">光速云 vs 飞猫云</a>
            <a href="/compare/guangsu-vs-xiaoming/">光速云 vs 小明 Cloud</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Module 4: 12 Featured Commercial Brands (Exact Order) -->
    <section class="dci-section">
      <div class="dci-sec-head">
        <div>
          <span class="dci-sec-k">MODULE 04 · COMMERCIAL PRIORITY (1 + 11)</span>
          <h2>12 家重点商业推荐品牌（最新版展示顺序）</h2>
        </div>
        <a href="/brands/airport/" class="dci-more">查看全部 32 家机场品牌 →</a>
      </div>
      <div class="dci-feat-grid">
        <article
          v-for="b in featured12"
          :key="b.brandId"
          class="dci-card dci-feat-card"
          :style="{ borderTop: `3px solid ${b.accentColor}` }"
        >
          <div class="fc-head">
            <span class="dci-badge" :class="b.commercialRank === 1 ? 'dci-badge--primary' : 'dci-badge--airport'">
              #{{ String(b.commercialRank).padStart(2, '0') }} {{ b.commercialRank === 1 ? '第一主推' : '重点推荐' }}
            </span>
            <span class="dci-mono fc-year">{{ b.foundedYear ? `${b.foundedYear}年` : '待核实' }}</span>
          </div>
          <h3><a :href="`/brands/airport/${b.slug}/`">{{ b.name }}</a></h3>
          <div class="fc-price">{{ b.entryPriceLabel }}</div>
          <div class="fc-tags">
            <span v-for="l in b.lines.slice(0, 2)" :key="l" class="dci-badge dci-badge--muted">{{ l }}</span>
            <span class="dci-badge dci-badge--ok">
              {{ b.clientMode === 'both' ? '自研+第三方' : b.clientMode === 'proprietary-only' ? '专属客户端' : '第三方订阅' }}
            </span>
          </div>
          <div class="fc-foot">
            <span class="fc-status">{{ b.speedTest.records.length ? '含历史测速' : '测速待补' }} · {{ b.planCount }}档套餐</span>
            <a :href="`/brands/airport/${b.slug}/`">详情 →</a>
          </div>
        </article>
      </div>
    </section>

    <!-- Module 5: Airport vs VPN Multi-dimensional Comparison -->
    <section class="dci-section">
      <div class="dci-sec-head">
        <div>
          <span class="dci-sec-k">MODULE 05 · DUAL SYSTEM COMPARISON</span>
          <h2>机场订阅服务 vs 传统商业 VPN 多维比较表</h2>
        </div>
        <a href="/compare/airport-vs-vpn/" class="dci-more">阅读完整对比研究 →</a>
      </div>
      <div class="dci-table-wrap">
        <table class="dci-table">
          <thead>
            <tr>
              <th style="width: 150px">比较维度</th>
              <th>机场订阅服务（Airport Subscription）</th>
              <th>传统商业 VPN（Consumer VPN）</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in COMPARISON_ROWS" :key="row[0]">
              <td><strong>{{ row[0] }}</strong></td>
              <td>{{ row[1] }}</td>
              <td>{{ row[2] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Module 6: Three Pricing Leaderboards -->
    <section class="dci-section">
      <div class="dci-sec-head">
        <div>
          <span class="dci-sec-k">MODULE 06 · OBJECTIVE PRICING LEADERBOARDS</span>
          <h2>三大套餐价格排行榜（月付 → 年付 → 一次性）</h2>
        </div>
        <a href="/pricing/airport/" class="dci-more">查看完整价格库 →</a>
      </div>
      <PricingLeaderboard :compact="true" />
    </section>

    <!-- Module 7: VPN Brand Research Center -->
    <section class="dci-section">
      <div class="dci-sec-head">
        <div>
          <span class="dci-sec-k">MODULE 07 · VPN RESEARCH CENTER</span>
          <h2>VPN 品牌研究中心与产品品类边界</h2>
        </div>
        <a href="/brands/vpn/" class="dci-more">进入 VPN 档案库 →</a>
      </div>
      <div class="dci-vpn-grid">
        <article v-for="v in vpnBrands.slice(0, 6)" :key="v.brandId" class="dci-card">
          <span class="dci-badge dci-badge--vpn">{{ v.serviceTypeLabel }}</span>
          <h3 style="margin:8px 0 6px">{{ v.name }}</h3>
          <p style="font-size:13px;color:var(--dci-text-muted);margin:0 0 8px">{{ v.freeTier.summary }}</p>
          <a :href="`/brands/vpn/#${v.slug}`" style="font-size:13px;font-weight:700;color:var(--dci-vpn)">查看限制与审计档案 →</a>
        </article>
      </div>
    </section>

    <!-- Module 8 & 9: Scenarios & Client Quick Entry -->
    <section class="dci-section">
      <div class="dci-sec-head">
        <div>
          <span class="dci-sec-k">MODULE 08 & 09 · SCENARIOS & CLIENT ECOSYSTEM</span>
          <h2>按真实使用场景与操作系统快速进入</h2>
        </div>
        <a href="/clients/" class="dci-more">查看 6 大系统 24 款客户端 →</a>
      </div>
      <div class="dci-sc-grid">
        <a v-for="sc in SCENARIOS" :key="sc.title" :href="sc.link" class="dci-card dci-sc-card">
          <h3>{{ sc.title }}</h3>
          <p>{{ sc.desc }}</p>
        </a>
      </div>
    </section>

    <!-- Module 10: Dark Network Observatory Preview -->
    <section class="dci-section">
      <div class="dci-sec-head">
        <div>
          <span class="dci-sec-k">MODULE 10 · DARK NETWORK OBSERVATORY</span>
          <h2>网络实验室：光速云历史测速与可观测性示例</h2>
        </div>
        <a href="/lab/" class="dci-more">进入网络实验室 →</a>
      </div>
      <NetworkLabReport brandSlug="guangsu" />
    </section>

    <!-- Module 11 & 12: GEO Q&A & Editorial Transparency -->
    <section class="dci-section">
      <div class="dci-sec-head">
        <div>
          <span class="dci-sec-k">MODULE 11 & 12 · GEO KNOWLEDGE & TRANSPARENCY</span>
          <h2>热门消费问答与编辑透明度</h2>
        </div>
        <a href="/help/faq/" class="dci-more">查看全部问答 →</a>
      </div>
      <div class="dci-faq-grid">
        <article v-for="q in geoFacts.slice(0, 6)" :key="q.factId" class="dci-card">
          <div class="dci-mono" style="font-size:11px;color:var(--dci-text-muted)">{{ q.factId }} · {{ q.evidenceStatus }}</div>
          <h3 style="margin:6px 0 8px;font-size:16px">{{ q.question }}</h3>
          <p style="margin:0;font-size:13.5px;color:var(--dci-text-muted);line-height:1.6">{{ q.answer }}</p>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.dci-home {
  max-width: 1220px;
  margin: 0 auto;
  padding: 24px 20px 48px;
}
.dci-hero {
  background: #fff;
  border: 1px solid var(--dci-border);
  border-radius: 18px;
  padding: 32px 30px 24px;
  box-shadow: var(--dci-shadow);
}
.dci-hero-head h1 {
  margin: 14px 0 12px !important;
  font-size: clamp(26px, 3.6vw, 38px) !important;
  line-height: 1.25 !important;
  color: var(--dci-primary);
  font-weight: 800;
}
.dci-hero-sub {
  font-size: 15.5px;
  color: var(--dci-text-muted);
  line-height: 1.7;
  max-width: 880px;
  margin: 0 0 24px !important;
}
.dci-dual-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}
@media (max-width: 820px) {
  .dci-dual-split { grid-template-columns: 1fr; }
  .dci-hero { padding: 22px 18px; }
}
.dci-split-card {
  border-radius: 14px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.dci-split-card.airport {
  background: var(--dci-airport-bg);
  border: 1px solid var(--dci-airport-border);
}
.dci-split-card.vpn {
  background: var(--dci-vpn-bg);
  border: 1px solid var(--dci-vpn-border);
}
.split-k {
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
}
.airport .split-k { color: var(--dci-airport); }
.vpn .split-k { color: var(--dci-vpn); }
.dci-split-card h2 {
  margin: 0 !important;
  font-size: 20px !important;
  border: none !important;
  padding: 0 !important;
  color: var(--dci-primary);
}
.dci-split-card ul {
  margin: 0;
  padding-left: 18px;
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--dci-text);
  flex: 1;
}
.split-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 6px;
}
.dci-hero-quickbar {
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid #EEF2F6;
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}
.dci-hero-quickbar a {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--dci-primary);
  text-decoration: none;
}
.dci-hero-quickbar a:hover { color: var(--dci-airport); }

.dci-section {
  margin-top: 40px;
}
.dci-sec-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}
.dci-sec-k {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  font-weight: 700;
  color: var(--dci-airport);
  letter-spacing: 0.08em;
}
.dci-sec-head h2 {
  margin: 4px 0 0 !important;
  font-size: 24px !important;
  border: none !important;
  padding: 0 !important;
  color: var(--dci-primary);
}
.dci-more {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--dci-airport);
  text-decoration: none;
}

.dci-guangsu-hero {
  background: linear-gradient(135deg, #FFFFFF 0%, #F0F6FD 100%);
  border: 1.5px solid var(--dci-airport-border);
  border-radius: 16px;
  padding: 26px;
  box-shadow: var(--dci-shadow);
}
.gs-badges { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
.dci-guangsu-hero h2 {
  margin: 6px 0 10px !important;
  border: none !important;
  padding: 0 !important;
  font-size: 24px !important;
  color: var(--dci-primary);
}
.gs-tiers {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin: 16px 0;
}
@media (max-width: 780px) {
  .gs-tiers { grid-template-columns: 1fr; }
}
.gs-tier {
  background: #fff;
  border: 1px solid var(--dci-border);
  border-radius: 12px;
  padding: 16px;
}
.gs-tier.highlight {
  border-color: var(--dci-airport);
  box-shadow: 0 4px 16px rgba(57, 117, 185, 0.12);
}
.t-tag { font-size: 12px; font-weight: 700; color: var(--dci-airport); }
.t-price { font-size: 26px; font-weight: 800; color: var(--dci-primary); margin: 6px 0; }
.t-price span { font-size: 13px; font-weight: 600; color: var(--dci-text-muted); margin-left: 4px; }
.t-meta { font-size: 12.5px; color: var(--dci-text-muted); line-height: 1.5; }
.gs-sub-links {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 12px;
  font-size: 13px;
  font-weight: 700;
}
.gs-sub-links a { color: var(--dci-airport); text-decoration: none; }

.dci-feat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(275px, 1fr));
  gap: 14px;
}
.dci-feat-card { display: flex; flex-direction: column; gap: 8px; }
.fc-head { display: flex; justify-content: space-between; align-items: center; }
.fc-year { font-size: 12px; color: var(--dci-text-muted); }
.dci-feat-card h3 { margin: 2px 0 0 !important; font-size: 17px !important; border: none !important; padding: 0 !important; }
.dci-feat-card h3 a { color: var(--dci-primary); text-decoration: none; }
.fc-price { font-size: 13px; font-weight: 700; color: var(--dci-primary); }
.fc-tags { display: flex; flex-wrap: wrap; gap: 6px; flex: 1; align-items: flex-start; }
.fc-foot {
  padding-top: 8px;
  border-top: 1px solid #EEF2F6;
  display: flex;
  justify-content: space-between;
  font-size: 12.5px;
}
.fc-status { color: var(--dci-text-muted); }
.fc-foot a { font-weight: 700; color: var(--dci-airport); text-decoration: none; }

.dci-vpn-grid, .dci-sc-grid, .dci-faq-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 14px;
}
.dci-sc-card {
  text-decoration: none !important;
  color: inherit;
}
.dci-sc-card h3 {
  margin: 0 0 6px !important;
  font-size: 16.5px !important;
  color: var(--dci-primary);
  border: none !important;
  padding: 0 !important;
}
.dci-sc-card p {
  margin: 0 !important;
  font-size: 13px;
  color: var(--dci-text-muted);
  line-height: 1.55;
}
</style>
