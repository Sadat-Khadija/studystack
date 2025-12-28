const express = require("express");
const router = express.Router();

const Subject = require("../models/Subject");
const Assignment = require("../models/Assignment");

// INDEX
router.get("/", async (req, res) => {
  const subjects = await Subject.find().sort({ name: 1 });
  res.render("subjects/index", { subjects });
});

// NEW
router.get("/new", (req, res) => {
  res.render("subjects/new");
});

// CREATE
router.post("/", async (req, res) => {
  await Subject.create({ name: req.body.name });
  res.redirect("/subjects");
});

// EDIT
router.get("/:id/edit", async (req, res) => {
  const subject = await Subject.findById(req.params.id);
  res.render("subjects/edit", { subject });
});

// UPDATE
router.put("/:id", async (req, res) => {
  await Subject.findByIdAndUpdate(req.params.id, { name: req.body.name });
  res.redirect("/subjects");
});

// DELETE (also deletes assignments in that subject)
router.delete("/:id", async (req, res) => {
  await Assignment.deleteMany({ subject: req.params.id });
  await Subject.findByIdAndDelete(req.params.id);
  res.redirect("/subjects");
});

module.exports = router;
