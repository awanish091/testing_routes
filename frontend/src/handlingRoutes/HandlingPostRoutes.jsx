import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import axios from "axios";

// const API = "http://localhost:3000";
const API = "http://127.0.0.1:3000/api";

export function Registereee({ link }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    try {
      // await axios.post(`${API}/register`, { username, password });
      await axios.post(`${link}`, { username, password });
      alert("Registered!");
    } catch (err) {
      alert(err.response.data.error);
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <input
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
      />
      <input
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        type="password"
      />
      <button onClick={register}>Register</button>
    </div>
  );
}

export function Logineee({ setToken, link }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await axios.post(`${link}`, { username, password });
      setToken(res.data.token);
      alert("Logged in!");
    } catch (err) {
      alert(err.response.data.error);
    }
  };
  const handleLogout = () => {
    localStorage.removeItem("token"); // Remove token from localStorage
    setToken(""); // Clear token state
    // navigate("/login"); // Redirect to login page
  };

  return (
    <div>
      <h2>Login</h2>
      <input
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
      />
      <input
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        type="password"
      />
      <button onClick={login}>Login</button>
      <button
        onClick={handleLogout}
        className="text-zinc-800 bg-red-500 px-3 py-1 rounded"
      >
        Logout
      </button>
    </div>
  );
}

export function Proceedeee({ token, link }) {
  const [message, setMessage] = useState("");

  const check = async () => {
    try {
      const res = await axios.get(link, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage(res.data || res);
    } catch {
      setMessage("Access denied or invalid token");
    }
  };

  return (
    <div>
      <h2>Proceed</h2>
      <button onClick={check}>Check Login</button>
      <p>{message}</p>
    </div>
  );
}

export function Notes({ token }) {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");

  const fetchNotes = async () => {
    try {
      const res = await axios.get(`${API}/notes`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      // console.log("Token being used:", token);

      setNotes(res.data);
      // console.log(notes);
    } catch (err) {
      console.error("Failed to fetch notes");
    }
  };

  const addNote = async () => {
    if (!newNote.trim()) return;
    try {
      await axios.post(
        `${API}/notes`,
        { title: newNote },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewNote("");
      fetchNotes();
    } catch {
      alert("Error adding note");
    }
  };

  const toggleNote = async (id) => {
    try {
      await axios.patch(
        `${API}/notes/${id}/toggle`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchNotes();
    } catch {
      alert("Error toggling note");
    }
  };

  const deleteNote = async (id) => {
    try {
      await axios.delete(`${API}/notes/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchNotes();
    } catch {
      alert("Error deleting note");
    }
  };

  useEffect(() => {
    if (token) fetchNotes();
  }, [token]);

  return (
    <div>
      <h2>My Notes</h2>
      <input
        value={newNote}
        onChange={(e) => setNewNote(e.target.value)}
        placeholder="Enter note"
      />
      <button onClick={addNote}>Add Note</button>
      <ul>
        {notes.map((note) => (
          <li key={note._id} style={{ margin: "10px 0" }}>
            <span
              onClick={() => toggleNote(note._id)}
              style={{
                textDecoration: note.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
            >
              {note.title}
            </span>
            <button
              onClick={() => deleteNote(note._id)}
              style={{ marginLeft: "10px" }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
