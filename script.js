// EDIT WEBSITE WORDING IN content.json. No HTML/CSS/JavaScript knowledge is needed.
async function loadWebsiteContent() {
  try {
    const response = await fetch('./content.json');
    if (!response.ok) throw new Error('Could not load content.json');
    const c = await response.json();

    document.querySelectorAll('[data-content]').forEach((el) => {
      const key = el.dataset.content;
      if (Object.prototype.hasOwnProperty.call(c, key)) el.textContent = c[key];
    });

    if (c.page_title) document.title = c.page_title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && c.page_description) meta.content = c.page_description;

    const phone = String(c.phone || '').trim();
    const wa = String(c.whatsapp || c.phone || '').replace(/\D/g, '');
    const call = document.getElementById('call-link');
    const whatsapp = document.getElementById('whatsapp-link');
    if (call && phone) call.href = 'tel:' + phone.replace(/\s/g, '');
    if (whatsapp && wa) whatsapp.href = 'https://wa.me/' + wa + '?text=' + encodeURIComponent('Hello Singh Driving School, I would like to enquire about driving lessons.');

    if (c.hero_image) {
      const img = document.querySelector('.photo-frame img');
      if (img) { img.src = c.hero_image; if (c.hero_image_alt) img.alt = c.hero_image_alt; }
    }

    if (c.address) {
      const panel = document.querySelector('.contact-panel');
      let address = document.getElementById('school-address');
      if (!address && panel) {
        address = document.createElement('p');
        address.id = 'school-address';
        panel.insertBefore(address, panel.querySelector('.button'));
      }
      if (address) address.textContent = c.address;
    }
    if (c.opening_hours) {
      const panel = document.querySelector('.contact-panel');
      let hours = document.getElementById('school-hours');
      if (!hours && panel) {
        hours = document.createElement('p'); hours.id = 'school-hours';
        panel.insertBefore(hours, panel.querySelector('.button'));
      }
      if (hours) hours.textContent = c.opening_hours;
    }
    if (c.google_maps_url) {
      const address = document.getElementById('school-address');
      if (address) {
        const link = document.createElement('a');
        link.href = c.google_maps_url; link.target = '_blank'; link.rel = 'noopener';
        link.textContent = ' View on Google Maps'; address.appendChild(link);
      }
    }
  } catch (error) {
    console.error('Website content could not be loaded. Check content.json.', error);
  }
}

document.getElementById('year').textContent = new Date().getFullYear();
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false');
}));
loadWebsiteContent();
