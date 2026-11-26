const express = require("express")
const { submitExercise } = require("../controllers/exercises")
const { protect } = require("../middleware/auth")
const router = express.Router()

// submit a answer (login required)
router.post("/:lessonId/submit", protect, submitExercise)

module.exports = router