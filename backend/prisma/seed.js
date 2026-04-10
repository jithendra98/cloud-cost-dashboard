const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...\n');

  // Clean existing data
  await prisma.cloudResource.deleteMany();
  await prisma.user.deleteMany();

  // Create users
  const adminPassword = await bcrypt.hash('admin123', 12);
  const userPassword = await bcrypt.hash('user123', 12);

  const admin = await prisma.user.create({
    data: {
      email: 'admin@cloudcost.io',
      password: adminPassword,
      name: 'Admin User',
      role: 'ADMIN',
    },
  });

  const user = await prisma.user.create({
    data: {
      email: 'user@cloudcost.io',
      password: userPassword,
      name: 'Jane Developer',
      role: 'USER',
    },
  });

  console.log(`✅ Created users: ${admin.email} (ADMIN), ${user.email} (USER)`);

  // Create cloud resources with realistic data
  const resources = [
    // EC2 Instances
    {
      service: 'EC2',
      name: 'web-server-prod-01',
      region: 'us-east-1',
      usageHours: 720,
      storageGB: 0,
      requests: 0,
      costPerUnit: 0.0464,
      status: 'ACTIVE',
      createdAt: new Date('2025-08-15'),
    },
    {
      service: 'EC2',
      name: 'web-server-prod-02',
      region: 'us-east-1',
      usageHours: 720,
      storageGB: 0,
      requests: 0,
      costPerUnit: 0.0464,
      status: 'ACTIVE',
      createdAt: new Date('2025-09-01'),
    },
    {
      service: 'EC2',
      name: 'api-server-staging',
      region: 'us-west-2',
      usageHours: 360,
      storageGB: 0,
      requests: 0,
      costPerUnit: 0.0928,
      status: 'ACTIVE',
      createdAt: new Date('2025-10-10'),
    },
    {
      service: 'EC2',
      name: 'ml-training-gpu',
      region: 'us-east-1',
      usageHours: 120,
      storageGB: 0,
      requests: 0,
      costPerUnit: 3.06,
      status: 'STOPPED',
      createdAt: new Date('2025-11-01'),
    },
    {
      service: 'EC2',
      name: 'dev-sandbox',
      region: 'eu-west-1',
      usageHours: 200,
      storageGB: 0,
      requests: 0,
      costPerUnit: 0.0232,
      status: 'ACTIVE',
      createdAt: new Date('2026-01-05'),
    },

    // S3 Buckets
    {
      service: 'S3',
      name: 'prod-assets-bucket',
      region: 'us-east-1',
      usageHours: 0,
      storageGB: 2500,
      requests: 1500000,
      costPerUnit: 0.023,
      status: 'ACTIVE',
      createdAt: new Date('2025-06-01'),
    },
    {
      service: 'S3',
      name: 'backup-archive-bucket',
      region: 'us-east-1',
      usageHours: 0,
      storageGB: 8000,
      requests: 50000,
      costPerUnit: 0.004,
      status: 'ACTIVE',
      createdAt: new Date('2025-07-15'),
    },
    {
      service: 'S3',
      name: 'user-uploads-bucket',
      region: 'ap-south-1',
      usageHours: 0,
      storageGB: 500,
      requests: 800000,
      costPerUnit: 0.025,
      status: 'ACTIVE',
      createdAt: new Date('2025-12-01'),
    },

    // Lambda Functions
    {
      service: 'LAMBDA',
      name: 'image-processor',
      region: 'us-east-1',
      usageHours: 0,
      storageGB: 0,
      requests: 5000000,
      costPerUnit: 0.0000002,
      status: 'ACTIVE',
      createdAt: new Date('2025-09-20'),
    },
    {
      service: 'LAMBDA',
      name: 'email-sender',
      region: 'us-east-1',
      usageHours: 0,
      storageGB: 0,
      requests: 2000000,
      costPerUnit: 0.0000002,
      status: 'ACTIVE',
      createdAt: new Date('2025-10-05'),
    },
    {
      service: 'LAMBDA',
      name: 'data-aggregator',
      region: 'eu-west-1',
      usageHours: 0,
      storageGB: 0,
      requests: 10000000,
      costPerUnit: 0.0000002,
      status: 'ACTIVE',
      createdAt: new Date('2026-01-15'),
    },
    {
      service: 'LAMBDA',
      name: 'auth-validator',
      region: 'us-west-2',
      usageHours: 0,
      storageGB: 0,
      requests: 3000000,
      costPerUnit: 0.0000002,
      status: 'TERMINATED',
      createdAt: new Date('2025-08-01'),
    },

    // RDS Databases
    {
      service: 'RDS',
      name: 'prod-postgresql-main',
      region: 'us-east-1',
      usageHours: 720,
      storageGB: 200,
      requests: 0,
      costPerUnit: 0.171,
      status: 'ACTIVE',
      createdAt: new Date('2025-05-01'),
    },
    {
      service: 'RDS',
      name: 'staging-mysql',
      region: 'us-west-2',
      usageHours: 360,
      storageGB: 50,
      requests: 0,
      costPerUnit: 0.085,
      status: 'ACTIVE',
      createdAt: new Date('2025-11-20'),
    },

    // CloudFront Distributions  
    {
      service: 'CLOUDFRONT',
      name: 'cdn-prod-distribution',
      region: 'us-east-1',
      usageHours: 0,
      storageGB: 0,
      requests: 50000000,
      costPerUnit: 0.000001,
      status: 'ACTIVE',
      createdAt: new Date('2025-07-01'),
    },
    {
      service: 'CLOUDFRONT',
      name: 'cdn-staging',
      region: 'us-east-1',
      usageHours: 0,
      storageGB: 0,
      requests: 5000000,
      costPerUnit: 0.000001,
      status: 'STOPPED',
      createdAt: new Date('2026-02-10'),
    },
  ];

  for (const resource of resources) {
    await prisma.cloudResource.create({ data: resource });
  }

  console.log(`✅ Created ${resources.length} cloud resources`);
  console.log('\n🎉 Seeding complete!\n');
  console.log('Login credentials:');
  console.log('  Admin: admin@cloudcost.io / admin123');
  console.log('  User:  user@cloudcost.io / user123');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
