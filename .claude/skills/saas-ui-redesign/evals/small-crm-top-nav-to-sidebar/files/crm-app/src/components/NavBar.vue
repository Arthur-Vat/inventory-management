<template>
  <div class="navbar">
    <span class="brand">Pipeline CRM</span>
    <router-link to="/">Home</router-link>
    <router-link to="/contacts">Contacts</router-link>
    <router-link to="/deals">Deals</router-link>
    <router-link to="/settings">Settings</router-link>
    <span class="user">Signed in as Alex</span>
  </div>
</template>

<style scoped>
.navbar { display: flex; align-items: center; gap: 18px; background: #1f2937; color: white; padding: 13px 20px; }
.brand { font-weight: bold; font-size: 19px; margin-right: 30px; }
.navbar a { color: #cbd5e1; text-decoration: none; }
.navbar a.router-link-exact-active { color: white; text-decoration: underline; }
.user { margin-left: auto; font-size: 13px; }
</style>
