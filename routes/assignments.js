const express = require("express");

const router = express.Router();

const Assignment = require("../models/Assignment");
const Subject = require("../models/Subject");

// List assignments with optional subject filter
router.get("/", async (req, res) => {
  const subjects = await Subject.find().sort({ name: 1 });
  const filter = {};
  const selectedSubject = req.query.subject || "";
  if (selectedSubject) filter.subject = selectedSubject;

  const assignments = await Assignment.find(filter)
    .populate("subject")
    .sort({ dueDate: 1, createdAt: -1 });

  res.render("assignments/index", {
    assignments,
    subjects,
    selectedSubject,
  });
});

// New assignment form
router.get("/new", async (req, res) => {
  const subjects = await Subject.find().sort({ name: 1 });
  res.render("assignments/new", { subjects });
});

// Create assignment
router.post("/", async (req, res) => {
  const payload = {
    title: req.body.title,
    subject: req.body.subject,
    status: req.body.status || "todo",
  };

  if (req.body.dueDate) {
    payload.dueDate = req.body.dueDate;
  }

  await Assignment.create(payload);
  res.redirect("/assignments");
});

// Edit form
router.get("/:id/edit", async (req, res) => {
  const [assignment, subjects] = await Promise.all([
    Assignment.findById(req.params.id),
    Subject.find().sort({ name: 1 }),
  ]);

  res.render("assignments/edit", { assignment, subjects });
});

// Update assignment
router.put("/:id", async (req, res) => {
  const payload = {
    title: req.body.title,
    subject: req.body.subject,
    status: req.body.status || "todo",
  };

  payload.dueDate = req.body.dueDate || null;

  await Assignment.findByIdAndUpdate(req.params.id, payload);
  res.redirect("/assignments");
});

// Delete assignment
router.delete("/:id", async (req, res) => {
  await Assignment.findByIdAndDelete(req.params.id);
  res.redirect("/assignments");
});

module.exports = router;
