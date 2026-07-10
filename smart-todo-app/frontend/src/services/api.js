import axios from "axios";

const API_URL =
  "https://smart-todo-backend-noe2.onrender.com/api/todos";

export const getTodos = () => axios.get(API_URL);

export const addTodo = (todoData) =>
  axios.post(API_URL, todoData);

export const updateTodo = (id, updatedData) =>
  axios.put(`${API_URL}/${id}`, updatedData);

export const deleteTodo = (id) =>
  axios.delete(`${API_URL}/${id}`);