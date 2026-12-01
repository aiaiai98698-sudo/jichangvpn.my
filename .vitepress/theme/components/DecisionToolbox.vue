<script setup lang="ts">
import { ref, computed } from 'vue'
import plans from '../../../data/plans.json'
import airportBrands from '../../../data/airport-brands.json'
import clients from '../../../data/clients.json'

const activeTool = ref<'selector' | 'matcher' | 'vpn-cost' | 'traffic' | 'onetime' | 'client' | 'fault' | 'evidence'>('selector')

// 1. Dual-System Selector
const selDevice = ref('Windows')
const selBudget = ref(25)
const selNeed = ref<'ai' | 'streaming' | 'privacy' | 'office' | 'backup'>('ai')
const selThirdParty = ref<'yes' | 'no' | 'either'>('either')

const selectorOutput = computed(() => {
  if (selNeed.value === 'privacy') {
    return {
      system: '传统商业 VPN（优先评估 Proton VPN / NordVPN）或双体系组合',
      reason: '若核心诉求是瑞士/巴拿马法律管辖、开源透明度与独立无日志审计报告，传统国际商业 VPN 具备更明确的公开审计资料；但需注意跨境直连可用性与续费价格落差。',
      candidates: [
        { name: 'Proton VPN（瑞士管辖 + 开源）', link: '/brands/vpn/#proton-vpn' },
        { name: 'NordVPN（独立无日志审计）', link: '/brands/vpn/#nordvpn' },
        { name: '机场与VPN隐私安全对比', link: '/compare/privacy/' }
      ]
    }
  }
  if (selNeed.value === 'backup') {
    return {
      system: '机场一次性不限时流量套餐',
      reason: '低频或备用网络最怕按月清零浪费，一次性流量包（如光速云 147元/247GB 或二猫云 99元/100GB）更贴合按需消耗，但须注意“不限时≠永久运营”。',
      candidates: [
        { name: '光速云·致敬斯诺克147永久套餐（¥147 / 247GB）', link: '/brands/airport/guangsu/' },
        { name: '二猫云·不限时套餐（¥99 / 100GB）', link: '/brands/airport/ermaoyun/' },
        { name: '一次性不限时套餐排行榜', link: '/pricing/one-time/' }
      ]
    }
  }
  const wantClash = selThirdParty.value === 'yes'
  return {
    system: '机场订阅服务（IEPL/IPLC 专线生态）',
    reason: wantClash
      ? `你的预算约 ¥${selBudget.value}/月 且需要 ${selDevice.value} 第三方客户端（Clash/Shadowrocket），优先考虑同时提供自研客户端与第三方订阅的机场。`
      : `面向 ${selNeed.value === 'ai' ? 'AI 工具' : selNeed.value === 'streaming' ? '流媒体' : '日常办公'} 场景，支持按月/按年灵活流量计费且延迟更可控的机场订阅通常更具性价比。`,
    candidates: [
      { name: '光速云（第一主推 · 自研+Clash/小火箭 · 年付¥99 / 月付¥25起）', link: '/brands/airport/guangsu/' },
      { name: '暮光加速（全平台 · 月付¥20/120GB · 年付¥109）', link: '/brands/airport/twilight/' },
      { name: '小明 Cloud（低价大流量 · Clash兼容 · 月付¥5/600GB）', link: '/brands/airport/xiaoming-cloud/' }
    ]
  }
})

// 2. Airport Plan Matcher
const mCycle = ref<'monthly' | 'yearly' | 'one-time'>('monthly')
const mMaxPrice = ref(50)
const mMinTraffic = ref(100)
const matchedPlans = computed(() =>
  plans
    .filter((p) => {
      if (!p.isCurrentCandidate) return false
      if (mCycle.value === 'yearly' && !(p.billingCycle === 'yearly' || p.billingCycle === '365-days')) return false
      if (mCycle.value !== 'yearly' && p.billingCycle !== mCycle.value) return false
      if (p.priceCny > mMaxPrice.value) return false
      if ((p.trafficGb ?? 0) < mMinTraffic.value) return false
      return true
    })
    .sort((a, b) => a.priceCny - b.priceCny)
    .slice(0, 15)
)

