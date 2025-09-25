const express = require("express");
const router = express.Router();
const todoController = require("../controllers/todoController");
const {getTodos,createTodos,updateTodo,deleteTodo} = todoController;

 router.get("/",getTodos);
router.post("/",createTodos);
router.put("/:id",updateTodo);
router.delete("/:id",deleteTodo);

module.exports= router;