class SiteInfo extends HTMLElement {
  connectedCallback() {
    const page = this.getAttribute('page');
    const pageContent = {
      about: {
        phone: '+01832617081',
        email: 'abunaser50032@.com',
        message: '"The Online Banking System has made managing my finances effortless. I can transfer funds and pay bills in seconds!"',
        closeParagraph: false,
        showAdditionalLinks: false
      },
      service: {
        phone: '+01832617081',
        email: 'abunaser50032@gmail.com',
        message: '"The Online Banking System has made managing my finances effortless. I can transfer funds and pay bills in seconds!"',
        closeParagraph: true,
        showAdditionalLinks: false
      },
      why: {
        phone: '+01 1234567890',
        email: 'demo@gmail.com',
        message: 'necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful',
        closeParagraph: true,
        showAdditionalLinks: true
      },
      team: {
        phone: '+01 1234567890',
        email: 'demo@gmail.com',
        message: 'necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful',
        closeParagraph: true,
        showAdditionalLinks: true
      }
    }[page];

    if (!pageContent) {
      throw new Error(`Unsupported legacy info page: ${page}`);
    }

    const additionalLinks = pageContent.showAdditionalLinks
      ? `<a class="" href="why.html">
                Why Us
              </a>
              <a class="" href="team.html">
                Team
              </a>`
      : `<!-- <a class="" href="why.html">
                Why Us
              </a>
              <a class="" href="team.html">
                Team
              </a> -->`;
    const infoParagraphClose = pageContent.closeParagraph ? '\n            </p>' : '';
    const template = document.createElement('template');

    template.innerHTML = `
    <section class="info_section layout_padding2">
    <div class="container">
      <div class="row">
        <div class="col-md-6 col-lg-3 info_col">
          <div class="info_contact">
            <h4>
              Address
            </h4>
            <div class="contact_link_box">
              <a href="">
                <i class="fa fa-map-marker" aria-hidden="true"></i>
                <span>
                  Location
                </span>
              </a>
              <a href="">
                <i class="fa fa-phone" aria-hidden="true"></i>
                <span>
                  Call ${pageContent.phone}
                </span>
              </a>
              <a href="">
                <i class="fa fa-envelope" aria-hidden="true"></i>
                <span>
                  ${pageContent.email}
                </span>
              </a>
            </div>
          </div>
          <div class="info_social">
            <a href="">
              <i class="fa fa-facebook" aria-hidden="true"></i>
            </a>
            <a href="">
              <i class="fa fa-twitter" aria-hidden="true"></i>
            </a>
            <a href="">
              <i class="fa fa-linkedin" aria-hidden="true"></i>
            </a>
            <a href="">
              <i class="fa fa-instagram" aria-hidden="true"></i>
            </a>
          </div>
        </div>
        <div class="col-md-6 col-lg-3 info_col">
          <div class="info_detail">
            <h4>
              Info
            </h4>
            <p>
              ${pageContent.message}${infoParagraphClose}
          </div>
        </div>
        <div class="col-md-6 col-lg-2 mx-auto info_col">
          <div class="info_link_box">
            <h4>
              Links
            </h4>
            <div class="info_links">
              <a class="active" href="index.html">
                Home
              </a>
              <a class="" href="about.html">
                About
              </a>
              <a class="" href="service.html">
                Services
              </a>
              ${additionalLinks}
            </div>
          </div>
        </div>
        <div class="col-md-6 col-lg-3 info_col ">
          <h4>
            Subscribe
          </h4>
          <form action="#">
            <input type="text" placeholder="Enter email" />
            <button type="submit">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>`;
    this.replaceWith(template.content);
  }
}

customElements.define('site-info', SiteInfo);
