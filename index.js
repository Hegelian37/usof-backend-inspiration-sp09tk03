const express = require('express');
const session = require('express-session');
const path = require('path');
const app = express();

const AuthController = require('./controllers/AuthController');
const UserController = require('./controllers/UserController');

// Middleware to parse request bodies
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // Add this for handling JSON requests
app.use(session({
    secret: 'secretkey',
    resave: false,
    saveUninitialized: false
}));

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.post('/api/login', AuthController.login);
app.post('/api/logout', AuthController.logout);
app.post('/api/register', AuthController.register);
app.post('/api/reminder', AuthController.sendReminder);
app.get('/api/user', UserController.getUserData);

// Serve the HTML pages
app.get('/login.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'login.html'));
});

app.get('/register.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'register.html'));
});

app.get('/reminder.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'reminder.html'));
});

app.get('/main.html', (req, res) => {
    // This route requires authentication, check for session first
    if (!req.session.userId) {
        return res.redirect('/login.html');
    }
    res.sendFile(path.join(__dirname, 'views', 'main.html'));
});

// Redirect the root URL to the login page
app.get('/', (req, res) => {
    res.redirect('/login.html');
});

// 404 handler for API
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});