import axios from 'axios';

// הגדרת כתובת ה-API כברירת מחדל
axios.defaults.baseURL = "http://localhost:5000";





// Interceptor שמוסיף את הטוקן לכל קריאה
axios.interceptors.request.use(config => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Interceptor לטיפול בשגיאות - שלב 3
axios.interceptors.response.use(
    response => response,
    error => {
        if (error.response && error.response.status === 401) {
            console.error("User not authorized, clearing session...");
            localStorage.removeItem("token"); // ניקוי הטוקן
            window.location.reload(); // רענון הדף כדי להחזיר למסך לוגין
        }
        return Promise.reject(error);
    }
);

export default {
    login: async (username, password) => {
        const result = await axios.post("/login", { username, password });
        localStorage.setItem("token", result.data.token);
        return result.data;
    },

    register: async (username, password) => {
        await axios.post("/register", { username, password });
    },

    getTasks: async () => {
        const result = await axios.get(`/items`);    
        return result.data;
    },

    addTask: async (name) => {
        const result = await axios.post(`/items`, { name, isComplete: false });
        return result.data;
    },

    // תיקון שלב 1: שולחים אובייקט מלא כדי שהשם לא יימחק
    setCompleted: async (id, name, isComplete) => {
        const result = await axios.put(`/items/${id}`, { name, isComplete });
        return result.data;
    },

    deleteTask: async (id) => {
        const result = await axios.delete(`/items/${id}`);
        return result.data;
    }
};