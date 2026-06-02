const express = require('express');

const sequelize = require('./database');
const userRoutes = require('./routes/users');

const app = express();

app.use(express.json());

app.use('/api/users', userRoutes);

async function startServer() {

    try {

        await sequelize.authenticate();
        console.log('PostgreSQL connected');

        await sequelize.sync();
        console.log('Tables synchronized');

        app.listen(3000, () => {
            console.log('Server started');
            console.log('http://localhost:3000');
        });

    } catch (error) {

        console.error(error);
    }
}

startServer();