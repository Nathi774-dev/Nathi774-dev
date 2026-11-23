export default function getSavedValue(key, fallback) {
    try {
        const savedItem = localStorage.getItem(key);
        return savedItem ? JSON.parse(savedItem) : fallback
    } catch {
        return fallback
    }
}

export const courses = {
    "en-xh": {
        title: "English to isiXhosa",
        subtitle: "Learn isiXhosa from English"
    },
    "xh-en": {
        title: "isiXhosa to English",
        subtitle: "Learn English from isiXhosa"
    }
};