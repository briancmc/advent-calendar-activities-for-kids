import React, { useState, useEffect } from 'react';
import SnowOverlay from './SnowOverlay';
import './App.css'
import './index.css'

interface OpenedEntry {
  index: number;
  message: string;
}

const App: React.FC = () => {
  const [messages, setMessages] = useState<string[]>([]);
  const [selectedBox, setSelectedBox] = useState<number | null>(null);
  const [burstingBox, setBurstingBox] = useState<number | null>(null);
    const [openedEntries, setOpenedEntries] = useState<OpenedEntry[]>([]);

   // Load messages from text file
  useEffect(() => {
    fetch('/messages.txt')
      .then((res) => res.text())
      .then((text) => {
        const lines = text.split('\n').map((line) => line.trim()).filter(Boolean);
        setMessages(lines);
      });
  }, []);

  // Load opened entries from backend
  useEffect(() => {
    fetch('http://localhost:4000/opened')
      .then(res => res.json())
      .then(data => setOpenedEntries(data));
  }, []);

  const handleClick = (index: number) => {
    if (openedEntries.some(e => e.index === index)) return;

    setBurstingBox(index);

    setTimeout(() => {
      setSelectedBox(index);

      fetch('http://localhost:4000/opened', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ index, message: messages[index] }),
      })
        .then(res => res.json())
        .then(data => setOpenedEntries(data));

      setBurstingBox(null);
    }, 600);
  };

  const closeOverlay = () => {
    setSelectedBox(null);
  };

  const resetBoxes = () => {
    fetch('http://localhost:4000/reset', { method: 'POST' })
      .then(res => res.json())
      .then(data => setOpenedEntries(data));
  };

  return (
    <div className="page">
      {/* Snow overlay */}
      <SnowOverlay />

      <h1>Christmas Activity Advent Calendar</h1>

      <div className="content">
        <div className="grid">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`box ${openedEntries.some(e => e.index === i) ? 'dimmed' : ''} ${burstingBox === i ? 'burst' : ''}`}
              onClick={() => handleClick(i)}
            >
              <span className="label">{i + 1}</span>
            </div>
          ))}
        </div>

        {/* Log on the right */}
        <div className="log">
          <h2>Opened Boxes</h2>
          <ul>
            {openedEntries.map(entry => (
              <li key={entry.index} className="log-entry">
                <span className="day">Day {entry.index + 1}</span>
                <span className="message"> - {entry.message}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Overlay */}
      {selectedBox !== null && (
        <div className="overlay" onClick={closeOverlay}>
          <div className="overlay-content" onClick={(e) => e.stopPropagation()}>
            <h2>Day {selectedBox + 1}</h2>
            <p>{messages[selectedBox]}</p>
            <button onClick={closeOverlay}>Close</button>
          </div>
        </div>
      )}      

    </div>
    
  );
}; 

export default App
