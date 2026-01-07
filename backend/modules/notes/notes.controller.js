import Note from "./notes.model.js";
import { io } from '../../index.js';

// CREATE
export const createNote = async (req, res) => {
  const note = await Note.create({
    title: req.body.title,
    content: req.body.content,
    user: req.user.id, // 🔥 important
  });

  io.emit("new Note Created Successful", note); // Emit event to all connected clients

  res.status(201).json(note);
};

// GET USER NOTES
export const getNotes = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  const search = req.query.search || "";

  const query = {
    user: req.user.id,
    title: { $regex: search, $options: "i" },
  };

  const notes = await Note.find(query)
    .skip((page - 1) * limit)
    .limit(limit)
    .sort({ createdAt: -1 });

  const total = await Note.countDocuments(query);

  res.json({
    total,
    page,
    pages: Math.ceil(total / limit),
    notes,
  });
};



// Update Note
export const updateNote = async (req, res) => {
  const note = await Note.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(note);
};

// Delete Note
export const deleteNote = async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ message: "Note deleted" });
};
