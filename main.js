const PHONE = '2349061378965';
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
  const text = `Hello SH Taekwondo Academy.${name ? ` My name is ${name}.` : ''} I would like to enquire about ${d.get('what').toLowerCase()} training ${FOR[d.get('who')]} (${d.get('how')}). Please let me know the next steps.`;
  preview.textContent = text;
  send.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
}
form.addEventListener('input', update);
form.addEventListener('submit', (e) => { e.preventDefault(); send.click(); });
update();

// Links elsewhere on the page pre-fill the form.
document.querySelectorAll('[data-who],[data-what]').forEach((a) => {
  a.addEventListener('click', () => {
    for (const key of ['who', 'what']) {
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

// The hero lettering slides in opposite directions while scrolling.
const rows = document.querySelector('.rows');
const still = matchMedia('(prefers-reduced-motion: reduce)');
let queued = false;
function frame() {
  queued = false;
  pull();
  if (!still.matches && scrollY < innerHeight * 1.2) rows.style.setProperty('--s', `${scrollY * 0.35}px`);
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(frame); } }, { passive: true });
addEventListener('resize', pull);
frame();
