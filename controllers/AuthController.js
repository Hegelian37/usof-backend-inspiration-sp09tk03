const nodemailer = require('nodemailer');

const User = require('../models/user');

// Nodemailer transporter (for testing, we’ll use ethereal.email)
const transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
        user: 'kenyon.crona@ethereal.email',
        pass: 'zF1SCRFq5uUmTJHrQP'
    }
});

const senderEmail = 'kenyon.crona@ethereal.email';

class AuthController {
    // login method for API
    static async login(req, res) {
        const { login, password } = req.body;
        const user = await User.findByField('login', login);

        if (user && user.attributes.password === password) {
            req.session.userId = user.attributes.id;
            res.status(200).json({ message: 'Login successful' });
        } else {
            res.status(401).json({ message: 'Invalid login or password' });
        }
    }

    // logout method for API
    static async logout(req, res) {
        req.session.destroy(err => {
            if (err) {
                return res.status(500).json({ message: 'Failed to log out' });
            }
            res.status(200).json({ message: 'Logged out successfully' });
        });
    }

    // password reminder method for API
    static async sendReminder(req, res) {
        const { email } = req.body;
        const user = await User.findByField('email', email);
        if (!user) {
            return res.status(404).json({ message: 'No user found with this email' });
        }

        const mailOptions = {
            from: `"Password Reminder" <${senderEmail}>`,
            to: user.attributes.email,
            subject: 'Password Reminder',
            text: `Hello ${user.attributes.full_name},\n\nYour password is: ${user.attributes.password}\n\nDo not share it with anyone.\n`
        };

        try {
            await transporter.sendMail(mailOptions);
            res.status(200).json({ message: 'Password reminder sent to your email' });
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Failed to send email. Please try again later.' });
        }
    }

    // registration method for API
    static async register(req, res) {
        const { login, password, confirmPassword, full_name, email } = req.body;

        if (password !== confirmPassword) {
            return res.status(400).json({ message: 'Passwords do not match' });
        }

        try {
            const newUser = new User({ login, password, full_name, email });
            await newUser.save();
            res.status(201).json({ message: 'User successfully registered' });
        } catch (err) {
            console.error(err);
            res.status(400).json({ message: 'Registration failed. ' + err.message });
        }
    }
}

module.exports = AuthController;