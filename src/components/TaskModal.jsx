import React from 'react';

const TaskModal = ({
  title,
  taskData,
  mode,
  statuses,
  onChange,
  onSave,
  onClose,
}) => {
  if (!taskData) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button type="button" className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-body">
          <label htmlFor="taskName">Task Name</label>
          <input
            id="taskName"
            name="name"
            value={taskData.name}
            onChange={onChange}
            placeholder="Enter task name"
          />

          <label htmlFor="taskStatus">Status</label>
          <select
            id="taskStatus"
            name="status"
            value={taskData.status}
            onChange={onChange}
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="modal-actions">
          <button type="button" className="button-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="button-primary" onClick={onSave}>
            {mode === 'create' ? 'Create Task' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
