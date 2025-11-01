const Message = require('../models/Message');

// Add user message
exports.addMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    const newMsg = await Message.create({ name, email, subject, message });

    res.status(201).json({ success: true, message: 'Message submitted!', newMessage: newMsg });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Admin: get all messages
exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json({ success: true, messages });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