// 3. VPN Long-Term Cost Calculator
const vpnFirstTerm = ref(49)
const vpnFirstMonths = ref(12)
const vpnRenewalYearly = ref(119)
const vpnFx = ref(7.25)
const vpnCost24 = computed(() => {
  const firstUsd = vpnFirstTerm.value
  const remainMonths = Math.max(0, 24 - vpnFirstMonths.value)
  const renewUsd = (remainMonths / 12) * vpnRenewalYearly.value
  const totalUsd = firstUsd + renewUsd
  return {
    totalUsd: totalUsd.toFixed(2),
    totalCny: Math.round(totalUsd * vpnFx.value),
    avgMonthlyCny: ((totalUsd * vpnFx.value) / 24).toFixed(1)
  }
})

// 4. Monthly Traffic Calculator
const tWebHours = ref(2)
const tHdHours = ref(1)
const tUhdHours = ref(0.5)
const tWorkGb = ref(15)
const estMonthlyGb = computed(() => {
  const daily = tWebHours.value * 0.18 + tHdHours.value * 2.2 + tUhdHours.value * 6.5
  return Math.round(daily * 30 + tWorkGb.value)
})

// 5. One-Time Plan Lifespan
const otTotalGb = ref(247)
const otPrice = ref(147)
const otMonthlyUsage = ref(25)
const otResult = computed(() => ({
  months: (otTotalGb.value / Math.max(1, otMonthlyUsage.value)).toFixed(1),
  perGb: (otPrice.value / Math.max(1, otTotalGb.value)).toFixed(2),
  monthlyCost: (otPrice.value / (otTotalGb.value / Math.max(1, otMonthlyUsage.value))).toFixed(1)
}))

// 6. Client Matcher
const cOs = ref('Windows')
const cFormat = ref('Clash YAML')
const matchedClients = computed(() =>
  clients.filter((c) => c.platforms.includes(cOs.value) && c.configFormats.some((f) => f.includes(cFormat.value) || cFormat.value === '全部'))
)

// 7. Fault Diagnostic Tree
const faultSymptom = ref<'sub-fail' | 'connected-no-net' | 'ai-blocked' | 'slow-peak'>('sub-fail')
const FAULT_GUIDE: Record<string, { title: string; checks: string[]; link: string }> = {
  'sub-fail': {
    title: '订阅链接导入失败 / 无法更新',
    checks: [
      '确认当前机场是否支持第三方订阅（例如隐形人、SOGO云等仅提供专属客户端，不提供订阅链接）。',
      '检查客户端内核版本：VLESS / Hysteria 2 需 Mihomo、Xray 或 sing-box 新版内核，旧版原版 Clash 不兼容。',
      '排查本地系统时间偏差（误差超过 90 秒会导致 TLS/VMess/VLESS 握手失败）与代理软件自身是否开启了全局代理导致拉取环路。'
    ],
    link: '/help/troubleshooting/'
  },
  'connected-no-net': {
    title: '节点有延迟但网页打不开',
    checks: [
      '检查系统代理（System Proxy）或 TUN 模式是否真正开启，以及浏览器是否安装了冲突的代理插件。',
      '核对 DNS 污染/解析设置，尝试开启 Fake-IP 或使用客户端内置安全 DNS。',
      '确认套餐流量是否已用尽或已过期。'
    ],
    link: '/help/troubleshooting/'
  },
  'ai-blocked': {
    title: 'ChatGPT / Claude / Gemini 提示地区不可用或风控',
    checks: [
      '香港节点通常不支持 OpenAI / Claude / Gemini 官方直接访问，请切换至日本、新加坡、台湾或美国节点。',
      '同地区不同节点的落地 IP 质量差异极大，优先切换标注“原生/AI 可用”的独立节点并清理浏览器 Cookie。',
      '品牌资料标注支持不等于全部节点长期可用，遇风控时需切换落地地区。'
    ],
    link: '/scenarios/'
  },
  'slow-peak': {
    title: '晚高峰（20:00–23:30）明显变慢或掉线',
    checks: [
      '确认所连节点是公网直连/普通中转还是 IEPL/IPLC 专线；晚高峰跨网拥堵主要发生在出口公网段。',
      '在客户端内手动测试同地区不同编号节点，避开默认排在首位的高负载节点。',
      '注意单次非晚高峰测速不能代表晚高峰表现，切勿仅凭非晚高峰数据判断稳定性。'
    ],
    link: '/lab/airport-performance/'
  }
}

// 8. Data Evidence Explorer
const evFilter = ref<'all' | 'has-speed' | 'conflicts'>('has-speed')
const evidenceRows = computed(() =>
  airportBrands.filter((b) => {
    if (evFilter.value === 'has-speed') return b.speedTest.records.length > 0
    if (evFilter.value === 'conflicts') return b.conflicts.length > 0
    return true
  })
)
</script>

