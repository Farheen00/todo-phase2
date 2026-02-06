// API service for frontend-backend communication

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = null;
  }

  // Set authentication token
  setToken(token) {
    this.token = token;
  }

  // Remove authentication token
  removeToken() {
    this.token = null;
  }

  // Create headers with auth token if available
  getHeaders() {
    const headers = {
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    return headers;
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        ...this.getHeaders(),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);

      // If response is not ok, throw an error with response data
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
      }

      // For DELETE requests, return success message instead of JSON
      if (options.method === 'DELETE') {
        return { message: 'Success' };
      }

      return await response.json();
    } catch (error) {
      console.error(`API request error for ${url}:`, error);
      throw error;
    }
  }

  // Auth methods
  async signup(userData) {
    const response = await this.request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    return response;
  }

  async signin(credentials) {
    const response = await this.request('/auth/signin', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    return response;
  }

  // Todo methods
  async getTodos() {
    return await this.request('/todos/', {
      method: 'GET',
    });
  }

  async createTodo(todoData) {
    return await this.request('/todos/', {
      method: 'POST',
      body: JSON.stringify(todoData),
    });
  }

  async updateTodo(todoId, todoData) {
    return await this.request(`/todos/${todoId}`, {
      method: 'PUT',
      body: JSON.stringify(todoData),
    });
  }

  async deleteTodo(todoId) {
    return await this.request(`/todos/${todoId}`, {
      method: 'DELETE',
    });
  }

  async toggleTodoComplete(todoId) {
    return await this.request(`/todos/${todoId}/toggle-complete`, {
      method: 'PATCH',
    });
  }

  // Auth methods
  async logout() {
    return await this.request('/auth/logout', {
      method: 'POST',
    });
  }
}

export default new ApiService();