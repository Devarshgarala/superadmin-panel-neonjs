const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Create two workspaces
  const workspace1 = await prisma.workspace.create({
    data: {
      name: 'Marketing Team',
      description: 'Marketing department workspace'
    }
  });

  const workspace2 = await prisma.workspace.create({
    data: {
      name: 'Development Team',
      description: 'Software development workspace'
    }
  });

  // Create admins for each workspace
  await prisma.admin.create({
    data: {
      name: 'John Smith',
      email: 'john.admin@marketing.com',
      workspaceId: workspace1.id
    }
  });

  await prisma.admin.create({
    data: {
      name: 'Sarah Wilson',
      email: 'sarah.admin@dev.com',
      workspaceId: workspace2.id
    }
  });

  // Create users for each workspace
  await prisma.user.create({
    data: {
      name: 'Mike Johnson',
      email: 'mike.user@marketing.com',
      workspaceId: workspace1.id
    }
  });

  await prisma.user.create({
    data: {
      name: 'Lisa Brown',
      email: 'lisa.user@dev.com',
      workspaceId: workspace2.id
    }
  });

  console.log('Sample data created successfully!');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());