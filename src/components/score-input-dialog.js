class ScoreInputDialog extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.playerId = this.getAttribute('player-id');
    this.playerName = this.getAttribute('player-name');
    this.isAddition = this.getAttribute('is-addition') === 'true';
    this.render();
    this.attachEventListeners();
  }

  render() {
    const action = this.isAddition ? 'Add to' : 'Subtract from';

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: contents;
        }

        sl-dialog::part(panel) {
          max-width: 400px;
        }

        .dialog-content {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          padding: 1rem 0;
        }

        sl-input::part(base) {
          font-size: 1.5rem;
          min-height: 60px;
        }

        sl-input::part(input) {
          text-align: center;
          font-size: 2rem;
          font-weight: bold;
        }

        .button-group {
          display: flex;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }

        sl-button {
          flex: 1;
        }

        sl-button::part(base) {
          min-height: 48px;
        }
      </style>

      <sl-dialog label="${action} ${this.playerName}">
        <div class="dialog-content">
          <sl-input
            type="number"
            inputmode="numeric"
            pattern="[0-9]*"
            placeholder="Enter amount"
            min="1"
            step="1"
            autofocus
          ></sl-input>

          <div class="button-group">
            <sl-button variant="neutral" class="cancel-btn">
              Cancel
            </sl-button>
            <sl-button variant="primary" class="submit-btn">
              ${this.isAddition ? 'Add' : 'Subtract'}
            </sl-button>
          </div>
        </div>
      </sl-dialog>
    `;
  }

  attachEventListeners() {
    const dialog = this.shadowRoot.querySelector('sl-dialog');
    const input = this.shadowRoot.querySelector('sl-input');
    const submitBtn = this.shadowRoot.querySelector('.submit-btn');
    const cancelBtn = this.shadowRoot.querySelector('.cancel-btn');

    submitBtn.addEventListener('click', () => {
      this.handleSubmit();
    });

    cancelBtn.addEventListener('click', () => {
      dialog.hide();
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.handleSubmit();
      }
    });

    dialog.addEventListener('sl-after-hide', () => {
      this.remove();
    });
  }

  handleSubmit() {
    const dialog = this.shadowRoot.querySelector('sl-dialog');
    const input = this.shadowRoot.querySelector('sl-input');
    const value = parseInt(input.value, 10);

    if (!isNaN(value) && value > 0) {
      const delta = this.isAddition ? value : -value;

      this.dispatchEvent(new CustomEvent('score-change', {
        detail: { playerId: this.playerId, delta },
        bubbles: true,
        composed: true
      }));

      dialog.hide();
    } else {
      input.focus();
    }
  }

  show() {
    const dialog = this.shadowRoot.querySelector('sl-dialog');
    dialog.show();

    setTimeout(() => {
      const input = this.shadowRoot.querySelector('sl-input');
      input.focus();
    }, 100);
  }
}

customElements.define('score-input-dialog', ScoreInputDialog);
