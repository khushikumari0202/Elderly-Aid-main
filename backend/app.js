import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import cors from 'cors';

import loginRoutes from './routes/loginRoutes.js';
import registerRoutes from './routes/registerRoutes.js';
import taskRoutes from './routes/taskRoutes.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// uploads folder serve kro
app.use('/uploads', express.static('uploads'));

// Middleware
app.use(bodyParser.json());

app.use(cors({
    origin: ['http://127.0.0.1:5500', 'http://localhost:5500', 'http://[::]:5500', 'https://elder-aid-frontend.onrender.com', 'http://localhost:5173']
}));

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => {
        console.error('❌ MongoDB connection error:', err);
        process.exit(1);
    });

// Routes
app.use('/api/register', registerRoutes);
app.use('/api/login', loginRoutes);
app.use('/api/tasks', taskRoutes);

// Catch-All for Undefined Routes
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error('❗ Server Error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
});

// Start the Server
app.listen(PORT, () => {
    console.log(`🚀 Abhinav's Server running on port ${PORT}`);
});