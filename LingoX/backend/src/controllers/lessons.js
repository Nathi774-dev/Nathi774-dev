const { courses } = require("../data/lessons")

const directionMap = {
    "english-to-xhosa": "en-xh",
    "xhosa-to-english": "xh-en"
}

// GET for /api/lessons
const getLessons = (req, res) => {
    try {
        const { direction, level, category } = req.query
        
        // find the requested course
        const courseKey = directionMap[direction] || "en-xh"
        const course = courses[courseKey]

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            })
        }

        // get the lessons from the selected course (if no filters are applied)
        let filteredLessons = course.lessons

        // filter by difficulty
        if (level) {
            filteredLessons = filteredLessons.filter(lesson => lesson.level.toLowerCase() === level.toLowerCase())
        }

        return res.status(200).json({
            success: true,
            course: {
                title: course.title,
                subtitle: course.subtitle
            },
            lessons: filteredLessons.map(lesson => ({
                id: lesson.id,
                unit: lesson.unit,
                title: lesson.title,
                description: lesson.description,
                level: lesson.level
            }))
        })
    } catch (err) {
        console.error("An error happened when loading your lessons: ", err)
        return res.status(500).json({
            success: false,
            message: "Failed to retrieve items"
        })
    }
}

// GET request for one lesson
// for /api/lessons
const getLessonId = (req, res) => {
    try {
        const { direction } = req.query

        // find the correct course
        const courseKey = directionMap[direction]
        const course = courses[courseKey]

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found."
            })
        }

        // find the lesson inside the slected course
        const lesson = course.lessons.find(lesson => String(lesson.id) === String(req.params.id))
        if (!lesson) {
            return res.status(404).json({
                status: false,
                message: "Lesson not found."
            })
        }

        // remove answer keys before sending it to the frontend
        const safeLesson = {
            ...lesson,
            questions: lesson.questions.map(({ answer, ...question }) => question)
        }
        return res.status(200).json({
            success: true,
            lesson: safeLesson
        })
    } catch (err) {
        console.error("A lesson error has occured: ", err.message)
        return res.status(500).json({
            success: false,
            message: "Failed to retrieve the lesson"
        })
    }
}

module.exports = { getLessonId, getLessons }