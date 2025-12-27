const mongoose = require('mongoose');

const PasswordEntrySchema = new mongoose.Schema({
    serviceName: {
        type: String,
        required: true,
    },
    username: {
        type: String,
        required: true,
    },
    encryptedPassword: {
        type: String,
        required: true,
    },
    iv: {
        type: String,
        required: true,
    },
}, { timestamps: true });

module.exports = mongoose.model('PasswordEntry', PasswordEntrySchema);
