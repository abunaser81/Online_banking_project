class SiteHeader extends HTMLElement {
  connectedCallback() {
    const activePage = this.getAttribute('active-page');
    const brand = this.getAttribute('brand');
    const loginHref = this.getAttribute('login-href');
    const showExtendedLinks = this.hasAttribute('show-extended-links');
    const navItem = (page, href, label) => {
      const active = activePage === page;
      return `<li class="nav-item${active ? ' active' : ''}">
                <a class="nav-link" href="${href}">${label}${active ? ' <span class="sr-only">(current)</span>' : ''}</a>
              </li>`;
    };
    const additionalLinks = showExtendedLinks
      ? `${navItem('why', 'why.html', 'Why Us')}
              ${navItem('team', 'team.html', 'Team')}`
      : `<!-- <li class="nav-item">
                <a class="nav-link" href="why.html">Why Us</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="team.html">Team</a>
              </li> -->`;
    const template = document.createElement('template');

    template.innerHTML = `
    <header class="header_section">
      <div class="container-fluid">
        <nav class="navbar navbar-expand-lg custom_nav-container ">
          <a class="navbar-brand" href="index.html">
            <span>
              ${brand}
            </span>
          </a>

          <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span class=""> </span>
          </button>

          <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul class="navbar-nav  ">
              ${navItem('home', 'index.html', 'Home ')}
              ${navItem('about', 'about.html', ' About')}
              ${navItem('service', 'service.html', 'Services')}
              ${additionalLinks}
              <li class="nav-item">
                <a class="nav-link" href="${loginHref}"> <i class="fa fa-user" aria-hidden="true"></i> Login</a>
              </li>
              <form class="form-inline">
                <button class="btn  my-2 my-sm-0 nav_search-btn" type="submit">
                  <i class="fa fa-search" aria-hidden="true"></i>
                </button>
              </form>
            </ul>
          </div>
        </nav>
      </div>
    </header>`;
    this.replaceWith(template.content);
  }
}

customElements.define('site-header', SiteHeader);
