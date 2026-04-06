// TaskItem component — renders a single task row
// Props: task (object), onToggle, onDelete, onEdit

import React, { useState } from 'react';

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  // Local state to control edit mode for this task
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  // Save the edited text and exit edit mode
  const handleSave = () => {
    if (editText.trim()) {
      onEdit(task.id, editText.trim());
    }
    setIsEditing(false);
  };

  // Handle keyboard shortcuts in edit mode
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditText(task.text); // reset
      setIsEditing(false);
    }
  };

  return (
    <div className={`task-item ${task.done ? 'completed' : ''}`}>
      {/* Complete toggle button */}
      <button
        className={`check-btn ${task.done ? 'done' : ''}`}
        onClick={() => onToggle(task.id)}
        title={task.done ? 'Mark as pending' : 'Mark as complete'}
      >
        {task.done ? '✓' : ''}
      </button>

      {/* Task text or edit input — conditional rendering */}
      {isEditing ? (
        <input
          className="edit-input"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <span className={`task-text ${task.done ? 'crossed' : ''}`}>
          {task.text}
        </span>
      )}

      {/* Edit and Delete buttons */}
      <div className="task-actions">
        <button
          className="btn-edit"
          onClick={() => setIsEditing(true)}
        >
          Edit
        </button>
        <button
          className="btn-del"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;