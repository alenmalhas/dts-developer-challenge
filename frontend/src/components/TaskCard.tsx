import type { Task, TaskStatus } from '../types';

interface Props {
  task: Task;
  onStatusChange: (id: number, newStatus: TaskStatus) => void;
  onDelete: (id: number) => void;
}

export const TaskCard = ({ task, onStatusChange, onDelete }: Props) => {
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'Done';
  
  const statusClass = task.status === 'ToDo' ? 'todo' 
                    : task.status === 'InProgress' ? 'in-progress' 
                    : 'done';

  const formattedDate = task.dueDate 
    ? new Date(task.dueDate).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
    : 'No due date';

  return (
    <div className={`task-card glass-panel ${statusClass}`}>
      <div className="task-title">{task.title}</div>
      {task.description && <div className="task-desc">{task.description}</div>}
      
      <div className="task-footer">
        <div className={`task-date ${isOverdue ? 'overdue' : ''}`}>
          {isOverdue && '⚠️ '} {formattedDate}
        </div>
        <div className="task-actions">
           {task.status === 'ToDo' && (
             <button className="action-btn" onClick={() => onStatusChange(task.id, 'InProgress')}>Start</button>
           )}
           {task.status === 'InProgress' && (
             <button className="action-btn" onClick={() => onStatusChange(task.id, 'Done')}>Done</button>
           )}
           <button className="danger-btn" onClick={() => onDelete(task.id)}>Del</button>
        </div>
      </div>
    </div>
  );
};
