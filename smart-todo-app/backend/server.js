// Entry point of our backend server

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const todoRoutes = require("./routes/todoRoutes");

const app = express();

// connect to database
connectDB();

// middlewares
app.use(cors());
app.use(express.json()); // so we can read JSON data sent from frontend

// routes
app.use("/api/todos", todoRoutes);

// simple test route to check server is alive
app.get("/", (req, res) => {
  res.send("Smart Todo API is running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
