// Simple authentication utility
export const AUTH_CREDENTIALS = {
  username: 'admin',
  password: 'admin123'
};

export const validateCredentials = (username, password) => {
  return username === AUTH_CREDENTIALS.username && password === AUTH_CREDENTIALS.password;
};

export const isAuthenticated = () => {
  return localStorage.getItem('isAuthenticated') === 'true';
};

export const login = () => {
  localStorage.setItem('isAuthenticated', 'true');
};

export const logout = () => {
  localStorage.removeItem('isAuthenticated');
};