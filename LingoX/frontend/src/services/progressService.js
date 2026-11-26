const apiURL = import.meta.env.VITE_API_URL;

export const getProgress = async () => {
    const token = localStorage.getItem("lingox-token");
    const response = await fetch(`${apiURL}/progress`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || "Failed to recieve your progress.")
    }

    return data.progress;
}

export const completeLessons = async (lessonId) => {
    const token = localStorage.getItem("lingox-token");
    const response = await fetch(`${apiURL}/progress/complete`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ lessonId, direction })
    });

    
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || "Failed to save your progress.");
    }

    return data;
}