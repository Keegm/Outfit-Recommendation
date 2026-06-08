// Outfit Recommender Project
// Calender JavaScript source code
//
// Author: Kyle Hong, Aashrita Yeligireddy
// Version: 1.0
//

// This section has been generated and written 
// with the help of an LLM, ChatGPT
// Prompt: How to set up a calender grid view?

import { useState, useEffect, useMemo } from "react";
import { Box, Button, TextField, MenuItem } from "@mui/material";
import { Link } from "react-router-dom";
import "./Calendar.css";

export default function Calendar() {
  const year = 2025;
  const month = 11; 

  const firstDay = new Date(year, month, 1).getDay(); 
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = useMemo(() => {
    const result = [];
    for (let i = 0; i < firstDay; i++) result.push(null);
    for (let d = 1; d <= daysInMonth; d++) result.push(d);
    return result;
  }, [firstDay, daysInMonth]);

  const [selectedDay, setSelectedDay] = useState(1);
  const [entryText, setEntryText] = useState("");
  const [entriesByDay, setEntriesByDay] = useState({});
  const [selectedEntryId, setSelectedEntryId] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  const STORAGE_KEY = "calendar-entries-2025";

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setEntriesByDay(JSON.parse(stored));
      } catch (e) {
        console.error("Invalid calendar JSON.");
      }
    }
  }, []);

  useEffect(() => {
    const todaysEntries = entriesByDay[selectedDay] || [];
    setSelectedEntryId(todaysEntries[0]?.id || "");
  }, [selectedDay, entriesByDay]);

  const handleDaySelect = (day) => {
    if (!day) return;
    setSelectedDay(day);
    const entries = entriesByDay[day] || [];
    setSelectedEntryId(entries[0]?.id || "");
    setError("");
  };

  const handleAdd = () => {
    const text = entryText.trim();
    if (!text) {
      setError("Please enter a description first.");
      return;
    }

    const newEntry = {
      id: `${selectedDay}-${Date.now()}`,
      text,
    };

    setEntriesByDay((prev) => ({
      ...prev,
      [selectedDay]: [...(prev[selectedDay] || []), newEntry],
    }));

    setEntryText("");
    setSelectedEntryId(newEntry.id);
    setStatus("");
    setError("");
  };

  const handleRemove = () => {
    const dayEntries = entriesByDay[selectedDay] || [];
    if (dayEntries.length === 0) {
      setError("No entries for this day.");
      return;
    }
    if (!selectedEntryId) {
      setError("Select an entry to remove.");
      return;
    }

    const updated = dayEntries.filter((e) => e.id !== selectedEntryId);

    setEntriesByDay((prev) => {
      const newMap = { ...prev };
      if (updated.length === 0) delete newMap[selectedDay];
      else newMap[selectedDay] = updated;
      return newMap;
    });

    setSelectedEntryId(updated[0]?.id || "");
    setStatus("");
    setError("");
  };

  const handleSave = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entriesByDay));
    setStatus("Saved successfully.");
    setError("");
  };

  return (
    <Box className="CalendarPage">
      <div className="CalendarBackRow">
        <Button variant="text" component={Link} to="/">
          ← Back
        </Button>
      </div>

      <h1 className="CalendarTitle">December 2025</h1>

      {/* Controls */}
      <div className="CalendarControls">
        <TextField
          type="number"
          label="Day"
          value={selectedDay}
          onChange={(e) => setSelectedDay(Number(e.target.value))}
          inputProps={{ min: 1, max: daysInMonth }}
          size="small"
        />

        <TextField
          label="Add entry"
          value={entryText}
          onChange={(e) => setEntryText(e.target.value)}
          size="small"
          sx={{ flex: 1 }}
        />

        <TextField
          select
          label="Entry list"
          size="small"
          disabled={(entriesByDay[selectedDay] || []).length === 0}
          value={selectedEntryId}
          onChange={(e) => setSelectedEntryId(e.target.value)}
          sx={{ minWidth: 160 }}
        >
          {(entriesByDay[selectedDay] || []).map((entry) => (
            <MenuItem key={entry.id} value={entry.id}>
              {entry.text}
            </MenuItem>
          ))}
        </TextField>

        <Button variant="contained" onClick={handleAdd}>
          Create
        </Button>

        <Button
          variant="outlined"
          color="error"
          onClick={handleRemove}
          disabled={(entriesByDay[selectedDay] || []).length === 0}
        >
          Remove
        </Button>

        <Button variant="contained" color="secondary" onClick={handleSave}>
          Save
        </Button>
      </div>

      {error && <div className="CalendarError">{error}</div>}
      {status && <div className="CalendarStatus">{status}</div>}

      {/* Grid */}
      <div className="CalendarGrid">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((w) => (
          <div key={w} className="CalendarHeaderCell">
            {w}
          </div>
        ))}

        {/* Days */}
        {days.map((day, i) => (
          <div
            key={i}
            className={`CalendarCell
              ${day ? "CalendarCell--clickable" : ""}
              ${day === selectedDay ? "CalendarCell--selected" : ""}
            `}
            onClick={() => handleDaySelect(day)}
          >
            {day && <div className="DayNumber">{day}</div>}

            {day && entriesByDay[day]?.length > 0 && (
              <div className="CalendarEntries">
                {entriesByDay[day].map((entry) => (
                  <div key={entry.id} className="CalendarEntry">
                    {entry.text}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </Box>
  );
}
