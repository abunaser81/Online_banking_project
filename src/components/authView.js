class BankAuthView extends HTMLElement {
  connectedCallback() {
    const template = document.createElement('template');
    template.innerHTML = `<main id="auth" class="view"><section><div class="card form-wrap"><h2 id="authTitle">Demo log in</h2><p class="muted" id="authSub"></p><p class="muted"><b>Demo only:</b> use a fake/test email and a password you do not use anywhere else. Never enter real banking credentials, PINs or OTPs.</p><div class="msg" id="authMsg"></div><form id="authForm">
<div class="field" id="nameField"><label>Demo display name</label><input id="name" autocomplete="off" placeholder="e.g. Test Student"></div>
<div class="field" id="phoneField"><label>Phone (optional, fake/test only)</label><input id="phone" autocomplete="off" placeholder="e.g. 01000000000"></div>
<div class="field"><label>Demo email address</label><input id="email" type="email" required autocomplete="off" placeholder="test@example.com"></div>
<div class="field"><label>Demo password</label><input id="password" type="password" required minlength="8" autocomplete="off" placeholder="At least 8 characters, not a real password"></div>
<button class="btn green" style="width:100%" id="authBtn">Demo log in</button></form><p class="muted" id="authSwitch" style="text-align:center"></p></div></section></main>`;
    this.replaceWith(template.content);
  }
}

customElements.define('bank-auth-view', BankAuthView);
