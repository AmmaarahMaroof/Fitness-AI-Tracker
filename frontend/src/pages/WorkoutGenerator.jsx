import { useState } from 'react'
import { workoutAPI } from '../api'
import './WorkoutGenerator.css'

export default function WorkoutGenerator({ userId }) {
    const [formData, setFormData] = useState({
        goal: 'muscle_gain',
        fitness_level: 'intermediate',
        available_equipment: 'dumbbells',
        duration_minutes: 45,
    })
    const [workout, setWorkout] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: name === 'duration_minutes' ? parseInt(value) : value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')
        try {
            const response = await workoutAPI.generateWorkout({
                user_id: userId,
                ...formData
            })
            setWorkout(response.data)
        } catch (err) {
            setError('Failed to generate workout. Please try again.')
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="page">
            <h1 className="page-title">🏋️ Workout Generator</h1>
            <p className="page-description">
                Get a personalized workout plan based on your goals and fitness level
            </p>

            <div className="generator-container">
                <form onSubmit={handleSubmit} className="form-container">
                    <div className="form-group">
                        <label htmlFor="goal">Fitness Goal</label>
                        <select
                            id="goal"
                            name="goal"
                            value={formData.goal}
                            onChange={handleInputChange}
                        >
                            <option value="muscle_gain">Muscle Gain</option>
                            <option value="strength">Strength</option>
                            <option value="endurance">Endurance</option>
                            <option value="weight_loss">Weight Loss</option>
                            <option value="flexibility">Flexibility</option>
                            <option value="general_fitness">General Fitness</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="fitness_level">Fitness Level</label>
                        <select
                            id="fitness_level"
                            name="fitness_level"
                            value={formData.fitness_level}
                            onChange={handleInputChange}
                        >
                            <option value="beginner">Beginner</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="advanced">Advanced</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="available_equipment">Available Equipment</label>
                        <input
                            id="available_equipment"
                            type="text"
                            name="available_equipment"
                            placeholder="e.g., dumbbells, barbell, resistance bands"
                            value={formData.available_equipment}
                            onChange={handleInputChange}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="duration_minutes">Duration (minutes)</label>
                        <input
                            id="duration_minutes"
                            type="number"
                            name="duration_minutes"
                            min="15"
                            max="180"
                            value={formData.duration_minutes}
                            onChange={handleInputChange}
                        />
                    </div>

                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? 'Generating...' : 'Generate Workout'}
                    </button>
                </form>

                {error && <div className="error-message">{error}</div>}

                {loading && (
                    <div className="loading">
                        <div className="spinner"></div>
                    </div>
                )}

                {workout && (
                    <div className="workout-result card">
                        <h2>Your Personalized Workout</h2>
                        <p className="workout-meta">
                            <span>Goal: {formData.goal}</span>
                            <span>Level: {formData.fitness_level}</span>
                            <span>Duration: {formData.duration_minutes} min</span>
                        </p>
                        <div className="workout-plan">
                            {workout.workout_plan}
                        </div>
                        <button className="btn-secondary mt-4">Log This Workout</button>
                    </div>
                )}
            </div>
        </div>
    )
}
