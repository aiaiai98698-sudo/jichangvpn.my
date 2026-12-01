<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vitepress'
import airportBrands from '../../../data/airport-brands.json'

const route = useRoute()
const copied = ref(false)

const currentBrand = computed(() => {
  const m = route.path.match(/^\/brands\/airport\/([^/]+)\/?$/)
  if (!m) return null
  return airportBrands.find((b) => b.slug === m[1]) || null
})

const firstCoupon = computed(() => currentBrand.value?.coupons?.[0]?.code || null)

function track(event: string, payload: Record<string, any>) {
  if (typeof window !== 'undefined' && typeof (window as any).dciTrack === 'function') {
    ;(window as any).dciTrack(event, payload)
  }
}

async function copyCode() {
  if (!firstCoupon.value) return
  try {
    await navigator.clipboard.writeText(firstCoupon.value)
    copied.value = true
    track('coupon_copy', { brand: currentBrand.value?.slug, code: firstCoupon.value })
    setTimeout(() => { copied.value = false }, 1800)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <aside v-if="currentBrand" class="dci-mobile-bar" aria-label="快捷决策操作栏">
    <div class="dci-mb-info">
      <strong>{{ currentBrand.name }}</strong>
      <span>{{ currentBrand.archiveStatus === 'historical' ? '历史档案' : '品牌档案' }}</span>
    </div>
    <div class="dci-mb-actions">
      <button v-if="firstCoupon" type="button" class="mb-btn ghost" @click="copyCode">
        {{ copied ? '已复制' : `码:${firstCoupon}` }}
      </button>
      <a href="/compare/" class="mb-btn ghost" @click="track('compare_click', { from: currentBrand.slug })">对比</a>
      <a
        v-if="currentBrand.affiliate.canPromote && currentBrand.affiliate.url"
        :href="currentBrand.affiliate.url"
        target="_blank"
        rel="nofollow sponsored noopener"
        class="mb-btn primary"
        @click="track('affiliate_click', { brand: currentBrand.slug, position: 'mobile-bar' })"
      >
        推广入口 ↗
      </a>
    </div>
  </aside>
</template>

<style scoped>
.dci-mobile-bar {
  display: none;
}
@media (max-width: 768px) {
  .dci-mobile-bar {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 60;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 10px 14px;
    background: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(10px);
    border-top: 1px solid var(--dci-border);
    box-shadow: 0 -6px 20px rgba(23, 44, 70, 0.08);
  }
  .dci-mb-info {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .dci-mb-info strong {
    font-size: 13.5px;
    color: var(--dci-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .dci-mb-info span {
    font-size: 11px;
    color: var(--dci-text-muted);
  }
  .dci-mb-actions {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }
  .mb-btn {
    padding: 7px 11px;
    border-radius: 8px;
    font-size: 12.5px;
    font-weight: 700;
    text-decoration: none;
    cursor: pointer;
    border: 1px solid var(--dci-border);
  }
  .mb-btn.ghost {
    background: #F8FAFC;
    color: var(--dci-primary);
  }
  .mb-btn.primary {
    background: var(--dci-primary);
    color: #fff;
    border-color: var(--dci-primary);
  }
}
</style>
