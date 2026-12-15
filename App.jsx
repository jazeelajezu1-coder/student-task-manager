import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [task, setTask] = useState('')

  function addTask() {
    if (task.trim() === '') return

    const newTask = {
      id: Date.now(),
      name: task,
      completed: false
    }

    setTasks([...tasks, newTask])
    setTask('')
  }

  function completeTask(id) {
    setTasks(tasks.map(item =>
      item.id === id
        ? { ...item, completed: !item.completed }
        : item
    ))
  }

  function deleteTask(id) {
    setTasks(tasks.filter(item => item.id !== id))
  }

  const completedCount = tasks.filter(item => item.completed).length

  return (
    <div className="app">
      <div className="container">
        <h1>Student Task Manager</h1>
        <p className="subtitle">Organize your study tasks easily!</p>

        <div className="stats">
          <div>Total Tasks: {tasks.length}</div>
          <div>Completed: {completedCount}</div>
          <div>Pending: {tasks.length - completedCount}</div>
        </div>

        <div className="task-input">
          <input
            type="text"
            placeholder="Enter your task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button onClick={addTask}>Add Task</button>
        </div>

        <div className="task-list">
          {tasks.length === 0 ? (
            <p className="empty">No tasks yet. Add your first task!</p>
          ) : (
            tasks.map(item => (
              <div className="task-item" key={item.id}>
                <span className={item.completed ? 'done' : ''}>
                  {item.name}
                </span>
                <div>
                  <button onClick={() => completeTask(item.id)}>
                    {item.completed ? 'Undo' : 'Complete'}
                  </button>
                  <button className="delete" onClick={() => deleteTask(item.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default App