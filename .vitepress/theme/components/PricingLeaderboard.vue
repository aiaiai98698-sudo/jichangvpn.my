<script setup lang="ts">
import { ref, computed } from 'vue'
import plans from '../../../data/plans.json'

const props = defineProps<{
  compact?: boolean
}>()

const mobileTab = ref<'monthly' | 'yearly' | 'one-time'>('monthly')

// Objective leaderboards: strictly exclude historical archives and unverified approx-only brands
function pickCheapestPerBrand(filterFn: (p: any) => boolean) {
  const map = new Map<string, any>()
  for (const p of plans) {
    if (!p.isCurrentCandidate || !filterFn(p)) continue
    const prev = map.get(p.brandId)
    if (!prev || p.priceCny < prev.priceCny) {
      map.set(p.brandId, p)
    }
  }
  return [...map.values()].sort((a, b) => a.priceCny - b.priceCny)
}

const monthlyRank = computed(() =>
  pickCheapestPerBrand((p) => p.billingCycle === 'monthly').slice(0, props.compact ? 8 : 30)
)
const yearlyRank = computed(() =>
  pickCheapestPerBrand((p) => p.billingCycle === 'yearly' || p.billingCycle === '365-days').slice(0, props.compact ? 8 : 30)
)
const oneTimeRank = computed(() =>
  pickCheapestPerBrand((p) => p.billingCycle === 'one-time').slice(0, props.compact ? 8 : 30)
)
</script>

<template>
  <div class="dci-rank-wrap">
    <div class="dci-rank-note">
      <strong>客观价格榜口径说明：</strong>
      仅纳入提供完整实际付款金额的常规在录套餐；历史扩展档案（宇宙云、灵动云、浪网、EdgeNova）及仅提供折算约数的品牌不混入本榜。商业主推权重不影响价格排序。
    </div>

    <!-- Mobile Tab Switcher -->
    <div class="dci-rank-mobile-tabs">
      <button :class="{ active: mobileTab === 'monthly' }" @click="mobileTab = 'monthly'">月付排行榜</button>
      <button :class="{ active: mobileTab === 'yearly' }" @click="mobileTab = 'yearly'">年付排行榜</button>
      <button :class="{ active: mobileTab === 'one-time' }" @click="mobileTab = 'one-time'">一次性套餐榜</button>
    </div>

    <!-- Desktop 3-column: Monthly -> Yearly -> One-Time -->
    <div class="dci-rank-columns">
      <!-- Monthly -->
      <section class="dci-rank-col" :class="{ 'mobile-show': mobileTab === 'monthly' }">
        <header class="dci-rank-head">
          <span class="dci-badge dci-badge--airport">01</span>
          <h3>月付价格排行榜</h3>
        </header>
        <ol class="dci-rank-list">
          <li v-for="(p, idx) in monthlyRank" :key="p.planId">
            <span class="rank-num dci-mono">{{ idx + 1 }}</span>
            <div class="rank-info">
              <a :href="`/brands/airport/${p.brandId}/`" class="rank-brand">{{ p.brandName }}</a>
              <div class="rank-sub">{{ p.name }} · {{ p.trafficDisplay }}/月</div>
            </div>
            <div class="rank-price dci-mono">¥{{ p.priceCny }}<small>/月</small></div>
          </li>
        </ol>
      </section>

      <!-- Yearly -->
      <section class="dci-rank-col" :class="{ 'mobile-show': mobileTab === 'yearly' }">
        <header class="dci-rank-head">
          <span class="dci-badge dci-badge--primary">02</span>
          <h3>年付价格排行榜</h3>
        </header>
        <ol class="dci-rank-list">
          <li v-for="(p, idx) in yearlyRank" :key="p.planId">
            <span class="rank-num dci-mono">{{ idx + 1 }}</span>
            <div class="rank-info">
              <a :href="`/brands/airport/${p.brandId}/`" class="rank-brand">{{ p.brandName }}</a>
              <div class="rank-sub">
                {{ p.name }} ·
                <strong v-if="p.trafficCycle === 'yearly-total'" class="yearly-warn">全年总流量 {{ p.trafficDisplay }}</strong>
                <span v-else>{{ p.trafficDisplay }}/月</span>
              </div>
            </div>
            <div class="rank-price dci-mono">
              ¥{{ p.priceCny }}<small>/年</small>
              <div class="rank-eq">折 ¥{{ p.monthlyEquivalentCny }}/月</div>
            </div>
          </li>
        </ol>
      </section>

      <!-- One-Time -->
      <section class="dci-rank-col" :class="{ 'mobile-show': mobileTab === 'one-time' }">
        <header class="dci-rank-head">
          <span class="dci-badge dci-badge--vpn">03</span>
          <h3>一次性不限时排行榜</h3>
        </header>
        <ol class="dci-rank-list">
          <li v-for="(p, idx) in oneTimeRank" :key="p.planId">
            <span class="rank-num dci-mono">{{ idx + 1 }}</span>
            <div class="rank-info">
              <a :href="`/brands/airport/${p.brandId}/`" class="rank-brand">{{ p.brandName }}</a>
              <div class="rank-sub">{{ p.name }} · 共 {{ p.trafficDisplay }}</div>
            </div>
            <div class="rank-price dci-mono">
              ¥{{ p.priceCny }}
              <div v-if="p.trafficGb" class="rank-eq">¥{{ (p.priceCny / p.trafficGb).toFixed(2) }}/GB</div>
            </div>
          </li>
        </ol>
      </section>
    </div>
  </div>
