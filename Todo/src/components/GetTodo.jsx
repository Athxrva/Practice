import React from 'react';
import './GetTodo.css';

export default function GetTodo({ list }) {
  return (
    <div className="gettodo-container">
      <h2>Your Todos</h2>
      {list.length === 0 ? (
        <p>No todos available.</p>
      ) : (
        list.map((todo) => (
          <div key={todo.id} className="todo-item">
            <h3>{todo.title}</h3>
            <p>{todo.description}</p>
          </div>
        ))
      )}
    </div>
  );
}
