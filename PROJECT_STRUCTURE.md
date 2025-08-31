# AI Mentor Project Structure

## Project Overview
This is a full-stack MERN application for a Personalized Career & Skills Advisor (AI Mentor) system.

## Backend Structure
```
/backend
  /controllers - Business logic for routes
  /models - MongoDB schemas
  /routes - API endpoint definitions
  /middleware - Auth and validation middleware
  /utils - Helper functions
  .env - Environment variables
  server.js - Main entry point
```

## Frontend Structure
```
/frontend
  /src
    /components - Reusable UI components
    /pages - Main application pages
    /hooks - Custom React hooks
    /contexts - Global state management
    /utils - Helper functions
    /assets - Images and static assets
    /lib - Utility libraries
    App.jsx - Main component
    main.jsx - Entry point
  /public - Public assets
  tailwind.config.js - Tailwind CSS configuration
  vite.config.js - Vite configuration
```

## Getting Started
1. Backend: `cd backend && npm install && npm run dev`
2. Frontend: `cd frontend && npm install && npm run dev`

## Key Features
- AI mentor for career guidance
- Resume builder tool
- Personalized learning paths
- College ID authentication system
- Interactive dashboard with analytics
- Modern UI with TailwindCSS and shadcn/ui
