class BankDashboardView extends HTMLElement {
  connectedCallback() {
    const template = document.createElement('template');
    template.innerHTML = `<main id="dashboard" class="view"><section><div class="wrap"><h2 id="dashTitle">Demo dashboard</h2><p class="muted">Pretend demo credits only — this is not a real bank account and no real money moves. bKash/Nagad deposits below are simulations; never enter a real PIN or OTP.</p><div class="msg" id="dashMsg"></div><div class="grid">
<div class="card"><p class="muted">Sample demo balance</p><div class="balance" id="balance">0</div><p>Demo account: <b id="accNo"></b><br><span class="muted" id="accEmail"></span></p><button class="btn small" onclick="logout()">Log out</button></div>
<div class="card"><h3>Demo deposit / withdraw</h3><form id="dwForm"><div class="field"><label>Deposit method (demo simulation)</label><select id="dwMethod"><option value="Demo cash">Demo cash</option><option value="bKash (demo)">bKash (demo) — simulation, not real money</option><option value="Nagad (demo)">Nagad (demo) — simulation, not real money</option></select></div><div class="field" id="mobileField" style="display:none"><label>Fake/test mobile number (never your real PIN/OTP)</label><input id="dwMobile" autocomplete="off" placeholder="e.g. 01000000000 (fake/test only)"></div><div class="field"><label>Amount (demo credits)</label><input id="dwAmount" type="number" min="1" step="0.01" required></div><button class="btn green small" name="kind" value="deposit">Demo deposit</button> <button class="btn small" name="kind" value="withdraw">Demo withdraw</button><p class="muted" style="font-size:14px">bKash/Nagad here only label the pretend transaction in your demo history. No real payment is made.</p></form></div>
<div class="card"><h3>Demo transfer</h3><form id="transferForm"><div class="field"><label>Recipient demo account number</label><input id="toAccount" required placeholder="10XXXXXXXX"></div><div class="field"><label>Amount (demo credits)</label><input id="trAmount" type="number" min="1" step="0.01" required></div><button class="btn green" style="width:100%">Send demo transfer</button></form></div>
</div><div class="card" style="margin-top:22px"><h3>Recent demo transactions</h3><div id="txList"></div></div></div></section></main>`;
    this.replaceWith(template.content);
  }
}

customElements.define('bank-dashboard-view', BankDashboardView);
