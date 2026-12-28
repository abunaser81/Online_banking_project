class BankAdminView extends HTMLElement {
  connectedCallback() {
    const template = document.createElement('template');
    template.innerHTML = `<main id="admin" class="view"><section><div class="wrap"><h2>Demo Admin Panel</h2><p class="muted">Project-owner view of demo accounts only. Not a real bank.</p><div class="msg" id="adminMsg"></div><div class="stats" id="adminStats"></div><div class="card" style="margin-top:22px;overflow:auto"><h3>All demo accounts</h3><div id="adminUsers"></div></div><div class="card" style="margin-top:22px;overflow:auto"><h3>Recent demo transactions</h3><div id="adminTx"></div></div></div></section></main>`;
    this.replaceWith(template.content);
  }
}

customElements.define('bank-admin-view', BankAdminView);
