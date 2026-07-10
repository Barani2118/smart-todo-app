# 🧠 Smart To-Do App (MERN Stack Mini Project)

A simple full-stack To-Do List app built with **MongoDB, Express, React, and Node.js**.

It's called "Smart" because when you add a task, the backend guesses a
priority level (Low / Medium / High) based on keywords in the task title
if you don't set one yourself — for example, typing "Submit assignment
**urgent**" will automatically get marked High priority.

## Features
- Add, complete, and delete tasks
- Set category, priority, and due date for each task
- Auto priority suggestion based on task title keywords
- Overdue tasks are highlighted in red
- Filter tasks: All / Active / Completed
- Simple task counter (Total / Pending / Done)

## Tech Stack
- **Frontend:** React (functional components + hooks), Axios, plain CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose

## Folder Structure
```
smart-todo-app/
├── backend/
│   ├── config/db.js
│   ├── models/Todo.js
│   ├── routes/todoRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── public/index.html
    ├── src/
    │   ├── components/
    │   │   ├── TodoForm.js
    │   │   ├── TodoItem.js
    │   │   └── TodoList.js
    │   ├── services/api.js
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

## How to Run

### 1. Backend Setup
```bash
cd backend
npm install
```
Rename `.env.example` to `.env` and set your MongoDB connection string:
```
MONGO_URI=mongodb://127.0.0.1:27017/smart_todo_db
PORT=5000
```
(You can use a local MongoDB or a free MongoDB Atlas cluster — just paste
that connection string instead.)

Start the backend:
```bash
npm run dev
```
Server will run at `http://localhost:5000`

### 2. Frontend Setup
Open a new terminal:
```bash
cd frontend
npm install
npm start
```
App will open at `http://localhost:3000`

Make sure the backend is running first, since the frontend calls
`http://localhost:5000/api/todos` for all data.

## API Endpoints
| Method | Route            | Description         |
|--------|-------------------|----------------------|
| GET    | /api/todos        | Get all tasks        |
| POST   | /api/todos        | Add a new task        |
| PUT    | /api/todos/:id    | Update a task         |
| DELETE | /api/todos/:id    | Delete a task          |

## Possible Improvements (left for you to try)
- User login/signup so each person has their own tasks
- Drag-and-drop task reordering
- Push notifications for due tasks
- Dark mode toggle

---
Built as a mini project to practice full-stack MERN development.
