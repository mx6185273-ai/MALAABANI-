// Settings JavaScript

document.addEventListener('DOMContentLoaded', () => {
  // Welcome form handler
  const welcomeForm = document.getElementById('welcome-form');
  if (welcomeForm) {
    welcomeForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const formData = new FormData(welcomeForm);
      
      try {
        const response = await fetch('/api/settings/welcome', {
          method: 'POST',
          body: JSON.stringify(Object.fromEntries(formData)),
          headers: {
            'Content-Type': 'application/json'
          }
        });

        if (response.ok) {
          alert('Welcome settings saved!');
        } else {
          alert('Failed to save settings');
        }
      } catch (error) {
        console.error('Error:', error);
        alert('An error occurred');
      }
    });
  }

  // Moderation form handler
  const moderationForm = document.getElementById('moderation-form');
  if (moderationForm) {
    moderationForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const formData = new FormData(moderationForm);
      
      try {
        const response = await fetch('/api/settings/moderation', {
          method: 'POST',
          body: JSON.stringify(Object.fromEntries(formData)),
          headers: {
            'Content-Type': 'application/json'
          }
        });

        if (response.ok) {
          alert('Moderation settings saved!');
        } else {
          alert('Failed to save settings');
        }
      } catch (error) {
        console.error('Error:', error);
        alert('An error occurred');
      }
    });
  }

  // Logging form handler
  const loggingForm = document.getElementById('logging-form');
  if (loggingForm) {
    loggingForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const formData = new FormData(loggingForm);
      
      try {
        const response = await fetch('/api/settings/logging', {
          method: 'POST',
          body: JSON.stringify(Object.fromEntries(formData)),
          headers: {
            'Content-Type': 'application/json'
          }
        });

        if (response.ok) {
          alert('Logging settings saved!');
        } else {
          alert('Failed to save settings');
        }
      } catch (error) {
        console.error('Error:', error);
        alert('An error occurred');
      }
    });
  }
});
