import { useEffect, useState } from "react";
import API from "../api";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  // 🔑 Fetch tasks
  const getTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ➕ Add task
  const addTask = async () => {
    if (!title) return alert("Enter task");

    try {
      await API.post("/tasks", { title });
      setTitle("");
      getTasks(); // refresh
    } catch (err) {
      console.log(err);
    }
  };

  // ❌ Delete task
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      getTasks();
    } catch (err) {
      console.log(err);
    }
  };

  // 🔄 Load tasks on page load
  useEffect(() => {
    getTasks();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>

      {/* ➕ Add Task */}
      <input
        type="text"
        placeholder="Enter task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      {/* 📋 Task List */}
      <ul>
        {tasks.map((task) => (
          <li key={task._id}>
            {task.title}
            <button onClick={() => deleteTask(task._id)}>Delete</button>
          </li>
        ))}
      </ul>

      {/* 🚪 Logout */}
      <button
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/";
        }}
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;