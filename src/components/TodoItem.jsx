import React from "react";

function TodoItem({
  task,
  toggleComplete,
  deleteTask,
  editTask
}) {
  return (
    <li>

      <span
        className={
          task.completed
            ? "completed"
            : ""
        }
        onClick={() =>
          toggleComplete(task.id)
        }
      >
        {task.text}
      </span>

      <div className="action-buttons">

        <button
          className="edit"
          onClick={() =>
            editTask(task.id)
          }
        >
          ✏️
        </button>

        <button
          className="delete"
          onClick={() =>
            deleteTask(task.id)
          }
        >
          🗑️
        </button>

      </div>

    </li>
  );
}

export default TodoItem;