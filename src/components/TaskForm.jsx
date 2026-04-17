import { useState } from 'react'

function TaskForm({ onAddTask }) {
  const [inputValue, setInputValue] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    const cleanValue = inputValue.trim()

    if (!cleanValue) {
      return
    }

    onAddTask(cleanValue)
    setInputValue('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Escribe una tarea..."
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
      />
      <button type="submit">Agregar</button>
    </form>
  )
}

export default TaskForm