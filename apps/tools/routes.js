const express = require("express");
const router = express.Router();

router.get("/status", (req, res) => {
  res.json({ msg: "Tool system status" });
});

router.get("/metrics", (req, res) => {
  res.json({ msg: "Tool system metrics" });
});

module.exports = router;
