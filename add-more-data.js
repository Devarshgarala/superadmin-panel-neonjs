const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function addMoreData() {
  try {
    // Get existing workspaces
    const workspaces = await prisma.workspace.findMany();
    const marketingWorkspace = workspaces.find(w => w.name === 'Marketing Team');
    const devWorkspace = workspaces.find(w => w.name === 'Development Team');

    // Add more admins to Marketing Team
    await prisma.admin.createMany({
      data: [
        {
          name: 'Emma Davis',
          email: 'emma.admin@marketing.com',
          workspaceId: marketingWorkspace.id
        },
        {
          name: 'Robert Chen',
          email: 'robert.admin@marketing.com',
          workspaceId: marketingWorkspace.id
        }
      ]
    });

    // Add more users to Marketing Team
    await prisma.user.createMany({
      data: [
        {
          name: 'Jessica Miller',
          email: 'jessica.user@marketing.com',
          workspaceId: marketingWorkspace.id
        },
        {
          name: 'David Wilson',
          email: 'david.user@marketing.com',
          workspaceId: marketingWorkspace.id
        },
        {
          name: 'Amanda Taylor',
          email: 'amanda.user@marketing.com',
          workspaceId: marketingWorkspace.id
        }
      ]
    });

    // Add more admins to Development Team
    await prisma.admin.createMany({
      data: [
        {
          name: 'Michael Rodriguez',
          email: 'michael.admin@dev.com',
          workspaceId: devWorkspace.id
        },
        {
          name: 'Jennifer Kim',
          email: 'jennifer.admin@dev.com',
          workspaceId: devWorkspace.id
        }
      ]
    });

    // Add more users to Development Team
    await prisma.user.createMany({
      data: [
        {
          name: 'Alex Thompson',
          email: 'alex.user@dev.com',
          workspaceId: devWorkspace.id
        },
        {
          name: 'Rachel Green',
          email: 'rachel.user@dev.com',
          workspaceId: devWorkspace.id
        },
        {
          name: 'Kevin Lee',
          email: 'kevin.user@dev.com',
          workspaceId: devWorkspace.id
        },
        {
          name: 'Sophie Anderson',
          email: 'sophie.user@dev.com',
          workspaceId: devWorkspace.id
        }
      ]
    });

    console.log('Additional data added successfully!');
    console.log('Marketing Team now has: 3 admins, 4 users');
    console.log('Development Team now has: 3 admins, 5 users');
    
  } catch (error) {
    console.error('Error adding data:', error);
  } finally {
    await prisma.$disconnect();
  }
}

addMoreData();