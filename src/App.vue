<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import AddTransaction from './components/AddTransaction.vue'
const route=useRoute(), showAdd=ref(false)
const nav=[{to:'/',label:'Overview',icon:'◫'},{to:'/transactions',label:'Transactions',icon:'↔'},{to:'/budgets',label:'Budgets',icon:'◷'}]
</script>
<template>
<div class="app-shell">
 <aside class="sidebar">
  <div class="brand"><span class="brand-mark">p</span><span>Pocketwise</span></div>
  <div class="workspace-label">WORKSPACE</div>
  <nav><RouterLink v-for="item in nav" :key="item.to" :to="item.to" class="nav-link" :class="{active:route.path===item.to}"><span class="nav-icon">{{item.icon}}</span>{{item.label}}<span v-if="item.to==='/'" class="nav-dot"></span></RouterLink></nav>
  <div class="side-bottom"><div class="upgrade-card"><div class="spark">✦</div><strong>Make money<br>management easy</strong><p>Get the full picture of your finances.</p><button @click="showAdd=true">＋ Add transaction</button></div><div class="profile"><div class="avatar">S</div><div><strong>Sinith</strong><small>Personal account</small></div><span class="more">···</span></div></div>
 </aside>
 <main class="main">
  <header class="topbar"><div class="breadcrumb">My finances <span>/</span> <b>{{route.path==='/'?'Overview':route.path==='/transactions'?'Transactions':'Budgets'}}</b></div><div class="top-actions"><span class="date-pill">◷ &nbsp; December 2026</span><button class="icon-button" aria-label="Notifications">♧</button><button class="avatar mini">S</button></div></header>
  <div class="page-wrap"><RouterView/><footer>Made for your money goals <span>✦</span></footer></div>
 </main>
 <AddTransaction v-if="showAdd" @close="showAdd=false"/>
 <button class="floating-add" @click="showAdd=true">＋ <span>New transaction</span></button>
</div>
</template>