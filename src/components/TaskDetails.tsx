import React from 'react';
import { Link } from 'react-router-dom';
import { useTaskContext } from '../context/TaskContext';
import './TaskDetails.css';

interface TaskDetailsProps {
  taskId: string;
  onBack: () => void;
}

export const TaskDetails: React.FC<TaskDetailsProps> = ({ taskId, onBack }) => {
  const { getTaskById, updateTask, isLoading } = useTaskContext();
  const task = getTaskById(taskId);

  if (!task) {
    return (
      <div className="task-details error">
        <button onClick={onBack} className="btn-back">
          ← Back
        </button>
        <div className="error-message">Task not found</div>
      </div>
    );
  }

  const handleStatusChange = async (newStatus: string) => {
    try {
      await updateTask(taskId, { status: newStatus as any });
    } catch (err) {
      console.error('Failed to update task status:', err);
    }
  };

  const handlePriorityChange = async (newPriority: string) => {
    try {
      await updateTask(taskId, { priority: newPriority as any });
    } catch (err) {
      console.error('Failed to update task priority:', err);
    }
  };

  return (
    <div className="task-details">
      <button onClick={onBack} className="btn-back">
        ← Back to Dashboard
      </button>

      <div className="details-container">
        <div className="details-header">
          <div>
            <h1>{task.title}</h1>
            <p className="created-info">
              Created on {new Date(task.createdAt).toLocaleDateString()} •
              Updated on {new Date(task.updatedAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="details-grid">
          <div className="details-main">
            <section className="details-section">
              <h2>Description</h2>
              <p className="description-text">{task.description}</p>
            </section>

            {task.tags && task.tags.length > 0 && (
              <section className="details-section">
                <h2>Tags</h2>
                <div className="tags-list">
                  {task.tags.map((tag: string) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>

          <div className="details-sidebar">
            <section className="details-section">
              <div className="status-control">
                <label htmlFor="status">Status:</label>
                <select
                  id="status"
                  value={task.status}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  disabled={isLoading}
                >
                  <option value="todo">To Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </section>

            <section className="details-section">
              <div className="priority-control">
                <label htmlFor="priority">Priority:</label>
                <select
                  id="priority"
                  value={task.priority}
                  onChange={(e) => handlePriorityChange(e.target.value)}
                  disabled={isLoading}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </section>

            <section className="details-section">
              <label>Due Date:</label>
              <p className="due-date-display">
                {new Date(task.dueDate).toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </p>
            </section>

            <section className="details-section">
              <div className="action-buttons">
                <Link to={`/edit/${taskId}`} className="btn-primary">
                  Edit Task
                </Link>
                <button className="btn-danger" disabled={isLoading}>
                  Delete Task
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
