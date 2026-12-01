<script setup lang="ts">
import { computed, ref } from 'vue'
import airportBrands from '../../../data/airport-brands.json'

const props = defineProps<{
  brandSlug: string
}>()

const activeTab = ref<'perf' | 'avail' | 'path' | 'snapshot'>('perf')

const brand = computed(() => airportBrands.find((b) => b.slug === props.brandSlug) || airportBrands[0])

const maxDownload = computed(() => {
  const recs = brand.value.speedTest.records
  if (!recs.length) return 600
  return Math.max(600, ...recs.map((r) => r.downloadMbps))
})

const avgLatency = computed(() => {
  const recs = brand.value.speedTest.records
  if (!recs.length) return null
  return Math.round(recs.reduce((s, r) => s + r.latencyMs, 0) / recs.length)
})

const peakDownload = computed(() => {
  const recs = brand.value.speedTest.records
  if (!recs.length) return null
  return Math.max(...recs.map((r) => r.downloadMbps))
})

const AI_LIST = ['ChatGPT', 'Claude', 'Gemini']
const STREAM_LIST = ['Netflix', 'Disney+', 'YouTube', 'HBO Max', 'TikTok', 'Spotify']

function serviceStatus(service: string): { label: string; cls: string } {
  if (brand.value.availability.supported.includes(service)) {
    return { label: 'Vendor Data · 支持', cls: 'ok' }
  }
  if (brand.value.availability.conditional.includes(service)) {
    return { label: 'Partial · 视节点而定', cls: 'warn' }
  }
  return { label: 'Not Tested · 待核实', cls: 'muted' }
}
</script>

