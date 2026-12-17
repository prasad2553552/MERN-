import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add Task
  const addTask = () => {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    const newTask = {
      title: task,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  // Delete Task
  const deleteTask = (index) => {
    const updatedTasks = tasks.filter(
      (_, i) => i !== index
    );

    setTasks(updatedTasks);
  };

  // Complete Task
  const completeTask = (index) => {
    const updatedTasks = tasks.map((item, i) =>
      i === index
        ? { ...item, completed: !item.completed }
        : item
    );

    setTasks(updatedTasks);
  };

  const completedCount = tasks.filter(
    (item) => item.completed
  ).length;

  return (
    <div className="container">
      <h1>Task Manager</h1>

      <div className="task-summary">
        <p>Total Tasks: {tasks.length}</p>
        <p>Completed: {completedCount}</p>
        <p>Pending: {tasks.length - completedCount}</p>
      </div>

      <TaskForm
        task={task}
        setTask={setTask}
        addTask={addTask}
      />

      <TaskList
        tasks={tasks}
        deleteTask={deleteTask}
        completeTask={completeTask}
      />
    </div>
  );
}

export default App;