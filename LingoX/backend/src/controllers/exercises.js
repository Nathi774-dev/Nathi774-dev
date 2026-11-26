const { courses } = require("../data/lessons")

const directionMap = {
    "english-to-xhosa": "en-xh",
    "xhosa-to-english": "xh-en"
}

// POST for /api/exercises/:lessonId/submit
const submitExercise = async (req, res) => {
    try {
        const { lessonId } = req.params
        const { questionIndex, answer, direction } = req.body

        console.log("Request body:", req.body);
        console.log("Question index type:", typeof req.body.questionIndex);

        if (
            !Number.isInteger(questionIndex) || 
            !questionIndex < 0 || 
            typeof answer !== "string" || 
            !answer.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid question index and answer"
            })
        }

        const courseKey = directionMap[direction]
        const course = courses[courseKey]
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
                message: "Lesson not found"
            })
        }

        const question = lesson.questions[questionIndex]
        if (!question) {
            return res.status(404).json({
                success: false,
                message: "Question not found."
            })
        }

        const isCorrect = answer.trim().toLowerCase() === question.answer.trim().toLowerCase()

        return res.status(200).json({
            success: true,
            isCorrect,
            message: isCorrect ? "Correct! Well done." : "Not quite. Try again next time.",
            feedback: {
                correctAnswer: question.answer,
                explanation: question.explanation || ""
            },
            lessonId: lesson.id,
            questionIndex
        })
    } catch (error) {
        console.error("Submit exercise error: ", error.message)

        return res.status(500).json({
            success: false,
            message: 'Failed to submit exercise'
        })
    }
}

module.exports = { submitExercise }