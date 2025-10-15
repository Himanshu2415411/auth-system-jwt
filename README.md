# Practice 2 - Node.js Authentication System with JWT

This project is a simple Express.js backend that demonstrates how to implement protected routes using JSON Web Token (JWT) for authentication.

## Objective
To learn how to secure API routes, issue tokens on login, and create middleware to verify those tokens for protected access.

## Endpoints

- `POST /login`: Authenticates a user and returns a JWT.
- `GET /profile`: A protected route that requires a valid JWT in the `Authorization` header.

## How to Run

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Start the server:**
    ```bash
    npm start
    ```

## How to Test

Use an API client like Postman or `curl`.

1.  **Get a Token:**
    ```bash
    curl -X POST -H "Content-Type: application/json" -d '{"username": "user", "password": "password"}' http://localhost:3000/login
    ```

2.  **Access Protected Route (with token):**
    *Replace `YOUR_TOKEN_HERE` with the token you received.*
    ```bash
    curl -H "Authorization: Bearer YOUR_TOKEN_HERE" http://localhost:3000/profile
    ```