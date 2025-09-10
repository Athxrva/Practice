import { useState } from 'react';
import Todo from './components/Todo';
import GetTodo from './components/GetTodo';
import './App.css';

function App() {
  const [list, setList] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [showTodos, setShowTodos] = useState(false);

  const addTodo = () => {
    if (title.trim() === '' || description.trim() === '') return;

    const newTodo = {
      title,
      description,
      id: Date.now(),
    };

    setList([...list, newTodo]);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="app-container">
      <div className="left-panel">
        <Todo
          title={title}
          description={description}
          setTitle={setTitle}
          setDescription={setDescription}
          addTodo={addTodo}
        />

        <button className="get-button" onClick={() => setShowTodos(!showTodos)}>
          {showTodos ? 'Hide Todos' : 'Get Todos'}
        </button>
      </div>

      {/* Only show the list when button is clicked */}
      {showTodos && (
        <div className="right-panel">
          <GetTodo list={list} />
        </div>
      )}
    </div>
  );
}

export default App;




