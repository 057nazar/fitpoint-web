'use strict';

const schedule = {
  mon: [
    {time:'07:00',name:'Ranný mobility flow',kind:'Mobilita',level:'Všetky úrovne'},
    {time:'17:30',name:'Funkčný tréning',kind:'Funkčný tréning',level:'Začiatočníci'},
    {time:'19:00',name:'Full body circuit',kind:'Kondícia',level:'Pokročilí'}
  ],
  tue: [
    {time:'17:00',name:'Core & stability',kind:'Stred tela',level:'Všetky úrovne'},
    {time:'18:30',name:'Silový základ',kind:'Silový tréning',level:'Začiatočníci'}
  ],
  wed: [
    {time:'07:00',name:'Ranný mobility flow',kind:'Mobilita',level:'Všetky úrovne'},
    {time:'17:30',name:'Kondičný interval',kind:'Kondícia',level:'Stredne pokročilí'},
    {time:'19:00',name:'Funkčný tréning',kind:'Funkčný tréning',level:'Všetky úrovne'}
  ],
  thu: [
    {time:'17:00',name:'Core & stability',kind:'Stred tela',level:'Všetky úrovne'},
    {time:'18:30',name:'Silový kruhový tréning',kind:'Silový tréning',level:'Stredne pokročilí'}
  ],
  fri: [
    {time:'16:30',name:'Stretch & reset',kind:'Mobilita',level:'Všetky úrovne'},
    {time:'18:00',name:'Full body circuit',kind:'Kondícia',level:'Všetky úrovne'}
  ],
  sat: [
    {time:'09:00',name:'Víkendový funkčný tréning',kind:'Funkčný tréning',level:'Všetky úrovne'},
    {time:'10:30',name:'Kondičná výzva',kind:'Kondícia',level:'Stredne pokročilí'}
  ],
  sun: [
    {time:'09:30',name:'Mobility & relax',kind:'Mobilita',level:'Všetky úrovne'}
  ]
};
const dayNames = {mon:'Pondelok',tue:'Utorok',wed:'Streda',thu:'Štvrtok',fri:'Piatok',sat:'Sobota',sun:'Nedeľa'};

function renderSchedule(day) {
  const list = document.querySelector('#schedule-list');
  if (!list) return;
  const items = schedule[day] || [];
  list.innerHTML = items.map(item => `
    <div class="schedule-row">
      <div class="schedule-time">${item.time}</div>
      <div class="schedule-title"><strong>${item.name}</strong><span>${item.level}</span></div>
      <div class="schedule-label">${item.kind.toUpperCase()}</div>
      <a href="#kontakt" data-book="${item.name}">Vyžiadať miesto <span>↗</span></a>
    </div>`).join('');
  if (!items.length) {
    list.innerHTML = `<div class="schedule-row"><div class="schedule-time">—</div><div class="schedule-title"><strong>Individuálny tréning</strong><span>Naplánuj si čas s trénerom</span></div><div class="schedule-label">PODĽA DOHODY</div><a href="#kontakt">Kontaktovať <span>↗</span></a></div>`;
  }
  list.setAttribute('aria-label', `Rozvrh pre deň: ${dayNames[day]}`);
}

document.querySelectorAll('.day-tab').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.day-tab').forEach(tab => {
      tab.classList.toggle('is-active', tab === button);
      tab.setAttribute('aria-selected', String(tab === button));
    });
    renderSchedule(button.dataset.day);
  });
});
renderSchedule('mon');

// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Zavrieť navigáciu' : 'Otvoriť navigáciu');
  });
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));
}