<template>
  <section
    class="dci-lab-console"
    :style="{ '--brand-accent': brand.accentColor }"
    aria-label="Dark Network Observatory 报告"
  >
    <header class="dci-lab-header">
      <div>
        <div class="dci-lab-eyebrow">DARK NETWORK OBSERVATORY · {{ brand.name }}</div>
        <h3 class="dci-lab-title">{{ brand.name }} 网络可观测性档案报告</h3>
      </div>
      <div class="dci-lab-status-pill">
        <span class="dot" />
        <span>{{ brand.speedTest.records.length ? 'Vendor / Reported Data' : 'Not Tested / Pending' }}</span>
      </div>
    </header>

    <div class="dci-lab-tabs" role="tablist">
      <button :class="{ active: activeTab === 'perf' }" @click="activeTab = 'perf'">A. Performance Monitoring</button>
      <button :class="{ active: activeTab === 'avail' }" @click="activeTab = 'avail'">B. Service Availability Matrix</button>
      <button :class="{ active: activeTab === 'path' }" @click="activeTab = 'path'">C. Network Path Observatory</button>
      <button :class="{ active: activeTab === 'snapshot' }" @click="activeTab = 'snapshot'">D. Infrastructure Snapshot</button>
    </div>

    <!-- A. Performance Monitoring Report -->
    <div v-show="activeTab === 'perf'" class="dci-lab-panel">
      <div class="dci-lab-meta-row">
        <span>记录日期：<strong class="dci-mono">{{ brand.speedTest.date }}</strong></span>
        <span>测试条件：<strong>{{ brand.speedTest.condition }}</strong></span>
        <span>证据状态：<strong class="warn-text">reported / unverified（非本站独立实测）</strong></span>
      </div>

      <div v-if="brand.speedTest.records.length" class="dci-perf-bars">
        <div v-for="rec in brand.speedTest.records" :key="rec.region" class="dci-perf-row">
          <div class="dci-perf-label">
            <span class="region-dot" :class="rec.latencyMs <= 60 ? 'ok' : 'warn'" />
            <strong>{{ rec.region }}</strong>
          </div>
          <div class="dci-perf-track">
            <div
              class="dci-perf-fill"
              :style="{ width: Math.min(100, Math.round((rec.downloadMbps / maxDownload) * 100)) + '%' }"
            />
          </div>
          <div class="dci-perf-metrics dci-mono">
            <span>{{ rec.latencyMs }} ms</span>
            <span class="dl">{{ rec.downloadMbps }} Mbps</span>
          </div>
        </div>

        <div class="dci-perf-summary dci-mono">
          <span>记录平均延迟：{{ avgLatency }} ms</span>
          <span>记录峰值下载：{{ peakDownload }} Mbps</span>
          <span>晚高峰 / 丢包率：未提供原始实测证据</span>
        </div>
      </div>

      <div v-else class="dci-lab-empty">
        {{ brand.speedTest.summaryNote }}
      </div>
    </div>

    <!-- B. Service Availability Matrix -->
    <div v-show="activeTab === 'avail'" class="dci-lab-panel">
      <p class="dci-lab-subnote">{{ brand.availability.note }}</p>
      <div class="dci-matrix-group">
        <h4>AI 平台资料状态</h4>
        <div class="dci-matrix-grid">
          <div v-for="svc in AI_LIST" :key="svc" class="dci-matrix-cell">
            <span class="svc-name">{{ svc }}</span>
            <span class="svc-tag" :class="serviceStatus(svc).cls">{{ serviceStatus(svc).label }}</span>
          </div>
        </div>
      </div>
      <div class="dci-matrix-group">
        <h4>流媒体平台资料状态</h4>
        <div class="dci-matrix-grid">
          <div v-for="svc in STREAM_LIST" :key="svc" class="dci-matrix-cell">
            <span class="svc-name">{{ svc }}</span>
            <span class="svc-tag" :class="serviceStatus(svc).cls">{{ serviceStatus(svc).label }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- C. Network Path Observatory -->
    <div v-show="activeTab === 'path'" class="dci-lab-panel">
      <p class="dci-lab-subnote">
        技术原理示意图：展示常见专线/中转跨境代理链路逻辑（实际线路供应商归属以服务商核实信息为准，示意图不代表本站已独立抓包验证）。
      </p>
      <div class="dci-topology">
        <div class="topo-node">
          <div class="topo-k">EDGE CLIENT</div>
          <div class="topo-v">用户设备 / 客户端</div>
          <div class="topo-s">{{ brand.clientMode === 'both' ? '自研 + Clash / 小火箭' : brand.clientMode === 'proprietary-only' ? '专属客户端' : '第三方/待核实' }}</div>
        </div>
        <div class="topo-arrow">── 加密传输 ({{ brand.protocols.join(' / ') || '协议待核实' }}) ──▶</div>
        <div class="topo-node accent">
          <div class="topo-k">TRANSIT / BACKBONE</div>
          <div class="topo-v">{{ brand.lines.join(' + ') || '中转/专线待核实' }}</div>
          <div class="topo-s">跨境承载层（资料记载）</div>
        </div>
        <div class="topo-arrow">══ 落地出口 ══▶</div>
        <div class="topo-node">
          <div class="topo-k">EXIT NODES</div>
          <div class="topo-v">{{ brand.nodeRegions.slice(0, 5).join(' · ') }}</div>
          <div class="topo-s">目标网站 / AI / 流媒体</div>
        </div>
      </div>
      <div v-if="brand.lineDetails.length" class="dci-line-details">
        <div v-for="ld in brand.lineDetails" :key="ld.region" class="dci-line-chip">
          <strong>{{ ld.region }}：</strong>{{ ld.providerClaim }}（{{ ld.status }}）
        </div>
      </div>
    </div>

    <!-- D. Infrastructure Service Snapshot -->
    <div v-show="activeTab === 'snapshot'" class="dci-lab-panel">
      <div class="dci-snap-grid">
        <div class="snap-item">
          <span class="snap-k">资料运营年份</span>
          <span class="snap-v dci-mono">{{ brand.foundedYear ? `${brand.foundedYear} 年` : '待核实' }}</span>
        </div>
        <div class="snap-item">
          <span class="snap-k">已记录套餐数</span>
          <span class="snap-v dci-mono">{{ brand.planCount }} 档</span>
        </div>
        <div class="snap-item">
          <span class="snap-k">协议资料</span>
          <span class="snap-v">{{ brand.protocols.join(' / ') || '原文未标注' }}</span>
        </div>
        <div class="snap-item">
          <span class="snap-k">线路定位</span>
          <span class="snap-v">{{ brand.lines.join(' · ') || '待核实' }}</span>
        </div>
        <div class="snap-item">
          <span class="snap-k">客户端策略</span>
          <span class="snap-v">{{ brand.clientMode === 'both' ? '自研客户端 + 第三方订阅' : brand.clientMode === 'proprietary-only' ? '仅专属客户端' : '第三方/待核实' }}</span>
        </div>
        <div class="snap-item">
          <span class="snap-k">档案状态</span>
          <span class="snap-v">{{ brand.archiveStatus === 'historical' ? '历史扩展档案' : '常规资料档案' }}</span>
        </div>
      </div>
    </div>

    <footer class="dci-lab-footer">
      <span>来源：{{ brand.sourceRef }} · 更新：{{ brand.updatedAt }}</span>
      <span class="dci-watermark">机场VPN · Dual Connect Intelligence</span>
    </footer>
  </section>
</template>

<style scoped>
.dci-lab-console {
  background: var(--dci-lab-bg);
  color: var(--dci-lab-text);
  border: 1px solid var(--dci-lab-border);
  border-top: 3px solid var(--brand-accent, #3975B9);
  border-radius: 14px;
  padding: 20px 22px;
  margin: 20px 0;
  background-image: radial-gradient(rgba(148, 163, 184, 0.08) 1px, transparent 1px);
  background-size: 18px 18px;
}
.dci-lab-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}
.dci-lab-eyebrow {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  color: var(--dci-lab-muted);
}
.dci-lab-title {
  margin: 4px 0 0 !important;
  font-size: 18px;
  color: #fff;
  border: none !important;
  padding: 0 !important;
}
.dci-lab-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--dci-lab-border);
  font-size: 12px;
  font-family: var(--vp-font-family-mono);
}
.dci-lab-status-pill .dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #F59E0B;
}
.dci-lab-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}
.dci-lab-tabs button {
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--dci-lab-border);
  background: var(--dci-lab-surface);
  color: var(--dci-lab-muted);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.dci-lab-tabs button.active {
  background: var(--brand-accent, #3975B9);
  color: #fff;
  border-color: transparent;
}
.dci-lab-panel {
  background: rgba(22, 38, 61, 0.85);
  border: 1px solid var(--dci-lab-border);
  border-radius: 10px;
  padding: 16px;
}
.dci-lab-meta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 12.5px;
  color: var(--dci-lab-muted);
  margin-bottom: 14px;
}
.warn-text { color: #FBBF24; }
.dci-perf-bars { display: grid; gap: 10px; }
.dci-perf-row {
  display: grid;
  grid-template-columns: 90px 1fr 165px;
  align-items: center;
  gap: 12px;
}
@media (max-width: 640px) {
  .dci-perf-row { grid-template-columns: 70px 1fr; }
  .dci-perf-metrics { grid-column: 1 / -1; }
}
.dci-perf-label { display: flex; align-items: center; gap: 6px; font-size: 13.5px; }
.region-dot { width: 8px; height: 8px; border-radius: 50%; }
.region-dot.ok { background: #10B981; }
.region-dot.warn { background: #F59E0B; }
.dci-perf-track {
  height: 10px;
  background: rgba(148, 163, 184, 0.15);
  border-radius: 999px;
  overflow: hidden;
}
.dci-perf-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--brand-accent, #3975B9), #38BDF8);
  border-radius: 999px;
}
.dci-perf-metrics {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  font-size: 13px;
}
.dci-perf-metrics .dl { color: #38BDF8; font-weight: 700; }
.dci-perf-summary {
  margin-top: 8px;
  padding-top: 10px;
  border-top: 1px dashed var(--dci-lab-border);
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  font-size: 12px;
  color: var(--dci-lab-muted);
}
.dci-lab-empty {
  padding: 18px;
  text-align: center;
  font-size: 13.5px;
  color: var(--dci-lab-muted);
}
.dci-lab-subnote {
  font-size: 12.5px;
  color: var(--dci-lab-muted);
  margin: 0 0 12px !important;
}
.dci-matrix-group h4 {
  margin: 10px 0 8px !important;
  font-size: 13px;
  color: #CBD5E1;
}
.dci-matrix-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
  gap: 10px;
}
.dci-matrix-cell {
  background: rgba(16, 29, 48, 0.7);
  border: 1px solid var(--dci-lab-border);
  border-radius: 8px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.svc-name { font-weight: 700; font-size: 14px; color: #fff; }
.svc-tag { font-size: 11.5px; font-family: var(--vp-font-family-mono); }
.svc-tag.ok { color: #34D399; }
.svc-tag.warn { color: #FBBF24; }
.svc-tag.muted { color: #94A3B8; }
.dci-topology {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.topo-node {
  flex: 1 1 170px;
  background: rgba(16, 29, 48, 0.8);
  border: 1px solid var(--dci-lab-border);
  border-radius: 10px;
  padding: 12px;
}
.topo-node.accent {
  border-color: var(--brand-accent, #3975B9);
}
.topo-k { font-size: 10.5px; font-family: var(--vp-font-family-mono); color: var(--dci-lab-muted); }
.topo-v { font-weight: 700; font-size: 14px; color: #fff; margin: 4px 0; }
.topo-s { font-size: 12px; color: var(--dci-lab-muted); }
.topo-arrow { font-size: 12px; color: #7DD3FC; font-family: var(--vp-font-family-mono); }
.dci-line-details {
  margin-top: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.dci-line-chip {
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 6px;
  background: rgba(57, 117, 185, 0.18);
  border: 1px solid rgba(125, 211, 252, 0.25);
}
.dci-snap-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 10px;
}
.snap-item {
  background: rgba(16, 29, 48, 0.7);
  border: 1px solid var(--dci-lab-border);
  border-radius: 8px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.snap-k { font-size: 11.5px; color: var(--dci-lab-muted); }
.snap-v { font-size: 14px; font-weight: 700; color: #fff; }
.dci-lab-footer {
  margin-top: 12px;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 11.5px;
  color: var(--dci-lab-muted);
}
.dci-watermark {
  font-family: var(--vp-font-family-mono);
  opacity: 0.65;
}
</style>
