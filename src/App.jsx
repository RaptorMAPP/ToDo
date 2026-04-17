import { useState } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Estudiar React', completed: false },
    { id: 2, text: 'Crear componentes', completed: false }
  ])

  const [darkMode, setDarkMode] = useState(false)

  const addTask = (taskText) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false
    }

    setTasks([...tasks, newTask])
  }

  const deleteTask = (taskId) => {
    const updatedTasks = tasks.filter((task) => task.id !== taskId)
    setTasks(updatedTasks)
  }

  const toggleTheme = () => {
      setDarkMode(!darkMode)
  }

  return (
    <main className={`app ${darkMode ? 'dark' : 'light'}`}>

      <section className="card">
        <header className="header">
         <div className="header-top">
          <div>
              <h1>Lista de Tareas</h1>
              <p>Aplicación en React con componentes, estado e interactividad.</p>
          </div>
          <button className="theme-button" onClick={toggleTheme}>
              {darkMode ? 'Modo claro' : 'Modo oscuro'}
          </button>
          </div>
        </header>

        <TaskForm onAddTask={addTask} />

        <TaskList tasks={tasks} onDeleteTask={deleteTask} />

        <footer className="footer">
          <span>Total de tareas: {tasks.length}</span>
        </footer>
      </section>
    </main>
  )
}

export default App