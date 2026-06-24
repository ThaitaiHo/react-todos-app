import React from 'react';

function TodoItem({todo, onToggle, onDelete}) {
  return (
    <li className={`todo-item ${todo.complete ? 'complete' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id, todo.completed)}
      />

      <span className='todo-title'>{todo.title}</span>

      <button
        onClick={()=> onDelete(todo.id)}
        className = "btn-delete"
      ></button>
    </li>
  )
};

export default TodoItem;
