import { useEffect, useState } from 'react';
import Task from './Task';
import TaskModal from './TaskModal';

const STORAGE_KEY = 'storewise-tasks';
const STATUSES = ['Pending', 'In Progress', 'Complete'];
const DEFAULT_TASKS = [
  { id: 1, name: 'Plan daily sprint', status: 'Pending' },
  { id: 2, name: 'Review notes', status: 'In Progress' },
];

const Board = () => {
  const [tasks, setTasks] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  const [formState, setFormState] = useState({ id: null, name: '', status: 'Pending' });
  const [cloneTaskId, setCloneTaskId] = useState('');
  const [headerDate, setHeaderDate] = useState('');

  useEffect(() => {
    const storedTasks = localStorage.getItem(STORAGE_KEY);
    if (storedTasks) {
      try {
        setTasks(JSON.parse(storedTasks));
      } catch (error) {
        setTasks(DEFAULT_TASKS);
      }
    } else {
      setTasks(DEFAULT_TASKS);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    const fetchDate = async () => {
      try {
        const response = await fetch('https://worldtimeapi.org/api/ip');
        const data = await response.json();
        const formatted = new Date(data.datetime).toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        });
        setHeaderDate(formatted);
      } catch (error) {
        const fallback = new Date().toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        });
        setHeaderDate(fallback);
      }
    };

    fetchDate();
  }, []);

  const openCreateModal = () => {
    setFormState({ id: null, name: '', status: 'Pending' });
    setModalMode('create');
    setModalOpen(true);
  };

  const openEditModal = (task) => {
    setFormState(task);
    setModalMode('edit');
    setModalOpen(true);
  };

  const openDetailsModal = (task) => {
    setFormState(task);
    setModalMode('details');
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setFormState((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  const createTask = () => {
    const trimmedName = formState.name.trim();
    if (!trimmedName) return;

    const newTask = {
      id: Date.now(),
      name: trimmedName,
      status: formState.status || 'Pending',
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);
    setModalOpen(false);
  };

  const updateTask = () => {
    const trimmedName = formState.name.trim();
    if (!trimmedName) return;

    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === formState.id
          ? { ...task, name: trimmedName, status: formState.status }
          : task
      )
    );
    setModalOpen(false);
    setSelectedTask(null);
  };

  const deleteTask = (taskId) => {
    setTasks((previousTasks) => previousTasks.filter((task) => task.id !== taskId));
    setModalOpen(false);
  };

  const cloneTask = () => {
    if (!cloneTaskId) return;

    const original = tasks.find((task) => task.id === Number(cloneTaskId));
    if (!original) return;

    const clonedTask = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      name: `${original.name} (Copy)`,
      status: original.status,
    };

    setTasks((previousTasks) => [...previousTasks, clonedTask]);
    setCloneTaskId('');
  };

  const activeTasksCount = tasks.length;

  return (
    <div className="board-page">
      <header className="board-header">
        <div>
          <p className="board-subtitle">Personal Task Manager</p>
          <h1>My Tasks</h1>
          <p className="board-meta">
            {activeTasksCount} task{activeTasksCount !== 1 ? 's' : ''}
            {headerDate ? ` · ${headerDate}` : ''}
          </p>
        </div>

        <div className="board-actions">
          <button type="button" className="button-primary" onClick={openCreateModal}>
            Create Task
          </button>
          <div className="clone-group">
            <select
              value={cloneTaskId}
              onChange={(event) => setCloneTaskId(event.target.value)}
              aria-label="Select task to clone"
            >
              <option value="">Clone existing task</option>
              {tasks.map((task) => (
                <option key={task.id} value={task.id}>
                  {task.name}
                </option>
              ))}
            </select>
            <button type="button" className="button-secondary" onClick={cloneTask}>
              Clone Task
            </button>
          </div>
        </div>
      </header>

      <main className="task-grid">
        {tasks.map((task) => (
          <Task
            key={task.id}
            task={task}
            onOpen={() => openDetailsModal(task)}
            onEdit={() => openEditModal(task)}
            onDelete={() => deleteTask(task.id)}
          />
        ))}
        {tasks.length === 0 && (
          <div className="empty-state">
            <h2>No tasks yet. Create one!</h2>
            <p>Start by adding a new task or cloning an existing one.</p>
          </div>
        )}
      </main>

      {modalOpen && (
        <TaskModal
          title={modalMode === 'create' ? 'Create a New Task' : modalMode === 'edit' ? 'Edit Task' : 'Task Details'}
          taskData={formState}
          mode={modalMode}
          statuses={STATUSES}
          onChange={handleFormChange}
          onSave={modalMode === 'create' ? createTask : updateTask}
          onClose={closeModal}
        />
      )}
    </div>
  );
};

export default Board;
