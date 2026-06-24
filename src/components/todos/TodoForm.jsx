import React from 'react'
import { useState } from 'react'

function TodoForm({onAdd}) {
  const [title, setTitle] = useState('')
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd(title)
    setTitle('')
  }

  return (
    <form onSubmit={(e) => handleSubmit(e)} className='todo-form'>
      <input
        type="text"
        value={title}
        onChange={(e)=> setTitle(e.target.value)}
        placeholder="Nhập công việc mới..."
        className="todo-input"
      />
      <button type='submit' className="btn-add">➕ Thêm</button>
    </form>
  );
}

export default TodoForm;
