import express from 'express';
import User from '../models/User.js';
import bcrypt from 'bcrypt';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

const router = express.Router();

// Ensure uploads directory exists
const uploadDir = path.join('uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// PDF Upload Configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    },
});

const upload = multer({ storage });

// Register User
router.post('/', upload.single('governmentID'), async (req, res) => {
    try {
        const { userType, name, email, password } = req.body;

        // Isaare inputs hone chaiye 
        if (!userType || !name || !email || !password) {
            return res.status(400).json({ error: 'All required fields must be provided' });
        }

        // alreay user exist karta hai ki nhi 
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists with this email' });
        }

        // Password ko hash kro before saving to database
        const hashedPassword = await bcrypt.hash(password, 10);

        const governmentIDPath = req.file ? `/uploads/${req.file.filename}` : '';

        // Create new user
        const newUser = new User({
            ...req.body,
            password: hashedPassword,
            governmentID: governmentIDPath
        });

        // Save the user
        const savedUser = await newUser.save();

        // Return success with userId for the frontend
        res.status(201).json({
            message: 'User registered successfully',
            userId: savedUser._id
        });
    } catch (err) {
        console.error('Registration error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

export default router;