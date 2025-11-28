const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');

const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');


router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/me', authMiddleware, authController.getCurrentUser);
router.put('/profile', authMiddleware, authController.updateProfile);
router.put('/password', authMiddleware, authController.updatePassword);
router.get('/users', authMiddleware, roleMiddleware('admin'), authController.getAllUsers);
router.delete('/users/:id', authMiddleware, roleMiddleware('admin'), authController.deleteUser);

module.exports = router;