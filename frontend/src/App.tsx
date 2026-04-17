import { useEffect, useState } from 'react';
import type { Task, TaskStatus, CreateTaskDto } from './types';
import { fetchTasks, createTask, updateTaskStatus, deleteTask } from './api';
import { TaskCard } from './components/TaskCard';
import { CreateTaskModal } from './components/CreateTaskModal';
import './index.css';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTasks = async () => {
    try {
        setLoading(true);
        const data = await fetchTasks();
        setTasks(data);
        setError(null);
    } catch (err) {
        setError('Failed to load tasks. Make sure the backend is running.');
    } finally {
        setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreateTask = async (dto: CreateTaskDto) => {
    try {
      await createTask(dto);
      setIsModalOpen(false);
      loadTasks();
    } catch (err) {
      alert('Failed to create task');
    }
  };

  const handleStatusChange = async (id: number, status: TaskStatus) => {
    try {
      await updateTaskStatus(id, status);
      loadTasks();
    } catch (err) {
      alert('Failed to update task status');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await deleteTask(id);
      loadTasks();
    } catch (err) {
      alert('Failed to delete task');
    }
  };

  const columns: { title: string; status: TaskStatus }[] = [
    { title: 'To Do', status: 'ToDo' },
    { title: 'In Progress', status: 'InProgress' },
    { title: 'Done', status: 'Done' }
  ];

  return (
    <div className="app-container">
      <header className="header">
        <h1>HMCTS Caseworker Dashboard</h1>
        <button className="primary-btn" onClick={() => setIsModalOpen(true)}>
          + New Task
        </button>
      </header>
      
      {error && <div style={{ color: 'var(--danger-color)', marginBottom: '1rem', background: 'rgba(235, 87, 87, 0.1)', padding: '1rem', borderRadius: '8px' }}>{error}</div>}

      <div className="board">
        {columns.map(col => (
          <div key={col.status} className="column">
            <div className="column-header">
              {col.title}
              <span style={{background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: '12px', fontSize: '0.8rem'}}>
                {tasks.filter(t => t.status === col.status).length}
              </span>
            </div>
            <div className="column-content">
              {loading ? (
                 <div style={{color: 'var(--text-secondary)', textAlign: 'center', marginTop: '2rem'}}>Loading...</div>
              ) : tasks.filter(t => t.status === col.status).length === 0 ? (
                 <div style={{color: 'var(--text-secondary)', textAlign: 'center', marginTop: '2rem', fontStyle: 'italic'}}>No tasks</div>
              ) : (
                tasks.filter(t => t.status === col.status).map(task => (
                  <TaskCard 
                    key={task.id} 
                    task={task} 
                    onStatusChange={handleStatusChange}
                    onDelete={handleDelete}
                  />
                ))
              )}
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <CreateTaskModal 
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleCreateTask}
        />
      )}
    </div>
  );
}

export default App;
