import { useState } from 'react'
import icon from './assets/icon.png'
import checked from './assets/checked.png'
import unchecked from './assets/unchecked.png'

function App() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')

  function addTask() {
    if (input.trim() === '') return
    setTasks([...tasks, { text: input, done: false }])
    setInput('')
  }

  function toggleTask(index) {
    const updated = [...tasks]
    updated[index].done = !updated[index].done
    setTasks(updated)
  }

  function deleteTask(index) {
    const updated = tasks.filter((_, i) => i !== index)
    setTasks(updated)
  }

  return (
    <div className="container">
      <div className="todo-App">
        <h2>
          To-Do List <img src={icon} alt="icon" />
        </h2>

        <div className="row">
          <input
            type="text"
            placeholder="Add your task"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={addTask}>Add</button>
        </div>

        <ul>
          {tasks.map((task, index) => (
            <li key={index} className={task.done ? 'checked' : ''}>
              <img
                src={task.done ? checked : unchecked}
                onClick={() => toggleTask(index)}
                alt="status"
              />
              {task.text}
              <span onClick={() => deleteTask(index)}>×</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
