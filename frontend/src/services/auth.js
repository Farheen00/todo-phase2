// Authentication service for frontend

import apiService from './api';

class AuthService {
  constructor() {
    this.tokenKey = 'todo_auth_token';
    this.userKey = 'todo_user';
    this.token = null; // Initialize to null, will be set when needed

    // Initialize token only on client side
    if (typeof window !== 'undefined') {
      // Use setTimeout to defer the initialization to the next tick
      // This ensures that we're definitely in the browser context
      setTimeout(() => {
        this.token = this.getToken();
        if (this.token) {
          apiService.setToken(this.token);
        }
      }, 0);
    }
  }

  // Check if localStorage is available (for SSR compatibility)
  isLocalStorageAvailable() {
    try {
      return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
    } catch (e) {
      return false;
    }
  }

  // Store token and user data
  setToken(token) {
    this.token = token;
    if (this.isLocalStorageAvailable()) {
      localStorage.setItem(this.tokenKey, token);
    }
    apiService.setToken(token);
  }

  // Get token from storage
  getToken() {
    if (this.isLocalStorageAvailable()) {
      return localStorage.getItem(this.tokenKey);
    }
    return null;
  }

  // Store user data
  setUser(userData) {
    if (this.isLocalStorageAvailable()) {
      localStorage.setItem(this.userKey, JSON.stringify(userData));
    }
  }

  // Get user data
  getUser() {
    if (this.isLocalStorageAvailable()) {
      const userStr = localStorage.getItem(this.userKey);
      return userStr ? JSON.parse(userStr) : null;
    }
    return null;
  }

  // Check if user is authenticated
  isAuthenticated() {
    // Ensure token is loaded from localStorage if available
    if (this.token === null && this.isLocalStorageAvailable()) {
      this.token = this.getToken();
      if (this.token) {
        apiService.setToken(this.token);
      }
    }
    return !!this.token;
  }

  // Signup method
  async signup(userData) {
    try {
      const response = await apiService.signup(userData);
      if (response.access_token) {
        this.setToken(response.access_token);
        this.setUser(response.user || { email: userData.email });
      }
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Signin method
  async signin(credentials) {
    try {
      const response = await apiService.signin(credentials);
      if (response.access_token) {
        this.setToken(response.access_token);
        this.setUser({ email: credentials.email });
      }
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Signout method
  async signout() {
    try {
      // Call the backend logout endpoint (optional, for session cleanup)
      await apiService.logout();
    } catch (error) {
      // Even if backend logout fails, still clear local state
      console.warn('Logout endpoint failed, clearing local state anyway:', error);
    } finally {
      // Clear local state regardless of backend response
      this.token = null;
      if (this.isLocalStorageAvailable()) {
        localStorage.removeItem(this.tokenKey);
        localStorage.removeItem(this.userKey);
      }
      apiService.removeToken();
    }
  }

  // Get auth headers for API requests
  getAuthHeaders() {
    // Ensure token is loaded from localStorage if available
    if (this.token === null && this.isLocalStorageAvailable()) {
      this.token = this.getToken();
      if (this.token) {
        apiService.setToken(this.token);
      }
    }
    return {
      'Authorization': `Bearer ${this.token}`,
      'Content-Type': 'application/json',
    };
  }
}

export default new AuthService();