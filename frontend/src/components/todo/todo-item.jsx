// Todo item component

import React, { useState } from 'react';

const TodoItem = ({ todo, onUpdate, onDelete, onToggleComplete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.title);

  const handleToggle = async () => {
    await onToggleComplete(todo.id);
  };

  const handleEdit = async () => {
    if (editText.trim() === '') return;

    await onUpdate(todo.id, { title: editText });
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await onDelete(todo.id);
    }
  };

  return (
    <li className="px-4 py-3 sm:px-6 sm:py-4 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between space-y-3 sm:space-y-0">
        <div className="flex items-start flex-1">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggle}
            className="h-4 w-4 sm:h-5 sm:w-5 mt-0.5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 cursor-pointer"
          />
          <div className="ml-3 sm:ml-4 min-w-0 flex-1">
            {isEditing ? (
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="flex-1 min-w-0 block w-full px-3 py-1 sm:px-4 sm:py-2 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 text-sm sm:text-base"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleEdit();
                    } else if (e.key === 'Escape') {
                      setEditText(todo.title);
                      setIsEditing(false);
                    }
                  }}
                  autoFocus
                />
                <div className="flex gap-2 mt-2 sm:mt-0">
                  <button
                    onClick={handleEdit}
                    className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition duration-200"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => {
                      setEditText(todo.title);
                      setIsEditing(false);
                    }}
                    className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium rounded-lg text-gray-700 bg-gray-200 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition duration-200"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p
                  className={`text-sm sm:text-base font-medium ${todo.completed ? 'line-through text-gray-500' : 'text-gray-900'} transition-colors duration-200`}
                  onDoubleClick={() => setIsEditing(true)}
                >
                  {todo.title}
                </p>
                {todo.description && (
                  <p className={`mt-1 text-xs sm:text-sm ${todo.completed ? 'text-gray-400' : 'text-gray-600'} break-words max-w-full`}>{todo.description}</p>
                )}
              </>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-1 sm:space-x-2 ml-0 sm:ml-4 mt-2 sm:mt-0">
          <button
            onClick={() => setIsEditing(true)}
            className="inline-flex items-center px-2 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm font-medium rounded-lg text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-200"
            title="Edit task"
          >
            Edit
          </button>

          <button
            onClick={handleDelete}
            className="inline-flex items-center px-2 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm font-medium rounded-lg text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition duration-200"
            title="Delete task"
          >
            Delete
          </button>
        </div>
      </div>

      <div className="mt-2 sm:mt-3 flex flex-col sm:flex-row sm:items-center justify-between pt-2 border-t border-gray-100 space-y-1 sm:space-y-0">
        <div className="text-xs text-gray-500">
          Created: {new Date(todo.created_at).toLocaleDateString()}
        </div>
        {todo.updated_at !== todo.created_at && (
          <div className="text-xs text-gray-500">
            Updated: {new Date(todo.updated_at).toLocaleDateString()}
          </div>
        )}
      </div>
    </li>
  );
};

export default TodoItem;