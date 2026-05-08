import { useState, useEffect } from 'react'
import { progressAPI } from '../api'
import './ProgressTracker.css'

export default function ProgressTracker({ userId }) {
    const [sessions, setSessions] = useState([])
    const [stats, setStats] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [showForm, setShowForm] = useState(false)
    const [formData, setFormData] = useState({
        workout_id: '',
        duration_minutes: 30,
        exercises_completed: 5,
        intensity: 7,
        notes: ''
    })

    useEffect(() => {
        loadData()
    }, [userId])

    const loadData = async () => {
        try {
            const [sessionsRes, statsRes] = await Promise.all([
                progressAPI.getUserSessions(userId),
                progressAPI.getStats(userId)
            ])
            setSessions(sessionsRes.data)
            setStats(statsRes.data)
        } catch (err) {
            setError('Failed to load progress data.')
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: ['duration_minutes', 'exercises_completed', 'intensity'].includes(name)
                ? parseFloat(value)
                : value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        try {
            await progressAPI.logSession({
                user_id: userId,
                ...formData
            })
            setFormData({
                workout_id: '',
                duration_minutes: 30,
                exercises_completed: 5,
                intensity: 7,
                notes: ''
            })
            setShowForm(false)
            loadData()
        } catch (err) {
            setError('Failed to log session.')
            console.error(err)
        }
    }

    const handleDeleteSession = async (id) => {
        if (window.confirm('Delete this session?')) {
            try {
                await progressAPI.deleteSession(id)
                loadData()
            } catch (err) {
                setError('Failed to delete session.')
            }
        }
    }

    if (loading) {
        return (
            <div className="page">
                <div className="loading">
                    <div className="spinner"></div>
                </div>
            </div>
        )
    }

    return (
        <div className="page">
            <h1 className="page-title">📊 My Progress</h1>
            <p className="page-description">
                Track your workouts and view your fitness journey
            </p>

            {error && <div className="error-message">{error}</div>}

            {stats && (
                <div className="stats-grid">
                    <div className="stat-card card">
                        <h3>Total Sessions</h3>
                        <p className="stat-value">{stats.total_sessions}</p>
                    </div>
                    <div className="stat-card card">
                        <h3>Total Minutes</h3>
                        <p className="stat-value">{stats.total_minutes}</p>
                    </div>
                    <div className="stat-card card">
                        <h3>Avg. Intensity</h3>
                        <p className="stat-value">{stats.average_intensity}/10</p>
                    </div>
                    <div className="stat-card card">
                        <h3>Exercises Done</h3>
                        <p className="stat-value">{stats.total_exercises}</p>
                    </div>
                </div>
            )}

            <div className="progress-container">
                <div className="section-header">
                    <h2>Logged Sessions</h2>
                    <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
                        {showForm ? 'Cancel' : '+ Log Session'}
                    </button>
                </div>

                {showForm && (
                    <form onSubmit={handleSubmit} className="form-container card">
                        <div className="form-group">
                            <label htmlFor="duration_minutes">Duration (minutes)</label>
                            <input
                                id="duration_minutes"
                                type="number"
                                name="duration_minutes"
                                min="1"
                                value={formData.duration_minutes}
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="exercises_completed">Exercises Completed</label>
                            <input
                                id="exercises_completed"
                                type="number"
                                name="exercises_completed"
                                min="0"
                                value={formData.exercises_completed}
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="intensity">Intensity (1-10)</label>
                            <input
                                id="intensity"
                                type="number"
                                name="intensity"
                                min="1"
                                max="10"
                                value={formData.intensity}
                                onChange={handleInputChange}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="notes">Notes</label>
                            <textarea
                                id="notes"
                                name="notes"
                                rows="3"
                                placeholder="How did the session go? Any observations?"
                                value={formData.notes}
                                onChange={handleInputChange}
                            ></textarea>
                        </div>

                        <button type="submit" className="btn-primary">Log Session</button>
                    </form>
                )}

                {sessions.length === 0 ? (
                    <div className="empty-state">
                        <p>No sessions logged yet. Start by logging your first workout!</p>
                    </div>
                ) : (
                    <div className="sessions-list">
                        {sessions.map(session => (
                            <div key={session.id} className="session-card card">
                                <div className="session-header">
                                    <h3>{session.duration_minutes}min • {session.exercises_completed} exercises</h3>
                                    <button
                                        className="btn-secondary"
                                        style={{ padding: '4px 8px', fontSize: '12px' }}
                                        onClick={() => handleDeleteSession(session.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                                <p className="session-meta">
                                    <span>Intensity: {session.intensity}/10</span>
                                    <span>{new Date(session.created_at).toLocaleDateString()}</span>
                                </p>
                                {session.notes && (
                                    <p className="session-notes">{session.notes}</p>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
