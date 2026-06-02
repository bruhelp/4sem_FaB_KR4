const mongoose = require('mongoose');

async function connectDB() {
    try {

        await mongoose.connect(
            'mongodb://localhost:27017/users_db'
        );

        console.log('MongoDB connected');

    } catch (error) {

        console.error(error);
        process.exit(1);
    }
}

module.exports = connectDB;