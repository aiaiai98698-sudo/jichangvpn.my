<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import airportBrands from '../../../data/airport-brands.json'
import vpnBrands from '../../../data/vpn-brands.json'
import clients from '../../../data/clients.json'
import geoFacts from '../../../data/geo-facts.json'

const open = ref(false)
const query = ref('')
const activeCategory = ref<'all' | 'airport' | 'vpn' | 'client' | 'faq'>('all')
const loading = ref(false)
const pagefindResults = ref<Array<{ title: string; url: string; excerpt: string; category: string }>>([])
let pagefindApi: any = null

function openModal() {
  open.value = true
}
function closeModal() {
  open.value = false
}

function handleKeydown(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    open.value = !open.value
  } else if (e.key === 'Escape' && open.value) {
    closeModal()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})

async function ensurePagefind() {
  if (pagefindApi) return pagefindApi
  try {
    const pfUrl = '/pagefind/pagefind.js'
    const mod = await import(/* @vite-ignore */ pfUrl)
    await mod.init()
    pagefindApi = mod
    return pagefindApi
  } catch {
    return null
  }
}

watch(query, async (val) => {
  const q = val.trim()
  if (!q) {
    pagefindResults.value = []
    return
  }
  loading.value = true
  const pf = await ensurePagefind()
  if (pf) {
    try {
      const res = await pf.search(q)
      const items = await Promise.all(res.results.slice(0, 12).map((r: any) => r.data()))
      pagefindResults.value = items.map((d: any) => ({
        title: d.meta?.title || d.url,
        url: d.url,
        excerpt: d.excerpt || '',
        category: d.url.includes('/brands/vpn/')
          ? 'vpn'
          : d.url.includes('/clients/')
            ? 'client'
            : d.url.includes('/help/')
              ? 'faq'
              : 'airport'
      }))
    } catch {
      pagefindResults.value = []
    }
  }
  loading.value = false
})

// Client-side structured fallback (always available even before Pagefind index or in dev)
const fallbackResults = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return []
  const list: Array<{ title: string; url: string; excerpt: string; category: string }> = []

  for (const b of airportBrands) {
    const hay = `${b.name} ${b.slug} ${b.summary} ${b.entryPriceLabel} ${b.protocols.join(' ')} ${b.lines.join(' ')}`.toLowerCase()
    if (hay.includes(q)) {
      list.push({
        title: `${b.name}（机场品牌档案）`,
        url: `/brands/airport/${b.slug}/`,
        excerpt: b.entryPriceLabel || b.summary.slice(0, 80),
        category: 'airport'
      })
    }
  }
  for (const v of vpnBrands) {
    const hay = `${v.name} ${v.slug} ${v.serviceTypeLabel} ${v.pricingModel} ${v.protocols.join(' ')}`.toLowerCase()
    if (hay.includes(q)) {
      list.push({
        title: `${v.name}（${v.serviceTypeLabel}）`,
        url: `/brands/vpn/#${v.slug}`,
        excerpt: v.freeTier.summary,
        category: 'vpn'
      })
    }
  }
  for (const c of clients) {
    const hay = `${c.name} ${c.platforms.join(' ')} ${c.cores.join(' ')} ${c.highlights}`.toLowerCase()
    if (hay.includes(q)) {
      list.push({
        title: `${c.name}（代理客户端）`,
        url: `/clients/`,
        excerpt: `${c.platforms.join(' / ')} · ${c.highlights}`,
        category: 'client'
      })
    }
  }
  for (const f of geoFacts) {
    const hay = `${f.question} ${f.answer}`.toLowerCase()
    if (hay.includes(q)) {
      list.push({
        title: f.question,
        url: `/help/faq/`,
        excerpt: f.answer.slice(0, 90) + '…',
        category: 'faq'
      })
    }
  }
  return list.slice(0, 15)
})

const displayResults = computed(() => {
  const base = pagefindResults.value.length > 0 ? pagefindResults.value : fallbackResults.value
  if (activeCategory.value === 'all') return base
  return base.filter((r) => r.category === activeCategory.value)
})
</script>

