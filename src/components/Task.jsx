const Task = ({ task, onOpen, onEdit, onDelete }) => {
  return (
    <article className="task-card" onClick={onOpen}>
      <div className="task-card-body">
        <div>
          <p className={`status-badge status-${task.status.replace(/\s+/g, '-').toLowerCase()}`}>
            {task.status}
          </p>
          <h3>{task.name}</h3>
        </div>

        <div className="task-card-actions">
          <button
            type="button"
            className="icon-button"
            onClick={(event) => {
              event.stopPropagation();
              onEdit();
            }}
          >
            Edit
          </button>
          <button
            type="button"
            className="icon-button button-danger"
            onClick={(event) => {
              event.stopPropagation();
              onDelete();
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
};

export default Task;
