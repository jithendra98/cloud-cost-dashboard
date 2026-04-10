const { PrismaClient } = require('@prisma/client');
const { body, query, validationResult } = require('express-validator');
const { calculateCost } = require('../utils/costCalculator');

const prisma = new PrismaClient();

// Validation rules
const resourceValidation = [
  body('service').isIn(['EC2', 'S3', 'LAMBDA', 'RDS', 'CLOUDFRONT']).withMessage('Invalid service type'),
  body('name').trim().notEmpty().withMessage('Resource name is required'),
  body('region').optional().trim().notEmpty(),
  body('usageHours').optional().isFloat({ min: 0 }).toFloat(),
  body('storageGB').optional().isFloat({ min: 0 }).toFloat(),
  body('requests').optional().isInt({ min: 0 }).toInt(),
  body('costPerUnit').isFloat({ min: 0 }).withMessage('Cost per unit is required').toFloat(),
  body('status').optional().isIn(['ACTIVE', 'STOPPED', 'TERMINATED']),
];

// GET /api/resources
const getResources = async (req, res, next) => {
  try {
    const { service, status, from, to, search } = req.query;

    const where = {};

    if (service) where.service = service;
    if (status) where.status = status;
    if (search) {
      where.name = { contains: search, mode: 'insensitive' };
    }
    if (from || to) {
      where.createdAt = {};
      if (from) where.createdAt.gte = new Date(from);
      if (to) where.createdAt.lte = new Date(to);
    }

    const resources = await prisma.cloudResource.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    // Attach calculated cost to each resource
    const resourcesWithCost = resources.map((r) => ({
      ...r,
      totalCost: calculateCost(r),
    }));

    res.json({
      success: true,
      data: resourcesWithCost,
      count: resourcesWithCost.length,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/resources/:id
const getResource = async (req, res, next) => {
  try {
    const { id } = req.params;

    const resource = await prisma.cloudResource.findUnique({
      where: { id: parseInt(id) },
    });

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: 'Resource not found.',
      });
    }

    res.json({
      success: true,
      data: { ...resource, totalCost: calculateCost(resource) },
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/resources
const createResource = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
      });
    }

    const { service, name, region, usageHours, storageGB, requests, costPerUnit, status } = req.body;

    const resource = await prisma.cloudResource.create({
      data: {
        service,
        name,
        region: region || 'us-east-1',
        usageHours: usageHours || 0,
        storageGB: storageGB || 0,
        requests: requests || 0,
        costPerUnit,
        status: status || 'ACTIVE',
      },
    });

    res.status(201).json({
      success: true,
      message: 'Resource created successfully.',
      data: { ...resource, totalCost: calculateCost(resource) },
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/resources/:id
const updateResource = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
      });
    }

    const { id } = req.params;
    const { service, name, region, usageHours, storageGB, requests, costPerUnit, status } = req.body;

    const resource = await prisma.cloudResource.update({
      where: { id: parseInt(id) },
      data: {
        ...(service && { service }),
        ...(name && { name }),
        ...(region && { region }),
        ...(usageHours !== undefined && { usageHours }),
        ...(storageGB !== undefined && { storageGB }),
        ...(requests !== undefined && { requests }),
        ...(costPerUnit !== undefined && { costPerUnit }),
        ...(status && { status }),
      },
    });

    res.json({
      success: true,
      message: 'Resource updated successfully.',
      data: { ...resource, totalCost: calculateCost(resource) },
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/resources/:id
const deleteResource = async (req, res, next) => {
  try {
    const { id } = req.params;

    await prisma.cloudResource.delete({
      where: { id: parseInt(id) },
    });

    res.json({
      success: true,
      message: 'Resource deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getResources,
  getResource,
  createResource,
  updateResource,
  deleteResource,
  resourceValidation,
};
