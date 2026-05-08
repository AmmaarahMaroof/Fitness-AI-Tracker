import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
})

export const workoutAPI = {
    generateWorkout: (data) => api.post('/api/workouts/generate', data),
    getWorkout: (id) => api.get(`/api/workouts/${id}`),
    getUserWorkouts: (userId) => api.get(`/api/workouts/user/${userId}`),
}

export const coachAPI = {
    chat: (data) => api.post('/api/coach/chat', data),
    getHistory: (userId) => api.get(`/api/coach/history/${userId}`),
    clearHistory: (userId) => api.delete(`/api/coach/history/${userId}`),
}

export const progressAPI = {
    logSession: (data) => api.post('/api/progress/sessions', data),
    getUserSessions: (userId) => api.get(`/api/progress/sessions/${userId}`),
    getStats: (userId) => api.get(`/api/progress/stats/${userId}`),
    deleteSession: (id) => api.delete(`/api/progress/sessions/${id}`),
}

export default api
