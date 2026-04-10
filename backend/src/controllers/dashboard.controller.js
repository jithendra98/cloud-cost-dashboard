const { PrismaClient } = require('@prisma/client');
const { calculateCost, generateMonthlyTrends } = require('../utils/costCalculator');

const prisma = new PrismaClient();

// GET /api/dashboard/summary
const getSummary = async (req, res, next) => {
  try {
    const resources = await prisma.cloudResource.findMany();

    const totalCost = resources.reduce((sum, r) => sum + calculateCost(r), 0);
    const activeResources = resources.filter((r) => r.status === 'ACTIVE').length;
    const totalResources = resources.length;

    // Cost by service
    const costByService = {};
    resources.forEach((r) => {
      if (!costByService[r.service]) {
        costByService[r.service] = 0;
      }
      costByService[r.service] += calculateCost(r);
    });

    // Format service costs
    const serviceCosts = Object.entries(costByService).map(([service, cost]) => ({
      service,
      cost: +cost.toFixed(2),
      percentage: +((cost / totalCost) * 100).toFixed(1),
    }));

    // Count by status
    const statusCounts = {
      active: resources.filter((r) => r.status === 'ACTIVE').length,
      stopped: resources.filter((r) => r.status === 'STOPPED').length,
      terminated: resources.filter((r) => r.status === 'TERMINATED').length,
    };

    // Unique services
    const uniqueServices = [...new Set(resources.map((r) => r.service))].length;

    res.json({
      success: true,
      data: {
        totalCost: +totalCost.toFixed(2),
        activeResources,
        totalResources,
        uniqueServices,
        serviceCosts,
        statusCounts,
        monthlyChange: +(Math.random() * 20 - 8).toFixed(1), // Mock monthly change %
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/dashboard/trends
const getTrends = async (req, res, next) => {
  try {
    const trends = generateMonthlyTrends();
    res.json({
      success: true,
      data: trends,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/dashboard/by-service
const getByService = async (req, res, next) => {
  try {
    const resources = await prisma.cloudResource.findMany({
      where: { status: 'ACTIVE' },
    });

    const serviceData = {};
    resources.forEach((r) => {
      if (!serviceData[r.service]) {
        serviceData[r.service] = {
          service: r.service,
          count: 0,
          totalCost: 0,
          resources: [],
        };
      }
      const cost = calculateCost(r);
      serviceData[r.service].count++;
      serviceData[r.service].totalCost += cost;
      serviceData[r.service].resources.push({
        id: r.id,
        name: r.name,
        region: r.region,
        cost: +cost.toFixed(2),
      });
    });

    // Round totals
    Object.values(serviceData).forEach((s) => {
      s.totalCost = +s.totalCost.toFixed(2);
    });

    res.json({
      success: true,
      data: Object.values(serviceData),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getSummary, getTrends, getByService };
