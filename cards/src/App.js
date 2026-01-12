import { useState } from "react";
import TaskList from "./TaskList";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [message, setMessage] = useState("Add a task to get started!");
  const [bgColor, setBgColor] = useState("");

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, task]);
    setMessage(`Task added: ${task}!`);
    setTask("");
    setBgColor("lightblue");
  };

  return (
    <div className="app-container" style={{ backgroundColor: bgColor }}>
      <div className="card p-4 mb-4">
        <h3 className="mb-3">📝 Task Planner</h3>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Enter task name"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button className="btn btn-primary" onClick={addTask}>
          Add Task
        </button>
      </div>

      <TaskList tasks={tasks} message={message} />
    </div>
  );
}

export default App;
