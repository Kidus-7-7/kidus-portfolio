const config = window.SITE_CONFIG || {};
const links = document.getElementById('contactLinks');
const entries = [
  ['Email', config.email, config.email ? `mailto:${config.email}` : ''],
  ['LinkedIn', config.linkedin, config.linkedin],
  ['GitHub', config.github, config.github],
  ['Phone / WhatsApp', config.phone, config.phone ? `https://wa.me/${config.phone.replace(/\D/g,'')}` : '']
].filter(item => item[1]);
if (entries.length) {
  links.innerHTML = entries.map(([label,value,url]) => `<a class="contact-link" href="${url}" ${url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}><span>${label}: ${value}</span><span>↗</span></a>`).join('');
} else {
  links.innerHTML = '<p class="contact-note">Contact links will appear here once configured.</p>';
}
document.getElementById('year').textContent = new Date().getFullYear();
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); menuToggle.setAttribute('aria-expanded', String(open)); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded','false'); }));
const observer = new IntersectionObserver(items => items.forEach(item => { if (item.isIntersecting) { item.target.classList.add('visible'); observer.unobserve(item.target); } }), {threshold:.08});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
const filters = document.querySelectorAll('.filter');
const search = document.getElementById('certSearch');
let activeFilter = 'all';
function filterCerts(){ const q = search.value.toLowerCase().trim(); document.querySelectorAll('.cert-item').forEach(item => { const statusOK = activeFilter === 'all' || item.dataset.status === activeFilter; const searchOK = item.dataset.search.includes(q) || item.textContent.toLowerCase().includes(q); item.classList.toggle('hidden', !(statusOK && searchOK)); }); }
filters.forEach(btn => btn.addEventListener('click', () => { filters.forEach(b => b.classList.remove('active')); btn.classList.add('active'); activeFilter = btn.dataset.filter; filterCerts(); }));
search.addEventListener('input', filterCerts);
window.addEventListener('scroll', () => { const max = document.documentElement.scrollHeight - window.innerHeight; document.getElementById('scrollProgress').style.width = `${max > 0 ? (window.scrollY/max)*100 : 0}%`; }, {passive:true});
