function TaskItem({ task, index, deleteTask, completeTask }) {
  return (
    <div className="task-item">
      <span className={task.completed ? "completed" : ""}>
        {task.title}
      </span>

      <div>
        <button onClick={() => completeTask(index)}>
          {task.completed ? "Undo" : "Complete"}
        </button>

        <button onClick={() => deleteTask(index)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;