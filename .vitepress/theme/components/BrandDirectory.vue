<script setup lang="ts">
import { ref, computed } from 'vue'
import airportBrands from '../../../data/airport-brands.json'
import vpnBrands from '../../../data/vpn-brands.json'
import plans from '../../../data/plans.json'

const props = defineProps<{
  defaultTab?: 'airport' | 'vpn'
}>()

const tab = ref<'airport' | 'vpn'>(props.defaultTab || 'airport')
const search = ref('')
const clientFilter = ref<'all' | 'both' | 'proprietary-only' | 'third-party-only'>('all')
const statusFilter = ref<'all' | 'featured' | 'active' | 'historical'>('all')
const sortBy = ref<'commercial' | 'monthly' | 'yearly' | 'plans'>('commercial')

function getMinPrice(brandId: string, cycle: 'monthly' | 'yearly') {
  const list = plans.filter((p) => {
    if (p.brandId !== brandId || !p.isCurrentCandidate) return false
    if (cycle === 'monthly') return p.billingCycle === 'monthly'
    return p.billingCycle === 'yearly' || p.billingCycle === '365-days'
  })
  if (!list.length) return Infinity
  return Math.min(...list.map((p) => p.priceCny))
}

const filteredAirports = computed(() => {
  const q = search.value.trim().toLowerCase()
  const list = airportBrands.filter((b) => {
    if (statusFilter.value === 'featured' && !b.featured) return false
    if (statusFilter.value === 'active' && b.archiveStatus !== 'active') return false
    if (statusFilter.value === 'historical' && b.archiveStatus !== 'historical') return false
    if (clientFilter.value !== 'all' && b.clientMode !== clientFilter.value) return false
    if (q) {
      const hay = `${b.name} ${b.slug} ${b.protocols.join(' ')} ${b.lines.join(' ')} ${b.summary}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })

  return [...list].sort((a, b) => {
    if (sortBy.value === 'commercial') {
      const ra = a.commercialRank ?? 999
      const rb = b.commercialRank ?? 999
      if (ra !== rb) return ra - rb
      return a.fileOrder - b.fileOrder
    }
    if (sortBy.value === 'monthly') return getMinPrice(a.brandId, 'monthly') - getMinPrice(b.brandId, 'monthly')
    if (sortBy.value === 'yearly') return getMinPrice(a.brandId, 'yearly') - getMinPrice(b.brandId, 'yearly')
    return b.planCount - a.planCount
  })
})

const filteredVpns = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return vpnBrands
  return vpnBrands.filter((v) =>
    `${v.name} ${v.serviceTypeLabel} ${v.operator} ${v.protocols.join(' ')}`.toLowerCase().includes(q)
  )
})
</script>

<template>
  <div class="dci-dir">
    <div class="dci-dir-bar">
      <div class="dci-dir-tabs">
        <button :class="{ active: tab === 'airport' }" @click="tab = 'airport'">
          机场品牌库（{{ airportBrands.length }}）
        </button>
        <button :class="{ active: tab === 'vpn' }" @click="tab = 'vpn'">
          VPN 与网络工具档案（{{ vpnBrands.length }}）
        </button>
      </div>
      <input
        v-model="search"
        type="search"
        class="dci-dir-search"
        placeholder="搜索品牌名、协议（VLESS/Trojan/WireGuard）、专线…"
      />
    </div>

    <div v-if="tab === 'airport'" class="dci-dir-filters">
      <select v-model="statusFilter">
        <option value="all">全部档案（32家）</option>
        <option value="featured">12家重点商业推荐</option>
        <option value="active">常规在录档案（28家）</option>
        <option value="historical">历史扩展档案（4家）</option>
      </select>
      <select v-model="clientFilter">
        <option value="all">全部客户端策略</option>
        <option value="both">自研客户端 + 第三方订阅</option>
        <option value="proprietary-only">仅专属客户端</option>
        <option value="third-party-only">支持第三方订阅</option>
      </select>
      <select v-model="sortBy">
        <option value="commercial">按商业展示顺序（主推优先）</option>
        <option value="monthly">按客观月付起步价（低→高）</option>
        <option value="yearly">按客观年付实际金额（低→高）</option>
        <option value="plans">按已记录套餐完整度</option>
      </select>
      <span class="dci-dir-count">当前匹配：<strong>{{ filteredAirports.length }}</strong> 家</span>
    </div>

    <div v-if="tab === 'airport'">
      <div v-if="!filteredAirports.length" class="dci-empty">
        未找到符合筛选条件的机场品牌，请重置筛选或清空搜索关键词。
      </div>
      <div v-else class="dci-grid">
        <article
          v-for="b in filteredAirports"
          :key="b.brandId"
          class="dci-card dci-brand-card"
          :style="{ borderTop: `3px solid ${b.accentColor}` }"
        >
          <div class="dci-brand-top">
            <div>
              <span v-if="b.isPrimaryHero" class="dci-badge dci-badge--primary">第一商业主推</span>
              <span v-else-if="b.featured" class="dci-badge dci-badge--airport">重点推荐 #{{ b.commercialRank }}</span>
              <span v-else-if="b.archiveStatus === 'historical'" class="dci-badge dci-badge--warn">历史档案</span>
              <span v-else class="dci-badge dci-badge--muted">品牌库</span>
              <h3 class="dci-brand-name">
                <a :href="`/brands/airport/${b.slug}/`">{{ b.name }}</a>
              </h3>
            </div>
            <span class="dci-mono dci-year">{{ b.foundedYear ? `${b.foundedYear}年` : '年份待核实' }}</span>
          </div>

          <p class="dci-brand-price">{{ b.entryPriceLabel }}</p>

          <div class="dci-brand-tags">
            <span v-for="l in b.lines.slice(0, 2)" :key="l" class="dci-badge dci-badge--muted">{{ l }}</span>
            <span v-for="p in b.protocols.slice(0, 2)" :key="p" class="dci-badge dci-badge--airport">{{ p }}</span>
            <span class="dci-badge" :class="b.clientMode === 'both' ? 'dci-badge--ok' : 'dci-badge--warn'">
              {{ b.clientMode === 'both' ? '自研+第三方' : b.clientMode === 'proprietary-only' ? '专属客户端' : b.clientMode === 'third-party-only' ? '第三方订阅' : '客户端待核实' }}
            </span>
          </div>

          <p class="dci-brand-desc">{{ b.summary.slice(0, 92) }}…</p>

          <div class="dci-brand-foot">
            <span class="dci-meta-small">已录 {{ b.planCount }} 档套餐 · {{ b.speedTest.records.length ? '含历史测速' : '测速待补' }}</span>
            <a :href="`/brands/airport/${b.slug}/`" class="dci-detail-link">查看档案 →</a>
          </div>
        </article>
      </div>
    </div>

    <div v-else>
      <div class="dci-grid">
        <article
          v-for="v in filteredVpns"
          :key="v.brandId"
          :id="v.slug"
          class="dci-card dci-brand-card"
          style="border-top: 3px solid var(--dci-vpn)"
        >
          <div class="dci-brand-top">
            <div>
              <span class="dci-badge dci-badge--vpn">{{ v.serviceTypeLabel }}</span>
              <h3 class="dci-brand-name">{{ v.name }}</h3>
            </div>
            <span class="dci-badge" :class="v.freeTier.available ? 'dci-badge--ok' : 'dci-badge--muted'">
              {{ v.freeTier.available ? '有免费档/免费版' : '纯付费' }}
            </span>
          </div>
          <p class="dci-brand-price"><strong>运营主体：</strong>{{ v.operator }}（{{ v.jurisdiction }}）</p>
          <p class="dci-brand-desc"><strong>计费与续费：</strong>{{ v.pricingModel }}</p>
          <p class="dci-brand-desc"><strong>主要限制：</strong>{{ v.knownLimitations[0] }}</p>
          <div class="dci-brand-foot">
            <span class="dci-meta-small">协议：{{ v.protocols.join(' / ') }}</span>
            <a href="/compare/airport-vs-vpn/" class="dci-detail-link">与机场对比 →</a>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dci-dir-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}
.dci-dir-tabs {
  display: flex;
  gap: 8px;
}
.dci-dir-tabs button {
  padding: 8px 16px;
  border-radius: 10px;
  border: 1px solid var(--dci-border);
  background: #fff;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
}
.dci-dir-tabs button.active {
  background: var(--dci-primary);
  color: #fff;
  border-color: var(--dci-primary);
}
.dci-dir-search {
  flex: 1 1 260px;
  max-width: 380px;
  padding: 8px 14px;
  border-radius: 10px;
  border: 1px solid var(--dci-border);
  background: #fff;
  font-size: 14px;
}
.dci-dir-filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  padding: 12px 14px;
  background: #F8FAFC;
  border: 1px solid var(--dci-border);
  border-radius: 12px;
}
.dci-dir-filters select {
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid var(--dci-border);
  background: #fff;
  font-size: 13px;
}
.dci-dir-count {
  margin-left: auto;
  font-size: 13px;
  color: var(--dci-text-muted);
}
.dci-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}
.dci-brand-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.dci-brand-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}
.dci-brand-name {
  margin: 6px 0 0 !important;
  font-size: 18px !important;
  border: none !important;
  padding: 0 !important;
}
.dci-brand-name a {
  color: var(--dci-primary);
  text-decoration: none;
}
.dci-brand-name a:hover { color: var(--dci-airport); }
.dci-year {
  font-size: 12px;
  color: var(--dci-text-muted);
}
.dci-brand-price {
  margin: 0 !important;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--dci-primary);
}
.dci-brand-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.dci-brand-desc {
  margin: 0 !important;
  font-size: 13px;
  color: var(--dci-text-muted);
  line-height: 1.55;
  flex: 1;
}
.dci-brand-foot {
  padding-top: 10px;
  border-top: 1px solid #EEF2F6;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
.dci-meta-small { font-size: 12px; color: var(--dci-text-muted); }
.dci-detail-link { font-size: 13px; font-weight: 700; color: var(--dci-airport); text-decoration: none; }
.dci-empty {
  padding: 36px;
  text-align: center;
  background: #F8FAFC;
  border: 1px dashed var(--dci-border);
  border-radius: 12px;
  color: var(--dci-text-muted);
}
</style>
