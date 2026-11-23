const User = require("../models/user")
const lessons = require("../data/lessons")

// POST for /api/progress/complete
const completeLessons = async (req, res) => {
    try {
        const { lessonId } = req.body

        // Validate request
        if (!lessonId || typeof lessonId !== "string") {
            return res.status(400).json({
                success: false,
                message: "A valid lesson ID is required"
            })
        }

        // Find lesson in the statis lesson library
        const lesson = lessons.find(item => item.id === lessonId);
        if (!lesson) {
            return res.status(404).json({
                success: false,
                message: "Lesson not found."
            })
        }

        // to avoid ID collisions
        const lessonKey = `${lesson.languageDirection}-${lesson.id}`

        // Check whether the user has completed that lesson with the ID
        if (req.user.completedLessons.includes(lessonKey)) {
            return res.status(200).json({
                success: true,
                alreadyCompleted: true,
                message: "You have already completed this lesson.",
                progress: {
                    xp: req.user.xp,
                    completedLessons: req.user.completedLessons
                }
            })
        }

        // Award XP by using the backend's configured reward
        req.user.xp += lesson.xpReward

        // Save completion
        req.user.completedLessons.push(lessonKey)
        req.user.save()

        return res.status(200).json({
            success: true,
            alreadyCompleted: false,
            message: "Lesson completed successfully!",
            awardedXp: lesson.xpReward,
            progress: {
                xp: req.user.xp,
                completedLessons: req.user.completedLessons
            }
        })
    } catch (error) {
        console.error("Complete Lesson Error: ", error.message)
        return res.status(500).json({
            success: false,
            message: "Failed to save your progress"
        })
    }
}

// GET for /api/progress
const getProgress = async (req, res) => {
    try {
        return res.status(200).json({
            success: true,
            progress: {
                xp: req.user.xp,
                streak: req.user.streak,
                completedLessons: req.user.completeLessons
            }
        })
    } catch (error) {
        console.error("Get progress error: ", error.message)
        return res.status(500).json({
            success: false,
            message: "Failed to get your progress"
        })
    }
}

module.exports = { completeLessons, getProgress }