<template>
  <div>
    <h1>Settings</h1>
    <div class="box">
      <label>Display name<br /><input v-model="name" style="padding: 6px; margin-top: 4px" /></label>
      <br /><br />
      <label><input type="checkbox" v-model="emails" /> Email notifications</label>
      <br /><br />
      <button @click="saved = true">Save</button>
      <span v-if="saved" style="color: green; margin-left: 10px">Saved</span>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const name = ref('Alex')
const emails = ref(true)
const saved = ref(false)
</script>
