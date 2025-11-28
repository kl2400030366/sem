import React, { useState } from 'react';
import './App.css';
const students = [
  { roll: '101', name: 'Alice Johnson' },
  { roll: '102', name: 'Bob Smith' },
  { roll: '103', name: 'Charlie Davis' },
  { roll: '104', name: 'David Lee' },
  { roll: '105', name: 'Eva Brown' },
  { roll: '106', name: 'Frank Wilson' },
  { roll: '107', name: 'Grace Miller' },
  { roll: '108', name: 'Henry Taylor' },
  { roll: '109', name: 'Isabella Moore' },
  { roll: '110', name: 'Jack Anderson' },
];


function App() {
  const [query, setQuery] = useState('');

  const filtered = students.filter(s => {
    const q = query.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.roll.toLowerCase().includes(q)
    );
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1>Student List</h1>
      <input
        type="text"
        placeholder="Search by name or roll..."
        value={query}
        onChange={e => setQuery(e.target.value)}
        style={{ padding: "10px", width: "250px", marginBottom: "20px" }}
      />
      <ul>
        {filtered.map(s => (
          <li key={s.roll}>
            {s.roll} — {s.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
