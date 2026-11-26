import { useState } from "react";
import { CheckCircle, XCircle, ArrowRight } from "lucide-react";
import { submitExercise } from "../services/exercisesService";

export default function Quiz({ lesson, onComplete, onExit }) {
    const questions = lesson.questions || [];

    const [current, setCurrent] = useState(0);
    const [selected, setSelected] = useState("");
    const [feedback, setFeedback] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [checked, setChecked] = useState(false);
    const [score, setScore] = useState(0);
    const [error, setError] = useState("");
    const [completing, setCompleting] = useState(false);

    const question = questions[current];

    if (questions.length === 0) {
        return (
            <div className="quiz-overlay">
                <div className="quiz-box">
                    <h2>No exercises available</h2>
                    <p>This lesson doesn't have any exercises yet.</p>
                    <button className="primary-button" onClick={onExit}>
                        Go back
                    </button>
                </div>
            </div>
        )
    }

    const finished = current === questions.length - 1;
    const correct = feedback?.isCorrect === true;

    async function checkAnswer() {
        console.log("Check answer clicked");

        console.log("Selected:", selected);
        console.log("Question index:", current);
        console.log("Lesson:", lesson.id);
        console.log("Direction:", lesson.direction);

        if (submitting || !checked || selected) {
            console.log("Submission stopped by validation");
            return;
        };
        
        try {
            setSubmitting(true);
            setError("");
            const result = await submitExercise(lesson.id, current, selected, lesson.direction);
            setFeedback(result);
            setChecked(true);

            if (result.isCorrect) {
                setScore(prev => prev + 1);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    }

    async function nextQuestion() {
        if (!checked || completing) return;

        if (finished) {
            try {
                setCompleting(true);
                setError("");
                await onComplete(score);
            } catch (err) {
                console.error(err.message || "Failed to complete lesson.");
            } finally {
                setCompleting(false);
            }

            return;
        }
        setCurrent(prev => prev + 1);
        setChecked(false);
        setSelected("");
        setFeedback(null);
        setError("");
    }

    return (
        <div className="quiz-overlay">
            <div className="quiz-box">
                <button className="exit-button" onClick={onExit}>
                    X
                </button>
                <div className="quiz-progress">
                    <div 
                        style={{width: `${((current + 1) / lesson.questions.length) * 100}%`}}
                    />

                </div>
                <p className="quiz-counter">
                    QUESTION {current + 1} of {questions.length}
                </p>
                <h2>{question.question}</h2>
                <div className="answer-options">
                    {question.options.map((option, index) => (
                        <button 
                            type="button"
                            key={index}
                            disabled={checked}
                            className={
                                `answer-option ${selected === option ? "selected" : ""} ${
                                    checked && option === question.answer ? "correct" : ""
                                } ${checked && selected === option && !correct ? "incorrect" : ""}`
                            }
                            onClick={() => setSelected(option)}
                        >
                            {option}
                        </button>
                    ))}
                </div>

                {checked && (
                    <div className={`answer-feedback ${correct ? 'success' : 'error'}`}>
                        {correct ? <CheckCircle /> : <XCircle />}
                        <div>
                            <strong>
                                {correct ? "Excellent!" : "Not quite!"}
                            </strong>
                            <p>{feedback?.feedback?.explanation || feedback?.message}</p>
                            {!correct && (
                                <p>
                                    Correct Answer:{" "}
                                    {feedback?.feedback?.correctAnswer}
                                </p>
                            )}
                        </div>
                    </div>
                )}

                {error && <p className="error-message">{error}</p>}

                <button 
                    className="primary-button quiz-submit" 
                    onClick={checked ? nextQuestion : checkAnswer} 
                    disabled={submitting || completing || (!selected && !checked)}
                >
                    {submitting 
                        ? "Checking..."
                        : completing
                            ? "Saving lesson..."
                            : checked 
                                ? finished
                                    ? "Finish lesson"
                                    : "Continue"
                                : "Check answer"
                    }
                    <ArrowRight size={19} />
                </button>
            </div>
        </div>
    )
}