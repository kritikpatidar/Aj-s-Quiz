const express = require("express");
const Question = require("../models/Question");
const router = express.Router();

router.get("/questions", async (req, res) => {
  const questions = await Question.find();
  res.json(questions);
});

module.exports = router;
