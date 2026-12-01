<script setup lang="ts">
import { ref, computed } from 'vue'
import airportBrands from '../../../data/airport-brands.json'
import vpnBrands from '../../../data/vpn-brands.json'
import plans from '../../../data/plans.json'

interface CompareEntity {
  id: string
  name: string
  type: 'airport' | 'vpn'
  typeLabel: string
  priceSummary: string
  renewal: string
  traffic: string
  clients: string
  protocols: string
  lines: string
  speedEvidence: string
  privacy: string
  audit: string
  aiStreaming: string
  refund: string
  dataStatus: string
  link: string
}

const allEntities = computed<CompareEntity[]>(() => {
  const aList: CompareEntity[] = airportBrands.map((b) => {
    const bp = plans.filter((p) => p.brandId === b.brandId && !p.isHistorical)
    const m = bp.filter((p) => p.billingCycle === 'monthly').sort((x, y) => x.priceCny - y.priceCny)[0]
    const y = bp.filter((p) => p.billingCycle === 'yearly' || p.billingCycle === '365-days').sort((x, y) => x.priceCny - y.priceCny)[0]
    const hk = b.speedTest.records.find((r) => r.region === '香港')
    return {
      id: `airport:${b.slug}`,
      name: b.name,
      type: 'airport',
      typeLabel: b.archiveStatus === 'historical' ? '机场订阅（历史档案）' : '机场订阅服务',
      priceSummary: b.entryPriceLabel,
      renewal: '按所选套餐周期手动/续费购买（优惠码以当期为准）',
      traffic: m ? `月付 ${m.trafficDisplay}/月起${y ? `；年付 ${y.trafficDisplay}` : ''}` : '无完整套餐表（待核实）',
      clients: b.clientMode === 'both' ? '自研客户端 + 第三方订阅（Clash/小火箭）' : b.clientMode === 'proprietary-only' ? '仅专属客户端' : '第三方/待核实',
      protocols: b.protocols.join(' / ') || '原文未标注',
      lines: b.lines.join(' + ') || '待核实',
      speedEvidence: hk ? `历史非晚高峰记录：香港 ${hk.latencyMs}ms / ${hk.downloadMbps}Mbps（reported/unverified）` : '暂无可核实逐地区测速',
      privacy: '代理传输加密，以服务商实际条款为准',
      audit: '未见公开第三方独立安全审计',
      aiStreaming: b.availability.supported.length ? `资料记载支持：${b.availability.supported.slice(0, 4).join('、')}等` : '缺乏统一资料',
      refund: '以服务商官网实际条款为准（机场类通常无无条件退款）',
      dataStatus: b.archiveStatus === 'historical' ? 'historical' : 'reported / unverified',
      link: `/brands/airport/${b.slug}/`
    }
  })

  const vList: CompareEntity[] = vpnBrands.map((v) => ({
    id: `vpn:${v.slug}`,
    name: v.name,
    type: 'vpn',
    typeLabel: v.serviceTypeLabel,
    priceSummary: v.firstTermPrice,
    renewal: v.renewalPrice,
    traffic: v.serviceType === 'consumer-vpn' ? '付费版通常不限流量（按官网条款）' : '不适用',
    clients: '官方原生客户端（不支持导入机场 Clash 订阅）',
    protocols: v.protocols.join(' / '),
    lines: '海外商用服务器节点（非中国大陆 IEPL/IPLC 专线）',
    speedEvidence: v.performanceEvidence.note,
    privacy: `${v.jurisdiction} · ${v.privacyPolicy}`,
    audit: v.independentAudit,
    aiStreaming: '受地区 IP 与风控影响，按实际节点测试为准',
    refund: v.refundPolicy,
    dataStatus: v.dataStatus,
    link: `/brands/vpn/#${v.slug}`
  }))

  return [...aList, ...vList]
})

const selectedIds = ref<string[]>(['airport:guangsu', 'airport:twilight', 'vpn:proton-vpn'])
const onlyDiff = ref(false)
const highlightDiff = ref(true)

const selectedEntities = computed(() =>
  selectedIds.value.map((id) => allEntities.value.find((e) => e.id === id)).filter(Boolean) as CompareEntity[]
)

