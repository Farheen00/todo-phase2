// Todo item component

import React, { useState } from 'react';

const TodoItem = ({ todo, onUpdate, onDelete, onToggleComplete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');

  const handleToggle = async () => {
    await onToggleComplete(todo.id);
  };

  const handleEdit = async () => {
    if (editText.trim() === '') return;

    await onUpdate(todo.id, {
      title: editText.trim(),
      description: editDescription.trim() || null
    });
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await onDelete(todo.id);
    }
  };

  if (isEditing) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-5 border border-indigo-200 hover:shadow-xl transition-all duration-300">
        <div className="space-y-3">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            placeholder="Task title"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                handleEdit();
              } else if (e.key === 'Escape') {
                setEditText(todo.title);
                setEditDescription(todo.description || '');
                setIsEditing(false);
              }
            }}
            autoFocus
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 resize-none"
            placeholder="Description (optional)"
            rows={2}
          />
          <div className="flex gap-2">
            <button
              onClick={handleEdit}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm font-medium rounded-xl hover:from-green-600 hover:to-emerald-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Save
            </button>
            <button
              onClick={() => {
                setEditText(todo.title);
                setEditDescription(todo.description || '');
                setIsEditing(false);
              }}
              className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all duration-200"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-5 border ${
      todo.completed ? 'border-green-200 bg-green-50/30' : 'border-gray-200'
    } hover:scale-[1.02] hover:-translate-y-1`}>
      {/* Header with checkbox and actions */}
      <div className="flex items-start justify-between mb-3">
        {/* Custom Animated Checkbox */}
        <label className="flex items-center cursor-pointer group/checkbox">
          <div className="relative">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={handleToggle}
              className="sr-only peer"
            />
            <div className={`w-6 h-6 border-2 rounded-lg transition-all duration-300 flex items-center justify-center ${
              todo.completed
                ? 'bg-gradient-to-br from-green-500 to-emerald-500 border-green-500 scale-110'
                : 'border-gray-300 bg-white group-hover/checkbox:border-indigo-400'
            }`}>
              {todo.completed && (
                <svg className="w-4 h-4 text-white animate-checkmark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
          </div>
        </label>

        {/* Action Buttons */}
        <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={() => setIsEditing(true)}
            className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors duration-200"
            title="Edit task"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={handleDelete}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
            title="Delete task"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="ml-8">
        <h3 className={`text-base font-semibold mb-2 transition-all duration-200 ${
          todo.completed
            ? 'line-through text-gray-500'
            : 'text-gray-800'
        }`}>
          {todo.title}
        </h3>

        {todo.description && (
          <p className={`text-sm mb-3 transition-all duration-200 ${
            todo.completed
              ? 'text-gray-400 line-through'
              : 'text-gray-600'
          }`}>
            {todo.description}
          </p>
        )}

        {/* Footer with dates */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center space-x-1 text-xs text-gray-500">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{new Date(todo.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
          </div>

          {todo.completed && (
            <div className="flex items-center space-x-1">
              <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                ✓ Done
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoItem;