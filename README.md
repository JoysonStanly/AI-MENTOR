# AI Mentor - Personalized Career & Skills Advisor

AI Mentor is a full-stack MERN application designed to help college students with personalized career guidance, resume building, learning path recommendations, and job/internship opportunities based on their skills and interests.

## ✨ Key Features

- **AI-powered career mentor** that analyzes student skills, resumes, and interests
- **Personalized career guidance** and learning path suggestions
- **Resume builder tool** with feedback and improvement suggestions
- **Job & internship recommendations** based on skills and interests
- **Secure authentication** for college students (using college ID format: urk23ai1078)
- **Interactive dashboard** with career insights and analytics
- **Modern, beautiful UI/UX** with glassmorphism and animations

## 🚀 Tech Stack

### Frontend
- React + Vite
- TailwindCSS for styling
- shadcn/ui for UI components
- Framer Motion for animations
- Recharts for data visualization
- Axios for API communication
- JWT authentication

### Backend
- Node.js + Express
- MongoDB with Mongoose
- JWT for authentication
- OpenAI API for AI mentor responses
- Express-validator for request validation

## 📋 Prerequisites

- Node.js (v16+)
- MongoDB (local or MongoDB Atlas)
- OpenAI API key

## 🛠️ Installation & Setup

### Clone the repository
```bash
git clone https://github.com/yourusername/ai-mentor.git
cd ai-mentor
```

### Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory with the following variables:
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_api_key
CLIENT_URL=http://localhost:5173
```

Start the backend server:
```bash
npm run dev
```

### Frontend Setup
```bash
cd ../frontend
npm install
```

Start the frontend development server:
```bash
npm run dev
```

## 📱 Usage

1. Register with your college ID (format: urk23ai1078) and date of birth
2. Complete your profile with skills and career interests
3. Build your resume using the resume builder tool
4. Get personalized career guidance from the AI mentor
5. Explore custom learning paths and job recommendations
6. Track your progress on the dashboard

## 🔒 Authentication

Authentication is restricted to college IDs following the format `urk23ai1078` where:
- `urk` is the college prefix
- `23` is the batch year
- `ai` is the department code
- `1078` is the student number

Date of birth is used as the authentication password.

## 📁 Project Structure

```
AI-MENTOR/
│
├── backend/         # Node.js + Express + Mongoose
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── .env
│   └── server.js
│
├── frontend/        # React + Vite + TailwindCSS + shadcn/ui + Framer Motion
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── tailwind.config.js
│   ├── shadcn.config.js
│   └── vite.config.js
│
└── README.md
```

## 🌟 Contributing

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- OpenAI for the AI capabilities
- shadcn/ui for beautiful UI components
- The MERN stack community
