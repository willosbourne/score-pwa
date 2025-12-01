class AddPlayerForm extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
    this.attachEventListeners();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        form {
          display: flex;
          gap: 0.5rem;
          padding: 1rem;
          background: var(--sl-color-neutral-50);
          border-radius: var(--sl-border-radius-medium);
        }

        sl-input {
          flex: 1;
        }

        sl-button::part(base) {
          min-height: 44px;
        }
      </style>

      <form>
        <sl-input
          name="playerName"
          placeholder="Enter player name"
          autocomplete="off"
          required
        ></sl-input>
        <sl-button type="submit" variant="primary">
          Add Player
        </sl-button>
      </form>
    `;
  }

  attachEventListeners() {
    const form = this.shadowRoot.querySelector('form');
    const input = this.shadowRoot.querySelector('sl-input');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = input.value.trim();

      if (name) {
        this.dispatchEvent(new CustomEvent('player-added', {
          detail: { name },
          bubbles: true,
          composed: true
        }));
        input.value = '';
        setTimeout(() => input.focus(), 0);
      }
    });
  }
}

customElements.define('add-player-form', AddPlayerForm);
