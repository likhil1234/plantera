const express = require('express');
const router = express.Router();
const { addMessage, getMessages } = require('../controllers/messageController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/', addMessage);
// Protect admin read route
router.get('/', protect, admin, getMessages);

module.exports = router;
