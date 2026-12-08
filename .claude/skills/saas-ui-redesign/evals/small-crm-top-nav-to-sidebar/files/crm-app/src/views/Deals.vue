<template>
  <div>
    <h1>Deals</h1>
    <p style="color: #666; margin-top: -12px">Total open: ${{ openTotal.toLocaleString() }}</p>
    <table>
      <tr><th>ID</th><th>Title</th><th>Company</th><th>Value</th><th>Status</th></tr>
      <tr v-for="d in deals" :key="d.id">
        <td>{{ d.id }}</td><td>{{ d.title }}</td><td>{{ d.company }}</td><td>${{ d.value.toLocaleString() }}</td><td>{{ d.status }}</td>
      </tr>
    </table>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { deals } from '../data'

const openTotal = computed(() => deals.filter(d => d.status === 'Open').reduce((s, d) => s + d.value, 0))
</script>
