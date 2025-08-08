// API base URL
const API_BASE = 'http://localhost:3000';

// Load workspaces when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Initialize the app
});

// Navigation Functions
function showMainMenu() {
    hideAllViews();
    document.getElementById('main-menu').classList.add('active');
}

function showAddView() {
    hideAllViews();
    document.getElementById('add-view').classList.add('active');
}

function showViewList() {
    hideAllViews();
    document.getElementById('view-list').classList.add('active');
    loadWorkspaceList();
}

function showSingleWorkspace(workspaceId) {
    hideAllViews();
    document.getElementById('single-workspace-view').classList.add('active');
    loadSingleWorkspace(workspaceId);
}

function hideAllViews() {
    const views = document.querySelectorAll('.view');
    views.forEach(view => view.classList.remove('active'));
}

// Load workspace list for view section
async function loadWorkspaceList() {
    try {
        const response = await fetch(`${API_BASE}/api/workspaces`);
        const workspaces = await response.json();
        
        const container = document.getElementById('workspace-list');
        container.innerHTML = '';
        
        for (const workspace of workspaces) {
            const workspaceDetails = await fetch(`${API_BASE}/api/workspaces/${workspace.id}`);
            const details = await workspaceDetails.json();
            
            const workspaceCard = createWorkspaceCard(details);
            container.appendChild(workspaceCard);
        }
        
    } catch (error) {
        console.error('Error loading workspaces:', error);
        document.getElementById('workspace-list').innerHTML = 
            '<div class="loading">Error loading workspaces</div>';
    }
}

// Create workspace card for list view
function createWorkspaceCard(workspace) {
    const cardDiv = document.createElement('div');
    cardDiv.className = 'workspace-card';
    cardDiv.onclick = () => showSingleWorkspace(workspace.id);
    
    cardDiv.innerHTML = `
        <h3>${workspace.name}</h3>
        <p>${workspace.description || 'No description'}</p>
        <div class="workspace-stats">
            <div class="stat">
                <div class="stat-number">${workspace.admins.length}</div>
                <div class="stat-label">Admins</div>
            </div>
            <div class="stat">
                <div class="stat-number">${workspace.users.length}</div>
                <div class="stat-label">Users</div>
            </div>
        </div>
    `;
    
    return cardDiv;
}

// Load single workspace details
async function loadSingleWorkspace(workspaceId) {
    try {
        const response = await fetch(`${API_BASE}/api/workspaces/${workspaceId}`);
        const workspace = await response.json();
        
        const container = document.getElementById('single-workspace-container');
        container.innerHTML = '';
        
        const workspaceHTML = createWorkspaceHTML(workspace);
        container.appendChild(workspaceHTML);
        
    } catch (error) {
        console.error('Error loading workspace:', error);
        document.getElementById('single-workspace-container').innerHTML = 
            '<div class="loading">Error loading workspace</div>';
    }
}

