// Utility functions for authentication

// Store the JWT token in localStorage
export const setToken = (token: string): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('access_token', token);
  }
};

// Retrieve the JWT token from localStorage
export const getToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('access_token');
  }
  return null;
};

// Remove the JWT token (logout)
export const removeToken = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('access_token');
  }
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  const token = getToken();
  if (!token) {
    return false;
  }

  // Decode the token to check if it's expired
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const currentTime = Date.now() / 1000;

    // If the token is expired, remove it and return false
    if (payload.exp < currentTime) {
      removeToken();
      return false;
    }

    return true;
  } catch (error) {
    // If there's an error decoding the token, remove it and return false
    removeToken();
    return false;
  }
};

// Decode the JWT token to get user info
export const decodeToken = (): any => {
  const token = getToken();
  if (!token) {
    return null;
  }

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload;
  } catch (error) {
    return null;
  }
};