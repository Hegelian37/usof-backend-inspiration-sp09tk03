const User = require('../models/user');

class UserController {
    // main page (user data) method for API
    static async getUserData(req, res) {
        if (!req.session.userId) {
            return res.status(401).json({ message: 'Not authenticated' });
        }
        
        const user = await User.find(req.session.userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({
            id: user.attributes.id,
            login: user.attributes.login,
            fullName: user.attributes.full_name,
            email: user.attributes.email,
            status: user.attributes.status
        });
    }
}

module.exports = UserController;