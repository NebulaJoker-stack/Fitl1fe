/**
 * FitLife Hub - Progress Tracker
 * Saves and displays daily progress data in localStorage
 */

document.addEventListener('DOMContentLoaded', function() {
  const progressForm = document.getElementById('progress-form');
  const trackerCard = document.querySelector('.tracker-card');
  const successMessage = document.getElementById('success-message');
  const historyList = document.getElementById('history-list');

  // Set default date to today
  const dateInput = document.getElementById('log-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
  }

  // Load existing history
  loadHistory();

  if (progressForm) {
    progressForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const date = document.getElementById('log-date').value;
      const weight = parseFloat(document.getElementById('current-weight').value);
      const water = parseInt(document.getElementById('water-cups').value);

      // Create progress entry
      const entry = {
        date: date,
        weight: weight,
        water: water,
        timestamp: new Date().toISOString()
      };

      // Save to localStorage
      saveProgress(entry);

      // Show success message
      trackerCard.style.display = 'none';
      successMessage.style.display = 'block';

      // Reset form
      progressForm.reset();
      if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.value = today;
      }

      // Reload history
      loadHistory();

      // Reset view after delay
      setTimeout(function() {
        successMessage.style.display = 'none';
        trackerCard.style.display = 'block';
      }, 3000);
    });
  }

  function saveProgress(entry) {
    let progressData = localStorage.getItem('fitlife-progress');
    let data = [];

    if (progressData) {
      try {
        data = JSON.parse(progressData);
      } catch (e) {
        console.error('Error parsing progress data:', e);
        data = [];
      }
    }

    // Check if entry for this date already exists
    const existingIndex = data.findIndex(item => item.date === entry.date);
    if (existingIndex !== -1) {
      // Update existing entry
      data[existingIndex] = entry;
    } else {
      // Add new entry
      data.push(entry);
    }

    // Sort by date
    data.sort((a, b) => new Date(a.date) - new Date(b.date));

    // Save back to localStorage
    localStorage.setItem('fitlife-progress', JSON.stringify(data));
  }

  function loadHistory() {
    if (!historyList) return;

    const progressData = localStorage.getItem('fitlife-progress');

    if (!progressData) {
      historyList.innerHTML = '<p class="no-history">No entries yet. Start logging your progress!</p>';
      return;
    }

    try {
      const data = JSON.parse(progressData);

      if (data.length === 0) {
        historyList.innerHTML = '<p class="no-history">No entries yet. Start logging your progress!</p>';
        return;
      }

      // Show last 5 entries (most recent first)
      const recentEntries = data.slice(-5).reverse();

      historyList.innerHTML = recentEntries.map(entry => `
        <div class="history-item">
          <span class="history-item-date">${formatDate(entry.date)}</span>
          <div class="history-item-stats">
            <span>${entry.weight} kg</span>
            <span>${entry.water} cups</span>
          </div>
        </div>
      `).join('');
    } catch (e) {
      console.error('Error loading history:', e);
      historyList.innerHTML = '<p class="no-history">Error loading history.</p>';
    }
  }

  function formatDate(dateString) {
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  }
});
