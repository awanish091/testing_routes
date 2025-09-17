const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const multer = require("multer");
const path = require("path");
require("dotenv").config();
const SECRET = process.env.SECRET;

//models.js importing
const User = require("./models/models");
const Note = require("./models/notes");

dotenv.config();
const PORT = process.env.PORT || 5000;

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
// app.use(cookieParser());
app.use(require("cookie-parser")());
app.use(express.urlencoded({ extended: true }));

// dealing with logins
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "Missing token" });

  try {
    const token = authHeader.split(" ")[1];
    const user = jwt.verify(token, SECRET);
    req.user = user;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};

//middleware authAdmin
const authAdmin = (req, res, next) => {
  if (req.user.role !== "admin")
    return res.status(403).json({ message: "Access denied" });
  next();
};

app.post("/api/register", async (req, res) => {
  const { username, password } = req.body;
  const existingUser = await User.findOne({ username });
  if (existingUser)
    return res.status(400).json({ error: "User already exists" });

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ username, password: hashedPassword });
  res.json({ message: "User registered" });
});

app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.status(400).json({ error: "User not found" });

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) return res.status(400).json({ error: "Invalid password" });

  const token = jwt.sign({ id: user._id, username: user.username }, SECRET);
  res.json({ token });
});

///////////////routes
///// proctacted route
app.get("/api/sec", authMiddleware, (req, res) => {
  // const user = await User.find({ userId: req.user.username }).select(
  //   "username"
  // );
  const user = req.user.username;
  console.log(user);
  // const message = `welcome to the protected route! ${user}`;
  res.send(`Welcome to the protected route!${user}`);
});
// app.get("/api/sec/message", authMiddleware, async (req, res) => {
//   const user = await req.user.username;
//   console.log(user);
//   const message = `welcome to the protected route! ${user}`;
//   res.send(message);
// });

////////////////////////////////NOTES////////////////////////////////////////////
app.post(`/api/notes`, authMiddleware, async (req, res) => {
  const { title } = req.body;
  const note = await Note.create({
    title,
    user: req.user.id,
  });
  res.json(note);
});

// app.get(`/api/notes`, authMiddleware, async (req, res) => {
//   const notes = await Note.find({ userId: req.user.id });
//   res.json(notes);

// });
app.get("/api/notes", authMiddleware, async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user.id }); // Fetch only user's notes
    res.json(notes);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch notes" });
  }
});

//toggle
app.patch(`/api/notes/:id/toggle`, authMiddleware, async (req, res) => {
  const note = await Note.findOne({ _id: req.params.id, user: req.user.id });
  if (!note) return res.status(400).json({ error: "notenot found" });

  note.completed = !note.completed;
  await note.save();
  res.json(note);
});
//delete
app.delete(`/api/notes/:id`, authMiddleware, async (req, res) => {
  const note = await Note.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id,
  });
  if (!note)
    return res.status(404).json({ error: "Note not found or not yours" });

  res.json({ message: "Note deleted" });
});
////////////////////////////////NOTES////////////////////////////////////////////

app.get("/api/", (req, res) => {
  res.send("home route is working");
});
app.get("/api/about", (req, res) => {
  res.send("about route is working");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
