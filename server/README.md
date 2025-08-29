# User Authentication Server

This is the backend server for the user authentication system using JSON Server as a mock REST API.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

The server will run on http://localhost:3001

## API Endpoints

- GET /users - Get all users
- POST /users - Create a new user
- GET /users/:id - Get user by ID
- PUT /users/:id - Update user
- DELETE /users/:id - Delete user

## Example Usage

### Register a new user:
```bash
POST http://localhost:3001/users
Content-Type: application/json

{
  "username": "newuser",
  "email": "newuser@example.com", 
  "password": "password123"
}
```

### Login (check if user exists):
```bash
GET http://localhost:3001/users?email=test@example.com&password=password123
```
