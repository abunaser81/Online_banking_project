class BankHomeView extends HTMLElement {
  connectedCallback() {
    const template = document.createElement('template');
    template.innerHTML = `<main id="home" class="view">
<div class="hero"><div class="hero-grid"><div><div class="eyebrow">Student Project • Educational Demo Only</div><h1>Naser Bank Demo:<br>a student banking project.</h1><p class="lead">This is a classroom-style demo built by Abu Bin Naser to learn full-stack web development. Create a pretend demo account with fake details, try a sample balance, and explore demo deposits — including simulated bKash and Nagad deposits. No real money, no real bank.</p><p class="muted">✓ Educational demo &nbsp; ✓ Use fake details only &nbsp; ✓ Sample credits, not real money</p></div><div class="card bank-card"><div style="display:flex;justify-content:space-between"><b>Naser Bank Demo</b><span>DEMO CARD</span></div><div class="num">•••• •••• •••• DEMO</div><div style="display:flex;justify-content:space-between"><span>DEMO USER<br><b>STUDENT PROJECT</b></span><span>SAMPLE BALANCE<br><b>1,000 demo credits</b></span></div></div></div></div>
<section><div class="wrap stats"><div class="card stat"><b>Demo</b>Not a real bank</div><div class="card stat"><b>1,000</b>Sample demo credits</div><div class="card stat"><b>bKash</b>Demo deposit simulation</div><div class="card stat"><b>Nagad</b>Demo deposit simulation</div></div></section>
<section id="features" style="padding-top:0"><div class="wrap"><h2>What this student project demonstrates</h2><p class="muted">A learning project showing frontend, backend API and database working together. All balances are pretend demo credits stored for demonstration.</p><div class="grid">
<div class="card"><div class="icon">🎓</div><h3>Demo account creation</h3><p class="muted">Register with fake/test details to see how account creation and login flows are built.</p></div>
<div class="card"><div class="icon">🧪</div><h3>Sample transactions</h3><p class="muted">Try pretend deposits, withdrawals and transfers between demo accounts, with a transaction history.</p></div>
<div class="card"><div class="icon">🛠️</div><h3>Demo admin panel</h3><p class="muted">An admin view for the project owner to monitor demo accounts and freeze test accounts.</p></div>
</div></div></section>
<section id="payments" style="padding-top:0"><div class="wrap"><h2>Mobile banking demo: bKash &amp; Nagad</h2><p class="muted">Simulated deposit options for learning purposes. This project is not affiliated with bKash or Nagad, does not connect to their systems, and cannot receive or send real money.</p><div class="pay-grid">
<div class="pay-card bkash"><span class="pay-logo">bKash</span><span class="pay-tag">DEMO ONLY</span><h3>Deposit via bKash (demo simulation)</h3><ol><li>Create a demo account and log in.</li><li>On the dashboard, choose <b>bKash (demo)</b> as the deposit method.</li><li>Enter a fake/test mobile number and any amount of demo credits.</li><li>Confirm — your pretend balance updates instantly. No PIN, no OTP, no real bKash transaction.</li></ol><a class="btn light" href="/register">Try bKash demo deposit →</a></div>
<div class="pay-card nagad"><span class="pay-logo">Nagad</span><span class="pay-tag">DEMO ONLY</span><h3>Deposit via Nagad (demo simulation)</h3><ol><li>Create a demo account and log in.</li><li>On the dashboard, choose <b>Nagad (demo)</b> as the deposit method.</li><li>Enter a fake/test mobile number and any amount of demo credits.</li><li>Confirm — your pretend balance updates instantly. No PIN, no OTP, no real Nagad transaction.</li></ol><a class="btn light" href="/register">Try Nagad demo deposit →</a></div>
</div><div class="pay-note">⚠️ Safety: This is a student demo, not bKash, not Nagad and not a bank. Never enter your real bKash/Nagad PIN, OTP, password or real account details here. Use fake/test numbers only — deposits here add pretend demo credits and have no real-world value.</div></div></section>
</main>`;
    this.replaceWith(template.content);
  }
}

customElements.define('bank-home-view', BankHomeView);
