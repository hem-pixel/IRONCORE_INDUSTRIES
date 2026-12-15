const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  mobileNav.hidden = isOpen;
});

mobileNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

const products = {
  'cnc-turning': ['CNC Turning Machine', '5.5 kW · 3,000 RPM', 'For accurate turning of shafts, pins and cylindrical components. Share your part dimensions and production needs with our team.', 'https://images.unsplash.com/photo-1666618090858-fbcee636bd3e?auto=format&fit=crop&w=1000&q=85', 'CNC lathe turning a precision shaft'],
  'hydraulic-press': ['Hydraulic Press Machine', '100 ton capacity', 'High-force pressing for forming, fitting and workshop production tasks. Discuss tooling, workpiece size and your application with our team.', 'https://images.pexels.com/photos/5962644/pexels-photo-5962644.jpeg?auto=compress&cs=tinysrgb&w=1000', 'Hydraulic press at work in an equipment setting'],
  'air-compressor': ['Industrial Air Compressor', '10 HP · 500 LPM', 'Compressed air supply for pneumatic tools and production equipment. Tell us about your air demand and operating environment.', 'https://images.pexels.com/photos/31257317/pexels-photo-31257317.jpeg?auto=compress&cs=tinysrgb&w=1000', 'Industrial air compressor tanks and pipework in a plant'],
  'cnc-milling': ['CNC Milling Machine', '4-axis · 8,000 RPM', 'Multi-axis machining for shaped parts, slots and detailed surfaces. Ask about your part geometry and intended production workflow.', 'https://images.unsplash.com/photo-1652888510609-ed2d2ad64d6b?auto=format&fit=crop&w=1000&q=85', 'CNC milling machine cutting a workpiece'],
  conveyor: ['Industrial Conveyor System', '20 meter length', 'A continuous route for moving materials between production stages. Share your layout, material and transfer points for a project discussion.', 'https://images.unsplash.com/photo-1701328778019-e95dedbf5346?auto=format&fit=crop&w=1000&q=85', 'Factory conveyor network moving cartons through production'],
  'power-pack': ['Hydraulic Power Pack', '15 HP · 250 bar', 'A hydraulic power source for machinery and plant systems. Discuss flow, duty cycle and connection requirements for your application.', 'https://cpimg.tistatic.com/12644259/b/4/Industrial-Hydraulic-Power-Unit..png', 'Blue industrial hydraulic power unit with motor, reservoir, valves and hoses'],
};

const productDialog = document.querySelector('#product-dialog');
document.querySelectorAll('[data-product]').forEach((button) => {
  button.addEventListener('click', () => {
    const [name, specification, description, image, alt] = products[button.dataset.product];
    document.querySelector('#dialog-title').textContent = name;
    document.querySelector('#dialog-spec').textContent = specification;
    document.querySelector('#dialog-copy').textContent = description;
    const dialogImage = document.querySelector('#dialog-image');
    dialogImage.src = image;
    dialogImage.alt = alt;
    productDialog.showModal();
  });
});
document.querySelector('.dialog-close').addEventListener('click', () => productDialog.close());
document.querySelector('#dialog-cta').addEventListener('click', () => productDialog.close());
productDialog.addEventListener('click', (event) => {
  if (event.target === productDialog) productDialog.close();
});

const productCards = [...document.querySelectorAll('.product-card')];
const filterTabs = [...document.querySelectorAll('[data-filter]')];
const productSearch = document.querySelector('#product-search');
let activeFilter = 'all';

function filterProducts() {
  const searchTerm = productSearch.value.trim().toLocaleLowerCase();
  let visible = 0;
  productCards.forEach((card) => {
    const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
    const matchesSearch = card.textContent.toLocaleLowerCase().includes(searchTerm);
    const shouldShow = matchesCategory && matchesSearch;
    card.hidden = !shouldShow;
    if (shouldShow) visible += 1;
  });
  document.querySelector('#visible-count').textContent = String(visible).padStart(2, '0');
  document.querySelector('#no-results').hidden = visible > 0;
}

filterTabs.forEach((button) => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filterTabs.forEach((tab) => {
      const selected = tab === button;
      tab.classList.toggle('is-selected', selected);
      tab.setAttribute('aria-pressed', String(selected));
    });
    filterProducts();
  });
});
productSearch.addEventListener('input', filterProducts);

const contactSection = document.querySelector('.contact');
if ('IntersectionObserver' in window) {
  contactSection.classList.add('motion-ready');
  const contactObserver = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      contactSection.classList.add('in-view');
      contactObserver.disconnect();
    }
  }, { threshold: 0.18 });
  contactObserver.observe(contactSection);
}

document.querySelector('#quote-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const values = new FormData(form);
  const subject = `IRONCORE quote enquiry — ${values.get('interest')}`;
  const body = [
    `Name: ${values.get('name')}`,
    `Work email: ${values.get('email')}`,
    `Equipment or service: ${values.get('interest')}`,
    `Project details: ${values.get('message') || 'Not provided'}`,
  ].join('\n');
  document.querySelector('#form-note').textContent = 'Your email app will open with the enquiry details ready to review.';
  window.location.href = `mailto:hello@ironcore.example?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

