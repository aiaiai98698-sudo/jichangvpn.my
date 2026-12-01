<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useRoute, useData } from 'vitepress'
import { computed, onMounted } from 'vue'
import PagefindSearch from './components/PagefindSearch.vue'
import MobileDecisionBar from './components/MobileDecisionBar.vue'

onMounted(() => {
  // Lightweight privacy-friendly local event hook (no PII, ready for Plausible/Umami)
  if (typeof window !== 'undefined' && !(window as any).dciTrack) {
    ;(window as any).dciTrack = (event: string, payload: Record<string, any> = {}) => {
      if (typeof (window as any).plausible === 'function') {
        ;(window as any).plausible(event, { props: payload })
      } else if (typeof (window as any).umami?.track === 'function') {
        ;(window as any).umami.track(event, payload)
      }
    }
  }
})

const { Layout } = DefaultTheme
const route = useRoute()
const { frontmatter, page } = useData()

const isHome = computed(() => frontmatter.value.layout === 'home' || route.path === '/')

const LABEL_MAP: Record<string, string> = {
  airport: '机场推荐',
  vpn: 'VPN推荐',
  compare: '对比中心',
  brands: '品牌数据库',
  pricing: '套餐与价格',
  clients: '软件与客户端',
  scenarios: '使用场景',
  lab: '网络实验室',
  help: '教程与工具',
  about: '关于与透明度',
  sitemap: '网站地图',
  ranking: '排行榜',
  budget: '便宜与性价比',
  stable: '稳定与专线',
  'one-time': '不限时套餐',
  free: '免费服务分析',
  paid: '付费商业VPN',
  privacy: '隐私与安全',
  alternatives: '替代方案',
  subscription: '机场订阅指南',
  tools: '消费决策工具箱',
  troubleshooting: '故障诊断',
  risks: '消费风险',
  faq: '热门问答'
}

const breadcrumbs = computed(() => {
  const segments = route.path.replace(/^\/|\/$/g, '').split('/').filter(Boolean)
  const items = [{ text: '首页', link: '/' }]
  let acc = ''
  segments.forEach((seg, idx) => {
    acc += `/${seg}`
    const isLast = idx === segments.length - 1
    items.push({
      text: isLast && page.value.title ? page.value.title : LABEL_MAP[seg] || seg,
      link: `${acc}/`
    })
  })
  return items
})
</script>

<template>
  <Layout>
    <template #nav-bar-content-before>
      <PagefindSearch />
    </template>

    <template #doc-before>
      <nav v-if="!isHome && breadcrumbs.length > 1" class="dci-breadcrumb" aria-label="面包屑导航">
        <template v-for="(item, idx) in breadcrumbs" :key="item.link">
          <a v-if="idx < breadcrumbs.length - 1" :href="item.link">{{ item.text }}</a>
          <span v-else class="dci-breadcrumb-current">{{ item.text }}</span>
          <span v-if="idx < breadcrumbs.length - 1" class="dci-breadcrumb-sep">/</span>
        </template>
      </nav>
    </template>

    <template #doc-after>
      <div v-if="!isHome" class="dci-disclosure-bar">
        <div>
          <strong>编辑与商业透明度说明：</strong>
          本站部分外链为商业推广链接，通过链接注册可能为本站带来佣金，但不影响客观数据记录与证据状态分级。品牌测速与套餐资料以页面标注日期为准。
        </div>
        <div class="dci-disclosure-links">
          <a href="/about/">透明度与评测方法</a>
          <span>·</span>
          <a href="/sitemap/">HTML网站地图</a>
          <span>·</span>
          <a href="https://t.me/XXFF555333" target="_blank" rel="noopener noreferrer">联系站长 Telegram @XXFF555333</a>
        </div>
      </div>
      <MobileDecisionBar />
    </template>
  </Layout>
</template>

<style scoped>
.dci-breadcrumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--dci-text-muted);
  margin-bottom: 14px;
}
.dci-breadcrumb a {
  color: var(--dci-airport);
  text-decoration: none;
}
.dci-breadcrumb a:hover {
  text-decoration: underline;
}
.dci-breadcrumb-current {
  color: var(--dci-text);
  font-weight: 600;
}
.dci-breadcrumb-sep {
  color: #94A3B8;
}
.dci-disclosure-bar {
  margin-top: 24px;
  padding: 16px 20px;
  background: #F8FAFC;
  border: 1px solid var(--dci-border);
  border-radius: 12px;
  font-size: 13px;
  color: var(--dci-text-muted);
  line-height: 1.6;
}
.dci-disclosure-links {
  margin-top: 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.dci-disclosure-links a {
  color: var(--dci-primary);
  font-weight: 600;
  text-decoration: none;
}
.dci-disclosure-links a:hover {
  text-decoration: underline;
}
</style>
