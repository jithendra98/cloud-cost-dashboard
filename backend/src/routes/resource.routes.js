const express = require('express');
const {
  getResources,
  getResource,
  createResource,
  updateResource,
  deleteResource,
  resourceValidation,
} = require('../controllers/resource.controller');
const { authenticate } = require('../middleware/auth');
const { requireRole } = require('../middleware/rbac');

const router = express.Router();

// All routes require authentication
router.use(authenticate);

router.get('/', getResources);
router.get('/:id', getResource);
router.post('/', resourceValidation, createResource);
router.put('/:id', resourceValidation, updateResource);
router.delete('/:id', requireRole('ADMIN'), deleteResource); // Admin only

module.exports = router;
