const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/todo.json");

const readTodos = () => {
  try {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
};

const writeTodos = (todos) => {
  fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));
};

// Get all todos
const getTodos = (req, res) => {
  const todos = readTodos();
  res.json(todos);
};

// Create a todo
const createTodos = (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "Text is required" });

  const todos = readTodos();
  const newId = todos.length ? todos[todos.length - 1].id + 1 : 1;
  const newTodo = { id: newId, text, completed: false };
  todos.push(newTodo);
  writeTodos(todos);

  res.status(201).json(newTodo);
};

// Update a todo
const updateTodo = (req, res) => {
  const todoId = parseInt(req.params.id);
  const { text, completed } = req.body;

  const todos = readTodos();
  const index = todos.findIndex((t) => t.id === todoId);
  if (index === -1) return res.status(404).json({ error: "Todo not found" });

  if (text !== undefined) todos[index].text = text;
  if (completed !== undefined) todos[index].completed = completed;

  writeTodos(todos);
  res.json({ message: "Todo updated", todo: todos[index] });
};

// Delete a todo
const deleteTodo = (req, res) => {
  const todoId = parseInt(req.params.id);

  let todos = readTodos();
  const lengthBefore = todos.length;
  todos = todos.filter((t) => t.id !== todoId);

  if (todos.length === lengthBefore)
    return res.status(404).json({ error: "Todo not found" });

  writeTodos(todos);
  res.json({ message: "Todo deleted" });
};

module.exports = {
  getTodos,
  createTodos,
  updateTodo,
  deleteTodo,
};
