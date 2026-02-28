import { ValidationError } from '../types';

/**
 * Validates a task object
 */
export const validateTask = (title: string, description: string, dueDate: string): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (!title || title.trim().length === 0) {
    errors.push({
      field: 'title',
      message: 'Title is required',
    });
  } else if (title.length < 3) {
    errors.push({
      field: 'title',
      message: 'Title must be at least 3 characters',
    });
  } else if (title.length > 100) {
    errors.push({
      field: 'title',
      message: 'Title must not exceed 100 characters',
    });
  }

  if (!description || description.trim().length === 0) {
    errors.push({
      field: 'description',
      message: 'Description is required',
    });
  } else if (description.length < 10) {
    errors.push({
      field: 'description',
      message: 'Description must be at least 10 characters',
    });
  }

  if (!dueDate) {
    errors.push({
      field: 'dueDate',
      message: 'Due date is required',
    });
  } else {
    const dueDateObj = new Date(dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (dueDateObj < today) {
      errors.push({
        field: 'dueDate',
        message: 'Due date must be in the future',
      });
    }
  }

  return errors;
};

/**
 * Validates an email address
 */
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates a password strength
 */
export const validatePasswordStrength = (password: string): { isValid: boolean; message: string } => {
  if (password.length < 8) {
    return {
      isValid: false,
      message: 'Password must be at least 8 characters',
    };
  }

  if (!/[A-Z]/.test(password)) {
    return {
      isValid: false,
      message: 'Password must contain at least one uppercase letter',
    };
  }

  if (!/[a-z]/.test(password)) {
    return {
      isValid: false,
      message: 'Password must contain at least one lowercase letter',
    };
  }

  if (!/\d/.test(password)) {
    return {
      isValid: false,
      message: 'Password must contain at least one number',
    };
  }

  return {
    isValid: true,
    message: '',
  };
};
