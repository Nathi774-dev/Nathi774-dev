const express = require("express")
const { completeLessons, getProgress } = require("../controllers/progress")
const { protect } = require("../middleware/auth")

const router = express.Router()

router.post("/complete", protect, completeLessons)
router.get("/", protect, getProgress)

module.exports = router