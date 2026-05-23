import { useState } from "react";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";

const Dashboard = () => {
  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState([
    {
      id: 1,
      text: "Complete Internship Task",
      completed: false,
    },
  ]);

  const addTask = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task,
      ),
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="dashboard-container">
      <Navbar />

      <div className="dashboard-content">
        <div className="task-input-section">
          <input
            type="text"
            placeholder="Enter new task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button onClick={addTask}>Add Task</button>
        </div>

        <div className="task-summary">
          <div className="summary-card">
            <h2>{tasks.length}</h2>
            <p>Total Tasks</p>
          </div>

          <div className="summary-card">
            <h2>{tasks.filter((task) => task.completed).length}</h2>
            <p>Completed</p>
          </div>

          <div className="summary-card">
            <h2>{tasks.filter((task) => !task.completed).length}</h2>
            <p>Pending</p>
          </div>
        </div>

        <div className="task-list">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
