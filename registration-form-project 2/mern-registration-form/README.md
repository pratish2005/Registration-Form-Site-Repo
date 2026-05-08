# MERN Student Registration Form

A full-stack student registration form with real-time validation, password strength indicator,
and MongoDB persistence. Demonstrates React controlled components, useState, and form validation (CO5).

## Prerequisites
- Node.js >= 18
- MongoDB (local or Atlas)

## Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm start
```

## API Endpoints
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/students/register | Register a student |
| GET | /api/students | List all students |

## Tech Stack
- **Backend**: Node.js, Express 4, Mongoose
- **Frontend**: React 18, Create React App
- **Database**: MongoDB
