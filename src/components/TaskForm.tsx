import React, { useState } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { CreateTaskInput } from '../types';
import './TaskForm.css';

interface TaskFormProps {
  taskId?: string;
  onSubmit: (isNewTask: boolean) => void;
  onCancel: () => void;
}

export const TaskForm: React.FC<TaskFormProps> = ({ taskId, onSubmit, onCancel }) => {
  const { getTaskById, addTask, updateTask, isLoading } = useTaskContext();
  const existingTask = taskId ? getTaskById(taskId) : undefined;

  const [formData, setFormData] = useState({
    title: existingTask?.title || '',
    description: existingTask?.description || '',
    priority: existingTask?.priority || 'medium',
    dueDate: existingTask?.dueDate || new Date().toISOString().split('T')[0],
    tags: existingTask?.tags?.join(', ') || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    } else if (formData.title.length > 100) {
      newErrors.title = 'Title must not exceed 100 characters';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }

    if (!formData.dueDate) {
      newErrors.dueDate = 'Due date is required';
    } else {
      const dueDate = new Date(formData.dueDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (dueDate < today) {
        newErrors.dueDate = 'Due date must be in the future';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validateForm()) {
      return;
    }

    try {
      const tagsArray = formData.tags
        .split(',')
        .map((tag: string) => tag.trim())
        .filter((tag: string) => tag.length > 0);

      const input: CreateTaskInput = {
        title: formData.title,
        description: formData.description,
        priority: formData.priority as any,
        dueDate: formData.dueDate,
        tags: tagsArray,
      };

      if (taskId && existingTask) {
        await updateTask(taskId, input);
        onSubmit(false);
      } else {
        await addTask(input);
        onSubmit(true);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to save task';
      setSubmitError(errorMessage);
    }
  };

  return (
    <div className="task-form-container">
      <h1>{taskId ? 'Edit Task' : 'Create New Task'}</h1>

      {submitError && <div className="error-banner">{submitError}</div>}

      <form className="task-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Task Title *</label>
          <input
            id="title"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter task title"
            disabled={isLoading}
            maxLength={100}
          />
          {errors.title && <span className="field-error">{errors.title}</span>}
          <span className="char-count">
            {formData.title.length}/100
          </span>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter task description"
            disabled={isLoading}
            rows={5}
          />
          {errors.description && <span className="field-error">{errors.description}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="priority">Priority *</label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              disabled={isLoading}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="dueDate">Due Date *</label>
            <input
              id="dueDate"
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              disabled={isLoading}
            />
            {errors.dueDate && <span className="field-error">{errors.dueDate}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="tags">Tags</label>
          <input
            id="tags"
            type="text"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            placeholder="Enter tags separated by commas (e.g., urgent, important)"
            disabled={isLoading}
          />
          <small>Separate multiple tags with commas</small>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn-primary"
            disabled={isLoading}
          >
            {isLoading ? 'Saving...' : (taskId ? 'Update Task' : 'Create Task')}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={onCancel}
            disabled={isLoading}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};
