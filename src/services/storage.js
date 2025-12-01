const STORAGE_KEY = 'score-pwa-players';

export const storage = {
  loadPlayers() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) {
        return [];
      }
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error('Error loading players from localStorage:', error);
      return [];
    }
  },

  savePlayers(players) {
    try {
      if (!Array.isArray(players)) {
        throw new Error('Players must be an array');
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(players));
      return true;
    } catch (error) {
      if (error.name === 'QuotaExceededError') {
        console.error('localStorage quota exceeded. Please clear some data.');
        alert('Storage limit reached. Please clear old data or use the reset button.');
      } else {
        console.error('Error saving players to localStorage:', error);
      }
      return false;
    }
  },

  clearAll() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  }
};
