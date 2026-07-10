import React from "react";

// This checks if a task's due date has already passed
function isOverdue(dueDate, completed) {
  if (!dueDate || completed) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(dueDate) < today;
}

function TodoItem({ todo, onToggle, onDelete }) {
  const overdue = isOverdue(todo.dueDate, todo.completed);

  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <div className="todo-left">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo)}
        />
        <div>
          <p className="todo-title">{todo.title}</p>
          <div className="todo-tags">
            <span className="tag category">{todo.category}</span>
            <span className={`tag priority-${todo.priority.toLowerCase()}`}>
              {todo.priority}
            </span>
            {todo.dueDate && (
              <span className={`tag ${overdue ? "overdue" : ""}`}>
                Due: {new Date(todo.dueDate).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>
      </div>

      <button className="delete-btn" onClick={() => onDelete(todo._id)}>
        ✕
      </button>
    </li>
  );
}

export default TodoItem;
