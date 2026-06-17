import { useState, useEffect } from "react";
import "./App.css";

import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
 const [search, setSearch] = useState("");
  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("oceanTasks");

    return savedTasks
      ? JSON.parse(savedTasks)
      : [];
  });

  // Save to Local Storage
  useEffect(() => {
    localStorage.setItem(
      "oceanTasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  // Add Task
  const addTask = () => {

    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
      createdAt: new Date().toLocaleDateString()
    };

    setTasks([...tasks, newTask]);

    setTask("");
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks(
      tasks.filter(
        (task) => task.id !== id
      )
    );
  };

  // Complete Task
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed
            }
          : task
      )
    );
  };

  // Edit Task
  const editTask = (id) => {

    const taskToEdit = tasks.find(
      (task) => task.id === id
    );

    const updatedText = prompt(
      "Edit your task:",
      taskToEdit.text
    );

    if (
      updatedText &&
      updatedText.trim()
    ) {
      setTasks(
        tasks.map((task) =>
          task.id === id
            ? {
                ...task,
                text: updatedText
              }
            : task
        )
      );
    }
  };

  const completedTasks =
    tasks.filter(
      (task) => task.completed
    ).length;

  const progress =
    tasks.length > 0
      ? (completedTasks / tasks.length) * 100
      : 0;
useEffect(() => {

if(
tasks.length > 0 &&
completedTasks === tasks.length
){
alert(
"🎉 Congratulations! All tasks completed!"
);
}

}, [
completedTasks,
tasks.length
]);
const exportTasks = () => {

const data =
JSON.stringify(tasks,null,2);

const blob =
new Blob([data],{
type:"application/json"
});

const url =
URL.createObjectURL(blob);

const a =
document.createElement("a");

a.href = url;

a.download = "tasks.json";

a.click();
};
  return (
    <div className="container">
<div className="bubbles">
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
</div>
<div className="bubbles">
  {Array.from({ length: 20 }).map((_, i) => (
    <span key={i} style={{ "--i": Math.random() }}></span>
  ))}
</div>
      <div className="todo-card">

        <h1>
          🌊 Ocean To-Do List
        </h1>

        <p className="subtitle">
          Stay productive like the tides.
        </p>




        <TodoForm
          task={task}
          setTask={setTask}
          addTask={addTask}
        />

        <div className="stats">

          <p>
            Completed:
            {completedTasks} / {tasks.length}
          </p>

          <div className="progress-bar">

            <div
              className="progress-fill"
              style={{
                width: `${progress}%`
              }}
            ></div>

          </div>

        </div>
<button
className="export-btn"
onClick={exportTasks}
>
💾 Export Tasks
</button>

 <input
  className="search-box"
  type="text"
  placeholder="🔍 Search tasks..."
  value={search}
  onChange={(e) =>
    setSearch(e.target.value)
  }
/>
        <TodoList
          tasks={tasks.filter(task =>
  task.text
    .toLowerCase()
    .includes(search.toLowerCase())
)}
          toggleComplete={toggleComplete}
          deleteTask={deleteTask}
          editTask={editTask}
        />

      </div>

    </div>
  );
}

export default App;