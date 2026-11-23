const apiURL = import.meta.env.VITE_API_URL;

export const submitExercise = async (exerciseId, answer) => {
    const token = localStorage.getItem("lingox-token");
    if (!token) {
        throw new Error("Please log in before submitting an answer");
    }

    const response = await fetch(`${apiURL}/exercises/${exerciseId}/submit`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ answer })
    });

    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || "Failed to submit an answer.");
    }

    return data;
}