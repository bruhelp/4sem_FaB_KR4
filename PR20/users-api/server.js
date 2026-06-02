const express = require('express');

const connectDB = require('./database');
const userRoutes = require('./routes/users');

const app = express();

app.use(express.json());

app.use('/api/users', userRoutes);

async function start() {

    await connectDB();

    app.listen(3000, () => {

        console.log(
            'Server started on http://localhost:3000'
        );
    });
}

start();