# Quickstart Guide: Phase II Todo Web Application

## Prerequisites

- Python 3.11+
- Node.js 18+
- Neon PostgreSQL account and database
- Git

## Setup Instructions

### 1. Clone and Initialize Repository

```bash
git clone <repository-url>
cd todo-application
```

### 2. Backend Setup

#### Install Python Dependencies
```bash
cd backend
pip install fastapi uvicorn sqlmodel python-multipart psycopg[binary] python-jose[cryptography] passlib[bcrypt] better-email
```

#### Environment Configuration
Create `.env` file in backend directory:
```env
DATABASE_URL=postgresql://username:password@ep-xxx.us-east-1.aws.neon.tech/dbname
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

#### Initialize Database
```bash
# Run database migrations (when implemented)
```

#### Start Backend Server
```bash
uvicorn src.main:app --reload --port 8000
```

### 3. Frontend Setup

#### Install Node Dependencies
```bash
cd frontend
npm install next react react-dom better-auth @types/node @types/react
```

#### Environment Configuration
Create `.env.local` in frontend directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXTAUTH_URL=http://localhost:3000
```

#### Start Frontend Server
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /auth/signup` - User registration
- `POST /auth/signin` - User login
- `POST /auth/logout` - User logout

### Todo Operations
- `GET /todos` - Retrieve all user's todos
- `POST /todos` - Create a new todo
- `PUT /todos/{id}` - Update a todo
- `DELETE /todos/{id}` - Delete a todo
- `PATCH /todos/{id}/toggle-complete` - Toggle todo completion status

## Development Workflow

1. **Start Backend**: Run `uvicorn src.main:app --reload --port 8000`
2. **Start Frontend**: Run `npm run dev` in a separate terminal
3. **Access Application**: Navigate to `http://localhost:3000`
4. **API Documentation**: Backend API docs available at `http://localhost:8000/docs`

## Testing

### Backend Testing
```bash
cd backend
pytest
```

### Frontend Testing
```bash
cd frontend
npm run test
```