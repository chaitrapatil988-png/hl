(function () {
  'use strict';

  const page = document.body.dataset.page || 'home';

  const navItems = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'rooms', label: 'Rooms', href: 'rooms.html' },
    { id: 'about', label: 'About', href: 'about.html' },
    { id: 'offers', label: 'Offers', href: 'offers.html' },
    { id: 'amenities', label: 'Amenities', href: 'amenities.html' },
    { id: 'contact', label: 'Contact', href: 'contact.html' }
  ];

  const socialLinks = [
    {
      id: 'instagram',
      label: 'Instagram',
      href: '404.html',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>'
    },
    {
      id: 'facebook',
      label: 'Facebook',
      href: '404.html',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>'
    },
    {
      id: 'twitter',
      label: 'X (Twitter)',
      href: '404.html',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>'
    },
    {
      id: 'tripadvisor',
      label: 'TripAdvisor',
      href: '404.html',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.006 4.295c-2.67 0-5.338.784-7.645 2.353H0l1.963 2.135a5.997 5.997 0 004.04 10.43 5.976 5.976 0 003.003-1.758 11.944 11.944 0 005.999 0 5.976 5.976 0 003.003 1.758 5.997 5.997 0 004.04-10.43L24 6.648h-4.361a12.012 12.012 0 00-7.633-2.353zM6.003 14.43a2.997 2.997 0 01-2.998-2.998 2.997 2.997 0 012.998-2.998 2.997 2.997 0 012.998 2.998 2.997 2.997 0 01-2.998 2.998zm12.006 0a2.997 2.997 0 01-2.998-2.998 2.997 2.997 0 012.998-2.998 2.997 2.997 0 012.998 2.998 2.997 2.997 0 01-2.998 2.998z"/></svg>'
    },
    {
      id: 'youtube',
      label: 'YouTube',
      href: '404.html',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>'
    }
  ];

  function link(href) {
    return href;
  }

  function navLink(item) {
    const active = page === item.id ? ' class="active"' : '';
    return `<li><a href="${link(item.href)}"${active}>${item.label}</a></li>`;
  }

  function socialIconLink(item, className) {
    return `<a class="${className}" href="${item.href}" aria-label="${item.label}">${item.icon}</a>`;
  }

  const navHTML = `
<a class="skip-link" href="#main">Skip to content</a>
<div class="nav-wrap">
  <nav class="nav-pill" id="navPill" aria-label="Main navigation">
    <a class="nav-logo" href="${link('index.html')}">
      <img class="nav-logo-img" src="image (1) (2).webp" alt="Neon Palms logo" />
    </a>
    <ul class="nav-links">${navItems.map(navLink).join('')}</ul>
    <div class="nav-actions">
      <a class="btn btn-ghost" href="${link('login.html')}">Sign In</a>
      <a class="btn btn-gradient" href="${link('book.html')}">Book Now</a>
      <button class="nav-toggle" id="navToggle" aria-label="Open menu" aria-expanded="false">☰</button>
    </div>
  </nav>
</div>
<div class="mobile-menu" id="mobileMenu" aria-hidden="true">
  <div class="mobile-panel">
    <ul>
      ${navItems.map(item => `<li><a href="${link(item.href)}"${page === item.id ? ' class="active"' : ''}>${item.label}</a></li>`).join('')}
      <li><a href="${link('faq.html')}">FAQ</a></li>
    </ul>
    <a class="btn btn-ghost" href="${link('login.html')}" style="margin-top:12px;width:100%">Sign In</a>
    <a class="btn btn-gradient" href="${link('book.html')}">Book Now</a>
    <button class="btn btn-ghost" id="mobileClose" style="margin-top:12px;width:100%">Close</button>
  </div>
</div>`;

  const footerHTML = `
<footer class="site-footer">
  <div class="footer-top">
    <div class="footer-brand">
      <a class="nav-logo" href="${link('index.html')}">
        <img class="nav-logo-img" src="image (1) (2).webp" alt="Neon Palms logo" />
      </a>
      <p style="color:#00d4aa;">Kochi's boldest boutique escape. Retro vibes, coastal luxury, and unforgettable stays since 2019.</p>
      <div class="footer-social-row" aria-label="Social media">
        ${socialLinks.filter(item => ['facebook','youtube','instagram','twitter'].includes(item.id)).map(item => socialIconLink(item, 'footer-social-icon')).join('')}
      </div>
    </div>
    <div class="footer-col">
      <h4>Explore</h4>
      <ul>
        <li><a href="${link('rooms.html')}">Rooms &amp; Suites</a></li>
        <li><a href="${link('offers.html')}">Offers &amp; Packages</a></li>
        <li><a href="${link('amenities.html')}">Amenities</a></li>
        <li><a href="${link('about.html')}">Our Story</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Guest Services</h4>
      <ul>
        <li><a href="${link('book.html')}">Book a Room</a></li>
        <li><a href="${link('login.html')}">Sign In / Register</a></li>
        <li><a href="${link('faq.html')}">FAQ</a></li>
        <li><a href="${link('contact.html')}">Contact Us</a></li>
      </ul>
    </div>
    <div class="footer-col footer-contact-col">
      <h4>Contact</h4>
      <ul class="footer-contact-list">
        <li>
          <span class="footer-contact-icon" aria-hidden="true">📍</span>
          <a href="contact.html#map-section" style="color: rgba(255,255,255,0.65); text-decoration: none;"><span>42 Beach Road, Fort Kochi<br/>Ernakulam, Kerala 682001</span></a>
        </li>
        <li>
          <span class="footer-contact-icon" aria-hidden="true">📞</span>
          <a href="tel:+914842218800">+91 484 221 8800</a>
        </li>
        <li>
          <span class="footer-contact-icon" aria-hidden="true">✉️</span>
          <a href="mailto:hello@neonpalms.in">hello@neonpalms.in</a>
        </li>
        <li>
          <span class="footer-contact-icon" aria-hidden="true">🕐</span>
          <span>Reception open 24 / 7</span>
        </li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© 2026 Neon Palms Boutique Hotel. All rights reserved.</span>
    <div class="footer-legal">
      <a href="${link('contact.html')}">Privacy</a>
      <a href="${link('contact.html')}">Terms</a>
      <a href="${link('faq.html')}">FAQ</a>
    </div>
  </div>
</footer>
<a class="float-book" id="floatBook" href="${link('book.html')}">Book Now →</a>
<div class="toast" id="toast" role="status" aria-live="polite"></div>`;

  const navEl = document.getElementById('site-nav');
  const footerEl = document.getElementById('site-footer');
  if (navEl) navEl.innerHTML = navHTML;
  if (footerEl) footerEl.innerHTML = footerHTML;
})();
