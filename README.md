# Career Development System

A comprehensive full-stack application designed to help users manage their career development, track progress, and achieve professional goals.

## 📋 Features

- **User Authentication**: Secure login and registration system
- **Career Path Management**: Browse and select career paths
- **Skill Assessment**: Assess current skills and identify gaps
- **Goal Setting**: Create and track career development goals
- **Progress Tracking**: Monitor learning progress over time
- **Learning Resources**: Access curated learning materials for skill development
- **Dashboard**: Personalized dashboard with key metrics and recommendations
- **Admin Panel**: Administrative features for managing system content
- **Announcements**: System-wide announcements for users
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI library for building interactive interfaces
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Context API** - State management

### Backend
- **Node.js** - JavaScript runtime for server-side development
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication

## 📁 Project Structure

```
career_develop_system/
├── client/                 # React frontend application
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── context/        # Context for state management
│   │   ├── hooks/          # Custom React hooks
│   │   └── assets/         # Static assets
│   └── package.json
│
└── server/                 # Express backend application
    ├── controllers/        # Business logic
    ├── models/             # MongoDB schemas
    ├── routes/             # API routes
    ├── middleware/         # Express middleware
    ├── config/             # Configuration files
    ├── seeders/            # Database seeding scripts
    ├── utils/              # Utility functions
    └── package.json
```

## 🚀 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the server directory with the following variables:
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_email_password
```

4. Seed the database (optional):
```bash
npm run seed
```

5. Start the server:
```bash
npm start
```

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the client directory:
```
VITE_API_BASE_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users` - Get all users (admin only)

### Career Paths
- `GET /api/careers` - Get all career paths
- `GET /api/careers/:id` - Get career path details
- `POST /api/careers` - Create career path (admin only)

### Skills
- `GET /api/skills` - Get all skills
- `POST /api/skills` - Create skill (admin only)
- `PUT /api/skills/:id` - Update skill (admin only)

### Assessments
- `GET /api/assessments` - Get all assessments
- `POST /api/assessments/submit` - Submit assessment
- `GET /api/assessments/results` - Get assessment results

### Goals
- `GET /api/goals` - Get user goals
- `POST /api/goals` - Create new goal
- `PUT /api/goals/:id` - Update goal
- `DELETE /api/goals/:id` - Delete goal

### Progress
- `GET /api/progress` - Get user progress
- `POST /api/progress` - Log progress
- `GET /api/progress/stats` - Get progress statistics

### Resources
- `GET /api/resources` - Get learning resources
- `POST /api/resources` - Create resource (admin only)

### Dashboard
- `GET /api/dashboard` - Get dashboard data

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication. After login, tokens are stored in localStorage and included in request headers for protected routes.

## 🎯 Usage

1. **Register/Login**: Create a new account or login with existing credentials
2. **Explore Careers**: Browse available career paths
3. **Take Assessments**: Complete skill assessments to identify strengths and gaps
4. **Set Goals**: Create SMART goals for career development
5. **Track Progress**: Log your learning activities and track progress
6. **Access Resources**: Find and use recommended learning materials
7. **View Dashboard**: Check your overall progress and recommendations

## 📊 Database Models

- **User**: User account information and authentication
- **Skill**: Technical and professional skills
- **Career Path**: Career progression paths with required skills
- **Goal**: User-defined career goals
- **Assessment**: Skill assessments and evaluations
- **AssessmentResult**: User's assessment responses and scores
- **Learning Resource**: Educational materials and courses
- **User Progress**: User's learning and goal progress
- **Announcement**: System announcements for users

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Author

**Roshini242** - [GitHub Profile](https://github.com/Roshini242)

## 📞 Support

For support, email roshini2276@gmail.com or open an issue on GitHub.

## 🙏 Acknowledgments

- React.js for the amazing UI library
- Express.js for the robust backend framework
- MongoDB for reliable data storage
- Tailwind CSS for utility-first styling
- All contributors and users of this project

---

Made with ❤️ by Roshini242
