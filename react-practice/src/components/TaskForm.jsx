function TaskForm({ task, setTask, addTask }) {
  return (
    <div className="task-form">
      <input
        type="text"
        placeholder="Enter your task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>
    </div>
  );
}

export default TaskForm;