<template>
  <div class="dci-toolbox">
    <div class="dci-tool-nav">
      <button :class="{ active: activeTool === 'selector' }" @click="activeTool = 'selector'">1. 双体系选择器</button>
      <button :class="{ active: activeTool === 'matcher' }" @click="activeTool = 'matcher'">2. 机场套餐匹配器</button>
      <button :class="{ active: activeTool === 'vpn-cost' }" @click="activeTool = 'vpn-cost'">3. VPN续费成本计算</button>
      <button :class="{ active: activeTool === 'traffic' }" @click="activeTool = 'traffic'">4. 月度流量估算</button>
      <button :class="{ active: activeTool === 'onetime' }" @click="activeTool = 'onetime'">5. 不限时周期估算</button>
      <button :class="{ active: activeTool === 'client' }" @click="activeTool = 'client'">6. 客户端匹配器</button>
      <button :class="{ active: activeTool === 'fault' }" @click="activeTool = 'fault'">7. 故障诊断树</button>
      <button :class="{ active: activeTool === 'evidence' }" @click="activeTool = 'evidence'">8. 数据证据查询</button>
    </div>

    <div class="dci-tool-panel">
      <!-- 1. Dual Selector -->
      <div v-if="activeTool === 'selector'" class="dci-tool-grid">
        <div class="dci-form">
          <label>主力设备
            <select v-model="selDevice">
              <option>Windows</option><option>macOS</option><option>iOS</option><option>Android</option><option>Linux</option><option>OpenWrt 路由器</option>
            </select>
          </label>
          <label>月度预算（CNY）：<strong class="dci-mono">¥{{ selBudget }}</strong>
            <input type="range" v-model.number="selBudget" min="5" max="150" step="5" />
          </label>
          <label>核心需求场景
            <select v-model="selNeed">
              <option value="ai">AI 办公（ChatGPT / Claude / Gemini）</option>
              <option value="streaming">流媒体（Netflix / Disney+ / YouTube）</option>
              <option value="office">日常跨境办公与资料查阅</option>
              <option value="privacy">强隐私管辖与独立安全审计</option>
              <option value="backup">低频使用 / 备用网络</option>
            </select>
          </label>
          <label>是否需要 Clash / 小火箭等第三方客户端
            <select v-model="selThirdParty">
              <option value="either">都可以</option>
              <option value="yes">需要第三方订阅导入</option>
              <option value="no">更偏好下载登录即用的专属客户端</option>
            </select>
          </label>
        </div>
        <div class="dci-result-box">
          <span class="dci-badge dci-badge--primary">匹配建议方向</span>
          <h4>{{ selectorOutput.system }}</h4>
          <p>{{ selectorOutput.reason }}</p>
          <ul>
            <li v-for="c in selectorOutput.candidates" :key="c.name">
              <a :href="c.link">{{ c.name }} →</a>
            </li>
          </ul>
          <p class="dci-mini-note">说明：匹配基于本站已录真实数据结构，不收集您的账号或订阅密钥。</p>
        </div>
      </div>

      <!-- 2. Airport Plan Matcher -->
      <div v-else-if="activeTool === 'matcher'">
        <div class="dci-inline-form">
          <label>计费周期
            <select v-model="mCycle">
              <option value="monthly">月付</option>
              <option value="yearly">年付 / 365天</option>
              <option value="one-time">一次性不限时</option>
            </select>
          </label>
          <label>最高实际付款（¥）：<input type="number" v-model.number="mMaxPrice" min="5" max="1500" /></label>
          <label>最低流量（GB）：<input type="number" v-model.number="mMinTraffic" min="10" max="2000" /></label>
        </div>
        <div class="dci-table-wrap">
          <table class="dci-table">
            <thead>
              <tr><th>品牌</th><th>套餐名称</th><th>实际付款</th><th>流量与周期</th><th>档案</th></tr>
            </thead>
            <tbody>
              <tr v-for="p in matchedPlans" :key="p.planId">
                <td><strong>{{ p.brandName }}</strong></td>
                <td>{{ p.name }}</td>
                <td class="dci-mono"><strong>¥{{ p.priceCny }}</strong></td>
                <td>{{ p.trafficDisplay }}（{{ p.trafficCycle === 'yearly-total' ? '全年总流量' : p.trafficCycleLabel }}）</td>
                <td><a :href="`/brands/airport/${p.brandId}/`">查看详情 →</a></td>
              </tr>
              <tr v-if="!matchedPlans.length">
                <td colspan="5" style="text-align:center;color:var(--dci-text-muted)">当前条件下无匹配在录套餐，请放宽预算或流量阈值。</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 3. VPN Long-term Cost -->
      <div v-else-if="activeTool === 'vpn-cost'" class="dci-tool-grid">
        <div class="dci-form">
          <label>首期活动付款（USD）：<input type="number" v-model.number="vpnFirstTerm" /></label>
          <label>首期时长（月）：<input type="number" v-model.number="vpnFirstMonths" min="1" max="24" /></label>
          <label>续费年价（USD/年）：<input type="number" v-model.number="vpnRenewalYearly" /></label>
          <label>参考汇率（USD→CNY）：<input type="number" step="0.05" v-model.number="vpnFx" /></label>
        </div>
        <div class="dci-result-box">
          <span class="dci-badge dci-badge--vpn">24个月真实持有成本</span>
          <h4 class="dci-mono">约 ¥{{ vpnCost24.totalCny }}（\${{ vpnCost24.totalUsd }}）</h4>
          <p>折合 24 个月平均月成本：<strong class="dci-mono">¥{{ vpnCost24.avgMonthlyCny }}/月</strong></p>
          <p class="dci-mini-note">提示：国际商业 VPN 常见“首期低价、续费高价”，请以官网结账页实时汇率与续费条款为准。</p>
        </div>
      </div>

      <!-- 4. Monthly Traffic -->
      <div v-else-if="activeTool === 'traffic'" class="dci-tool-grid">
        <div class="dci-form">
          <label>每日网页/AI/办公时长（小时）：<input type="number" step="0.5" v-model.number="tWebHours" /></label>
          <label>每日 1080P 视频时长（小时）：<input type="number" step="0.5" v-model.number="tHdHours" /></label>
          <label>每日 4K 视频时长（小时）：<input type="number" step="0.5" v-model.number="tUhdHours" /></label>
          <label>每月文件/代码/云盘传输（GB）：<input type="number" v-model.number="tWorkGb" /></label>
        </div>
        <div class="dci-result-box">
          <span class="dci-badge dci-badge--airport">预估月度流量需求</span>
          <h4 class="dci-mono">约 {{ estMonthlyGb }} GB / 月</h4>
          <p v-if="estMonthlyGb <= 70">建议区间：轻度档（60–70GB/月，如光速云轻量版 ¥99/年·69GB/月）。</p>
          <p v-else-if="estMonthlyGb <= 180">建议区间：主力月付档（120–168GB/月，如光速云极速版 ¥25/月·168GB）。</p>
          <p v-else>建议区间：大流量档（300GB–1TB/月，可对比光速云量子版、小明 Cloud 等）。</p>
        </div>
      </div>

      <!-- 5. One-Time Lifespan -->
      <div v-else-if="activeTool === 'onetime'" class="dci-tool-grid">
        <div class="dci-form">
          <label>一次性套餐总流量（GB）：<input type="number" v-model.number="otTotalGb" /></label>
          <label>套餐实际付款金额（¥）：<input type="number" v-model.number="otPrice" /></label>
          <label>预计每月消耗（GB）：<input type="number" v-model.number="otMonthlyUsage" min="1" /></label>
        </div>
        <div class="dci-result-box">
          <span class="dci-badge dci-badge--primary">一次性流量周期估算</span>
          <h4 class="dci-mono">预计可用约 {{ otResult.months }} 个月</h4>
          <p>每 GB 购买成本：<strong class="dci-mono">¥{{ otResult.perGb }}/GB</strong> · 折合月均：<strong class="dci-mono">¥{{ otResult.monthlyCost }}/月</strong></p>
          <p class="dci-mini-note">风险提示：不限时流量套餐仅代表流量无固定月清零，不代表服务商永久运营。</p>
        </div>
      </div>

      <!-- 6. Client Matcher -->
      <div v-else-if="activeTool === 'client'">
        <div class="dci-inline-form">
          <label>操作系统
            <select v-model="cOs">
              <option>Windows</option><option>Android</option><option>iOS</option><option>macOS</option><option>Linux</option><option>OpenWrt</option>
            </select>
          </label>
          <label>订阅/配置格式
            <select v-model="cFormat">
              <option value="全部">全部格式</option>
              <option value="Clash YAML">Clash YAML</option>
              <option value="sing-box">sing-box</option>
              <option value="通用订阅">通用订阅</option>
            </select>
          </label>
        </div>
        <div class="dci-client-chips">
          <div v-for="c in matchedClients" :key="c.clientId" class="dci-card">
            <strong>{{ c.name }}</strong>
            <div class="dci-mini-note">{{ c.cores.join(' / ') }} · {{ c.pricingModel }}</div>
            <p style="font-size:13px;margin:6px 0">{{ c.highlights }}</p>
            <a :href="c.officialUrl" target="_blank" rel="noopener noreferrer" style="font-size:12.5px">官方项目/下载渠道 ↗</a>
          </div>
        </div>
      </div>

      <!-- 7. Fault Tree -->
      <div v-else-if="activeTool === 'fault'">
        <div class="dci-inline-form">
          <label>选择遇到的典型现象
            <select v-model="faultSymptom">
              <option value="sub-fail">订阅链接导入失败 / 无法更新</option>
              <option value="connected-no-net">节点有延迟但网页打不开</option>
              <option value="ai-blocked">ChatGPT / Claude / Gemini 提示不可用</option>
              <option value="slow-peak">晚高峰明显变慢或掉线</option>
            </select>
          </label>
        </div>
        <div class="dci-result-box">
          <h4>{{ FAULT_GUIDE[faultSymptom].title }}</h4>
          <ol>
            <li v-for="step in FAULT_GUIDE[faultSymptom].checks" :key="step">{{ step }}</li>
          </ol>
          <a :href="FAULT_GUIDE[faultSymptom].link">查看完整故障排查文档 →</a>
        </div>
      </div>

      <!-- 8. Evidence Explorer -->
      <div v-else>
        <div class="dci-inline-form">
          <label>筛选视角
            <select v-model="evFilter">
              <option value="has-speed">含历史测速记录的品牌（15家）</option>
              <option value="conflicts">存在待核实/差异说明的品牌</option>
              <option value="all">全部 32 家机场品牌证据总表</option>
            </select>
          </label>
        </div>
        <div class="dci-table-wrap">
          <table class="dci-table">
            <thead>
              <tr><th>品牌</th><th>记录日期</th><th>测速状态</th><th>香港记录</th><th>冲突/核实说明</th></tr>
            </thead>
            <tbody>
              <tr v-for="b in evidenceRows" :key="b.brandId">
                <td><a :href="`/brands/airport/${b.slug}/`"><strong>{{ b.name }}</strong></a></td>
                <td class="dci-mono">{{ b.speedTest.date }}</td>
                <td><span class="dci-badge dci-badge--warn">{{ b.speedTest.status }}</span></td>
                <td class="dci-mono">
                  <template v-if="b.speedTest.records.find((r) => r.region === '香港')">
                    {{ b.speedTest.records.find((r) => r.region === '香港')?.latencyMs }}ms /
                    {{ b.speedTest.records.find((r) => r.region === '香港')?.downloadMbps }}Mbps
                  </template>
                  <template v-else>—</template>
                </td>
                <td>{{ b.conflicts[0] || '无现存冲突' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dci-tool-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}
.dci-tool-nav button {
  padding: 7px 12px;
  border-radius: 9px;
  border: 1px solid var(--dci-border);
  background: #fff;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}
.dci-tool-nav button.active {
  background: var(--dci-primary);
  color: #fff;
  border-color: var(--dci-primary);
}
.dci-tool-panel {
  background: #fff;
  border: 1px solid var(--dci-border);
  border-radius: 14px;
  padding: 20px;
  box-shadow: var(--dci-shadow);
}
.dci-tool-grid {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 20px;
}
@media (max-width: 768px) {
  .dci-tool-grid { grid-template-columns: 1fr; }
}
.dci-form {
  display: grid;
  gap: 12px;
}
.dci-form label, .dci-inline-form label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: var(--dci-primary);
}
.dci-form input[type="number"], .dci-form select, .dci-inline-form input, .dci-inline-form select {
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid var(--dci-border);
  font-size: 14px;
}
.dci-inline-form {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 14px;
}
.dci-result-box {
  background: #F8FAFC;
  border: 1px solid var(--dci-border);
  border-radius: 12px;
  padding: 16px 18px;
}
.dci-result-box h4 {
  margin: 10px 0 8px !important;
  font-size: 18px !important;
  color: var(--dci-primary);
}
.dci-mini-note {
  font-size: 12px;
  color: var(--dci-text-muted);
  margin-top: 10px !important;
}
.dci-client-chips {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
}
</style>
