<template>
  <div>
    <h1>Home</h1>
    <div class="stats">
      <div class="box stat"><div class="label">Contacts</div><div class="num">{{ contacts.length }}</div></div>
      <div class="box stat"><div class="label">Open deals</div><div class="num">{{ openDeals.length }}</div></div>
      <div class="box stat"><div class="label">Pipeline value</div><div class="num">${{ pipeline.toLocaleString() }}</div></div>
    </div>
    <div class="box">
      <h3 style="margin-top: 3px">Recent deals</h3>
      <ul><li v-for="d in deals" :key="d.id">{{ d.title }} - {{ d.company }} ({{ d.status }})</li></ul>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { contacts, deals } from '../data'

const openDeals = computed(() => deals.filter(d => d.status === 'Open'))
const pipeline = computed(() => openDeals.value.reduce((s, d) => s + d.value, 0))
</script>

<style scoped>
.stats { display: flex; gap: 11px; }
.stat { flex: 1; padding: 20px 13px; }
.label { color: #777; font-size: 13px; }
.num { font-size: 31px; font-weight: bold; margin-top: 6px; }
</style>
