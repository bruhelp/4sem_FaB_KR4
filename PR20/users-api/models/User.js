const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        id: {
            type: Number,
            required: true,
            unique: true
        },

        first_name: {
            type: String,
            required: true
        },

        last_name: {
            type: String,
            required: true
        },

        age: {
            type: Number,
            required: true
        }
    },
    {
        timestamps: {
            createdAt: 'created_at',
            updatedAt: 'updated_at'
        }
    }
);

module.exports = mongoose.model('User', userSchema);