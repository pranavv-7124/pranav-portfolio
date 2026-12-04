document.documentElement.classList.add('js');
const $$ = (s) => [...document.querySelectorAll(s)];
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.1 });
$$('.reveal').forEach((el) => io.observe(el));

const press = (group, active) => group.forEach((b) => b.setAttribute('aria-pressed', b === active));
const abilities = $$('.ability');
const pick = (b) => {
  press(abilities, b);
  document.querySelector('.readout b').textContent = b.dataset.title;
  document.querySelector('.readout span').textContent = b.dataset.text;
};
abilities.forEach((b) => b.addEventListener('click', () => pick(b)));
addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || scrollY > innerHeight) return;
  const b = abilities.find((a) => a.querySelector('kbd').textContent === e.key.toUpperCase());
  if (b) pick(b);
});

const filters = $$('.filters button');
filters.forEach((f) => f.addEventListener('click', () => {
  press(filters, f);
  $$('.op').forEach((op) => {
    op.hidden = f.dataset.f !== 'all' && op.dataset.cat !== f.dataset.f;
    op.classList.add('in');
  });
}));

const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');
const setMenu = (open) => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.tagName === 'A') setMenu(false); });

const meter = document.querySelector('.meter');
const onScroll = () => {
  const total = document.documentElement.scrollHeight - innerHeight;
  meter.style.transform = `scaleX(${total > 0 ? scrollY / total : 0})`;
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const copy = document.querySelector('.copy');
copy.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(copy.dataset.mail); copy.textContent = 'Copied'; }
  catch { copy.textContent = copy.dataset.mail; }
});
