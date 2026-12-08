<!--
  App sidebar. Labels come from i18n and are reactive to the language switch.
  Props:  open  - mobile drawer state (owned by App.vue)
  Emits:  close - request to close the mobile drawer
-->
<template>
  <div v-if="open" class="sidebar-backdrop" @click="$emit('close')" />
  <aside class="sidebar" :class="{ 'is-open': open }" :aria-label="brand">
    <div class="sidebar-header">
      <span class="sidebar-logo" aria-hidden="true">{{ brandInitial }}</span>
      <span class="sidebar-brand">
        <span class="sidebar-brand-name">{{ brand }}</span>
        <span class="sidebar-brand-subtitle">{{ subtitle }}</span>
      </span>
    </div>

    <nav class="sidebar-nav">
      <template v-for="group in groups" :key="group.name || 'main'">
        <p v-if="group.name" class="sidebar-group-label">{{ group.name }}</p>
        <router-link
          v-for="item in group.items"
          :key="item.to"
          :to="item.to"
          class="sidebar-link"
          :exact-active-class="item.exact ? 'is-active' : ''"
          :active-class="item.exact ? '' : 'is-active'"
          :title="item.label"
        >
          <svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path v-for="(d, i) in icons[item.icon]" :key="i" :d="d" />
          </svg>
          <span class="sidebar-label">{{ item.label }}</span>
        </router-link>
      </template>
    </nav>

    <div v-if="$slots.footer" class="sidebar-footer">
      <slot name="footer" />
    </div>
  </aside>
</template>

<script setup>
import { computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from '../composables/useI18n'

const props = defineProps({
  open: { type: Boolean, default: false }
})
const emit = defineEmits(['close'])

const { t } = useI18n()

const brand = computed(() => t('nav.companyName'))
const subtitle = computed(() => t('nav.subtitle'))
const brandInitial = computed(() => brand.value.charAt(0).toUpperCase())

// Labels are computed from t() so they update when the locale changes.
const groups = computed(() => [
  {
    items: [
      { to: '/', label: t('nav.overview'), icon: 'dashboard', exact: true },
      { to: '/inventory', label: t('nav.inventory'), icon: 'box' },
      { to: '/orders', label: t('nav.orders'), icon: 'cart' },
      { to: '/spending', label: t('nav.finance'), icon: 'wallet' },
      { to: '/demand', label: t('nav.demandForecast'), icon: 'trend' },
      { to: '/reports', label: t('nav.reports'), icon: 'report' }
    ]
  }
])

// Close the mobile drawer on navigation and on Escape.
const route = useRoute()
watch(() => route.fullPath, () => emit('close'))
const onKey = (e) => { if (e.key === 'Escape' && props.open) emit('close') }
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))

// 24px outline icons (Lucide-style paths, MIT).
const icons = {
  dashboard: ['M3 3h7v9H3z', 'M14 3h7v5h-7z', 'M14 12h7v9h-7z', 'M3 16h7v5H3z'],
  box: ['M21 8l-9-5-9 5 9 5 9-5z', 'M3 8v8l9 5 9-5V8', 'M12 13v8'],
  cart: ['M3 3h2l2.4 12.2a2 2 0 0 0 2 1.8h8.2a2 2 0 0 0 2-1.6L21 8H6', 'M9 21h.01', 'M18 21h.01'],
  wallet: ['M3 7a2 2 0 0 1 2-2h14v4', 'M3 7v10a2 2 0 0 0 2 2h16V9H5a2 2 0 0 1-2-2z', 'M17 14h.01'],
  trend: ['M3 17l6-6 4 4 8-8', 'M14 7h7v7'],
  report: ['M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z', 'M14 3v6h6', 'M8 13h8', 'M8 17h5']
}
</script>

<style scoped>
.sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
  width: var(--sidebar-width);
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  background: var(--color-surface);
  border-right: 1px solid var(--color-border);
  z-index: 40;
}

.sidebar-header {
  height: var(--topbar-height);
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: 0 var(--space-5);
  border-bottom: 1px solid var(--color-border);
}

.sidebar-logo {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-md);
  background: var(--color-primary);
  color: #fff;
  display: grid;
  place-items: center;
  font-weight: 600;
  flex-shrink: 0;
}

.sidebar-brand {
  min-width: 0;
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}

.sidebar-brand-name {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sidebar-brand-subtitle {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sidebar-nav {
  flex: 1;
  overflow-y: auto;
  padding: var(--space-4) var(--space-3);
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.sidebar-group-label {
  margin: var(--space-6) var(--space-3) var(--space-2);
  font-size: var(--text-xs);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-text-subtle);
}

.sidebar-link {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  height: 36px;
  padding: 0 var(--space-3);
  border-radius: var(--radius-md);
  color: var(--color-text-muted);
  font-size: var(--text-sm);
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.15s, color 0.15s;
}

.sidebar-link:hover {
  background: var(--color-surface-muted);
  color: var(--color-text);
}

.sidebar-link.is-active {
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.sidebar-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.sidebar-label {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sidebar-footer {
  border-top: 1px solid var(--color-border);
  padding: var(--space-4) var(--space-3);
}

.sidebar-backdrop {
  display: none;
}

/* Icon rail */
@media (max-width: 1023px) and (min-width: 768px) {
  .sidebar { width: var(--sidebar-width-collapsed); }
  .sidebar-header { justify-content: center; padding: 0; }
  .sidebar-brand,
  .sidebar-label,
  .sidebar-group-label { display: none; }
  .sidebar-link { justify-content: center; padding: 0; }
}

/* Mobile drawer */
@media (max-width: 767px) {
  .sidebar {
    position: fixed;
    left: 0;
    top: 0;
    transform: translateX(-100%);
    visibility: hidden;
    transition: transform 0.2s ease, visibility 0s linear 0.2s;
    box-shadow: var(--shadow-lg);
    z-index: 50;
  }
  .sidebar.is-open {
    transform: translateX(0);
    visibility: visible;
    transition: transform 0.2s ease, visibility 0s linear 0s;
  }
  .sidebar-backdrop {
    display: block;
    position: fixed;
    inset: 0;
    background: rgb(15 23 42 / 0.4);
    z-index: 49;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sidebar, .sidebar-link { transition: none; }
}
</style>
