function TaskList({ tasks, onDeleteTask }) {
  if (tasks.length === 0) {
    return <p className="empty-message">No hay tareas pendientes.</p>
  }

  return (
    <section className="task-list">
      {tasks.map((task) => (
        <article className="task-item" key={task.id}>
          <span>{task.text}</span>
          <button onClick={() => onDeleteTask(task.id)}>Eliminar</button>
        </article>
      ))}
    </section>
  )
}

export default TaskList