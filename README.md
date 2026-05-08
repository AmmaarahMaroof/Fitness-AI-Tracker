# AI Fitness Tracker

A modern web application for personalized workout planning and fitness coaching powered by AI.

## Features

- 🤖 AI-powered workout generation
- 💬 Interactive fitness coach chat
- 📊 Progress tracking
- 🎯 Personalized recommendations
- 📱 Responsive web interface

## AI Options

Choose from multiple AI providers:

### 1. Ollama (Free & Local) ⭐ Recommended
- **Completely free** - runs on your computer
- **No API keys needed**
- **Privacy-focused** - all data stays local
- **Works offline**

### 2. Google Gemini (Free Tier Available)
- Generous free tier
- Cloud-based service
- Requires Google AI API key

### 3. Anthropic Claude (Paid)
- High-quality responses
- Requires API key and payment

## Quick Start

### Option A: Use Ollama (Free)

1. **Install Ollama:**
   ```bash
   # macOS
   brew install ollama

   # Or download from: https://ollama.ai/download
   ```

2. **Start Ollama service:**
   ```bash
   ollama serve
   ```

3. **Install a model:**
   ```bash
   ollama pull llama2
   # Or try other models: ollama pull mistral, ollama pull codellama
   ```

4. **Start the app:**
   ```bash
   # Backend
   cd backend
   pip install -r requirements.txt
   uvicorn main:app --reload

   # Frontend (new terminal)
   cd frontend
   npm install
   npm run dev
   ```

### Option B: Use Google Gemini

1. **Get Google AI API Key:**
   - Go to https://makersuite.google.com/app/apikey
   - Create a new API key

2. **Update .env file:**
   ```
   AI_PROVIDER=gemini
   GOOGLE_API_KEY=your_actual_api_key_here
   ```

3. **Start the app** (same as above)

### Option C: Use Anthropic Claude

1. **Get Anthropic API Key:**
   - Go to https://console.anthropic.com/

2. **Update .env file:**
   ```
   AI_PROVIDER=claude
   ANTHROPIC_API_KEY=your_actual_api_key_here
   ```

3. **Start the app** (same as above)

## 🚀 Deployment Options

Since Docker might not work locally, here are cloud deployment options using GitHub Actions:

### Option A: Railway (Recommended)

1. **Create Railway Account:**
   - Go to https://railway.app and sign up

2. **Connect GitHub:**
   - Link your GitHub repository
   - Railway will auto-detect your project

3. **Add Environment Variables:**
   - In Railway dashboard, add your secrets:
     - `AI_PROVIDER=ollama` (or `gemini` with `GOOGLE_API_KEY`)
     - `DATABASE_URL` (Railway provides PostgreSQL automatically)

4. **Deploy:**
   - Push to main branch - Railway deploys automatically
   - Or use the deploy workflow in GitHub Actions

### Option B: Render

1. **Create Render Account:**
   - Go to https://render.com and sign up

2. **Create Web Service:**
   - Connect your GitHub repo
   - Choose "Web Service" for backend
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

3. **Create Static Site:**
   - Add another service for frontend
   - Build Command: `npm run build`
   - Publish Directory: `dist`

4. **Add Deploy Hook:**
   - Copy the deploy hook URL to GitHub secrets as `RENDER_DEPLOY_HOOK_URL`

### Option C: Vercel + Railway

- **Frontend:** Deploy to Vercel (free)
- **Backend:** Deploy to Railway
- Use the provided GitHub Actions workflow

## 🔧 GitHub Actions Setup

The project includes GitHub Actions workflows for:

- **CI Pipeline:** Tests backend and frontend on every push
- **Docker Build:** Validates Docker setup (optional)
- **Deployments:** Auto-deploy to Railway, Render, or Vercel

### Required Secrets (in GitHub repo settings):

For Railway:
```
RAILWAY_TOKEN=your_railway_token
```

For Vercel:
```
VERCEL_TOKEN=your_vercel_token
VERCEL_ORG_ID=your_org_id
VERCEL_PROJECT_ID=your_project_id
```

For Render:
```
RENDER_DEPLOY_HOOK_URL=your_deploy_hook_url
```

## 📋 Environment Variables

Create a `.env` file with:

