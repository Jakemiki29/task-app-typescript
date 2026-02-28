import { ApiError } from '../types';

/**
 * Creates a formatted error message from an error object
 */
export const formatErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === 'string') {
    return error;
  }

  return 'An unexpected error occurred';
};

/**
 * Handles API errors and returns standardized error information
 */
export const handleApiError = (error: unknown): ApiError => {
  if (error instanceof Error) {
    return {
      message: error.message,
      status: 500,
    };
  }

  if (typeof error === 'object' && error !== null && 'response' in error) {
    const apiError = error as any;
    return {
      message: apiError.response?.data?.message || 'An API error occurred',
      status: apiError.response?.status || 500,
      details: apiError.response?.data,
    };
  }

  return {
    message: formatErrorMessage(error),
    status: 500,
  };
};

/**
 * Logs errors to console in development mode
 */
export const logError = (context: string, error: unknown): void => {
  // Always log errors in development - can be configured as needed
  console.error(`[${context}]`, error);
};

/**
 * Creates a user-friendly error message from an API error
 */
export const getUserFriendlyErrorMessage = (error: ApiError): string => {
  switch (error.status) {
    case 400:
      return 'Invalid request. Please check your input and try again.';
    case 401:
      return 'You are not authenticated. Please log in again.';
    case 403:
      return 'You do not have permission to perform this action.';
    case 404:
      return 'The requested resource was not found.';
    case 500:
      return 'A server error occurred. Please try again later.';
    default:
      return error.message || 'An error occurred. Please try again.';
  }
};
