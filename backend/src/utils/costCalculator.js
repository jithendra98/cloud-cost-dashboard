/**
 * Calculate cost for a cloud resource based on its service type.
 *
 * EC2/RDS:    usageHours × costPerUnit
 * S3:         storageGB × costPerUnit  (+ requests × $0.0000004)
 * Lambda:     requests × costPerUnit
 * CloudFront: requests × costPerUnit
 */
function calculateCost(resource) {
  const { service, usageHours, storageGB, requests, costPerUnit } = resource;

  switch (service) {
    case 'EC2':
      return +(usageHours * costPerUnit).toFixed(2);

    case 'RDS':
      return +((usageHours * costPerUnit) + (storageGB * 0.115)).toFixed(2);

    case 'S3':
      return +((storageGB * costPerUnit) + (requests * 0.0000004)).toFixed(2);

    case 'LAMBDA':
      return +(requests * costPerUnit).toFixed(2);

    case 'CLOUDFRONT':
      return +(requests * costPerUnit).toFixed(2);

    default:
      return 0;
  }
}

/**
 * Generate mock monthly cost trend data for the last 12 months.
 */
function generateMonthlyTrends() {
  const months = [];
  const now = new Date();

  for (let i = 11; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthName = date.toLocaleString('default', { month: 'short', year: 'numeric' });

    // Generate somewhat realistic fluctuating costs
    const baseCost = 1200 + Math.random() * 800;
    const ec2 = +(baseCost * 0.40 + (Math.random() - 0.5) * 200).toFixed(2);
    const s3 = +(baseCost * 0.15 + (Math.random() - 0.5) * 80).toFixed(2);
    const lambda = +(baseCost * 0.10 + (Math.random() - 0.5) * 50).toFixed(2);
    const rds = +(baseCost * 0.25 + (Math.random() - 0.5) * 150).toFixed(2);
    const cloudfront = +(baseCost * 0.10 + (Math.random() - 0.5) * 40).toFixed(2);

    months.push({
      month: monthName,
      total: +(ec2 + s3 + lambda + rds + cloudfront).toFixed(2),
      EC2: ec2,
      S3: s3,
      Lambda: lambda,
      RDS: rds,
      CloudFront: cloudfront,
    });
  }

  return months;
}

module.exports = { calculateCost, generateMonthlyTrends };
