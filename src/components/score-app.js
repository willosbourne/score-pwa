import { playerManager } from '../services/player-manager.js';

class ScoreApp extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.players = [];
    this.eventListenersAttached = false;
  }

  connectedCallback() {
    this.loadPlayers();
    this.render();
    if (!this.eventListenersAttached) {
      this.attachEventListeners();
      this.setupStorageListener();
      this.eventListenersAttached = true;
    }
  }

  loadPlayers() {
    this.players = playerManager.getAllPlayers();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          max-width: 600px;
          margin: 0 auto;
          padding: 1rem;
          min-height: 100vh;
        }

        header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 0;
          margin-bottom: 1rem;
        }

        h1 {
          margin: 0;
          font-size: 2rem;
          color: var(--sl-color-neutral-900);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .menu-button::part(base) {
          min-width: 44px;
          min-height: 44px;
        }

        .players-container {
          margin-top: 1.5rem;
        }

        player-card {
          max-width: 500px;
          margin-left: auto;
          margin-right: auto;
        }

        .empty-state {
          text-align: center;
          padding: 3rem 1rem;
          color: var(--sl-color-neutral-600);
        }

        .empty-state sl-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
          opacity: 0.5;
        }

        .empty-state p {
          font-size: 1.125rem;
          margin: 0;
        }
      </style>

      <header>
        <h1>
          <sl-icon name="trophy"></sl-icon>
          Score Keeper
        </h1>
        <sl-dropdown>
          <sl-icon-button slot="trigger" name="three-dots-vertical" label="Menu" class="menu-button"></sl-icon-button>
          <sl-menu>
            <sl-menu-item class="reset-scores">
              <sl-icon slot="prefix" name="arrow-counterclockwise"></sl-icon>
              Reset All Scores
            </sl-menu-item>
            <sl-menu-item class="clear-all" style="color: var(--sl-color-danger-600);">
              <sl-icon slot="prefix" name="trash"></sl-icon>
              Clear All Players
            </sl-menu-item>
          </sl-menu>
        </sl-dropdown>
      </header>

      <add-player-form></add-player-form>

      <div class="players-container">
        ${this.renderPlayers()}
      </div>
    `;

    this.attachMenuEventListeners();
  }

  renderPlayers() {
    if (this.players.length === 0) {
      return `
        <div class="empty-state">
          <sl-icon name="person-plus"></sl-icon>
          <p>Add your first player to get started!</p>
        </div>
      `;
    }

    const total = this.players.length;

    // Sort players by score (highest first) and assign positions
    const sortedPlayers = [...this.players].sort((a, b) => b.score - a.score);

    return sortedPlayers.map((player, index) => `
      <player-card
        player-id="${player.id}"
        player-name="${player.name}"
        score="${player.score}"
        position="${index + 1}"
        total="${total}"
      ></player-card>
    `).join('');
  }

  attachEventListeners() {
    // Listen for player-added on this element (bubbles from add-player-form)
    this.addEventListener('player-added', (e) => {
      try {
        playerManager.addPlayer(e.detail.name);
        this.loadPlayers();
        this.render();
      } catch (error) {
        console.error('Error adding player:', error);
        alert('Failed to add player: ' + error.message);
      }
    });

    // Listen for player-remove on this element (bubbles from player-card)
    this.addEventListener('player-remove', (e) => {
      try {
        playerManager.removePlayer(e.detail.playerId);
        this.loadPlayers();
        this.render();
      } catch (error) {
        console.error('Error removing player:', error);
        alert('Failed to remove player: ' + error.message);
      }
    });

    // Listen for score-change on document (dialog is in body, not in score-app)
    document.addEventListener('score-change', (e) => {
      try {
        playerManager.updateScore(e.detail.playerId, e.detail.delta);
        this.loadPlayers();
        this.render();
      } catch (error) {
        console.error('Error updating score:', error);
        alert('Failed to update score: ' + error.message);
      }
    });
  }

  attachMenuEventListeners() {
    const resetScoresBtn = this.shadowRoot.querySelector('.reset-scores');
    if (resetScoresBtn) {
      resetScoresBtn.addEventListener('click', () => {
        if (confirm('Reset all scores to 0?')) {
          playerManager.resetAllScores();
          this.loadPlayers();
          this.render();
        }
      });
    }

    const clearAllBtn = this.shadowRoot.querySelector('.clear-all');
    if (clearAllBtn) {
      clearAllBtn.addEventListener('click', () => {
        if (confirm('Remove all players? This cannot be undone.')) {
          playerManager.clearAllPlayers();
          this.loadPlayers();
          this.render();
        }
      });
    }
  }

  setupStorageListener() {
    window.addEventListener('storage', (e) => {
      if (e.key === 'score-pwa-players') {
        this.loadPlayers();
        this.render();
      }
    });

    ['player-added', 'player-removed', 'score-updated', 'scores-reset', 'players-cleared'].forEach(eventName => {
      window.addEventListener(eventName, () => {
        this.loadPlayers();
        this.render();
      });
    });
  }
}

customElements.define('score-app', ScoreApp);
