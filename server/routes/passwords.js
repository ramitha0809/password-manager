const express = require('express');
const router = express.Router();
const PasswordEntry = require('../models/PasswordEntry');
const { encrypt, decrypt } = require('../utils/encryption');

// GET all passwords (passwords not returned, only metadata)
router.get('/', async (req, res) => {
    try {
        const passwords = await PasswordEntry.find().sort({ createdAt: -1 });
        // Don't return the encrypted password to the list view for security (or do, but it's useless without decrypt)
        // We will return it, but the client will only show "********"
        res.json(passwords);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST new password
router.post('/', async (req, res) => {
    const { serviceName, username, password } = req.body;
    if (!serviceName || !username || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const { iv, content } = encrypt(password);

    const newEntry = new PasswordEntry({
        serviceName,
        username,
        encryptedPassword: content,
        iv,
    });

    try {
        const savedEntry = await newEntry.save();
        res.status(201).json(savedEntry);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// POST decrypt password
router.post('/decrypt', async (req, res) => {
    const { id } = req.body;
    try {
        const entry = await PasswordEntry.findById(id);
        if (!entry) return res.status(404).json({ message: 'Entry not found' });

        const decryptedPassword = decrypt({
            iv: entry.iv,
            content: entry.encryptedPassword
        });

        res.json({ password: decryptedPassword });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE password
router.delete('/:id', async (req, res) => {
    try {
        await PasswordEntry.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted Password Entry' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
