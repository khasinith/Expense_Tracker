import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import Dashboard from './pages/Dashboard.vue'
import Transactions from './pages/Transactions.vue'
import Budgets from './pages/Budgets.vue'
import './style.css'
const router = createRouter({ history: createWebHistory(), routes: [
 { path: '/', component: Dashboard }, { path: '/transactions', component: Transactions }, { path: '/budgets', component: Budgets }
]})
createApp(App).use(router).mount('#app')