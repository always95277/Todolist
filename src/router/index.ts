// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
// 导入 TodoList 组件
import TodoList from '../components/todolist.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: TodoList,
    },

  ],
})

export default router