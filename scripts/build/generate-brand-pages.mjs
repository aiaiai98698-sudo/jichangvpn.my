import fs from 'node:fs'
import path from 'node:path'

const WORKSPACE = process.cwd()
const brands = JSON.parse(fs.readFileSync(path.join(WORKSPACE, 'data/airport-brands.json'), 'utf-8'))
const plans = JSON.parse(fs.readFileSync(path.join(WORKSPACE, 'data/plans.json'), 'utf-8'))

let generatedCount = 0

const HANDCRAFTED_SLUGS = new Set([
  'guangsu',
  'twilight',
  'flycat',
  'breezenet',
  'xingdaomeng',
  'xiaoming-cloud',
  'ermaoyun'
])

for (const b of brands) {
  // Keep hand-crafted flagship brand reviews untouched
  if (HANDCRAFTED_SLUGS.has(b.slug)) continue

  const dir = path.join(WORKSPACE, 'brands', 'airport', b.slug)
  fs.mkdirSync(dir, { recursive: true })

  const bPlans = plans.filter((p) => p.brandId === b.brandId)
  const currentPlans = bPlans.filter((p) => !p.isHistorical)
  const historicalPlans = bPlans.filter((p) => p.isHistorical)

  const planTable = (list) => {
    if (!list.length) return '当前资料未提供完整套餐表，仅保留基础数据摘要，不得依据折算约数自行推算实际付款金额。'
    const header = '| 套餐名称 | 计费方式 | 实际付款（CNY） | 流量 | 流量周期 | 状态 |\n|---|---|---:|---|---|---|\n'
    const rows = list
      .map((p) => {
        const eq = p.monthlyEquivalentCny && p.billingCycle !== 'monthly' ? `（折合 ¥${p.monthlyEquivalentCny}/月）` : ''
        const cycleWarn = p.trafficCycle === 'yearly-total' ? '**全年总流量（非每月重置）**' : p.trafficCycleLabel
        return `| ${p.name} | ${p.billingCycleLabel} | ¥${p.priceCny}${eq} | ${p.trafficDisplay} | ${cycleWarn} | ${p.dataStatus} |`
      })
      .join('\n')
    return header + rows
  }

  const speedTable = b.speedTest.records.length
    ? `| 地区 | 记录延迟 | 记录下载速度 |\n|---|---:|---:|\n` +
      b.speedTest.records.map((r) => `| ${r.region} | ${r.latencyMs}ms | ${r.downloadMbps}Mbps |`).join('\n')
    : `> ${b.speedTest.summaryNote}`

  const conflictsMd = b.conflicts.length
    ? b.conflicts.map((c) => `- ${c}`).join('\n')
    : '- 当前无已登记来源冲突；现行价格、优惠码及测速均以服务商最新页面与实测为准。'

  const candidateMd =
    b.affiliate.candidateUrls && b.affiliate.candidateUrls.length > 1
      ? `\n### 候选推广链接记录（待确认，暂未启用自动跳转）\n` +
        b.affiliate.candidateUrls.map((c) => `- ${c.label}：\`${c.url}\``).join('\n') +
        '\n'
      : ''

  const couponCode = b.coupons.length ? b.coupons[0].code : ''

  const md = `---
title: ${b.name}评测与品牌档案｜套餐价格、客户端兼容性与数据核实状态
description: ${b.name}品牌结构化档案：${b.entryPriceLabel}。完整记录套餐价格、线路协议、第三方客户端兼容性、历史测速证据状态与消费风险提示。
---

# ${b.name}品牌档案与评测分析

> **档案定位（Answer-First）**：${b.summary}

${b.archiveStatus === 'historical' ? '::: warning 历史扩展档案提示\n本品牌属于历史扩展档案（\`archiveStatus: historical\`），其历史套餐价格、优惠码与推广入口均**不得默认当前有效**，亦不参与本站当前在售价格排行榜。\n:::\n' : ''}

<AffiliateCta
  brandName="${b.name}"
  :url="${b.affiliate.url ? `'${b.affiliate.url}'` : 'null'}"
  :canPromote="${b.affiliate.canPromote}"
  :coupon="${couponCode ? `'${couponCode}'` : 'null'}"
/>
${candidateMd}
## 一、基础参数与数据状态

| 字段 | 资料记载 | 说明 |
|---|---|---|
| 品牌名称 | ${b.name} | 唯一标识 \`${b.slug}\` |
| 商业展示位置 | ${b.commercialRank ? `重点推荐 #${b.commercialRank}` : b.archiveStatus === 'historical' ? '历史扩展档案' : '32家完整品牌库'} | 商业顺序不影响客观价格排序 |
| 资料运营年份 | ${b.foundedYear ? `${b.foundedYear} 年` : '待核实'} | 资料记载 |
| 入门价格摘要 | ${b.entryPriceLabel} | ${b.entryPriceNote || '现行价格待核实'} |
| 线路资料 | ${b.lines.join(' / ') || '待核实'} | 品牌资料，非独立抓包验证 |
| 协议资料 | ${b.protocols.join(' / ') || '原文未标注'} | 以当期面板为准 |
| 客户端策略 | ${b.clientMode === 'both' ? '自研客户端 + 第三方订阅' : b.clientMode === 'proprietary-only' ? '仅专属客户端' : b.clientMode === 'third-party-only' ? '第三方订阅' : '待核实'} | ${b.thirdPartySupport.note} |
| 优惠码资料 | ${b.coupons.length ? b.coupons.map((c) => `\`${c.code}\`（${c.note}）`).join('；') : '未提供/待核实'} | 有效性待核实 |
| 来源与更新 | ${b.sourceRef} | 更新日期：${b.updatedAt} |

## 二、品牌特征（资料记载，非独立实测）

${b.highlights.length ? b.highlights.map((h) => `- ${h}`).join('\n') : '- 原始档案未提供更多独立特征条目，待后续核实补充。'}

## 三、套餐价格记录

${currentPlans.length ? planTable(currentPlans) : planTable(historicalPlans)}

${currentPlans.length && historicalPlans.length ? `\n### 历史补充套餐档案（不视为当前在售）\n\n${planTable(historicalPlans)}\n` : ''}

## 四、Dark Network Observatory：可观测性报告

<NetworkLabReport brandSlug="${b.slug}" />

### 历史测速原始表（${b.speedTest.date} · ${b.speedTest.condition}）

${speedTable}

## 五、数据审计、冲突与核实提示

${conflictsMd}

## 六、横向对比与下一步

- [在 Compare Studio 中将 ${b.name} 与光速云 / 传统 VPN 横向对比](/compare/)
- [查看第一主推品牌：光速云完整深度评测](/brands/airport/guangsu/)
- [返回 32 家机场品牌数据库](/brands/airport/)
- [查看客户端兼容性矩阵](/clients/)
`

  fs.writeFileSync(path.join(dir, 'index.md'), md, 'utf-8')
  generatedCount += 1
}

console.log(`Generated ${generatedCount} airport brand detail pages successfully.`)