```bash
# AI Configuration
AI_PROVIDER=ollama  # or 'gemini' or 'claude'
OLLAMA_URL=http://localhost:11434
GOOGLE_API_KEY=your_key_here
ANTHROPIC_API_KEY=your_key_here

# Database (use Railway/Render provided URL in production)
DATABASE_URL=sqlite:///./backend/fitforge.db

# Other settings
ENVIRONMENT=production
```

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/fitforge-ai.git
cd fitforge-ai
```

2. **Create environment file**
```bash
cp .env.example .env
```

3. **Add your Anthropic API key to `.env`**
```env
ANTHROPIC_API_KEY=your_api_key_here
DB_USER=fitforge_user
DB_PASSWORD=change_this_to_a_secure_password
DB_NAME=fitforge_db
ENVIRONMENT=development
```

4. **Start the application**
```bash
docker-compose up --build
```

The application will be available at:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8000
- **API Docs:** http://localhost:8000/docs

## Project Structure

```
fitforge-ai/
├── backend/
│   ├── routes/           # API endpoints
│   │   ├── workout.py    # Workout generation endpoints
│   │   ├── coach.py      # Coach chat endpoints
│   │   └── progress.py   # Progress tracking endpoints
│   ├── services/         # Business logic
│   │   └── __init__.py   # Claude integration service
│   ├── models.py         # Database models (Workout, Session, ChatMessage)
│   ├── schemas.py        # Pydantic validation schemas
│   ├── database.py       # Database configuration
│   ├── config.py         # App configuration
│   ├── main.py           # FastAPI application entry
│   ├── requirements.txt   # Python dependencies
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   │   ├── pages/        # Page components
│   │   │   ├── WorkoutGenerator.jsx
│   │   │   ├── CoachChat.jsx
│   │   │   └── ProgressTracker.jsx
│   │   ├── App.jsx       # Main app component with routing
│   │   ├── main.jsx      # Entry point
│   │   ├── api.js        # API client utilities
│   │   ├── index.css     # Global styles & design system
│   │   └── App.css       # Layout styles
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── Dockerfile
│
├── docker-compose.yml    # Multi-container orchestration
├── .env.example          # Environment variables template
└── README.md
```

## API Endpoints

### Workouts
- `POST /api/workouts/generate` - Generate a personalized workout
- `GET /api/workouts/{workout_id}` - Get a specific workout
- `GET /api/workouts/user/{user_id}` - Get all workouts for a user

### Coach Chat
- `POST /api/coach/chat` - Send a message to the AI coach
- `GET /api/coach/history/{user_id}` - Get chat history
- `DELETE /api/coach/history/{user_id}` - Clear chat history

### Progress
- `POST /api/progress/sessions` - Log a workout session
- `GET /api/progress/sessions/{user_id}` - Get all sessions for a user
- `GET /api/progress/stats/{user_id}` - Get workout statistics
- `DELETE /api/progress/sessions/{session_id}` - Delete a session

## Usage

1. **Generate a Workout**
   - Visit the Workout Generator page
   - Select your fitness goal, level, and available equipment
   - Specify duration and click "Generate Workout"
   - The AI will create a personalized plan

2. **Chat with Your Coach**
   - Go to the AI Coach page
   - Ask fitness-related questions
   - Chat history is saved and persists
   - Get real-time, personalized advice

3. **Track Progress**
   - Log completed workout sessions
   - Rate intensity and add notes
   - View comprehensive statistics
   - Monitor your fitness journey over time

## Development

### Run locally without Docker

**Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
export DATABASE_URL=postgresql://user:password@localhost:5432/fitforge_db
uvicorn main:app --reload
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

### Database Migrations

The database tables are automatically created on first run. For future migrations, use Alembic:

```bash
alembic revision --autogenerate -m "Description"
alembic upgrade head
```

## Configuration

Edit `.env` to configure:
- **Database**: Connection string and credentials
- **API Key**: Anthropic Claude API key
- **Environment**: development or production
- **Debug**: Enable/disable debug mode

## Testing

```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend
npm test
```

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Performance Considerations

- Chat history is cached to reduce API calls
- Workout generation is optimized for quick responses
- Database queries are indexed for fast retrieval
- Frontend uses React's built-in memoization

## Troubleshooting

**Port already in use:**
```bash
# Change ports in docker-compose.yml or use different ports
docker-compose down
```

**Database connection issues:**
- Verify `.env` credentials match
- Check PostgreSQL container is running: `docker ps`
- Check logs: `docker-compose logs db`

**API connection issues:**
- Verify backend is running: `docker-compose logs backend`
- Check frontend API URL in `vite.config.js`

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support

For questions or issues:
- Open an issue on GitHub
- Check existing documentation
- Review API docs at http://localhost:8000/docs

## Roadmap

- [ ] User authentication and profiles
- [ ] Social features (share workouts, compete)
- [ ] Mobile app
- [ ] Advanced analytics dashboard
- [ ] Integration with fitness trackers
- [ ] Video exercise demonstrations
- [ ] Nutrition planning

---

Built with ❤️ using FastAPI, React, and Claude AI
