const express = require("express");
const router = express.Router();
const Chat = require("../models/Chat");

router.get("/test", (req, res) => {
  res.json({ message: "Chat route working" });
});

module.exports = router;