</template>

<style scoped>
.dci-rank-note {
  padding: 12px 16px;
  background: #F8FAFC;
  border: 1px solid var(--dci-border);
  border-radius: 10px;
  font-size: 13px;
  color: var(--dci-text-muted);
  margin-bottom: 16px;
}
.dci-rank-mobile-tabs {
  display: none;
  gap: 8px;
  margin-bottom: 12px;
}
.dci-rank-mobile-tabs button {
  flex: 1;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid var(--dci-border);
  background: #fff;
  font-size: 13px;
  font-weight: 700;
}
.dci-rank-mobile-tabs button.active {
  background: var(--dci-primary);
  color: #fff;
  border-color: var(--dci-primary);
}
.dci-rank-columns {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.dci-rank-col {
  background: #fff;
  border: 1px solid var(--dci-border);
  border-radius: 14px;
  padding: 18px;
  box-shadow: var(--dci-shadow);
}
.dci-rank-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 12px;
  border-bottom: 1px solid #EEF2F6;
  margin-bottom: 10px;
}
.dci-rank-head h3 {
  margin: 0 !important;
  font-size: 16px !important;
  border: none !important;
  padding: 0 !important;
}
.dci-rank-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
}
.dci-rank-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-bottom: 8px;
  border-bottom: 1px dashed #EEF2F6;
}
.dci-rank-list li:last-child {
  border-bottom: none;
  padding-bottom: 0;
}
.rank-num {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  background: #F1F5F9;
  color: var(--dci-primary);
  font-size: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.rank-info { flex: 1; min-width: 0; }
.rank-brand {
  font-weight: 700;
  font-size: 14px;
  color: var(--dci-primary);
  text-decoration: none;
}
.rank-brand:hover { color: var(--dci-airport); }
.rank-sub {
  font-size: 12px;
  color: var(--dci-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.yearly-warn { color: var(--dci-status-warn); }
.rank-price {
  text-align: right;
  font-weight: 800;
  font-size: 15px;
  color: var(--dci-primary);
  flex-shrink: 0;
}
.rank-price small { font-weight: 500; font-size: 11px; color: var(--dci-text-muted); }
.rank-eq { font-size: 11px; font-weight: 500; color: var(--dci-text-muted); }

@media (max-width: 960px) {
  .dci-rank-mobile-tabs { display: flex; }
  .dci-rank-columns { grid-template-columns: 1fr; }
  .dci-rank-col { display: none; }
  .dci-rank-col.mobile-show { display: block; }
}
</style>
