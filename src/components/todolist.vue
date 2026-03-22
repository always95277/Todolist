<template>
  <div class="page">
    <div class="card">
      <h2 class="zt">待办事项清单</h2>
      <div class="input-container">
        <input
          v-model="newTodo"
          type="text"
          class="input"
          placeholder="添加新的待办事项..."
          @keyup.enter="addTodo"
        />
        <button class="tj" @click="addTodo">+</button>
      </div>
      <div class="info-bar">
        <div class="stats">
          总计：{{ total }} | 已完成：{{ completed }} | 待完成：{{ pending }}
        </div>
        <button
          class="del"
          @click="batchDelete"
          :disabled="selectedIds.length === 0"
        >
          <img src="/shanchu.png" class="delete-icon" alt="删除" />
          批量删除
        </button>
      </div>
      <div class="table-container">
        <table class="todo-table">
          <thead>
            <tr>
              <th><input type="checkbox" v-model="isAllSelected" @change="selectAll" class="checkbox" /></th>
              <th>名称</th>
              <th>状态</th>
              <th>创建时间</th>
              <th>修改时间</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in todoList" :key="item.id">
              <td><input type="checkbox" v-model="selectedIds" :value="item.id" class="checkbox" /></td>
              <td class="name">{{ item.name }}</td>
              <td class="status" :class="item.status" @click="toggleStatus(item)">
                {{ item.status === 'pending' ? '待完成' : '已完成' }}
              </td>
              <td class="time">{{ item.createTime }}</td>
              <td class="time">{{ item.updateTime }}</td>
              <td class="action">
                <button class="edit-btn" @click="editTodo(item)">编辑</button>
                <button class="delete-btn" @click="deleteTodo(item.id)">删除</button>
              </td>
            </tr>
            <tr v-if="todoList.length === 0">
              <td colspan="6" class="empty-state">暂无待办事项，添加一个吧！</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface TodoItem {
  id: string
  name: string
  status: 'pending' | 'completed'
  createTime: string
  updateTime: string
}

const newTodo = ref('')
const todoList = ref<TodoItem[]>([])
const selectedIds = ref<string[]>([])

const total = computed(() => todoList.value.length)
const completed = computed(() => todoList.value.filter(i => i.status === 'completed').length)
const pending = computed(() => todoList.value.filter(i => i.status === 'pending').length)

const isAllSelected = computed({
  get() {
    return todoList.value.length > 0 && selectedIds.value.length === todoList.value.length
  },
  set(val) {
    selectedIds.value = val ? todoList.value.map(i => i.id) : []
  }
})

const selectAll = () => {
  isAllSelected.value = !isAllSelected.value
}

const addTodo = () => {
  const val = newTodo.value.trim()
  if (!val) return
  const now = new Date().toLocaleString()
  todoList.value.unshift({
    id: Date.now().toString(),
    name: val,
    status: 'pending',
    createTime: now,
    updateTime: now
  })
  newTodo.value = ''
}

const toggleStatus = (item: TodoItem) => {
  item.status = item.status === 'pending' ? 'completed' : 'pending'
  item.updateTime = new Date().toLocaleString()
}

const editTodo = (item: TodoItem) => {
  const val = prompt('编辑待办事项', item.name)
  if (val?.trim()) {
    item.name = val.trim()
    item.updateTime = new Date().toLocaleString()
  }
}

const deleteTodo = (id: string) => {
  todoList.value = todoList.value.filter(i => i.id !== id)
  selectedIds.value = selectedIds.value.filter(i => i !== id)
}

const batchDelete = () => {
  if (selectedIds.value.length === 0) return
  if (confirm(`确定删除选中的 ${selectedIds.value.length} 项？`)) {
    todoList.value = todoList.value.filter(i => !selectedIds.value.includes(i.id))
    selectedIds.value = []
  }
}
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  overflow-x: hidden;
  display: flex;
  justify-content: flex-start;
  align-items: center;
}

#app {
  width: 100%;
  min-height: 100vh;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  margin-left: 200px;
}

.page {
  width: 100%;
  min-height: 100vh;
  background: #f5f7fa;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  margin: 0 auto;
  max-width: 100vw;
}

.card {
  width: 100%;
  max-width: 1400px;
  background: #fff;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  gap: 30px;
  margin: 0 auto;
  position: relative;
  top: 0;
  left: 0;
  transform: translate(0, 0);
}

.zt {
  text-align: center;
  font-size: 36px;
  background: linear-gradient(135deg, rgb(50,87,218), rgb(90,87,208));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: bold;
  margin: 0;
}

.input-container {
  display: flex;
  gap: 12px;
  align-items: center;
}

.input {
  flex: 1;
  height: 50px;
  padding: 0 20px;
  border: 1px solid #e1e5e9;
  border-radius: 12px;
  font-size: 16px;
  outline: none;
  transition: border-color 0.2s;
}

.input:focus {
  border-color: #1677ff;
}

.tj {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, rgb(37,88,251), rgb(143,135,228));
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;
}

.tj:hover {
  transform: scale(1.05);
}

.info-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: #666;
}

.stats {
  font-size: 16px;
}

.del {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: #f8f9fa;
  color: #666;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.delete-icon {
  width: 16px;
  height: 16px;
  object-fit: contain;
}

.del:hover:not(:disabled) {
  border-color: #1677ff;
  color: #1677ff;
}

.del:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.table-container {
  border: 1px solid #e1e5e9;
  border-radius: 12px;
  overflow: auto;
}

.todo-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  direction: ltr;
  text-align: left;
}

.todo-table th,
.todo-table td {
  padding: 16px 20px;
  text-align: left;
  border-bottom: 1px solid #f1f3f4;
  direction: ltr;
  text-align: left;
  white-space: nowrap;
}

.name,
.status,
.time {
  direction: ltr;
  text-align: left;
  white-space: nowrap;
}

.name {
  background: #fff;
}

.todo-table th {
  background: #f8f9fa;
  font-weight: 600;
  color: #333;
  font-size: 16px;
}

.checkbox {
  cursor: pointer;
  width: 18px;
  height: 18px;
}

.name {
  font-size: 14px;
  color: #333;
}

.status {
  font-size: 14px;
  cursor: pointer;
  font-weight: 500;
}

.status.pending {
  color: #ff7d00;
}

.status.completed {
  color: #00b42a;
}

.time {
  font-size: 14px;
  color: #999;
}

.action {
  display: flex;
  gap: 8px;
}

.edit-btn,
.delete-btn {
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  color: white;
  font-size: 12px;
  cursor: pointer;
  transition: opacity 0.2s;
}

.edit-btn {
  background: #1677ff;
}

.delete-btn {
  background: #f53f3f;
}

.edit-btn:hover,
.delete-btn:hover {
  opacity: 0.85;
}

.empty-state {
  text-align: center;
  color: #999;
  padding: 60px 0;
  font-size: 16px;
}
</style>