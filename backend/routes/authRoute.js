const express = require('express');
const router = express.Router();
const User = require('../models/userModel');
const { jwtAuthMiddleware, generateToken } = require('../jwt');
const upload=require("../uploadMiddleware");

// POST route to add a person
router.post('/signup', async (req, res) => {
    try {
        const { fullName, email, password, profileImageUrl } = req.body // Assuming the request body contains the person data

        if (!fullName || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        try {
            const existingUser = await User.findOne({ email: email });
            if (existingUser) {
                return res.status(400).json({ message: 'User already exists' });
            }
            const newUser = new User({ fullName, email, password, profileImageUrl });
            await newUser.save();
            res.status(200).json({
                id: newUser._id,
                newUser,
                token: generateToken(newUser._id)
            });
        }
        catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Error registering user', error: err.message });
        }
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
})

// Login Route
router.post('/login', async (req, res) => {
    try {
        // Extract email and password from request body
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        // Find the user by email
        const user = await User.findOne({ email });

        // If user does not exist or password does not match, return error
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }
        res.status(200).json({
            id: user._id,
            user,
            token: generateToken(user._id)
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Get user profile route
router.get('/profile', jwtAuthMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

//route to upload image
router.post('/upload-image', upload.single("image"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No image file uploaded' });
        }
        const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
        res.status(200).json({ imageUrl });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});
module.exports = router;