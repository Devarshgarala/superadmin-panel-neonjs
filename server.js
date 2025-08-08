const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Basic route to test server
app.get('/', (req, res) => {
  res.json({ message: 'Superadmin Panel API is running!' });
});

// Get all workspaces
app.get('/api/workspaces', async (req, res) => {
  try {
    const workspaces = await prisma.workspace.findMany({
      include: {
        _count: {
          select: { admins: true, users: true }
        }
      }
    });
    res.json(workspaces);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch workspaces' });
  }
});

// Get workspace details with admins and users
app.get('/api/workspaces/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const workspace = await prisma.workspace.findUnique({
      where: { id: parseInt(id) },
      include: {
        admins: true,
        users: true
      }
    });
    
    if (!workspace) {
      return res.status(404).json({ error: 'Workspace not found' });
    }
    
    res.json(workspace);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch workspace details' });
  }
});

// Add new workspace
app.post('/api/workspaces', async (req, res) => {
  try {
    const { name, description } = req.body;
    
    // Check if workspace name already exists
    const existingWorkspace = await prisma.workspace.findUnique({
      where: { name }
    });
    
    if (existingWorkspace) {
      return res.status(400).json({ error: 'Workspace name already exists' });
    }
    
    const newWorkspace = await prisma.workspace.create({
      data: {
        name,
        description: description || null
      }
    });
    
    res.status(201).json({ 
      message: 'Workspace created successfully', 
      workspace: newWorkspace 
    });
    
  } catch (error) {
    console.error('Error creating workspace:', error);
    res.status(500).json({ error: 'Failed to create workspace' });
  }
});

// Add new admin
app.post('/api/admins', async (req, res) => {
  try {
    const { name, email, workspaceId } = req.body;
    
    // Check if email already exists
    const existingAdmin = await prisma.admin.findUnique({
      where: { email }
    });
    
    if (existingAdmin) {
      return res.status(400).json({ error: 'Email already exists' });
    }
    
    // Check if workspace exists
    const workspace = await prisma.workspace.findUnique({
      where: { id: parseInt(workspaceId) }
    });
    
    if (!workspace) {
      return res.status(400).json({ error: 'Workspace not found' });
    }
    
    const newAdmin = await prisma.admin.create({
      data: {
        name,
        email,
        workspaceId: parseInt(workspaceId)
      }
    });
    
    res.status(201).json({ 
      message: 'Admin created successfully', 
      admin: newAdmin 
    });
    
  } catch (error) {
    console.error('Error creating admin:', error);
    res.status(500).json({ error: 'Failed to create admin' });
  }
});

// Add new user
app.post('/api/users', async (req, res) => {
  try {
    const { name, email, workspaceId } = req.body;
    
    // Check if email already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });
    
    if (existingUser) {
      return res.status(400).json({ error: 'Email already exists' });
    }
    
    // Check if workspace exists
    const workspace = await prisma.workspace.findUnique({
      where: { id: parseInt(workspaceId) }
    });
    
    if (!workspace) {
      return res.status(400).json({ error: 'Workspace not found' });
    }
    
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        workspaceId: parseInt(workspaceId)
      }
    });
    
    res.status(201).json({ 
      message: 'User created successfully', 
      user: newUser 
    });
    
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ error: 'Failed to create user' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});