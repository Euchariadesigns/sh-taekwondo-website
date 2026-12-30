const PHONE = '2349061378965';
const SELF_DEFENCE_PHONE = '2348108673423'; // Coach Spec
const form = document.getElementById('form');
const preview = document.getElementById('preview');
const send = document.getElementById('send');

const FOR = {
  'Me': 'for myself',
  'My child': 'for my child',
  'My teenager': 'for my teenager',
  'My school': 'for my school',
  'My organisation': 'for my organisation',
};

function update() {
  const d = new FormData(form);
  const name = d.get('name').trim();
  const text = `Hello SH Taekwondo Academy.${name ? ` My name is ${name}.` : ''} I would like to enquire about ${d.get('what').toLowerCase()} training ${FOR[d.get('who')]}, ${d.get('how')}. Please let me know the next steps.`;
  preview.textContent = text;
  const phone = d.get('what') === 'Self-defence' ? SELF_DEFENCE_PHONE : PHONE;
  send.href = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
form.addEventListener('input', update);
form.addEventListener('submit', (e) => { e.preventDefault(); send.click(); });
update();

// Links elsewhere on the page pre-fill the form.
document.querySelectorAll('[data-who],[data-what],[data-how]').forEach((a) => {
  a.addEventListener('click', () => {
    for (const key of ['who', 'what', 'how']) {
      if (a.dataset[key]) form.elements[key].value = a.dataset[key];
    }
    update();
  });
});

// Belts pull across the screen as they are reached. The list is observed
// because each belt starts off-screen.
const list = document.querySelector('.belts ol');
const belts = [...list.children];
function pull() {
  const top = list.getBoundingClientRect().top;
  belts.forEach((b) => {
    if (top + b.offsetTop - list.offsetTop < innerHeight * 0.88) b.classList.add('in');
  });
}

// The motto band slides while scrolling.
const band = document.querySelector('.band');
const still = matchMedia('(prefers-reduced-motion: reduce)');
let queued = false;
function frame() {
  queued = false;
  pull();
  if (!still.matches && scrollY < innerHeight * 1.2) band.style.setProperty('--s', `${scrollY * 0.35}px`);
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(frame); } }, { passive: true });
addEventListener('resize', pull);
frame();

// Phone and tablet menu.
const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
}
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
});

// Copy the account number. If the browser refuses, select it so it can be copied by hand.
const account = document.getElementById('account');
const copied = document.getElementById('copied');
document.getElementById('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(account.textContent);
    copied.textContent = 'Account number copied.';
  } catch {
    getSelection().selectAllChildren(account);
    copied.textContent = 'Press and hold the selected number to copy it.';
  }
});
