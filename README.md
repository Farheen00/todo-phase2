# Phase II Todo Web Application

A full-stack web application for managing todos with user authentication.

## Features

- User registration and authentication
- Todo management (Create, Read, Update, Delete)
- Mark todos as complete/incomplete
- User-specific data isolation
- Responsive UI for desktop and mobile

## Tech Stack

- **Backend**: Python, FastAPI, SQLModel, Neon PostgreSQL
- **Frontend**: Next.js, React
- **Authentication**: JWT-based with secure token handling
- **Database**: Neon Serverless PostgreSQL

## Getting Started

### Prerequisites

- Python 3.11+
- Node.js 18+
- Neon PostgreSQL account

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   pip install poetry
   poetry install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your database URL and secret key
   ```

4. Start the backend server:
   ```bash
   poetry run uvicorn src.main:app --reload
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your API URL
   ```

4. Start the frontend server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication

- `POST /auth/signup` - User registration
- `POST /auth/signin` - User login
- `POST /auth/logout` - User logout

### Todos

- `GET /todos/` - Get all user's todos
- `POST /todos/` - Create a new todo
- `GET /todos/{id}` - Get a specific todo
- `PUT /tos/{id}` - Update a specific todo
- `DELETE /todos/{id}` - Delete a specific todo
- `PATCH /todos/{id}/toggle-complete` - Toggle todo completion status

## Security

- JWT-based authentication
- User-specific data isolation
- Password hashing with bcrypt
- Input validation and sanitization
- Secure token storage

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.