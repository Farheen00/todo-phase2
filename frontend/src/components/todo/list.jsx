// Todo list display component

import React from 'react';
import TodoItem from './todo-item';

const TodoList = ({ todos, onUpdateTodo, onDeleteTodo, onToggleComplete }) => {
  if (!todos || todos.length === 0) {
    return (
      <div className="text-center py-16">
        <h3 className="mt-3 sm:mt-4 text-lg sm:text-xl font-semibold text-gray-800">No tasks yet</h3>
        <p className="mt-2 text-sm sm:text-base text-gray-600 max-w-xs sm:max-w-md mx-auto">
          Get started by adding your first task. Your tasks will appear here once you create them.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-lg rounded-xl border border-gray-100 overflow-hidden">
      <ul className="divide-y divide-gray-100">
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onUpdate={onUpdateTodo}
            onDelete={onDeleteTodo}
            onToggleComplete={onToggleComplete}
          />
        ))}
      </ul>
    </div>
  );
};

export default TodoList;