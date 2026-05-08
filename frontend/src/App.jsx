import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import WorkoutGenerator from './pages/WorkoutGenerator'
import CoachChat from './pages/CoachChat'
import ProgressTracker from './pages/ProgressTracker'
import './App.css'

function App() {
    const [userId] = useState('user-' + Math.random().toString(36).substr(2, 9))

    return (
        <Router>
            <div className="app">
                <nav className="navbar">
                    <div className="container">
                        <div className="nav-content">
                            <h1 className="logo">🔩🧠 ⚡ IronMind AI</h1>
                            <ul className="nav-links">
                                <li><Link to="/">Workout Generator</Link></li>
                                <li><Link to="/coach">AI Coach</Link></li>
                                <li><Link to="/progress">My Progress</Link></li>
                            </ul>
                        </div>
                    </div>
                </nav>

                <main className="main-content">
                    <div className="container">
                        <Routes>
                            <Route path="/" element={<WorkoutGenerator userId={userId} />} />
                            <Route path="/coach" element={<CoachChat userId={userId} />} />
                            <Route path="/progress" element={<ProgressTracker userId={userId} />} />
                        </Routes>
                    </div>
                </main>

                <footer className="footer">
                    <div className="container">
                        <p>&copy; 2024 IronMind AI - Your Personal AI Fitness Coach</p>
                    </div>
                </footer>
            </div>
        </Router>
    )
}

export default App
