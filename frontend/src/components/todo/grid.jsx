// Responsive todo grid component

import React from 'react';
import TodoItem from './todo-item';

const TodoGrid = ({ todos, onUpdateTodo, onDeleteTodo, onToggleComplete }) => {
  if (!todos || todos.length === 0) {
    return (
      <div className="text-center py-12">
        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900">No todos</h3>
        <p className="mt-1 text-sm text-gray-500">Get started by adding a new todo.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {todos.map(todo => (
        <div key={todo.id} className="bg-white shadow rounded-lg p-4">
          <TodoItem
            todo={todo}
            onUpdate={onUpdateTodo}
            onDelete={onDeleteTodo}
            onToggleComplete={onToggleComplete}
          />
        </div>
      ))}
    </div>
  );
};

export default TodoGrid;