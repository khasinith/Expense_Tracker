import { reactive } from 'vue'
export const store = reactive({
 transactions: [
  {id:1,title:'Grocery shopping',category:'Food & Drink',date:'2026-12-08',amount:42.80,kind:'expense',icon:'🛒',color:'peach'},
  {id:2,title:'Monthly salary',category:'Income',date:'2026-12-08',amount:1850,kind:'income',icon:'💼',color:'mint'},
  {id:3,title:'Coffee with friends',category:'Food & Drink',date:'2026-12-07',amount:8.50,kind:'expense',icon:'☕',color:'peach'},
  {id:4,title:'Netflix subscription',category:'Entertainment',date:'2026-12-06',amount:12.99,kind:'expense',icon:'🎬',color:'lavender'},
  {id:5,title:'Bus & commute',category:'Transport',date:'2026-12-05',amount:18.00,kind:'expense',icon:'🚌',color:'blue'},
  {id:6,title:'New sneakers',category:'Shopping',date:'2026-12-04',amount:76.00,kind:'expense',icon:'👟',color:'pink'},
  {id:7,title:'Freelance project',category:'Income',date:'2026-12-03',amount:320,kind:'income',icon:'✨',color:'mint'},
  {id:8,title:'Electricity bill',category:'Bills',date:'2026-12-02',amount:35.20,kind:'expense',icon:'⚡',color:'yellow'}
 ],
 budgets: [
  {name:'Food & Drink',icon:'🍜',spent:245,budget:400,color:'#ff987d'},
  {name:'Shopping',icon:'🛍️',spent:180,budget:250,color:'#a99af7'},
  {name:'Transport',icon:'🚗',spent:82,budget:150,color:'#69b9e8'},
  {name:'Entertainment',icon:'🎧',spent:65,budget:120,color:'#f2c35b'},
  {name:'Bills',icon:'🏠',spent:110,budget:200,color:'#75c9a7'}
 ],
 addTransaction(tx){ this.transactions.unshift({...tx,id:Date.now()}) }
})
export const money = n => '$' + Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})