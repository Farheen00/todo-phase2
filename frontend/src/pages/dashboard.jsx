// Todo dashboard page

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import withAuth from '../middleware/auth';
import TodoList from '../components/todo/list';
import AddTodo from '../components/todo/add';
import authService from '../services/auth';
import apiService from '../services/api';

const Dashboard = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const router = useRouter();

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const data = await apiService.getTodos();
      setTodos(data);
    } catch (err) {
      setError(err.message || 'Failed to load todos');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (todoData) => {
    try {
      const newTodo = await apiService.createTodo(todoData);
      setTodos([...todos, newTodo]);
    } catch (err) {
      setError(err.message || 'Failed to add todo');
    }
  };

  const handleUpdateTodo = async (id, todoData) => {
    try {
      const updatedTodo = await apiService.updateTodo(id, todoData);
      setTodos(todos.map(todo => todo.id === id ? updatedTodo : todo));
    } catch (err) {
      setError(err.message || 'Failed to update todo');
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      await apiService.deleteTodo(id);
      setTodos(todos.filter(todo => todo.id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete todo');
    }
  };

  const handleToggleComplete = async (id) => {
    try {
      const updatedTodo = await apiService.toggleTodoComplete(id);
      setTodos(todos.map(todo => todo.id === id ? updatedTodo : todo));
    } catch (err) {
      setError(err.message || 'Failed to update todo');
    }
  };

  const handleSignOut = () => {
    authService.signout();
    router.push('/signin');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600 mx-auto"></div>
          <p className="mt-6 text-xl text-gray-700 font-medium">Loading your tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header Navigation */}
      <nav className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-18">
            <div className="flex items-center space-x-3">
              <h1 className="text-2xl font-bold text-gray-900">Todo Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-700">Welcome back,</p>
                <p className="text-sm text-indigo-600 font-semibold">{authService.getUser()?.email || 'User'}</p>
              </div>
              <button
                onClick={handleSignOut}
                className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-2 rounded-lg hover:from-red-600 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Error Message */}
          {error && (
            <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-lg shadow-sm">
              <p className="text-sm text-red-700 font-medium">{error}</p>
            </div>
          )}

          {/* Add Todo Section */}
          <div className="mt-4 sm:mt-6">
            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4">
                Add New Task
              </h2>
              <AddTodo onAddTodo={handleAddTodo} />
            </div>
          </div>

          {/* Todo List Section */}
          <div className="mt-6 sm:mt-8">
            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 space-y-2 sm:space-y-0">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
                  Your Tasks ({todos.length})
                </h2>
              </div>

              <TodoList
                todos={todos}
                onUpdateTodo={handleUpdateTodo}
                onDeleteTodo={handleDeleteTodo}
                onToggleComplete={handleToggleComplete}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default withAuth(Dashboard);