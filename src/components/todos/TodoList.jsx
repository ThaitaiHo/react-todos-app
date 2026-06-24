import React from 'react'
import { useState, useEffect } from 'react'
import { todoService } from '../../services/todoService'
import TodoForm from './TodoForm'
import TodoItem from './TodoItem'

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTodo();
  }, [])

  const fetchTodo = async () => {
    try {
      const response = await todoService.index();
      setTodos(response.data.data || [])
      setError(null)
    } catch (err) {
      console.error('Lỗi fetch:', err);
      setError('Không thể tải danh sách công việc');
    } finally {
      setLoading(false);
    }
  }

  const handleAddTodo = async (title) => {
    if (!title.trim()) return;

    try {
      const response = await todoService.create({
        title: title,
        completed: false
      })
      setTodos([response.data.data, ...todos])
    } catch(err) {
      console.error('Lỗi add:', err);
      setError('Không thể thêm công việc');
    }
  }

  const handleToggleComplete = async (id, currentStatus) => {
    try {
      const response = await todoService.update(id, {
        completed: !currentStatus
      })
      setTodos(todos.map(todo => todo.id === id ? response.data.data : todo));
    } catch (err) {
      console.error('Lỗi update:', err);
      setError('Không thể update công việc');
    }
  }

  const handleDeleteTodo = async (id) => {
    if (!window.confirm('Xác nhận xóa?')) return;
    
    try {
      await todoService.delete(id);
      // 📌 GIẢI THÍCH: Cập nhật state bằng cách lọc bỏ todo đã xóa
      setTodos(todos.filter(todo => todo.id !== id));
    } catch (err) {
      console.error('Lỗi xóa:', err);
      setError('Không thể xóa công việc');
    }
  };

  if (loading) return <div className="loading">Đang tải...</div>;

  return (
    <div style={styles.container}>
      <h1>📋 Quản lý Công việc</h1>
      <p style={styles.subtitle}>Tổng số: {todos.length} công việc</p>
      
      {error && <div className="error">{error}</div>}

      <TodoForm onAdd={handleAddTodo} />

      <ul className="todo-list">
        {todos.length === 0 ? (
          <p className="empty">🎉 Chưa có công việc nào! Hãy thêm mới.</p>
        ) : (
          todos.map(todo => (
            <TodoItem 
              key={todo.id}
              todo={todo}
              onToggle={handleToggleComplete}
              onDelete={handleDeleteTodo}
            />
          ))
        )}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '600px',
    margin: '30px auto',
    padding: '20px',
  },
  subtitle: {
    color: 'rgb(145 193 255)',
    textAlign: 'center',
    marginBottom: '20px',
  }
};

export default TodoList;
