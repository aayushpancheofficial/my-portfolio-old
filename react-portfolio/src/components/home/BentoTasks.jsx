import React, { useState, useEffect } from 'react';

function BentoTasks() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    let savedTasks = JSON.parse(localStorage.getItem('aayush_daily_tasks')) || [];
    const now = Date.now();
    savedTasks = savedTasks.filter(task => now - task.timestamp < 86400000);
    setTasks(savedTasks);
  }, []);

  const saveTasks = (newTasks) => {
    localStorage.setItem('aayush_daily_tasks', JSON.stringify(newTasks));
    setTasks(newTasks);
  };

  const handleAddTask = () => {
    const text = inputValue.trim();
    if (text) {
      const newTasks = [...tasks, { text, completed: false, timestamp: Date.now() }];
      setInputValue('');
      saveTasks(newTasks);
    }
  };

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    saveTasks(newTasks);
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    saveTasks(newTasks);
  };

  const clearAllTasks = () => {
    if (window.confirm('Clear all tasks?')) {
      saveTasks([]);
    }
  };

  const remaining = tasks.filter(t => !t.completed).length;

  return (
    <div className="bento-item bento-tasks">
      <div className="bento-glass task-card">
        <div className="task-header">
          <div className="task-title-group"><i className="ph-fill ph-check-circle"></i>
            <h3>Daily Task</h3>
          </div>
          <span className="task-timer">Resets in 24h</span>
        </div>
        <div className="task-input-group">
          <input 
            type="text" 
            placeholder="Add a task for today..." 
            maxLength="40" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => { if (e.key === 'Enter') handleAddTask(); }}
          />
          <button onClick={handleAddTask}><i className="ph ph-plus"></i></button>
        </div>
        <ul className="task-list">
          {tasks.map((task, index) => (
            <li key={index} className={`task-item ${task.completed ? 'completed' : ''}`}>
              <div className="task-checkbox" onClick={() => toggleTask(index)}><i className="ph ph-check"></i></div>
              <span>{task.text}</span>
              <i className="ph ph-trash delete-task" onClick={() => deleteTask(index)}></i>
            </li>
          ))}
        </ul>
        <div className="task-footer">
          <span>{remaining} task{remaining !== 1 ? 's' : ''} remaining</span>
          <button onClick={clearAllTasks}>Clear All</button>
        </div>
      </div>
    </div>
  );
}

export default BentoTasks;
