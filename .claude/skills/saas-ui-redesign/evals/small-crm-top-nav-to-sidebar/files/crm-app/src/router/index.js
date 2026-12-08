import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Contacts from '../views/Contacts.vue'
import Deals from '../views/Deals.vue'
import Settings from '../views/Settings.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/contacts', component: Contacts },
    { path: '/deals', component: Deals },
    { path: '/settings', component: Settings }
  ]
})
