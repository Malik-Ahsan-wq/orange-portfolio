const express = require('express');
const { body } = require('express-validator');
const { submitContact, getContacts, updateContactStatus, deleteContact, getDashboardStats } = require('../controllers/contactController');
const auth = require('../middleware/auth');

const router = express.Router();

// Validation middleware
const contactValidation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('message')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Message must be between 10 and 1000 characters')
];

// Routes
router.post('/submit', contactValidation, submitContact);
router.get('/', auth, getContacts);
router.get('/stats', auth, getDashboardStats);
router.patch('/:id/status', auth, updateContactStatus);
router.delete('/:id', auth, deleteContact);

module.exports = router;