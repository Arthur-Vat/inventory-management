<template>
  <div>
    <h1>Contacts</h1>
    <div style="margin-bottom: 9px">
      <input v-model="q" placeholder="Search contacts" style="padding: 5px; width: 220px" />
      <button style="margin-left: 6px" @click="q = ''">Clear</button>
    </div>
    <table>
      <tr><th>Name</th><th>Company</th><th>Email</th><th>Stage</th></tr>
      <tr v-for="c in filtered" :key="c.id">
        <td>{{ c.name }}</td><td>{{ c.company }}</td><td>{{ c.email }}</td>
        <td><span :class="'stage ' + c.stage.toLowerCase()">{{ c.stage }}</span></td>
      </tr>
    </table>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { contacts } from '../data'

const q = ref('')
const filtered = computed(() => contacts.filter(c => (c.name + c.company).toLowerCase().includes(q.value.toLowerCase())))
</script>

<style scoped>
.stage { padding: 2px 6px; font-size: 12px; }
.customer { background: #c8f7c5; }
.lead { background: #ffeaa7; }
.prospect { background: #dfe6e9; }
</style>
