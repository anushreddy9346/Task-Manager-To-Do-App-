// App.jsx — Root component of the Task Manager
// Manages all state: task list, filter, and new task input

import React, { useState } from 'react';
import TaskItem from './components/TaskItem';
import './styles.css';

function App() {
  // State: list of task objects
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Complete React assignment', done: true },
    { id: 2, text: 'Study useState and props', done: false },
    { id: 3, text: 'Practice list rendering', done: false },
  ]);

  // State: current text in the input field
  const [inputText, setInputText] = useState('');

  // State: active filter tab — 'all' | 'pending' | 'completed'
  const [filter, setFilter] = useState('all');

  // Add a new task to the list
  const handleAdd = () => {
    if (!inputText.trim()) return; // ignore empty input
    const newTask = {
      id: Date.now(), // unique id using timestamp
      text: inputText.trim(),
      done: false,
    };
    setTasks([...tasks, newTask]); // spread existing + new task
    setInputText(''); // clear input
  };

  // Add task on Enter key
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAdd();
  };

  // Toggle a task's done/pending status
  const handleToggle = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, done: !t.done } : t
    ));
  };

  // Delete a task by id
  const handleDelete = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Edit a task's text
  const handleEdit = (id, newText) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, text: newText } : t
    ));
  };

  // Clear all tasks
  const handleClearAll = () => {
    setTasks([]);
  };

  // Filter tasks based on active filter tab
  const visibleTasks = tasks.filter(t => {
    if (filter === 'completed') return t.done;
    if (filter === 'pending') return !t.done;
    return true; // 'all'
  });

  // Computed counts for the counter cards
  const totalCount = tasks.length;
  const doneCount = tasks.filter(t => t.done).length;
  const pendingCount = totalCount - doneCount;

  return (
    <div className="app">
      <h1>Task Manager</h1>
      <p className="subtitle">Add tasks, mark complete, filter and manage.</p>

      {/* Input row — event handling */}
      <div className="input-row">
        <input
          type="text"
          placeholder="Type a new task..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="btn-add" onClick={handleAdd}>
          Add
        </button>
      </div>

      {/* Counter cards */}
      <div className="counters">
        <div className="counter">
          <div className="num">{totalCount}</div>
          <div className="lbl">Total</div>
        </div>
        <div className="counter">
          <div className="num">{doneCount}</div>
          <div className="lbl">Completed</div>
        </div>
        <div className="counter">
          <div className="num">{pendingCount}</div>
          <div className="lbl">Pending</div>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="filters">
        {['all', 'pending', 'completed'].map(f => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Task list — list rendering using map() */}
      <div className="task-list">
        {visibleTasks.length === 0 ? (
          /* Conditional rendering — empty state */
          <div className="empty-msg">
            {filter === 'all'
              ? 'No tasks yet. Add one above!'
              : `No ${filter} tasks.`}
          </div>
        ) : (
          visibleTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))
        )}
      </div>

      {/* Clear all button */}
      <button className="clear-btn" onClick={handleClearAll}>
        Clear all tasks
      </button>
    </div>
  );
}

export default App;