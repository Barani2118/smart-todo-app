// All the routes related to Todo (Create, Read, Update, Delete)

const express = require("express");
const router = express.Router();
const Todo = require("../models/Todo");

// Small helper function - this is our "smart" part.
// If the user doesn't pick priority manually, we guess it
// by checking some keywords in the task title.
function guessPriority(title) {
  const text = title.toLowerCase();

  const highWords = ["urgent", "asap", "important", "exam", "deadline", "interview"];
  const lowWords = ["someday", "maybe", "later", "watch", "read"];

  for (let word of highWords) {
    if (text.includes(word)) return "High";
  }
  for (let word of lowWords) {
    if (text.includes(word)) return "Low";
  }
  return "Medium";
}

// @route   GET /api/todos
// @desc    Get all todos (newest first)
router.get("/", async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: "Something went wrong while fetching todos" });
  }
});

// @route   POST /api/todos
// @desc    Create a new todo
router.post("/", async (req, res) => {
  try {
    const { title, category, priority, dueDate } = req.body;

    if (!title || title.trim() === "") {
      return res.status(400).json({ message: "Title cannot be empty" });
    }

    const finalPriority = priority ? priority : guessPriority(title);

    const newTodo = new Todo({
      title,
      category: category || "General",
      priority: finalPriority,
      dueDate: dueDate || null,
    });

    const savedTodo = await newTodo.save();
    res.status(201).json(savedTodo);
  } catch (err) {
    res.status(500).json({ message: "Could not create todo" });
  }
});

// @route   PUT /api/todos/:id
// @desc    Update a todo (edit text, toggle complete, etc)
router.put("/:id", async (req, res) => {
  try {
    const updatedTodo = await Todo.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );

    if (!updatedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json(updatedTodo);
  } catch (err) {
    res.status(500).json({ message: "Could not update todo" });
  }
});

// @route   DELETE /api/todos/:id
// @desc    Delete a todo
router.delete("/:id", async (req, res) => {
  try {
    const deletedTodo = await Todo.findByIdAndDelete(req.params.id);

    if (!deletedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json({ message: "Todo deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Could not delete todo" });
  }
});

module.exports = router;
