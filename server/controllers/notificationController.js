const db = require("../db");

const getAll = (req, res) => {
  db.query(
    "SELECT * FROM notifications WHERE user_id=? ORDER BY created_at DESC LIMIT 20",
    [req.user.id], (err, results) => {
      if (err) return res.status(500).json({ message: "Error" });
      res.json(results);
    }
  );
};

const markRead = (req, res) => {
  db.query("UPDATE notifications SET is_read=1 WHERE id=? AND user_id=?",
    [req.params.id, req.user.id], (err) => {
      if (err) return res.status(500).json({ message: "Error" });
      res.json({ message: "Marked as read" });
    }
  );
};

const markAllRead = (req, res) => {
  db.query("UPDATE notifications SET is_read=1 WHERE user_id=?", [req.user.id], (err) => {
    if (err) return res.status(500).json({ message: "Error" });
    res.json({ message: "All notifications marked as read" });
  });
};

const getUnreadCount = (req, res) => {
  db.query("SELECT COUNT(*) AS count FROM notifications WHERE user_id=? AND is_read=0",
    [req.user.id], (err, results) => {
      if (err) return res.status(500).json({ message: "Error" });
      res.json(results[0]);
    }
  );
};

module.exports = { getAll, markRead, markAllRead, getUnreadCount };
