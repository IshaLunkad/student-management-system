const express = require("express");
const router = express.Router();
const Student = require("../models/Student");


router.get("/", async (req, res) => {
    const data = await Student.find();
    res.json(data);
});



router.get("/:id", async (req, res) => {
    const data = await Student.findById(req.params.id);
    res.json(data);
});


router.post("/", async (req, res) => {

  const lastStudent = await Student.findOne().sort({ studentId: -1 });

  const newId = lastStudent ? lastStudent.studentId + 1 : 1;

  const student = new Student({
    studentId: newId,
    name: req.body.name,
    place: req.body.place,
    phone: req.body.phone,
    gender: req.body.gender
  });

  const saved = await student.save();
  res.json(saved);
});


router.put("/:id", async (req, res) => {
    await Student.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Updated" });
});


router.delete("/:id", async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

module.exports = router;