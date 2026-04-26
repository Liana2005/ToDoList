export default function ToDoList({ todos, onDelete, onToggle }) {
  return (
    <div>
      {todos.map(todo => (
        <div key={todo.id} className="todo-item">
          <span className={todo.completed ? "completed" : ""}>
            {todo.title}
          </span>

          <div className="todo-actions">
            <button
              className="complete-btn"
              onClick={() => onToggle(todo.id)}
            >
              {todo.completed ? "Cancel" : "Complete"}
            </button>

            <button
              className="delete-btn"
              onClick={() => onDelete(todo.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}