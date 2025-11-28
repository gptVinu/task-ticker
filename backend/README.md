# Task Ticker - Backend API

A robust RESTful API built with Node.js, Express, and MongoDB for task management with user authentication and role-based authorization.

## 🚀 Features

- **Authentication & Authorization**
  - JWT-based authentication
  - Role-based access control (User & Admin)
  - Secure password hashing with bcrypt
  - Token-based session management

- **User Management**
  - User registration and login
  - Profile updates (name, email)
  - Password change functionality
  - Admin user management (CRUD operations)

- **Task Management**
  - Create, read, update, and delete tasks
  - Task status tracking (pending, in-progress, completed)
  - User-specific task isolation
  - Admin can view all tasks

- **Security**
  - Input validation with Joi
  - Password encryption
  - Protected routes with middleware
  - CORS configuration
  - Error handling middleware

## 📋 Prerequisites

- Node.js (v14.0.0 or higher)
- npm (v6.0.0 or higher)
- MongoDB Atlas account or local MongoDB installation

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Task-Ticker/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   PORT=4000
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRES_IN=1d
   ```

4. **Create admin account**
   ```bash
   node scripts/createAdmin.js
   ```
   
   Default admin credentials:
   - Email: `admin@taskticker.com`
   - Password: `Admin@123`

5. **Start the server**
   
   Development mode:
   ```bash
   npm start
   ```
   
   The server will run at `http://localhost:4000`

## 📁 Project Structure

