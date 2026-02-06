// Toggle todo completion component

import React from 'react';

const ToggleTodo = ({ todo, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
        todo.completed
          ? 'bg-green-100 text-green-800'
          : 'bg-yellow-100 text-yellow-800'
      }`}
    >
      {todo.completed ? 'Completed' : 'Mark Complete'}
    </button>
  );
};

export default ToggleTodo;