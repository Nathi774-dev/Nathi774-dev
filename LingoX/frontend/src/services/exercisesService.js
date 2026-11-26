const apiURL = import.meta.env.VITE_API_URL;

export const submitExercise = async (lessonId, questionIndex, answer, direction) => {
    const token = localStorage.getItem("lingox-token");
    if (!token) {
        throw new Error("Please log in before submitting an answer");
    }

    console.log("Exercise submission:", {
        lessonId,
        questionIndex,
        answer,
        direction
    });

    const response = await fetch(`${apiURL}/exercises/${lessonId}/submit`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ questionIndex, answer, direction })
    });

    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || "Failed to submit an answer.");
    }

    return data;
}