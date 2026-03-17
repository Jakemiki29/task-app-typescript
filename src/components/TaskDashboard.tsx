import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTaskContext } from '../context/TaskContext';
import { TaskStatus, TaskPriority, Task } from '../types';
import './TaskDashboard.css';

interface TaskFiltersUI {
  status?: TaskStatus;
  priority?: TaskPriority;
  searchTerm?: string;
}

interface DashboardLocationState {
  successMessage?: string;
}

export const TaskDashboard: React.FC = () => {
  const { tasks, filteredTasks, isLoading, error, setFilter, deleteTask } = useTaskContext();
  const location = useLocation();
  const navigate = useNavigate();
  const [localFilters, setLocalFilters] = useState<TaskFiltersUI>({});
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    const state = location.state as DashboardLocationState | null;
    if (state?.successMessage) {
      setSuccessMessage(state.successMessage);
      navigate(location.pathname, { replace: true });
    }
  }, [location.pathname, location.state, navigate]);

  const handleFilterChange = (newFilters: TaskFiltersUI) => {
    setLocalFilters(newFilters);
    setFilter(newFilters);
  };

  const handleDeleteTask = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(id);
      } catch (err) {
        console.error('Failed to delete task:', err);
      }
    }
  };

  const statusOptions: TaskStatus[] = ['todo', 'in-progress', 'completed'];
  const priorityOptions: TaskPriority[] = ['low', 'medium', 'high'];

  return (
    <div className="task-dashboard">
      <header className="dashboard-header">
        <h1>Task Dashboard</h1>
        <Link to="/create" className="btn-primary">
          Create New Task
        </Link>
      </header>

      {successMessage && <div className="success-banner">{successMessage}</div>}
      {error && <div className="error-banner">{error}</div>}

      <div className="filters-section">
        <h2>Filters</h2>
        <div className="filters-grid">
          <div className="filter-group">
            <label htmlFor="search">Search Tasks:</label>
            <input
              id="search"
              type="text"
              placeholder="Search by title or description"
              value={localFilters.searchTerm || ''}
              onChange={(e) =>
                handleFilterChange({ ...localFilters, searchTerm: e.target.value })
              }
            />
          </div>

          <div className="filter-group">
            <label htmlFor="status">Status:</label>
            <select
              id="status"
              value={localFilters.status || ''}
              onChange={(e) =>
                handleFilterChange({
                  ...localFilters,
                  status: (e.target.value as TaskStatus) || undefined,
                })
              }
            >
              <option value="">All Statuses</option>
              {statusOptions.map(status => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="priority">Priority:</label>
            <select
              id="priority"
              value={localFilters.priority || ''}
              onChange={(e) =>
                handleFilterChange({
                  ...localFilters,
                  priority: (e.target.value as TaskPriority) || undefined,
                })
              }
            >
              <option value="">All Priorities</option>
              {priorityOptions.map(priority => (
                <option key={priority} value={priority}>
                  {priority.charAt(0).toUpperCase() + priority.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="tasks-section">
        <h2>Tasks ({filteredTasks.length})</h2>
        {isLoading && <div className="loading">Loading tasks...</div>}
        {filteredTasks.length === 0 && !isLoading && (
          <div className="empty-state">
            <p>No tasks found. {tasks.length === 0 ? 'Create your first task!' : 'Try adjusting your filters.'}</p>
          </div>
        )}

        <div className="tasks-grid">
          {filteredTasks.map((task: Task) => (
            <div key={task.id} className={`task-card ${task.priority}`}>
              <div className="task-header">
                <h3>{task.title}</h3>
                <span className={`status-badge ${task.status}`}>{task.status}</span>
              </div>

              <p className="task-description">{task.description}</p>

              <div className="task-meta">
                <span className={`priority-badge ${task.priority}`}>
                  {task.priority.toUpperCase()}
                </span>
                {task.dueDate && (
                  <span className="due-date">Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                )}
              </div>

              {task.tags && task.tags.length > 0 && (
                <div className="task-tags">
                  {task.tags.map((tag: string) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="task-actions">
                <Link to={`/task/${task.id}`} className="btn-secondary">
                  View Details
                </Link>
                <Link to={`/edit/${task.id}`} className="btn-secondary">
                  Edit
                </Link>
                <button
                  className="btn-danger"
                  onClick={() => handleDeleteTask(task.id)}
                  disabled={isLoading}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
