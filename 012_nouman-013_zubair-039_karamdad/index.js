/* AgriAI shared navigation, footer and custom image lazy loading. */
(() => {
  const currentPath = window.location.pathname;
  const isSubPage = currentPath.includes('/pages/html/');
  const basePath = isSubPage ? '../../' : './';

  const navigationLinks = [
    { label: 'Home', href: `${basePath}index.html` },
    {
      label: 'Crop Assistant',
      href: `${basePath}pages/html/cropassistance.html`
    },
    { label: 'Contact Us', href: `${basePath}pages/html/contact.html` },
    { label: 'Zubair Form', href: `${basePath}formValidation/013_Zubair.html` },
    { label: 'Nouman Form', href: `${basePath}formValidation/012_Nouman.html` },
    { label: 'Karamdad Form', href: `${basePath}formValidation/039_Karamdad.html` }
  ];

 function createHeader() {
    const header = document.createElement('header');
    header.className = 'site-header';

    const navWrapper = document.createElement('div');
    navWrapper.className = 'nav-wrap';

   const brand = document.createElement('a');
    brand.className = 'brand';
    brand.href = `${basePath}index.html`;

   const logo = document.createElement('img');
    logo.src = `${basePath}assets/images/logo.webp`;
    logo.alt = 'AgriAI logo';

    const brandName = document.createElement('span');
    brandName.textContent = 'AgriAI Crop Assistant';
    brand.append(logo, brandName);

    const menuButton = document.createElement('button');
    menuButton.className = 'menu-toggle';
    menuButton.type = 'button';
    menuButton.setAttribute('aria-label', 'Toggle navigation');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';

    const nav = document.createElement('nav');
    nav.setAttribute('aria-label', 'Main navigation');

    const navList = document.createElement('ul');
    navList.className = 'nav-links';

    navigationLinks.forEach((item) => {
      const listItem = document.createElement('li');
      const link = document.createElement('a');
      link.href = item.href;
      link.textContent = item.label;
      listItem.appendChild(link);
      navList.appendChild(listItem);
    });

    nav.appendChild(navList);

    const accountLinks = document.createElement('div');
    accountLinks.className = 'auth-links';

    [
      { label: 'Login', file: 'login.html' },
      { label: 'Register', file: 'register.html' }
    ].forEach((item) => {
      const link = document.createElement('a');
      link.href = `${basePath}pages/html/${item.file}`;
      link.textContent = item.label;
      accountLinks.appendChild(link);
    });

    navWrapper.append(brand, menuButton, nav, accountLinks);
    header.appendChild(navWrapper);

    menuButton.addEventListener('click', () => {
      navList.classList.toggle('open');
      const isOpen = navList.classList.contains('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.textContent = isOpen ? '✕' : '☰';
    });

    return header;
  }

  function createFooter() {
    const footer = document.createElement('footer');
    footer.className = 'site-footer';

    const text = document.createElement('p');
    text.textContent =
      '© 2026 AgriAI Crop Assistant. Helping farmers grow healthier crops.';

    footer.appendChild(text);
    return footer;
  }

  const headerMount = document.querySelector('[data-site-header]');
  const footerMount = document.querySelector('[data-site-footer]');

  if (headerMount) {
    headerMount.appendChild(createHeader());
  } else {
    document.body.prepend(createHeader());
  }

  if (footerMount) {
    footerMount.appendChild(createFooter());
  } else {
    document.body.appendChild(createFooter());
  }

  // Load images when they enter or approach the visible browser window.
  function loadVisibleImages() {
    const lazyImages = document.querySelectorAll('img[data-src]');

    lazyImages.forEach((image) => {
      const imagePosition = image.getBoundingClientRect();
      const isNearViewport =
        imagePosition.top < window.innerHeight + 120 &&
        imagePosition.bottom > -120;

      if (isNearViewport) {
        image.src = image.dataset.src;
        image.removeAttribute('data-src');
      }
    });
  }

  window.addEventListener('scroll', loadVisibleImages, { passive: true });
  window.addEventListener('resize', loadVisibleImages);
  window.addEventListener('load', loadVisibleImages);
  loadVisibleImages();
})();
