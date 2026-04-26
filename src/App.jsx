import { useState, useEffect } from "react";
import AddToDo from "./AddToDo";
import ToDoList from "./ToDoList";
import "./styles.css";

export default function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=10")
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      title: text,
      completed: false
    };
    setTodos([newTodo, ...todos]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteAll = () => setTodos([]);
  const completeAll = () => setTodos(todos.map(t => ({ ...t, completed: true })));
  const revertAll = () => setTodos(todos.map(t => ({ ...t, completed: false })));

  const active = todos.filter(t => !t.completed);
  const completed = todos.filter(t => t.completed);

  return (
    <div className="app">
      <h1 className="title">Todo App</h1>

      <AddToDo onAdd={addTodo} />

      <div className="actions">
        <button className="btn btn-red" onClick={deleteAll}>Delete All</button>
        <button className="btn btn-green" onClick={completeAll}>Complete All</button>
        <button className="btn btn-gray" onClick={revertAll}>Revert</button>
      </div>

      <h3>Active</h3>
      <ToDoList todos={active} onDelete={deleteTodo} onToggle={toggleTodo} />

      <h3>Completed</h3>
      <ToDoList todos={completed} onDelete={deleteTodo} onToggle={toggleTodo} />
    </div>
  );
}