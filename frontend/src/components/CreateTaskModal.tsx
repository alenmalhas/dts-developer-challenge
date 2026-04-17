import { useState } from 'react';
import type { CreateTaskDto } from '../types';

interface Props {
  onClose: () => void;
  onSubmit: (task: CreateTaskDto) => void;
}

export const CreateTaskModal = ({ onClose, onSubmit }: Props) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onSubmit({
        title,
        description: description || undefined,
        dueDate: dueDate ? new Date(dueDate).toISOString() : undefined
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-panel" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create New Task</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title <span style={{color: 'var(--danger-color)'}}>*</span></label>
            <input 
              type="text" 
              className="form-control" 
              value={title} 
              onChange={e => setTitle(e.target.value)} 
              placeholder="e.g. Process Case File #1234"
              autoFocus
              required 
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              className="form-control" 
              value={description} 
              onChange={e => setDescription(e.target.value)} 
              placeholder="Optional details about this task..."
            />
          </div>
          <div className="form-group">
            <label>Due Date</label>
            <input 
              type="datetime-local" 
              className="form-control" 
              value={dueDate} 
              onChange={e => setDueDate(e.target.value)} 
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
            <button type="button" className="action-btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="primary-btn" disabled={!title.trim()}>Create Task</button>
          </div>
        </form>
      </div>
    </div>
  );
};
