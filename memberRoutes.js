const express = require("express");
const Member = require("../models/Member");
const router = express.Router();

// Submit application
router.post("/apply", async (req, res) => {
  try {
    const newMember = new Member(req.body);
    await newMember.save();
    res.status(201).json({ message: "Application submitted successfully" });
  } catch (error) {
    res.status(400).json({ error: "Submission failed" });
  }
});

// View all applications (admin)
router.get("/all", async (req, res) => {
  const members = await Member.find();
  res.json(members);
});

// Update status (Accept / Reject)
router.patch("/:id/status", async (req, res) => {
  try {
    await Member.findByIdAndUpdate(req.params.id, {
      status: req.body.status
    });
    res.json({ message: "Status updated" });
  } catch (error) {
    res.status(400).json({ error: "Update failed" });
  }
});

module.exports = router;
