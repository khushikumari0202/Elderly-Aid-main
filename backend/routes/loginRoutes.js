
import express from 'express';
import User from '../models/User.js';
import bcrypt from 'bcrypt';

const router = express.Router();

// User Login
router.post('/', async (req, res) => {
    const { email, password } = req.body;

    try {
        // input check kro 
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        // check user hai ki nhi db me 
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ error: 'User not found' });
        }

        // password match kro
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // user type send kro aur authenticate kro 
        res.status(200).json({
            message: 'Login successful',
            userType: user.userType,
            userId: user._id,
            name: user.name
        });

    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

export default router;