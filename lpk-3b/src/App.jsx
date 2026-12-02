import { useState, useEffect } from 'react';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoStats from './components/TodoStats';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState('semua');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'aktif') return !todo.completed;
    if (filter === 'selesai') return todo.completed;
    return true;
  });

  return (
    <div className="container">
      <h1>To-Do List</h1>
      <TodoForm onAdd={addTodo} />
      <div className="filter">
        <button
          className={filter === 'semua' ? 'active' : ''}
          onClick={() => setFilter('semua')}
        >
          Semua
        </button>
        <button
          className={filter === 'aktif' ? 'active' : ''}
          onClick={() => setFilter('aktif')}
        >
          Aktif
        </button>
        <button
          className={filter === 'selesai' ? 'active' : ''}
          onClick={() => setFilter('selesai')}
        >
          Selesai
        </button>
      </div>
      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
      <TodoStats todos={todos} />
    </div>
  );
}

export default App;