<template>
  <button type="button" class="dci-search-trigger" @click="openModal" aria-label="站内全文搜索">
    <span class="dci-search-icon">⌕</span>
    <span class="dci-search-placeholder">搜索品牌、套餐、VPN、客户端…</span>
    <kbd class="dci-search-kbd">Ctrl K</kbd>
  </button>

  <Teleport to="body">
    <div v-if="open" class="dci-search-overlay" @click.self="closeModal">
      <div class="dci-search-modal" role="dialog" aria-modal="true" aria-label="Pagefind 全文搜索">
        <div class="dci-search-head">
          <input
            v-model="query"
            type="search"
            class="dci-search-input"
            placeholder="输入中文或英文关键词，如：光速云、Proton VPN、Clash Verge、不限时…"
            autofocus
          />
          <button type="button" class="dci-search-close" @click="closeModal">ESC</button>
        </div>

        <div class="dci-search-tabs">
          <button :class="{ active: activeCategory === 'all' }" @click="activeCategory = 'all'">全部</button>
          <button :class="{ active: activeCategory === 'airport' }" @click="activeCategory = 'airport'">机场品牌</button>
          <button :class="{ active: activeCategory === 'vpn' }" @click="activeCategory = 'vpn'">VPN研究</button>
          <button :class="{ active: activeCategory === 'client' }" @click="activeCategory = 'client'">客户端</button>
          <button :class="{ active: activeCategory === 'faq' }" @click="activeCategory = 'faq'">问答与知识</button>
        </div>

        <div class="dci-search-body">
          <div v-if="!query.trim()" class="dci-search-hints">
            <p class="dci-search-hint-title">热门快捷检索</p>
            <div class="dci-search-chips">
              <button @click="query = '光速云'">光速云</button>
              <button @click="query = '机场与VPN'">机场与VPN</button>
              <button @click="query = 'Proton VPN'">Proton VPN</button>
              <button @click="query = 'Clash Verge'">Clash Verge</button>
              <button @click="query = '不限时'">不限时</button>
              <button @click="query = '小明'">小明 Cloud</button>
            </div>
          </div>

          <div v-else-if="loading" class="dci-search-empty">正在检索 Pagefind 中文索引…</div>

          <div v-else-if="displayResults.length === 0" class="dci-search-empty">
            未找到与“{{ query }}”匹配的内容，请尝试切换分类或使用品牌简称。
          </div>

          <ul v-else class="dci-search-list">
            <li v-for="item in displayResults" :key="item.url + item.title">
              <a :href="item.url" @click="closeModal">
                <div class="dci-search-item-title">{{ item.title }}</div>
                <div class="dci-search-item-excerpt" v-html="item.excerpt" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.dci-search-trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  margin-right: 12px;
  background: #F5F7FA;
  border: 1px solid var(--dci-border);
  border-radius: 10px;
  color: var(--dci-text-muted);
  font-size: 13px;
  cursor: pointer;
  transition: border-color 0.18s ease, background 0.18s ease;
}
.dci-search-trigger:hover {
  border-color: var(--dci-airport);
  background: #fff;
  color: var(--dci-text);
}
.dci-search-kbd {
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 5px;
  background: #fff;
  border: 1px solid var(--dci-border);
  color: var(--dci-text-muted);
}
@media (max-width: 960px) {
  .dci-search-placeholder, .dci-search-kbd { display: none; }
}
.dci-search-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(16, 29, 48, 0.56);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding-top: 8vh;
}
.dci-search-modal {
  width: min(680px, 92vw);
  background: #fff;
  border-radius: 16px;
  border: 1px solid var(--dci-border);
  box-shadow: 0 24px 60px rgba(16, 29, 48, 0.28);
  overflow: hidden;
}
.dci-search-head {
  display: flex;
  align-items: center;
  padding: 14px 16px;
  border-bottom: 1px solid var(--dci-border);
  gap: 10px;
}
.dci-search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 15px;
  color: var(--dci-text);
}
.dci-search-close {
  border: 1px solid var(--dci-border);
  background: #F8FAFC;
  border-radius: 6px;
  padding: 3px 8px;
  font-size: 12px;
  cursor: pointer;
}
.dci-search-tabs {
  display: flex;
  gap: 6px;
  padding: 10px 16px;
  background: #F8FAFC;
  border-bottom: 1px solid var(--dci-border);
  overflow-x: auto;
}
.dci-search-tabs button {
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  border: 1px solid var(--dci-border);
  background: #fff;
  color: var(--dci-text-muted);
  cursor: pointer;
}
.dci-search-tabs button.active {
  background: var(--dci-primary);
  color: #fff;
  border-color: var(--dci-primary);
}
.dci-search-body {
  max-height: 55vh;
  overflow-y: auto;
  padding: 14px 16px;
}
.dci-search-hint-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--dci-text-muted);
  margin: 0 0 10px;
}
.dci-search-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.dci-search-chips button {
  padding: 5px 12px;
  border-radius: 8px;
  border: 1px solid var(--dci-border);
  background: #F5F7FA;
  font-size: 13px;
  cursor: pointer;
}
.dci-search-chips button:hover {
  border-color: var(--dci-airport);
  color: var(--dci-airport);
}
.dci-search-empty {
  text-align: center;
  padding: 28px 12px;
  color: var(--dci-text-muted);
  font-size: 14px;
}
.dci-search-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
}
.dci-search-list a {
  display: block;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid #EEF2F6;
  text-decoration: none;
  color: var(--dci-text);
}
.dci-search-list a:hover {
  background: #F5F9FF;
  border-color: var(--dci-airport-border);
}
.dci-search-item-title {
  font-weight: 700;
  font-size: 14px;
  color: var(--dci-primary);
}
.dci-search-item-excerpt {
  font-size: 12.5px;
  color: var(--dci-text-muted);
  margin-top: 4px;
  line-height: 1.5;
}
</style>
