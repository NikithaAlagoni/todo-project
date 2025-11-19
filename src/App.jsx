import { useState, useEffect } from "react";

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  const toggleComplete = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "All") return true;
    if (filter === "Active") return !t.completed;
    if (filter === "Completed") return t.completed;
  });

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>To-Do App</h1>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        type="text"
        placeholder="Enter a task..."
        style={{ padding: "10px", width: "250px" }}
      />
      <button
        onClick={addTask}
        style={{ padding: "10px 20px", marginLeft: "10px" }}
      >
        Add
      </button>

      <div style={{ marginTop: "20px", marginBottom: "10px" }}>
        <button
          onClick={() => setFilter("All")}
          style={{ marginRight: "5px" }}
        >
          All
        </button>
        <button
          onClick={() => setFilter("Active")}
          style={{ marginRight: "5px" }}
        >
          Active
        </button>
        <button onClick={() => setFilter("Completed")}>Completed</button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredTasks.map((t, index) => (
          <li
            key={index}
            style={{
              marginBottom: "10px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <span
              onClick={() => toggleComplete(index)}
              style={{
                textDecoration: t.completed ? "line-through" : "none",
                cursor: "pointer",
                flex: 1,
              }}
            >
              {t.text}
            </span>
            <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

