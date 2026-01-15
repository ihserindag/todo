import { useState, useEffect } from 'react'
import TodoItem from './components/TodoItem'
import './App.css'

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })
  const [inputValue, setInputValue] = useState('')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return
    
    setTodos([
      { id: Date.now(), text: inputValue.trim(), completed: false }, 
      ...todos
    ])
    setInputValue('')
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.completed).length
  }

  return (
    <div className="app-container">
      <div className="header">
        <h1 className="title">Focus List</h1>
        <p className="subtitle">
          {stats.total === 0 
            ? "What's your main focus today?" 
            : `${stats.completed}/${stats.total} tasks completed`}
        </p>
      </div>

      <form onSubmit={addTodo} className="input-group">
        <input
          type="text"
          className="todo-input"
          placeholder="Add a new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit" className="add-btn">
          <span>+</span>
        </button>
      </form>

      <div className="todo-list">
        {todos.length === 0 ? (
          <div className="empty-state">
            <p>Your list is empty. Time to create!</p>
          </div>
        ) : (
          todos.map(todo => (
            <TodoItem 
              key={todo.id} 
              todo={todo} 
              onToggle={toggleTodo} 
              onDelete={deleteTodo} 
            />
          ))
        )}
      </div>
    </div>
  )
}

export default App
