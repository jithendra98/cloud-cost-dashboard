const express = require('express');
const { getSummary, getTrends, getByService } = require('../controllers/dashboard.controller');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authenticate);

router.get('/summary', getSummary);
router.get('/trends', getTrends);
router.get('/by-service', getByService);

module.exports = router;
