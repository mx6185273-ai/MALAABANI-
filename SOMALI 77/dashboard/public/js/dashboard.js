// Dashboard JavaScript

document.addEventListener('DOMContentLoaded', async () => {
  try {
    // Fetch user data
    const response = await fetch('/api/user');
    if (!response.ok) throw new Error('Failed to fetch user');
    
    const user = await response.json();
    console.log('User:', user);

    // Fetch user servers
    const serversResponse = await fetch('/api/servers');
    if (!serversResponse.ok) throw new Error('Failed to fetch servers');
    
    const servers = await serversResponse.json();
    console.log('Servers:', servers);

    // Update stats (mock data for now)
    document.getElementById('server-count').textContent = servers.length || 0;
    document.getElementById('member-count').textContent = '0';
    document.getElementById('ticket-count').textContent = '0';
    document.getElementById('warning-count').textContent = '0';

  } catch (error) {
    console.error('Error:', error);
  }
});
