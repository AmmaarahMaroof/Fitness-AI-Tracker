import requests
import json
from config import settings


class AIService:
    def __init__(self):
        self.provider = getattr(settings, 'ai_provider', 'ollama').lower()

        if self.provider == 'gemini':
            self.api_key = getattr(settings, 'google_api_key', '')
            self.base_url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent"
        elif self.provider == 'ollama':
            self.base_url = getattr(settings, 'ollama_url', 'http://localhost:11434')
        else:
            # Default to Ollama
            self.base_url = 'http://localhost:11434'

    def generate_workout(self, goal: str, fitness_level: str, equipment: str, duration: int) -> str:
        """Generate a personalized workout plan."""
        prompt = f"""Create a detailed {duration}-minute workout plan with the following specifications:

Goal: {goal}
Fitness Level: {fitness_level}
Available Equipment: {equipment if equipment else 'Bodyweight only'}
Duration: {duration} minutes

Please provide:
1. A warm-up (5 minutes)
2. Main workout exercises with sets, reps, and rest periods
3. Cool-down and stretching (5 minutes)

Format the response with clear sections and be specific about exercise names, form cues, and modifications."""

        if self.provider == 'gemini':
            return self._generate_with_gemini(prompt)
        else:
            return self._generate_with_ollama(prompt)

    def chat_with_coach(self, user_message: str, conversation_history: list) -> str:
        """Chat with the AI fitness coach."""
        # Build conversation context
        context = ""
        for msg in conversation_history[-10:]:  # Keep last 10 messages
            role = "User" if msg["role"] == "user" else "Coach"
            context += f"{role}: {msg['content']}\n"

        prompt = f"""You are an expert fitness coach with years of experience.
You provide personalized advice on workouts, nutrition, recovery, and motivation.
Be encouraging, ask clarifying questions, and provide actionable advice.
Keep responses concise but helpful.

Previous conversation:
{context}

User: {user_message}

Coach:"""

        if self.provider == 'gemini':
            return self._chat_with_gemini(prompt)
        else:
            return self._chat_with_ollama(prompt)

    def _generate_with_gemini(self, prompt: str) -> str:
        """Generate workout using Google Gemini."""
        try:
            response = requests.post(
                f"{self.base_url}?key={self.api_key}",
                json={
                    "contents": [{
                        "parts": [{"text": prompt}]
                    }]
                },
                headers={"Content-Type": "application/json"}
            )
            response.raise_for_status()
            result = response.json()
            return result['candidates'][0]['content']['parts'][0]['text']
        except Exception as e:
            return f"Error generating workout: {str(e)}. Please check your Google API key."

    def _chat_with_gemini(self, prompt: str) -> str:
        """Chat using Google Gemini."""
        try:
            response = requests.post(
                f"{self.base_url}?key={self.api_key}",
                json={
                    "contents": [{
                        "parts": [{"text": prompt}]
                    }]
                },
                headers={"Content-Type": "application/json"}
            )
            response.raise_for_status()
            result = response.json()
            return result['candidates'][0]['content']['parts'][0]['text']
        except Exception as e:
            return f"Error with AI chat: {str(e)}. Please check your Google API key."

    def _generate_with_ollama(self, prompt: str) -> str:
        """Generate workout using Ollama (free local AI)."""
        try:
            response = requests.post(
                f"{self.base_url}/api/generate",
                json={
                    "model": "llama2",  # or any model you have installed
                    "prompt": prompt,
                    "stream": False
                }
            )
            response.raise_for_status()
            result = response.json()
            return result.get('response', 'Error: No response from Ollama')
        except Exception as e:
            return f"Error: Ollama not running or model not available. Please install Ollama and run 'ollama serve'."

    def _chat_with_ollama(self, prompt: str) -> str:
        """Chat using Ollama (free local AI)."""
        try:
            response = requests.post(
                f"{self.base_url}/api/generate",
                json={
                    "model": "llama2",  # or any model you have installed
                    "prompt": prompt,
                    "stream": False
                }
            )
            response.raise_for_status()
            result = response.json()
            return result.get('response', 'Error: No response from Ollama')
        except Exception as e:
            return f"Error: Ollama not running or model not available. Please install Ollama and run 'ollama serve'."


# Initialize the AI service
ai_service = AIService()
