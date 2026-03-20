import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => { fetchTodos(); }, []);

  const fetchTodos = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/todos`);
      setTodos(res.data);
    } catch (err) {
      setError('Failed to fetch todos');
    }
  };

  const addTodo = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/api/todos`, { text: input });
      setTodos([...todos, res.data]);
      setInput('');
    } catch (err) {
      setError('Failed to add todo');
    }
    setLoading(false);
  };

  const toggleTodo = async (id) => {
    try {
      const todo = todos.find(t => t._id === id);
      const res = await axios.put(`${API_URL}/api/todos/${id}`, { completed: !todo.completed });
      setTodos(todos.map(t => t._id === id ? res.data : t));
    } catch (err) {
      setError('Failed to update todo');
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/todos/${id}`);
      setTodos(todos.filter(t => t._id !== id));
    } catch (err) {
      setError('Failed to delete todo');
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1>📝 Todo App</h1>
        <p className="subtitle">Containerized with Docker &amp; Kubernetes</p>
        {error && <div className="error">{error}</div>}
        <form onSubmit={addTodo} className="form">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Add a new task..."
            className="input"
          />
          <button type="submit" disabled={loading} className="btn-add">
            {loading ? '...' : 'Add'}
          </button>
        </form>
        <ul className="todo-list">
          {todos.length === 0 && <li className="empty">No tasks yet. Add one above!</li>}
          {todos.map(todo => (
            <li key={todo._id} className={`todo-item ${todo.completed ? 'done' : ''}`}>
              <span onClick={() => toggleTodo(todo._id)} className="todo-text">
                {todo.completed ? '✅' : '⬜'} {todo.text}
              </span>
              <button onClick={() => deleteTodo(todo._id)} className="btn-delete">✕</button>
            </li>
          ))}
        </ul>
        <p className="count">{todos.filter(t => !t.completed).length} tasks remaining</p>
      </div>
    </div>
  );
}

export default App;
