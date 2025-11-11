import React, { useState, useRef, useEffect } from "react";
import "./Tracker.css";

function Sleeptracker() {
 
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [note, setNote] = useState("");
  const [logs, setLogs] = useState([]);

  
  const durationRef = useRef(null);

  
  useEffect(() => {
    if (startTime && endTime) {
      const start = new Date(`2024-01-01T${startTime}`);
      const end = new Date(`2024-01-01T${endTime}`);
      const diffMs = end - start;

      if (diffMs > 0) {
        durationRef.current = (diffMs / (1000 * 60 * 60)).toFixed(2); // duration in hours
      } else {
        durationRef.current = null; 
      }
    }
  }, [startTime, endTime]);

  
  const handleAdd = () => {
    if (!startTime || !endTime) {
      return alert("Please fill both start and end times!");
    }

    const session = {
      start: startTime,
      end: endTime,
      duration: durationRef.current,
      note: note
    };

  
    setLogs([...logs, session]);

  
    setStartTime("");
    setEndTime("");
    setNote("");
  };
const handleClearHistory = () => {
    const confirmClear = window.confirm("Are you sure you want to clear all sleep history?");
    if (confirmClear) {
      setLogs([]); 
    }
  };
  return (
    <div className="tracker-container">
      <h1>Sleep Tracker</h1>

      <h3>Add Sleep Session</h3>

      <label>Start Time</label>
      <input
        type="time"
        value={startTime}
        onChange={(e) => setStartTime(e.target.value)}
      />
      <br />

      <label>End Time</label>
      <input
        type="time"
        value={endTime}
        onChange={(e) => setEndTime(e.target.value)}
      />
      <br />

      <label>Note</label>
      <input
        type="text"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <br />

      <button onClick={handleAdd}>Add</button>

      <h3>Sleep Log</h3>
      <div className="sleeplog header">
        <label>Start</label>
        <label>End</label>
        <label>Duration (hrs)</label>
        <label>Note</label>
      </div>

      {logs.map((log, index) => (
        <div key={index} className="sleeplog">
          <label>{log.start}</label>
          <label>{log.end}</label>
          <label>{log.duration}</label>
          <label>{log.note}</label>
        </div>
      ))}
      <button onClick={handleClearHistory} style={{ marginTop:"10px" ,backgroundColor: "red", color: "white" }}>
        Clear History
      </button>
    </div>
  );
}

export default Sleeptracker;
