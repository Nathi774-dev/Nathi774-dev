const User = require("../models/user")
const { courses } = require("../data/lessons")

const validDirections = ["en-xh", "xh-en"]

// to update your streak (a helper function)
const updateStreak = async (user) => {
    // use South African local calendar dates
    const today = new Date().toLocaleString("en-CA", {
        timeZone: "Africa/Johannesburg"
    })
    const lastActivity = user.lastActivityDate

    // first qualifying activity
    if (!lastActivity) {
        user.streak = 1
    } else if (lastActivity === today) {
        // Already completed this activity today
        return;
    } else {
        const yesterday = new Date()
        yesterday.setDate(yesterday.getDate() - 1)
        const yesterdayDate = yesterday.toLocaleDateString("en-CA", {
            timeZone: "Africa/Johannesburg"
        })

        if (lastActivity === yesterday) {
            user.streak = (user.streak || 0) + 1   // increment the streak once per day
        } else {
            user.streak = 1
        }

        user.lastActivityDate = today
        user.longestStreak = Math.max(user.longestStreak || 0, user.streak)
    }
}

// POST for /api/progress/complete
const completeLessons = async (req, res) => {
    try {
        const { lessonId, direction } = req.body

        // Validate request
        if (lessonId === undefined || lessonId === null || !validDirections.includes(direction)) {
            return res.status(400).json({
                success: false,
                message: "A valid lesson ID and course direction is required"
            })
        }

        const course = courses[direction]   // Find the correct course
        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found."
            })
        }
        
        const lesson = course.lessons.find(item => String(item.id) === String(lessonId))
        if (!lesson) {
            return res.status(404).json({
                success: false,
                message: "Lesson not found."
            })
        }
        const lessonKey = `${direction}-${lesson.id}`

        // check that the completion array exists
        if (Array.isArray(req.user.completeLessons)) {
            req.user.completeLessons = []
        }

        // Check for duplicates
        if (req.user.completeLessons.includes(lessonKey)) {
            return res.status(200).json({
                success: true,
                alreadyCompleted: true,
                message: "You have already completed this lesson.",
                progress: {
                    xp: req.user.xp,
                    streak: req.user.streak,
                    completedLessons: req.user.completeLessons
                }
            })
        }

        // Determine XP reward by usig the lesson's configured reward, or 10 XP by default
        const xpReward = Number.isFinite(lesson.xpReward) ? lesson.xpReward : 10
        
        // update user progress
        req.user.xp = (req.user.xp || 0) + xpReward
        req.user.completeLessons.push(lessonKey)

        // update the user's daily streak
        updateStreak(req.user)

        // save changes to MongoDB
        await req.user.save()

        return res.status(200).json({
            success: true,
            alreadyCompleted: false,
            message: "Lesson completed successfully!",
            awardedXp: xpReward,
            progress: {
                xp: req.user.xp,
                streak: req.user.streak,
                completedLessons: req.user.completeLessons,
                longestStreak: req.user.longestStreak || 0,
                lastActivityDate: req.user.lastActivityDate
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
                xp: req.user.xp || 0,
                streak: req.user.streak || 0,
                completedLessons: req.user.completeLessons || []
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