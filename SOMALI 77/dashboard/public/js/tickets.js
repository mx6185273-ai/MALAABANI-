// Tickets JavaScript

document.addEventListener('DOMContentLoaded', async () => {
  const ticketStatusFilter = document.getElementById('ticket-status-filter');
  const ticketSearch = document.getElementById('ticket-search');

  async function fetchTickets() {
    try {
      const status = ticketStatusFilter.value;
      const search = ticketSearch.value;

      let url = '/api/tickets?';
      if (status) url += `status=${status}&`;
      if (search) url += `search=${search}&`;

      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch tickets');

      const tickets = await response.json();
      console.log('Tickets:', tickets);

      // Update ticket grid (mock for now)
    } catch (error) {
      console.error('Error:', error);
    }
  }

  ticketStatusFilter.addEventListener('change', fetchTickets);
  ticketSearch.addEventListener('input', fetchTickets);

  // Initial load
  await fetchTickets();
});
