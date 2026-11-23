const apiURL = import.meta.env.VITE_API_URL;

// register the new user
export const registerUser = async (userData) => {
    const response = await fetch(`${apiURL}/auth/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });

    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || "Registration failed");
    }

    return data;
}

// Log in an existing user
export const loginUser = async (credentials) => {
    const response = await fetch(`${apiURL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(credentials)
    });

    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || 'Login failed');
    }

    // save authentication details
    localStorage.setItem("lingox-token", data.token);
    localStorage.setItem("lingox-user", JSON.stringify(data.user));

    return data;
}

// get the authenticated user
export const getCurrentUser = async () => {
    const token = localStorage.getItem("lingox-token");
    if (!token) {
        throw new Error("No authentication token found.");
    }
    const response = await fetch(`${apiURL}/auth/me`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || "Failed to retrieve the user.");
    }

    return data.user;
}

// logout
export const logOut = () => {
    localStorage.removeItem('lingox-user');
    localStorage.removeItem("lingox-user");
}