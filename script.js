// Content is stored in data/site.json and edited through Pages CMS.
async function loadWebsiteContent() {
  try {
    const response = await fetch('data/site.json');
    if (!response.ok) throw new Error('Unable to load data/site.json');
    const c = await response.json();
    const text = (selector, value) => {
      const el = document.querySelector(selector);
      if (el && value) el.textContent = value;
    };
    const headline = (selector, value) => {
      const el = document.querySelector(selector);
      if (!el || !value) return;
      el.textContent = value;
    };
    text('.brand strong', c.school_name);
    text('.announcement', c.announcement);
    text('.brand small', c.tagline);
    text('#opening-hours', c.opening_hours);
    text('#google-rating', c.google_rating);
    text('#google-review-count', c.google_review_count);
    text('#review-one-author', c.review_one_author); text('#review-one-text', c.review_one_text);
    text('#review-two-author', c.review_two_author); text('#review-two-text', c.review_two_text);
    text('#review-three-author', c.review_three_author); text('#review-three-text', c.review_three_text);
    const mapLink = document.getElementById('address-link'); if (mapLink && c.google_maps_url) mapLink.href = c.google_maps_url;
    const reviewsLink = document.getElementById('google-reviews-link'); if (reviewsLink && c.google_maps_url) reviewsLink.href = c.google_maps_url;
    text('.announcement-tag', c.tagline);
    headline('.hero h1', c.hero_heading);
    text('.hero-lede', c.hero_description);
    headline('#why-us h2', c.why_heading);
    text('.section-intro p', c.why_description);
    text('.feature:nth-child(1) h3', c.feature_one_title);
    text('.feature:nth-child(1) p', c.feature_one_description);
    text('.feature:nth-child(2) h3', c.feature_two_title);
    text('.feature:nth-child(2) p', c.feature_two_description);
    text('.feature:nth-child(3) h3', c.feature_three_title);
    text('.feature:nth-child(3) p', c.feature_three_description);
    headline('.training-heading h2', c.training_heading);
    text('.training-heading p', c.training_description);
    headline('.facility-copy h2', c.facility_heading);
    text('.facility-copy > p', c.facility_description);
    headline('.contact-inner h2', c.contact_heading);
    text('.contact-inner > div:first-child > p', c.contact_description);
    const phone = (c.phone || '').trim();
    const wa = (c.whatsapp || c.phone || '').replace(/\D/g, '');
    const call = document.getElementById('call-link');
    const whatsapp = document.getElementById('whatsapp-link');
    if (phone) call.href = 'tel:' + phone;
    else call.addEventListener('click', e => { e.preventDefault(); alert('Please add the phone number in Pages CMS.'); });
    if (wa) whatsapp.href = 'https://wa.me/' + wa + '?text=' + encodeURIComponent('Hello Singh Driving School, I would like to enquire about driving lessons.');
    else whatsapp.addEventListener('click', e => { e.preventDefault(); alert('Please add the WhatsApp number in Pages CMS.'); });
    if (c.hero_image) {
      const img = document.querySelector('.photo-frame img');
      if (img) { img.src = c.hero_image; img.style.display = 'block'; }
    }
    if (c.address) {
      const panel = document.querySelector('.contact-panel');
      let p = document.getElementById('school-address');
      if (!p) { p = document.createElement('p'); p.id = 'school-address'; panel.insertBefore(p, panel.querySelector('.button')); }
      p.textContent = c.address;
    }
  } catch (err) { console.warn('Editable website content did not load; showing built-in page content.', err); }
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
