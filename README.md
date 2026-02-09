# Educational Website

A full-stack educational platform built with React, Node.js, Express, and MongoDB.

## Features

- User authentication (Register/Login)
- Course browsing with filtering by category and level
- Course enrollment system
- Progress tracking
- Course reviews and ratings
- User dashboard with enrolled courses
- Responsive design with Material-UI

## Prerequisites

- Node.js installed on your system
- MongoDB installed and running on localhost:27017
- npm or yarn package manager

## Installation

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Make sure MongoDB is running on your system

4. Start the backend server:
   ```bash
   npm start
   ```

   The backend will run on port 5000

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

   The frontend will run on port 3000

## Usage

1. Open your browser and navigate to `http://localhost:3000`

2. Register for a new account (as either student or instructor)

3. Browse available courses

4. Enroll in courses to start learning

5. Track your progress in the dashboard

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register a new user
- POST `/api/auth/login` - Login with existing user
- GET `/api/auth/verify` - Verify JWT token

### Courses
- GET `/api/courses` - Get all courses (with optional filters)
- GET `/api/courses/:id` - Get a specific course
- POST `/api/courses` - Create a new course (requires authentication)
- POST `/api/courses/:id/enroll` - Enroll in a course (requires authentication)
- POST `/api/courses/:id/review` - Add a review to a course (requires authentication)

## Database Models

### User
- name
- email
- password (hashed)
- role (student/instructor/admin)
- enrolledCourses (array of course IDs)

### Course
- title
- description
- instructor (reference to User)
- category
- level (beginner/intermediate/advanced)
- duration
- price
- lessons (array)
- enrolledStudents (array of user IDs)
- rating
- reviews

### Progress
- student (reference to User)
- course (reference to Course)
- completedLessons
- currentLesson
- percentageCompleted

## Technologies Used

### Frontend
- React 18
- React Router
- Material-UI (MUI)
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Tokens)
- bcryptjs

## Notes

- Make sure MongoDB is running before starting the backend
- The backend uses JWT for authentication
- All passwords are hashed using bcryptjs
- The frontend is connected to the backend via axios with proxy configuration