const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 3000;
const JWT_SECRET = 'your_super_secret_key_that_should_be_in_an_env_file';

// Middleware to parse JSON bodies from incoming requests
app.use(express.json());

// --- In-memory user database (for demonstration purposes) ---
// In a real app, you would fetch users from a database.
// Passwords should ALWAYS be hashed, never stored as plain text.
const users = [
    {
        id: 1,
        username: 'user',
        password: 'password'
    }
];

// --- JWT Verification Middleware ---
// This function will protect our routes
function verifyToken(req, res, next) {
    // Get the token from the Authorization header (e.g., "Bearer eyJhbGciOi...")
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(403).json({ message: 'Access denied. No token provided.' });
    }

    // Verify the token using the secret key
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).json({ message: 'Failed to authenticate token. It might be invalid or expired.' });
        }
        // If verification is successful, attach the decoded payload to the request object
        req.user = decoded;
        next(); // Move on to the next function (the actual route handler)
    });
}

// --- API Routes ---

// Public route: Login
// This route does not have the verifyToken middleware
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    // Find the user in our mock database
    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        return res.status(401).json({ message: 'Invalid username or password' });
    }

    // User is valid, so create the JWT payload
    const payload = {
        id: user.id,
        username: user.username
    };

    // Sign the token
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' }); // Token is valid for 1 hour

    // Send the token back to the client
    res.json({ token: token });
});

// Protected Route: User Profile
// We add `verifyToken` as a middleware. This route can only be accessed with a valid token.
app.get('/profile', verifyToken, (req, res) => {
    // If the code reaches this point, it means verifyToken was successful.
    // The user's information (from the token payload) is available in `req.user`.
    res.json({
        message: `Welcome to your profile, ${req.user.username}!`,
        user: req.user
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Current time in India: ${new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })}`);
});