import React, { useState } from 'react';

function TodoApp() {
  // State to store list of tasks
  const [tasks, setTasks] = useState([]);

  // State for input field
  const [input, setInput] = useState('');

  // Handler for input change
  const handleChange = (e) => {
    setInput(e.target.value);
  };

  // Add a new task
  const addTask = () => {
    if (input.trim() === '') return;
    const newTask = { id: Date.now(), text: input };
    setTasks([...tasks, newTask]);
    setInput('');
  };

  // Delete a task by ID
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>My To-Do List</h2>

      {/* Input field and button */}
      <input
        type="text"
        placeholder="Enter a task"
        value={input}
        onChange={handleChange}
      />
      <button onClick={addTask}>Add</button>

      {/* Rendering tasks dynamically using map() */}
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {tasks.map((task) => (
          <li key={task.id} style={{ margin: '10px 0' }}>
            {task.text}
            <button
              onClick={() => deleteTask(task.id)}
              style={{ marginLeft: '10px' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
