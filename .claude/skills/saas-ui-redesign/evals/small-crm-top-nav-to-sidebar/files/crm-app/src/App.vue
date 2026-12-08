<template>
  <NavBar />
  <div class="page">
    <router-view />
  </div>
</template>

<script>
import NavBar from './components/NavBar.vue'

export default { components: { NavBar } }
</script>

<style>
body { margin: 0; font-family: Arial, sans-serif; background: #f4f4f4; color: #222; }
.page { padding: 18px 25px; }
h1 { font-size: 26px; margin: 10px 0 22px; }
.box { background: white; border: 1px solid #ddd; padding: 15px; margin-bottom: 14px; }
table { width: 100%; border-collapse: collapse; background: white; }
th, td { padding: 7px 11px; border: 1px solid #ddd; text-align: left; }
th { background: #eee; }
button { padding: 6px 14px; background: #3b82f6; color: white; border: none; border-radius: 3px; cursor: pointer; }
</style>
