// Logs JavaScript

document.addEventListener('DOMContentLoaded', async () => {
  const logTypeFilter = document.getElementById('log-type-filter');
  const logDateFilter = document.getElementById('log-date-filter');
  const logsBody = document.getElementById('logs-body');

  async function fetchLogs() {
    try {
      const type = logTypeFilter.value;
      const date = logDateFilter.value;

      let url = '/api/logs?';
      if (type) url += `type=${type}&`;
      if (date) url += `date=${date}&`;

      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch logs');

      const logs = await response.json();

      if (logs.length === 0) {
        logsBody.innerHTML = '<tr><td colspan="5">No logs found</td></tr>';
        return;
      }

      logsBody.innerHTML = logs.map(log => `
        <tr>
          <td>${log.type}</td>
          <td>${log.user}</td>
          <td>${log.action}</td>
          <td>${new Date(log.date).toLocaleDateString()}</td>
          <td>${log.details}</td>
        </tr>
      `).join('');

    } catch (error) {
      console.error('Error:', error);
      logsBody.innerHTML = '<tr><td colspan="5">Error loading logs</td></tr>';
    }
  }

  logTypeFilter.addEventListener('change', fetchLogs);
  logDateFilter.addEventListener('change', fetchLogs);

  // Initial load
  await fetchLogs();
});
