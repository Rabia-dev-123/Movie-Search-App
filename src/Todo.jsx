import { useState } from "react"

function ToDo() {
  const [input, setInput] = useState("")
  const [tasks, setTasks] = useState([])

  function handleAdd() {
    if (input === "") return
    setTasks([...tasks, { id: Date.now(), text: input, checked: false }])
    setInput("")
  }

  function handleDelete(id) {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  function handleCheck(id) {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, checked: !task.checked } : task
    ))
  }

  function handleClearCompleted() {
    setTasks(tasks.filter((task) => !task.checked))
  }

const completedCount = tasks.filter((t) => t.checked).length

  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter Task"
      />
      <button onClick={handleAdd}>Add</button>

      <h3>{tasks.length} tasks — {completedCount} completed</h3>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            <input
              type="checkbox"
              checked={task.checked}
              onChange={() => handleCheck(task.id)}
            />
            <span style={{ textDecoration: task.checked ? "line-through" : "none" }}>
            {index+1} {task.text}
            </span>
            <button onClick={() => handleDelete(task.id)}>❌</button>
          </li>
        ))}
      </ul>

      {tasks.length === 0 && <p>No tasks yet. Add your first one</p>}

      <button onClick={handleClearCompleted}>Clear Completed</button>
    </div>
  )
}

export default ToDo