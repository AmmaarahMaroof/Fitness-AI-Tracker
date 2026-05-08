import { useState, useEffect, useRef } from 'react'
import { coachAPI } from '../api'
import './CoachChat.css'

export default function CoachChat({ userId }) {
    const [messages, setMessages] = useState([])
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [loadingHistory, setLoadingHistory] = useState(true)
    const messagesEndRef = useRef(null)

    useEffect(() => {
        loadChatHistory()
    }, [userId])

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    const loadChatHistory = async () => {
        try {
            const response = await coachAPI.getHistory(userId)
            setMessages(response.data)
        } catch (err) {
            console.error('Failed to load chat history:', err)
        } finally {
            setLoadingHistory(false)
        }
    }

    const handleSendMessage = async (e) => {
        e.preventDefault()
        if (!input.trim()) return

        setError('')
        const userMessage = input
        setInput('')
        setLoading(true)

        try {
            const response = await coachAPI.chat({
                user_id: userId,
                message: userMessage
            })
            setMessages(response.data.messages)
        } catch (err) {
            setError('Failed to send message. Please try again.')
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    const handleClearHistory = async () => {
        if (window.confirm('Are you sure you want to clear chat history?')) {
            try {
                await coachAPI.clearHistory(userId)
                setMessages([])
            } catch (err) {
                setError('Failed to clear history.')
                console.error(err)
            }
        }
    }

    if (loadingHistory) {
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
            <h1 className="page-title">💬 AI Fitness Coach</h1>
            <p className="page-description">
                Chat with your AI coach for personalized fitness advice and motivation
            </p>

            <div className="coach-container">
                <div className="chat-box card">
                    <div className="chat-header">
                        <h2>Coach Chat</h2>
                        {messages.length > 0 && (
                            <button onClick={handleClearHistory} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }}>
                                Clear History
                            </button>
                        )}
                    </div>

                    <div className="chat-messages">
                        {messages.length === 0 && (
                            <div className="chat-empty">
                                <p>👋 Hi! I'm your AI fitness coach. Ask me anything about workouts, nutrition, or fitness!</p>
                            </div>
                        )}
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`chat-message ${msg.role}`}>
                                <div className="message-content">{msg.content}</div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {error && <div className="error-message">{error}</div>}

                    <form onSubmit={handleSendMessage} className="chat-form">
                        <div className="input-group">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask your coach something..."
                                disabled={loading}
                            />
                            <button type="submit" className="btn-primary" disabled={loading || !input.trim()}>
                                {loading ? '...' : 'Send'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
