import axios from 'axios';

const API_BASE_URL = 'http://localhost:1450/api';
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

export const todoService = {
  index: () => apiClient.get('/todos'),

  create: (todoData) => apiClient.post('/todos', { todo: todoData }),

  update: (id, todoData) => apiClient.patch(`/todos/${id}`, { todo: todoData }),

  delete: (id) => apiClient.delete(`todos/${id}`)
}
