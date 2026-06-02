const express = require('express');
const router = express.Router();

const User = require('../models/User');


// POST /api/users
router.post('/', async (req, res) => {

    try {

        const lastUser = await User
            .findOne()
            .sort({ id: -1 });

        const nextId = lastUser
            ? lastUser.id + 1
            : 1;

        const user = await User.create({
            id: nextId,
            first_name: req.body.first_name,
            last_name: req.body.last_name,
            age: req.body.age
        });

        res.status(201).json(user);

    } catch (error) {

        res.status(400).json({
            error: error.message
        });
    }
});


// GET /api/users
router.get('/', async (req, res) => {

    try {

        const users = await User.find();

        res.json(users);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
});


// GET /api/users/:id
router.get('/:id', async (req, res) => {

    try {

        const user = await User.findOne({
            id: Number(req.params.id)
        });

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.json(user);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
});


// PATCH /api/users/:id
router.patch('/:id', async (req, res) => {

    try {

        const user = await User.findOneAndUpdate(
            {
                id: Number(req.params.id)
            },
            req.body,
            {
                returnDocument: 'after'
            }
        );

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.json(user);

    } catch (error) {

        res.status(400).json({
            error: error.message
        });
    }
});


// DELETE /api/users/:id
router.delete('/:id', async (req, res) => {

    try {

        const user = await User.findOneAndDelete({
            id: Number(req.params.id)
        });

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.json({
            message: 'User deleted'
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
});

module.exports = router;