// Todo list display component

import React from 'react';
import TodoItem from './todo-item';

const TodoList = ({ todos, onUpdateTodo, onDeleteTodo, onToggleComplete }) => {
  if (!todos || todos.length === 0) {
    return (
      <div className="text-center py-16 px-4">
        <div className="inline-block p-4 bg-gray-100 rounded-full mb-4">
          <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">No tasks yet</h3>
        <p className="text-gray-600 max-w-md mx-auto">
          Get started by adding your first task above. Stay organized and productive!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onUpdate={onUpdateTodo}
          onDelete={onDeleteTodo}
          onToggleComplete={onToggleComplete}
        />
      ))}
    </div>
  );
};

export default TodoList;