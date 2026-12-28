class LegacyFooter extends HTMLElement {
  connectedCallback() {
    const page = this.getAttribute('page');
    const showCopyright = page === 'why' || page === 'team';
    const footerContent = showCopyright
      ? `<div class="container">
      <p>
        &copy; <span id="displayYear"></span> All Rights Reserved By
        <a href="https://html.design/">Free Html Templates</a>
      </p>
    </div>`
      : `<!-- <div class="container">
      <p>
        &copy; <span id="displayYear"></span> All Rights Reserved By
        <a href="https://html.design/">Free Html Templates</a>
      </p>
    </div> -->`;
    const template = document.createElement('template');

    template.innerHTML = `
  <section class="footer_section">
    ${footerContent}
  </section>`;
    this.replaceWith(template.content);
  }
}

customElements.define('legacy-footer', LegacyFooter);
