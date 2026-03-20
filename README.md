# 🚀 Job Board Platform

A modern, full-stack job board application built with Next.js 16 and Node.js/Express. This platform connects employers with job seekers through an intuitive interface featuring real-time job applications, user authentication, and responsive design.

## ✨ Features

### 👥 User Management
- **Authentication System**: Secure JWT-based login/signup
- **Role-Based Access**: Employers and Candidates with different permissions
- **Profile Management**: User dashboard with personalized experiences

### 💼 Job Management
- **Post Jobs**: Employers can create and manage job postings
- **Job Discovery**: Candidates can browse and search available positions
- **Detailed Job Views**: Comprehensive job descriptions with company information
- **Real-time Search**: Filter jobs by title, company, or location

### 📋 Application System
- **One-Click Apply**: Streamlined application process
- **Application Tracking**: View applied jobs and status
- **Duplicate Prevention**: Intelligent system prevents repeat applications
- **Success Confirmation**: Immediate feedback on successful applications

### 🎨 Modern UI/UX
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Dark Mode Support**: Built-in theme switching
- **Glass Morphism**: Modern, elegant design with glass effects
- **Smooth Animations**: Professional transitions and micro-interactions
- **Loading States**: Professional loading indicators throughout

## 🛠 Tech Stack

### Frontend
- **Next.js 16.2.0**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS 4.2**: Utility-first CSS framework
- **Radix UI**: Accessible component library
- **Lucide React**: Beautiful icon set

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database with Mongoose ODM
- **JWT**: Secure authentication tokens
- **bcryptjs**: Password hashing
- **CORS**: Cross-origin resource sharing

### Development Tools
- **PostCSS**: CSS processing
- **ESLint**: Code linting
- **Vercel Analytics**: Performance monitoring

## 📁 Project Structure

```
job-board-backend/
├── server.js                 # Backend server entry point
├── .env                      # Environment variables
├── package.json              # Backend dependencies
├── models/                   # MongoDB models
│   ├── User.js              # User schema and methods
│   ├── Job.js               # Job posting schema
│   └── Application.js       # Application tracking schema
├── routes/                   # API routes
│   ├── auth.js              # Authentication endpoints
│   ├── Jobs.js              # Job management endpoints
│   └── Applications.js      # Application endpoints
├── middleware/               # Custom middleware
│   └── authMiddleware.js     # JWT authentication
└── job-board/               # Next.js frontend
    ├── app/                 # App Router pages
    │   ├── page.tsx         # Home page with job listings
    │   ├── login/           # User login
    │   ├── signup/          # User registration
    │   ├── dashboard/       # User dashboard
    │   └── jobs/[id]/       # Individual job pages
    ├── components/          # Reusable React components
    ├── lib/                 # Utility functions and API calls
    └── public/              # Static assets
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- MongoDB instance (local or cloud)
- Git for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd job-board-backend
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd job-board
   npm install
   ```

4. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Configure your `.env` file with:
   ```
   MONGO_URI=mongodb://localhost:27017/job-board
   JWT_SECRET=your-super-secret-jwt-key
   PORT=5000
   ```

5. **Start the backend server**
   ```bash
   npm start
   ```
   The backend will run on `http://localhost:5000`

6. **Start the frontend development server**
   ```bash
   cd job-board
   npm run dev
   ```
   The frontend will run on `http://localhost:3000`

## 📖 API Documentation

### Authentication Endpoints

#### POST /auth/signup
Register a new user account
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "employer" | "candidate"
}
```

#### POST /auth/login
Authenticate existing user
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Job Endpoints

#### GET /jobs
Retrieve all job postings
- Returns array of job objects with company, location, and description

#### GET /jobs/:id
Get specific job details
- Returns detailed job information including full description

#### POST /jobs
Create new job posting (Employer only)
```json
{
  "title": "Senior React Developer",
  "company": "Tech Corp",
  "description": "We're looking for an experienced React developer...",
  "location": "San Francisco, CA",
  "salary": "$120k - $160k"
}
```

#### POST /jobs/:id/apply
Apply to a job (Candidate only)
- Requires JWT token in Authorization header
- Creates application record and prevents duplicates

## 🎯 User Roles

### Employers
- Post and manage job listings
- View all posted jobs in dashboard
- Track application status for their jobs
- Create unlimited job postings

### Candidates
- Browse and search available jobs
- Apply to positions with one click
- Track application history
- View detailed job information

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcryptjs for secure password storage
- **CORS Protection**: Configured for specific origins
- **Input Validation**: Server-side validation on all endpoints
- **Role-Based Access**: Middleware ensures proper user permissions

## 🎨 Design System

The application features a modern design system with:
- **Color Palette**: Professional dark/light theme support
- **Typography**: Clean, readable font hierarchy
- **Components**: Consistent, reusable UI elements
- **Spacing**: Standardized padding and margins
- **Animations**: Subtle, purposeful transitions

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Tablet Support**: Adaptive layouts for tablets
- **Desktop Experience**: Full-featured desktop interface
- **Touch Friendly**: Large touch targets and gestures

## 🚀 Deployment

## this is my .env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/jobBoard
JWT_SECRET=0515e89725ec1782f41d41fb03a398aa70d6cde953aa2a480cf1451260c9eb42


### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Configure environment variables
3. Deploy automatically on push to main branch

### Backend (Heroku/Railway)
1. Create a new application
2. Set environment variables
3. Deploy the Node.js application
4. Configure MongoDB Atlas for production database

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License - see the package.json file for details.

## 🆘 Support

If you encounter any issues or have questions:
- Check the existing documentation
- Review the API endpoints section
- Ensure all environment variables are properly configured
- Verify MongoDB connection is active

## 🔮 Future Enhancements

- **Email Notifications**: Application status updates
- **File Uploads**: Resume/CV attachment support
- **Advanced Search**: Filter by salary, experience level, and more
- **Company Profiles**: Detailed employer information pages
- **Messaging System**: Direct communication between employers and candidates
- **Admin Dashboard**: Platform management and analytics

---

Built with ❤️ using modern web technologies to create a seamless job search experience.
