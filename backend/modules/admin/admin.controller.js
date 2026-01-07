import User from "../auth/user.model.js";
import Note from "../notes/notes.model.js";

export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: "user" });
    const totalAdmins = await User.countDocuments({ role: "admin" });
    const totalNotes = await Note.countDocuments();

    const latestNotes = await Note.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("user", "name email"); // Show user info

    res.json({
      totalUsers,
      totalAdmins,
      totalNotes,
      latestNotes,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
