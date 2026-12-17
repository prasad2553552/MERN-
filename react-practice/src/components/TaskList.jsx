import TaskItem from "./TaskItem";

function TaskList({ tasks, deleteTask, completeTask }) {
  return (
    <div className="task-list">
      <h2>My Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks available. Add your first task!</p>
      ) : (
        tasks.map((task, index) => (
          <TaskItem
            key={index}
            task={task}
            index={index}
            deleteTask={deleteTask}
            completeTask={completeTask}
          />
        ))
      )}
    </div>
  );
}

export default TaskList;