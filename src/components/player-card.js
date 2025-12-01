class PlayerCard extends HTMLElement {
  static get observedAttributes() {
    return ['player-id', 'player-name', 'score', 'position', 'total'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.eventListenersAttached = false;
  }

  connectedCallback() {
    this.render();
    if (!this.eventListenersAttached) {
      this.attachEventListeners();
      this.eventListenersAttached = true;
    }
  }

  attributeChangedCallback() {
    if (this.shadowRoot.innerHTML) {
      this.render();
    }
  }

  render() {
    const playerId = this.getAttribute('player-id');
    const playerName = this.getAttribute('player-name');
    const score = this.getAttribute('score') || '0';
    const position = this.getAttribute('position');
    const total = this.getAttribute('total');

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        sl-card {
          margin-bottom: 1rem;
        }

        sl-card::part(base) {
          position: relative;
          padding: 1.5rem;
        }

        .card-content {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .player-info {
          text-align: center;
          width: 100%;
        }

        .player-position {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--sl-color-neutral-500);
          margin-bottom: 0.25rem;
        }

        .player-name {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: var(--sl-color-neutral-900);
          word-break: break-word;
          overflow-wrap: break-word;
          hyphens: auto;
        }

        .player-score {
          font-size: clamp(3rem, 10vw, 5rem);
          font-weight: bold;
          color: var(--sl-color-primary-600);
          line-height: 1;
        }

        .controls {
          display: flex;
          justify-content: center;
          gap: 2rem;
          align-items: center;
        }

        sl-button::part(base) {
          min-width: 60px;
          min-height: 60px;
          font-size: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        sl-icon {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        sl-icon-button {
          position: absolute;
          top: 0.5rem;
          right: 0.5rem;
          font-size: 1.25rem;
        }

        sl-icon-button::part(base) {
          min-width: 44px;
          min-height: 44px;
        }
      </style>

      <sl-card>
        <sl-icon-button
          name="x-circle"
          label="Remove player"
          class="remove-btn"
        ></sl-icon-button>

        <div class="card-content">
          <div class="player-info">
            ${position && total ? `<div class="player-position">#${position}/${total}</div>` : ''}
            <div class="player-name">${playerName}</div>
            <div class="player-score">${score}</div>
          </div>

          <div class="controls">
            <sl-button
              variant="danger"
              size="large"
              circle
              class="subtract-btn"
            >
              <sl-icon name="dash" style="font-size: 2rem;"></sl-icon>
            </sl-button>

            <sl-button
              variant="success"
              size="large"
              circle
              class="add-btn"
            >
              <sl-icon name="plus" style="font-size: 2rem;"></sl-icon>
            </sl-button>
          </div>
        </div>
      </sl-card>
    `;
  }

  attachEventListeners() {
    const addBtn = this.shadowRoot.querySelector('.add-btn');
    const subtractBtn = this.shadowRoot.querySelector('.subtract-btn');
    const removeBtn = this.shadowRoot.querySelector('.remove-btn');

    if (addBtn) {
      addBtn.addEventListener('click', () => {
        this.openScoreDialog(true);
      });
    }

    if (subtractBtn) {
      subtractBtn.addEventListener('click', () => {
        this.openScoreDialog(false);
      });
    }

    if (removeBtn) {
      removeBtn.addEventListener('click', () => {
        this.dispatchEvent(new CustomEvent('player-remove', {
          detail: { playerId: this.getAttribute('player-id') },
          bubbles: true,
          composed: true
        }));
      });
    }
  }

  openScoreDialog(isAddition) {
    const dialog = document.createElement('score-input-dialog');
    dialog.setAttribute('player-id', this.getAttribute('player-id'));
    dialog.setAttribute('player-name', this.getAttribute('player-name'));
    dialog.setAttribute('is-addition', isAddition.toString());
    document.body.appendChild(dialog);

    setTimeout(() => {
      dialog.show();
    }, 0);
  }
}

customElements.define('player-card', PlayerCard);
