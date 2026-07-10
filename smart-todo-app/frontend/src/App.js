import React, { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { getTodos, addTodo, updateTodo, deleteTodo } from "./services/api";

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("All"); // All, Active, Completed
  const [loading, setLoading] = useState(true);

  // load todos once when app starts
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await getTodos();
      setTodos(res.data);
    } catch (err) {
      console.log("Error fetching todos:", err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (todoData) => {
    try {
      const res = await addTodo(todoData);
      setTodos([res.data, ...todos]);
    } catch (err) {
      console.log("Error adding todo:", err.message);
    }
  };

  const handleToggle = async (todo) => {
    try {
      const res = await updateTodo(todo._id, { completed: !todo.completed });
      setTodos(todos.map((t) => (t._id === todo._id ? res.data : t)));
    } catch (err) {
      console.log("Error updating todo:", err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      setTodos(todos.filter((t) => t._id !== id));
    } catch (err) {
      console.log("Error deleting todo:", err.message);
    }
  };

  // decide which todos to show based on filter
  const filteredTodos = todos.filter((todo) => {
    if (filter === "Active") return !todo.completed;
    if (filter === "Completed") return todo.completed;
    return true;
  });

  const totalCount = todos.length;
  const completedCount = todos.filter((t) => t.completed).length;
  const pendingCount = totalCount - completedCount;

  return (
    <div className="app-container">
      <h1>🧠 Smart To-Do</h1>
      <p className="subtitle">Plan your day, one task at a time.</p>

      <TodoForm onAdd={handleAdd} />

      <div className="stats-bar">
        <span>Total: {totalCount}</span>
        <span>Pending: {pendingCount}</span>
        <span>Done: {completedCount}</span>
      </div>

      <div className="filter-bar">
        {["All", "Active", "Completed"].map((f) => (
          <button
            key={f}
            className={filter === f ? "active-filter" : ""}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="empty-msg">Loading your tasks...</p>
      ) : (
        <TodoList
          todos={filteredTodos}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

export default App;