// FAQ: keep native details behavior and update the plus symbol accessibly
// Membership calculator
let personalSessions = 0;
const sessionsCount = document.querySelector('#sessions-count');
const sessionsMinus = document.querySelector('#sessions-minus');
const sessionsPlus = document.querySelector('#sessions-plus');
const membershipType = document.querySelector('#membership-type');
const calcTotal = document.querySelector('#calc-total');
function updateCalculator() {
  const membership = Number(membershipType?.value || 0);
  const total = membership + personalSessions * 25;
  if (sessionsCount) sessionsCount.textContent = String(personalSessions);
  if (calcTotal) calcTotal.textContent = `${total.toFixed(2).replace('.', ',')} €`;
}
sessionsMinus?.addEventListener('click', () => { personalSessions = Math.max(0, personalSessions - 1); updateCalculator(); });
sessionsPlus?.addEventListener('click', () => { personalSessions = Math.min(20, personalSessions + 1); updateCalculator(); });
membershipType?.addEventListener('change', updateCalculator);
updateCalculator();

// Goal recommender
const goalContent = {
  strength: {title:'Silový tréning',text:'Začni základnými cvikmi a postupne si buduj techniku aj silu.'},
  fitness: {title:'Kondičný tréning',text:'Zaraď intervalový alebo kruhový tréning a prispôsob intenzitu svojej aktuálnej kondícii.'},
  mobility: {title:'Mobilita & regenerácia',text:'Vyskúšaj mobility flow a funkčné cvičenia, ktoré podporia rozsah a kontrolu pohybu.'},
  habit: {title:'Pravidelný tréning',text:'Začni dvoma kratšími tréningami týždenne a vyber si dni, ktoré vieš dlhodobo dodržať.'}
};
const goalSelect = document.querySelector('#goal-select');
const goalResult = document.querySelector('#goal-result');
function updateGoal() {
  if (!goalSelect || !goalResult) return;
  const recommendation = goalContent[goalSelect.value];
  goalResult.querySelector('h3').textContent = recommendation.title;
  goalResult.querySelector('p').textContent = recommendation.text;
}
goalSelect?.addEventListener('change', updateGoal);

// Contact form prepares an email; it does not pretend to submit to a server.
const contactForm = document.querySelector('#contact-form');
const requiredFieldMessages = {
  'contact-name': 'Vyplňte, prosím, svoje meno.',
  'contact-email': 'Vyplňte, prosím, svoju e-mailovú adresu.',
  'contact-message': 'Napíšte, prosím, svoju správu.'
};
contactForm?.querySelectorAll('[required]').forEach(field => {
  const updateValidityMessage = () => {
    field.setCustomValidity('');
    if (field.validity.valueMissing) {
      field.setCustomValidity(requiredFieldMessages[field.id] || 'Vyplňte, prosím, toto pole.');
    } else if (field.type === 'email' && field.validity.typeMismatch) {
      field.setCustomValidity('Zadajte platnú e-mailovú adresu. Adresa musí obsahovať znak @.');
    }
  };
  field.addEventListener('input', updateValidityMessage);
  field.addEventListener('change', updateValidityMessage);
  updateValidityMessage();
});
contactForm?.addEventListener('submit', event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const formData = new FormData(contactForm);
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const interest = String(formData.get('interest') || '').trim();
  const message = String(formData.get('message') || '').trim();
  const subject = encodeURIComponent(`FitPoint — ${interest}`);
  const body = encodeURIComponent(`Meno: ${name}\nE-mail: ${email}\nZáujem: ${interest}\n\nSpráva:\n${message}`);
  const status = document.querySelector('#form-status');
  if (status) status.textContent = 'Otváram e-mailový program. Skontroluj adresáta a správu pred odoslaním.';
  window.location.href = `mailto:fitpoint@example.com?subject=${subject}&body=${body}`;
});

// Prefill contact interest from a schedule item link.
document.addEventListener('click', event => {
  const link = event.target.closest('[data-book]');
  if (!link) return;
  const message = document.querySelector('#contact-message');
  const interest = document.querySelector('#contact-interest');
  if (message) message.value = `Mám záujem o lekciu: ${link.dataset.book}. Prosím, informujte ma o dostupnosti.`;
  if (interest) interest.value = 'Skupinové cvičenie';
});

document.querySelector('#year').textContent = String(new Date().getFullYear());
