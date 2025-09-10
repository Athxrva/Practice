import React from 'react';
import './Todo.css';

export default function Todo({ title, description, setTitle, setDescription, addTodo }) {
  return (
    <div className="todo-container">
      <div className="input-group">
        <input
          type="text"
          placeholder="Enter the title here"
          className="todo-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter the details here"
          className="todo-input"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <button className="add-button" onClick={addTodo}>
        Add Todo
      </button>
    </div>
  );
}
