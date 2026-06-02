const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    'users_db',
    'postgres',
    'password',
    {
        host: 'localhost',
        dialect: 'postgres',
        logging: false
    }
);

module.exports = sequelize;