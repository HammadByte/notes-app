import express from 'express';

import {
    createNote,
    getNotes,
    updateNote,
    deleteNote,
    
} from './notes.controller.js';
import { protect } from '../auth/auth.middleware.js'
import { createNoteValidator } from "./notes.validator.js";
import { validationResult } from "express-validator";
import { authorize } from '../../middleware/role.middleware.js';
 
const router = express.Router();

router.post(
  "/",
  protect,
  createNoteValidator,
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });
    next();
  },
  createNote
);

router.get('/', protect, getNotes);
router.put('/:id', protect, updateNote);
router.delete('/:id', protect, authorize("admin"), deleteNote);

export default router;