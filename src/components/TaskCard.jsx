const TaskCard = ({ task, toggleTask, deleteTask }) => {
  return (
    <div className="task-card">
      <div>
        <h3
          style={{
            textDecoration: task.completed ? "line-through" : "none",
            color: task.completed ? "#94a3b8" : "white",
          }}
        >
          {task.text}
        </h3>
      </div>

      <div className="task-buttons">
        <button onClick={() => toggleTask(task.id)}>
          {task.completed ? "Undo" : "Done"}
        </button>

        <button onClick={() => deleteTask(task.id)}>Delete</button>
      </div>
    </div>
  );
};

export default TaskCard;