// Create workspace HTML (same UI for all workspaces)
function createWorkspaceHTML(workspace) {
    const workspaceDiv = document.createElement('div');
    workspaceDiv.className = 'workspace';
    
    workspaceDiv.innerHTML = `
        <h2>${workspace.name}</h2>
        <p style="text-align: center; margin-bottom: 20px; color: #666;">${workspace.description || ''}</p>
        
        <div id="main-view-${workspace.id}" class="main-view">
            <div class="user-lists">
                <div class="admin-list">
                    <div class="list-header">Admins</div>
                    ${workspace.admins.map(admin => `
                        <div class="user-item" onclick="showUserDetails('${admin.name}', '${admin.email}', 'Admin', '${workspace.name}', ${workspace.id})">
                            <strong>${admin.name}</strong><br>
                            <small>${admin.email}</small>
                        </div>
                    `).join('')}
                </div>
                
                <div class="user-list">
                    <div class="list-header">Users</div>
                    ${workspace.users.map(user => `
                        <div class="user-item" onclick="showUserDetails('${user.name}', '${user.email}', 'User', '${workspace.name}', ${workspace.id})">
                            <strong>${user.name}</strong><br>
                            <small>${user.email}</small>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
        
        <div id="detail-view-${workspace.id}" class="detail-view" style="display: none;">
            <div style="margin-bottom: 15px;">
                <button onclick="showMainView(${workspace.id})" style="background: #3498db; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;">
                    ← Back to ${workspace.name}
                </button>
            </div>
            <div id="user-details-${workspace.id}" class="user-details-content"></div>
        </div>
    `;
    
    return workspaceDiv;
}

// Show user details in detail view
function showUserDetails(name, email, role, workspaceName, workspaceId) {
    const detailView = document.getElementById(`detail-view-${workspaceId}`);
    const mainView = document.getElementById(`main-view-${workspaceId}`);
    const detailsContent = document.getElementById(`user-details-${workspaceId}`);
    
    detailsContent.innerHTML = `
        <div style="background: white; padding: 20px; border-radius: 8px; border: 2px solid #3498db;">
            <h3>${role} Details</h3>
            <div style="margin-top: 15px;">
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Role:</strong> ${role}</p>
                <p><strong>Workspace:</strong> ${workspaceName}</p>
                <p><strong>Status:</strong> Active</p>
                <p><strong>Last Login:</strong> ${new Date().toLocaleDateString()}</p>
            </div>
        </div>
    `;
    
    mainView.style.display = 'none';
    detailView.style.display = 'block';
}

// Show main workspace view
function showMainView(workspaceId) {
    const detailView = document.getElementById(`detail-view-${workspaceId}`);
    const mainView = document.getElementById(`main-view-${workspaceId}`);
    
    detailView.style.display = 'none';
    mainView.style.display = 'block';
}

// Add form functionality
function showAddForm() {
    const addType = document.getElementById('add-type').value;
    const container = document.getElementById('add-form-container');
    
    if (addType === 'workspace') {
        container.innerHTML = `
            <div class="form-group">
                <label>Workspace Name:</label>
                <input type="text" id="workspace-name" placeholder="Enter workspace name" required>
            </div>
            <div class="form-group">
                <label>Description:</label>
                <textarea id="workspace-description" placeholder="Enter workspace description" rows="3"></textarea>
            </div>
            <button class="submit-button" onclick="addWorkspace()">Add Workspace</button>
        `;
    } else if (addType === 'user') {
        loadWorkspacesForForm();
    } else {
        container.innerHTML = '';
    }
}

// Load workspaces for user form
async function loadWorkspacesForForm() {
    try {
        const response = await fetch(`${API_BASE}/api/workspaces`);
        const workspaces = await response.json();
        
        const container = document.getElementById('add-form-container');
        container.innerHTML = `
            <div class="form-group">
                <label>Select Workspace:</label>
                <select id="user-workspace" required>
                    <option value="">Choose workspace...</option>
                    ${workspaces.map(w => `<option value="${w.id}">${w.name}</option>`).join('')}
                </select>
            </div>
            <div class="form-group">
                <label>Role:</label>
                <select id="user-role" required>
                    <option value="">Choose role...</option>
                    <option value="admin">Admin</option>
                    <option value="user">User</option>
                </select>
            </div>
            <div class="form-group">
                <label>Name:</label>
                <input type="text" id="user-name" placeholder="Enter user name" required>
            </div>
            <div class="form-group">
                <label>Email:</label>
                <input type="email" id="user-email" placeholder="Enter user email" required>
            </div>
            <button class="submit-button" onclick="addUser()">Add User</button>
        `;
    } catch (error) {
        console.error('Error loading workspaces:', error);
    }
}

// Add workspace function (placeholder)
// Add workspace function
async function addWorkspace() {
    const name = document.getElementById('workspace-name').value.trim();
    const description = document.getElementById('workspace-description').value.trim();
    
    if (!name) {
        alert('Please enter workspace name');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/api/workspaces`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                description: description
            })
        });
        
        const result = await response.json();
        
        if (response.ok) {
            alert('Workspace created successfully!');
            // Clear form
            document.getElementById('workspace-name').value = '';
            document.getElementById('workspace-description').value = '';
            document.getElementById('add-type').value = '';
            document.getElementById('add-form-container').innerHTML = '';
        } else {
            alert('Error: ' + result.error);
        }
        
    } catch (error) {
        console.error('Error creating workspace:', error);
        alert('Failed to create workspace. Please try again.');
    }
}
// Add user function (placeholder)// Add user function with better error handling
async function addUser() {
    const workspaceId = document.getElementById('user-workspace').value;
    const role = document.getElementById('user-role').value;
    const name = document.getElementById('user-name').value.trim();
    const email = document.getElementById('user-email').value.trim();
    
    console.log('Form data:', { workspaceId, role, name, email }); // Debug log
    
    if (!workspaceId || !role || !name || !email) {
        alert('Please fill all fields');
        return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    try {
        const endpoint = role === 'admin' ? '/api/admins' : '/api/users';
        console.log('Using endpoint:', endpoint); // Debug log
        
        const requestData = {
            name: name,
            email: email,
            workspaceId: parseInt(workspaceId)
        };
        console.log('Request data:', requestData); // Debug log
        
        const response = await fetch(`${API_BASE}${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestData)
        });
        
        const result = await response.json();
        console.log('Response:', result); // Debug log
        
        if (response.ok) {
            alert(`${role.charAt(0).toUpperCase() + role.slice(1)} created successfully!`);
            // Clear form
            document.getElementById('user-workspace').value = '';
            document.getElementById('user-role').value = '';
            document.getElementById('user-name').value = '';
            document.getElementById('user-email').value = '';
            document.getElementById('add-type').value = '';
            document.getElementById('add-form-container').innerHTML = '';
        } else {
            alert('Error: ' + result.error);
            console.error('Server error:', result);
        }
        
    } catch (error) {
        console.error('Network/JS Error:', error);
        alert('Failed to create user. Check console for details.');
    }
}