import { storage } from './storage.js';

function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

export const playerManager = {
  addPlayer(name) {
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      throw new Error('Player name must be a non-empty string');
    }

    const players = storage.loadPlayers();
    const newPlayer = {
      id: generateUUID(),
      name: name.trim(),
      score: 0,
      createdAt: Date.now()
    };

    players.push(newPlayer);
    storage.savePlayers(players);

    window.dispatchEvent(new CustomEvent('player-added', {
      detail: newPlayer
    }));

    return newPlayer;
  },

  removePlayer(id) {
    if (!id || typeof id !== 'string') {
      throw new Error('Player ID must be a non-empty string');
    }

    const players = storage.loadPlayers();
    const index = players.findIndex(p => p.id === id);

    if (index === -1) {
      throw new Error('Player not found');
    }

    const removedPlayer = players[index];
    players.splice(index, 1);
    storage.savePlayers(players);

    window.dispatchEvent(new CustomEvent('player-removed', {
      detail: { id, player: removedPlayer }
    }));

    return removedPlayer;
  },

  updateScore(id, delta) {
    if (!id || typeof id !== 'string') {
      throw new Error('Player ID must be a non-empty string');
    }

    if (typeof delta !== 'number' || isNaN(delta)) {
      throw new Error('Delta must be a valid number');
    }

    const players = storage.loadPlayers();
    const player = players.find(p => p.id === id);

    if (!player) {
      throw new Error('Player not found');
    }

    player.score += delta;
    storage.savePlayers(players);

    window.dispatchEvent(new CustomEvent('score-updated', {
      detail: { id, player, delta }
    }));

    return player;
  },

  getAllPlayers() {
    const players = storage.loadPlayers();
    return players.sort((a, b) => a.createdAt - b.createdAt);
  },

  resetAllScores() {
    const players = storage.loadPlayers();
    players.forEach(player => {
      player.score = 0;
    });
    storage.savePlayers(players);

    window.dispatchEvent(new CustomEvent('scores-reset'));

    return players;
  },

  clearAllPlayers() {
    storage.clearAll();
    window.dispatchEvent(new CustomEvent('players-cleared'));
  }
};
