// ============================================
// VALIDATION UTILITIES
// ============================================

// Email validation
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Phone validation (Vietnamese format)
export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^(0|\+84)[0-9]{9}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

// Password validation
export const isValidPassword = (password: string): boolean => {
  // At least 6 characters
  return password.length >= 6;
};

// Strong password validation
export const isStrongPassword = (password: string): boolean => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
  const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return strongRegex.test(password);
};

// Username validation
export const isValidUsername = (username: string): boolean => {
  // 3-20 characters, alphanumeric and underscore only
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  return usernameRegex.test(username);
};

// URL validation
export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

// Number validation
export const isValidNumber = (value: any): boolean => {
  return !isNaN(parseFloat(value)) && isFinite(value);
};

// Positive number validation
export const isPositiveNumber = (value: number): boolean => {
  return isValidNumber(value) && value > 0;
};

// Date validation
export const isValidDate = (date: string): boolean => {
  const d = new Date(date);
  return d instanceof Date && !isNaN(d.getTime());
};

// Future date validation
export const isFutureDate = (date: string): boolean => {
  const d = new Date(date);
  const now = new Date();
  return d > now;
};

// Past date validation
export const isPastDate = (date: string): boolean => {
  const d = new Date(date);
  const now = new Date();
  return d < now;
};

// File size validation
export const isValidFileSize = (file: File, maxSizeInMB: number): boolean => {
  const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
  return file.size <= maxSizeInBytes;
};

// File type validation
export const isValidFileType = (file: File, allowedTypes: string[]): boolean => {
  return allowedTypes.includes(file.type);
};

// Image file validation
export const isValidImage = (file: File): boolean => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
  return isValidFileType(file, allowedTypes);
};

// Required field validation
export const isRequired = (value: any): boolean => {
  if (typeof value === 'string') {
    return value.trim().length > 0;
  }
  return value !== null && value !== undefined;
};

// Min length validation
export const hasMinLength = (value: string, minLength: number): boolean => {
  return value.length >= minLength;
};

// Max length validation
export const hasMaxLength = (value: string, maxLength: number): boolean => {
  return value.length <= maxLength;
};

// Range validation
export const isInRange = (value: number, min: number, max: number): boolean => {
  return value >= min && value <= max;
};

// Get validation error message
export const getValidationError = (field: string, rule: string, params?: any): string => {
  const messages: Record<string, string> = {
    required: `${field} là bắt buộc`,
    email: `${field} không hợp lệ`,
    phone: `${field} không hợp lệ`,
    password: `${field} phải có ít nhất 6 ký tự`,
    strongPassword: `${field} phải có ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường và số`,
    username: `${field} phải có 3-20 ký tự, chỉ bao gồm chữ cái, số và dấu gạch dưới`,
    url: `${field} không hợp lệ`,
    number: `${field} phải là số`,
    positiveNumber: `${field} phải là số dương`,
    date: `${field} không hợp lệ`,
    futureDate: `${field} phải là ngày trong tương lai`,
    pastDate: `${field} phải là ngày trong quá khứ`,
    minLength: `${field} phải có ít nhất ${params} ký tự`,
    maxLength: `${field} không được vượt quá ${params} ký tự`,
    range: `${field} phải nằm trong khoảng ${params.min} - ${params.max}`,
    fileSize: `${field} không được vượt quá ${params}MB`,
    fileType: `${field} phải là định dạng ${params.join(', ')}`,
  };
  
  return messages[rule] || `${field} không hợp lệ`;
};
