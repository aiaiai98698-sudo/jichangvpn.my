<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  brandName: string
  url?: string | null
  canPromote?: boolean
  coupon?: string | null
  label?: string
  compact?: boolean
}>()

const copied = ref(false)
async function copyCoupon() {
  if (!props.coupon) return
  try {
    await navigator.clipboard.writeText(props.coupon)
    copied.value = true
    setTimeout(() => { copied.value = false }, 1800)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <div class="dci-aff-box" :class="{ compact }">
    <div class="dci-aff-actions">
      <a
        v-if="canPromote && url"
        :href="url"
        target="_blank"
        rel="nofollow sponsored noopener"
        class="dci-btn dci-btn--primary"
      >
        {{ label || `前往 ${brandName} 推广注册入口 ↗` }}
      </a>
      <span v-else class="dci-badge dci-badge--warn">
        推广入口待核实 / 历史档案暂不自动启用
      </span>

      <button
        v-if="coupon"
        type="button"
        class="dci-btn dci-btn--ghost"
        @click="copyCoupon"
      >
        {{ copied ? `已复制优惠码 ${coupon}` : `优惠码：${coupon}（点击复制）` }}
      </button>
    </div>
    <p class="dci-aff-notice">
      含推广链接，通过链接注册可能为本站带来佣金。本站非 {{ brandName }} 官方主体，现行价格、优惠码与条款以服务商官网下单页为准。
    </p>
  </div>
</template>

<style scoped>
.dci-aff-box {
  padding: 16px 18px;
  background: #F8FAFC;
  border: 1px solid var(--dci-border);
  border-radius: 12px;
  margin: 14px 0;
}
.dci-aff-box.compact {
  padding: 12px 14px;
  margin: 10px 0 0;
}
.dci-aff-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.dci-aff-notice {
  margin: 8px 0 0 !important;
  font-size: 12px;
  color: var(--dci-text-muted);
  line-height: 1.5;
}
</style>