const ROWS: Array<{ key: keyof CompareEntity; label: string }> = [
  { key: 'typeLabel', label: '产品类型' },
  { key: 'priceSummary', label: '实际付款与价格摘要' },
  { key: 'renewal', label: '首期与续费规则' },
  { key: 'traffic', label: '流量与重置周期' },
  { key: 'clients', label: '客户端与订阅生态' },
  { key: 'protocols', label: '底层协议' },
  { key: 'lines', label: '节点与线路架构' },
  { key: 'speedEvidence', label: '网络性能与证据状态' },
  { key: 'privacy', label: '隐私政策与管辖' },
  { key: 'audit', label: '独立安全审计' },
  { key: 'aiStreaming', label: 'AI 与流媒体资料' },
  { key: 'refund', label: '退款政策' },
  { key: 'dataStatus', label: '数据核实状态' }
]

function isRowDifferent(key: keyof CompareEntity) {
  const vals = new Set(selectedEntities.value.map((e) => String(e[key])))
  return vals.size > 1
}

const visibleRows = computed(() =>
  onlyDiff.value ? ROWS.filter((r) => isRowDifferent(r.key)) : ROWS
)

function addSlot() {
  if (selectedIds.value.length < 4) {
    const next = allEntities.value.find((e) => !selectedIds.value.includes(e.id))
    if (next) selectedIds.value.push(next.id)
  }
}
function removeSlot(idx: number) {
  if (selectedIds.value.length > 2) {
    selectedIds.value.splice(idx, 1)
  }
}
</script>

<template>
  <div class="dci-compare-studio">
    <div class="dci-compare-controls">
      <div class="dci-compare-selectors">
        <div v-for="(_, idx) in selectedIds" :key="idx" class="dci-slot">
          <select v-model="selectedIds[idx]" :aria-label="`选择对比对象 ${idx + 1}`">
            <optgroup label="机场订阅服务（32家）">
              <option v-for="e in allEntities.filter((x) => x.type === 'airport')" :key="e.id" :value="e.id">
                [机场] {{ e.name }}
              </option>
            </optgroup>
            <optgroup label="VPN 与网络工具（8家）">
              <option v-for="e in allEntities.filter((x) => x.type === 'vpn')" :key="e.id" :value="e.id">
                [VPN] {{ e.name }}
              </option>
            </optgroup>
          </select>
          <button v-if="selectedIds.length > 2" type="button" class="slot-del" @click="removeSlot(idx)" title="移除">×</button>
        </div>
        <button v-if="selectedIds.length < 4" type="button" class="dci-btn dci-btn--ghost" @click="addSlot">
          + 添加对比项
        </button>
      </div>

      <div class="dci-compare-toggles">
        <label><input type="checkbox" v-model="highlightDiff" /> 突出差异行</label>
        <label><input type="checkbox" v-model="onlyDiff" /> 隐藏相同参数</label>
      </div>
    </div>

    <div class="dci-table-wrap">
      <table class="dci-table dci-compare-table">
        <thead>
          <tr>
            <th style="width: 170px">比较维度</th>
            <th v-for="e in selectedEntities" :key="e.id">
              <span class="dci-badge" :class="e.type === 'airport' ? 'dci-badge--airport' : 'dci-badge--vpn'">
                {{ e.type === 'airport' ? '机场体系' : 'VPN体系' }}
              </span>
              <div class="th-name">
                <a :href="e.link">{{ e.name }}</a>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="row in visibleRows"
            :key="row.key"
            :class="{ 'is-diff': highlightDiff && isRowDifferent(row.key) }"
          >
            <td class="row-label">{{ row.label }}</td>
            <td v-for="e in selectedEntities" :key="e.id + row.key">
              {{ e[row.key] }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.dci-compare-controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: #F8FAFC;
  border: 1px solid var(--dci-border);
  border-radius: 12px;
  margin-bottom: 16px;
}
.dci-compare-selectors {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
.dci-slot {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.dci-slot select {
  padding: 7px 10px;
  border-radius: 8px;
  border: 1px solid var(--dci-border);
  background: #fff;
  font-size: 13.5px;
  font-weight: 600;
}
.slot-del {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  border: 1px solid var(--dci-border);
  background: #fff;
  cursor: pointer;
}
.dci-compare-toggles {
  display: flex;
  gap: 14px;
  font-size: 13px;
  font-weight: 600;
  color: var(--dci-primary);
}
.dci-compare-table thead th {
  position: sticky;
  top: 0;
  z-index: 2;
}
.th-name {
  margin-top: 6px;
  font-size: 16px;
}
.th-name a { color: var(--dci-primary); text-decoration: none; }
.th-name a:hover { color: var(--dci-airport); }
.row-label {
  font-weight: 700;
  color: var(--dci-primary);
  background: #FAFCFF;
}
.is-diff td:not(.row-label) {
  background: #F8FBFF;
}
</style>
