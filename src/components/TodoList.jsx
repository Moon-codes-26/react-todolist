import React from "react";
import TodoItem from "./TodoItem";

function TodoList({
  tasks,
  toggleComplete,
  deleteTask,
  editTask
}) {
  return (
    <ul className="task-list">

      {tasks.length === 0 ? (
        <p className="empty-message">
          🌊 No tasks yet. Start your journey!
        </p>
      ) : (
        tasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            toggleComplete={toggleComplete}
            deleteTask={deleteTask}
            editTask={editTask}
          />
        ))
      )}

    </ul>
  );
}

export default TodoList;