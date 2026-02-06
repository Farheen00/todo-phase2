// Validation utilities

// Email validation
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Password validation
export const isValidPassword = (password) => {
  // At least 8 characters, one uppercase, one lowercase, one number
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
  return passwordRegex.test(password);
};

// Todo title validation
export const isValidTodoTitle = (title) => {
  return title && title.trim().length >= 1 && title.trim().length <= 255;
};

// Todo description validation
export const isValidTodoDescription = (description) => {
  return !description || description.length <= 1000;
};

// User name validation
export const isValidUserName = (name) => {
  return !name || name.trim().length <= 50;
};

// Form validation helper
export const validateForm = (fields) => {
  const errors = {};

  for (const [fieldName, value] of Object.entries(fields)) {
    switch (fieldName) {
      case 'email':
        if (!value) {
          errors[fieldName] = 'Email is required';
        } else if (!isValidEmail(value)) {
          errors[fieldName] = 'Please enter a valid email address';
        }
        break;

      case 'password':
        if (!value) {
          errors[fieldName] = 'Password is required';
        } else if (!isValidPassword(value)) {
          errors[fieldName] = 'Password must be at least 8 characters with uppercase, lowercase, and number';
        }
        break;

      case 'title':
        if (!value) {
          errors[fieldName] = 'Title is required';
        } else if (!isValidTodoTitle(value)) {
          errors[fieldName] = 'Title must be between 1 and 255 characters';
        }
        break;

      case 'description':
        if (value && !isValidTodoDescription(value)) {
          errors[fieldName] = 'Description must be less than 1000 characters';
        }
        break;

      case 'firstName':
      case 'lastName':
        if (value && !isValidUserName(value)) {
          errors[fieldName] = 'Name must be less than 50 characters';
        }
        break;

      default:
        break;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export default {
  isValidEmail,
  isValidPassword,
  isValidTodoTitle,
  isValidTodoDescription,
  isValidUserName,
  validateForm
};