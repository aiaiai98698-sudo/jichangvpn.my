<script setup lang="ts">
import { ref, computed } from 'vue'
import clients from '../../../data/clients.json'
import compatibility from '../../../data/compatibility.json'

const props = defineProps<{
  defaultOs?: string
  showCompatibility?: boolean
}>()

const OS_LIST = ['全部', 'Windows', 'Android', 'iOS', 'macOS', 'Linux', 'OpenWrt']
const selectedOs = ref(props.defaultOs || '全部')
const compatSearch = ref('')

const filteredClients = computed(() => {
  if (selectedOs.value === '全部') return clients
  return clients.filter((c) => c.platforms.includes(selectedOs.value))
})

const filteredCompat = computed(() => {
  const q = compatSearch.value.trim().toLowerCase()
  if (!q) return compatibility
  return compatibility.filter((c) =>
    `${c.brandName} ${c.protocols.join(' ')} ${c.statusNote}`.toLowerCase().includes(q)
  )
})

function badgeFor(status: string) {
  if (status === 'verified') return { text: 'verified · 已验证', cls: 'dci-badge--ok' }
  if (status === 'reported') return { text: 'reported · 资料支持', cls: 'dci-badge--airport' }
  if (status === 'conditional') return { text: 'conditional · 条件支持', cls: 'dci-badge--warn' }
  if (status === 'unsupported') return { text: 'unsupported · 不支持', cls: 'dci-badge--err' }
  if (status === 'conflicted') return { text: 'conflicted · 资料冲突', cls: 'dci-badge--err' }
  return { text: 'unknown · 待核实', cls: 'dci-badge--muted' }
}
</script>

<template>
  <div class="dci-clients-wrap">
    <div class="dci-os-tabs">
      <button
        v-for="os in OS_LIST"
        :key="os"
        :class="{ active: selectedOs === os }"
        @click="selectedOs = os"
      >
        {{ os }}
      </button>
    </div>

    <div class="dci-table-wrap">
      <table class="dci-table">
        <thead>
          <tr>
            <th>客户端名称</th>
            <th>支持平台</th>
            <th>内核 / 协议</th>
            <th>配置格式与价格</th>
            <th>维护与安全提示</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in filteredClients" :key="c.clientId">
            <td>
              <strong>{{ c.name }}</strong>
              <div class="sub-link">
                <a :href="c.officialUrl" target="_blank" rel="noopener noreferrer">{{ c.downloadChannel }} ↗</a>
              </div>
            </td>
            <td>{{ c.platforms.join(' / ') }}</td>
            <td>
              <div><strong>{{ c.cores.join(' / ') }}</strong></div>
              <div class="muted">{{ c.protocols.slice(0, 5).join(', ') }}</div>
            </td>
            <td>
              <div>{{ c.configFormats.join(' / ') }}</div>
              <span class="dci-badge dci-badge--muted">{{ c.pricingModel }}</span>
            </td>
            <td>
              <div>{{ c.maintenanceStatus }}</div>
              <div class="warn-note">{{ c.securityNotice }}</div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="showCompatibility !== false" class="dci-compat-section">
      <div class="dci-compat-head">
        <h3>品牌 × 客户端兼容性矩阵（32家机场品牌）</h3>
        <input v-model="compatSearch" type="search" placeholder="筛选品牌名或协议…" />
      </div>
      <div class="dci-table-wrap">
        <table class="dci-table">
          <thead>
            <tr>
              <th>品牌</th>
              <th>专属客户端</th>
              <th>Clash Verge Rev</th>
              <th>Shadowrocket</th>
              <th>OpenClash / 软路由</th>
              <th>协议与口径说明</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in filteredCompat" :key="row.brandId">
              <td><a :href="`/brands/airport/${row.brandId}/`"><strong>{{ row.brandName }}</strong></a></td>
              <td><span class="dci-badge" :class="badgeFor(row.proprietaryClient).cls">{{ badgeFor(row.proprietaryClient).text }}</span></td>
              <td><span class="dci-badge" :class="badgeFor(row.clashVergeRev).cls">{{ badgeFor(row.clashVergeRev).text }}</span></td>
              <td><span class="dci-badge" :class="badgeFor(row.shadowrocket).cls">{{ badgeFor(row.shadowrocket).text }}</span></td>
              <td><span class="dci-badge" :class="badgeFor(row.openClash).cls">{{ badgeFor(row.openClash).text }}</span></td>
              <td>
                <div><strong>{{ row.protocols.join(' / ') }}</strong></div>
                <div class="muted">{{ row.statusNote }}</div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dci-os-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}
.dci-os-tabs button {
  padding: 7px 14px;
  border-radius: 9px;
  border: 1px solid var(--dci-border);
  background: #fff;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}
.dci-os-tabs button.active {
  background: var(--dci-primary);
  color: #fff;
  border-color: var(--dci-primary);
}
.sub-link { font-size: 12px; margin-top: 4px; }
.sub-link a { color: var(--dci-airport); text-decoration: none; }
.muted { font-size: 12px; color: var(--dci-text-muted); margin-top: 3px; }
.warn-note { font-size: 12px; color: #B45309; margin-top: 4px; }
.dci-compat-section { margin-top: 28px; }
.dci-compat-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}
.dci-compat-head h3 { margin: 0 !important; border: none !important; padding: 0 !important; }
.dci-compat-head input {
  padding: 7px 12px;
  border-radius: 8px;
  border: 1px solid var(--dci-border);
  min-width: 220px;
}
</style>
