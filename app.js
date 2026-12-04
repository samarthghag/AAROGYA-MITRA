'use strict';

const copy = {
  skip: ['Skip to content', 'मुख्य मजकुराकडे जा'],
  nav: ['Main navigation', 'मुख्य मेनू'],
  today: ['Today', 'आज'],
  journal: ['Journal', 'दैनंदिनी'],
  products: ['Products', 'उत्पादने'],
  progress: ['Progress', 'प्रगती'],
  privacy: ['Privacy', 'गोपनीयता'],
  local: ['Saved in this browser', 'या ब्राउझरमध्ये जतन केले जाते'],
  tagline: ['Healthy habits, renewed confidence.', 'निरोगी सवयी, नवा आत्मविश्वास.'],
  intro: ['Set a wellness goal, check in with yourself, and see what changes over time.', 'आरोग्याचे ध्येय ठरवा, रोजची नोंद करा आणि कालांतराने झालेले बदल पाहा.'],
  checkIn: ['Check in today', 'आजची नोंद करा'],
  setGoal: ['Set a goal', 'ध्येय ठरवा'],
  editGoal: ['Edit goal', 'ध्येय बदला'],
  overview: ['Your overview', 'तुमचा आढावा'],
  seeProgress: ['See progress', 'प्रगती पाहा'],
  goal: ['Current goal', 'सध्याचे ध्येय'],
  noGoal: ['No goal yet', 'अजून ध्येय ठरवलेले नाही'],
  entries: ['Journal entries', 'दैनंदिनीतील नोंदी'],
  tracked: ['Tracked products', 'नोंदवलेली उत्पादने'],
  insights: ['AI insights', 'एआय आढावा'],
  insightStatus: ['Available once AI is configured.', 'एआयची जोडणी झाल्यावर उपलब्ध होईल.'],
  journalIntro: ['Record your energy and what you noticed today.', 'आजची ऊर्जेची पातळी आणि तुमची निरीक्षणे लिहा.'],
  date: ['Date', 'दिनांक'],
  energy: ['Energy level', 'ऊर्जेची पातळी'],
  chooseEnergy: ['Choose a level', 'पातळी निवडा'],
  energy1: ['1 · Very low', '१ · खूप कमी'],
  energy2: ['2 · Low', '२ · कमी'],
  energy3: ['3 · Steady', '३ · मध्यम'],
  energy4: ['4 · High', '४ · जास्त'],
  energy5: ['5 · Very high', '५ · खूप जास्त'],
  note: ['Observations (optional)', 'निरीक्षणे (ऐच्छिक)'],
  saveEntry: ['Save check-in', 'नोंद जतन करा'],
  history: ['Previous check-ins', 'मागील नोंदी'],
  noEntries: ['Your saved check-ins will appear here.', 'जतन केलेल्या नोंदी येथे दिसतील.'],
  edit: ['Edit', 'बदला'],
  remove: ['Remove', 'काढा'],
  productsIntro: ['Keep a record of the products you try and what you observe.', 'तुम्ही वापरलेली उत्पादने आणि त्याबद्दलची निरीक्षणे लिहा.'],
  productName: ['Product name', 'उत्पादनाचे नाव'],
  category: ['Category', 'प्रकार'],
  hair: ['Hair care', 'केसांची निगा'],
  beard: ['Beard care', 'दाढीची निगा'],
  nutrition: ['Nutrition', 'पोषण'],
  other: ['Other', 'इतर'],
  experience: ['Experience (optional)', 'अनुभव (ऐच्छिक)'],
  addProduct: ['Add product', 'उत्पादन जोडा'],
  blankProduct: ['Enter a product name.', 'उत्पादनाचे नाव लिहा.'],
  noProducts: ['Your saved products will appear here.', 'जतन केलेली उत्पादने येथे दिसतील.'],
  progressIntro: ['See the energy levels you recorded in your seven most recent check-ins.', 'तुमच्या शेवटच्या सात नोंदींमधील ऊर्जेची पातळी पाहा.'],
  energyTrend: ['Energy over time', 'कालांतराने ऊर्जेतील बदल'],
  noTrend: ['Save a check-in to see your energy chart.', 'ऊर्जेचा आलेख पाहण्यासाठी एक नोंद जतन करा.'],
  privacyIntro: ['Manage the wellness information you saved in this browser.', 'या ब्राउझरमध्ये जतन केलेली आरोग्यविषयक माहिती व्यवस्थापित करा.'],
  yourData: ['Your data', 'तुमची माहिती'],
  dataIntro: ['Your goal, check-ins and products are stored in this browser. You can download a copy or clear them here.', 'तुमचे ध्येय, नोंदी आणि उत्पादने या ब्राउझरमध्ये जतन होतात. त्यांची प्रत डाउनलोड करा किंवा ती माहिती येथून हटवा.'],
  download: ['Download my data', 'माझी माहिती डाउनलोड करा'],
  deleteAll: ['Delete saved data', 'जतन केलेली माहिती हटवा'],
  confirmDelete: ['Delete the goal, check-ins and products saved in this browser?', 'या ब्राउझरमध्ये जतन केलेले ध्येय, नोंदी आणि उत्पादने हटवायची का?'],
  deleted: ['Saved data deleted.', 'जतन केलेली माहिती हटवली.'],
  downloaded: ['Download started.', 'डाउनलोड सुरू झाले.'],
  goalPrompt: ['What would you like to work on?', 'तुम्हाला कशावर काम करायचे आहे?'],
  saveGoal: ['Save goal', 'ध्येय जतन करा'],
  cancel: ['Cancel', 'रद्द करा'],
  saved: ['Saved.', 'जतन झाले.'],
  removed: ['Removed.', 'काढले.'],
  storageError: ['This browser could not save your changes.', 'या ब्राउझरमध्ये बदल जतन करता आले नाहीत.'],
};

const $ = (selector) => document.querySelector(selector);
const key = 'aarogya-mitra-v1';
const empty = () => ({ goal: '', entries: [], products: [], language: 'en' });
function load() {
  try {
    return { ...empty(), ...JSON.parse(localStorage.getItem(key)) };
  } catch {
    return empty();
  }
}
let state = load();
let statusKey = '';
let editingDate = null;
const t = (label) => copy[label][state.language === 'mr' ? 1 : 0];
const number = (value) => new Intl.NumberFormat(state.language === 'mr' ? 'mr-IN' : 'en-IN').format(value);
const date = (value, options) => new Intl.DateTimeFormat(state.language === 'mr' ? 'mr-IN' : 'en-IN', options).format(value);
const asDate = (value) => new Date(value + 'T12:00:00');
const today = () => {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
};
const showStatus = (label) => {
  statusKey = label;
  $('#status').textContent = label ? t(label) : '';
};

function save(next, status) {
  try {
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
    showStatus('storageError');
    return false;
  }
  state = next;
  render();
  showStatus(status);
  return true;
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function record(title, details, controls) {
  const row = element('li', '', 'record');
  const content = element('div', '');
  content.append(element('h3', title), element('p', details));
  const actions = element('div', '', 'actions');
  for (const [label, action] of controls) {
    const button = element('button', t(label), 'button quiet');
    button.type = 'button';
    button.setAttribute('aria-label', t(label) + ' ' + title);
    button.addEventListener('click', action);
    actions.append(button);
  }
  row.append(content, actions);
  return row;
}

const journal = $('#journal-form');
const products = $('#product-form');
const goal = $('#goal-form');

function render() {
  document.documentElement.lang = state.language;
  for (const node of document.querySelectorAll('[data-copy]')) node.textContent = t(node.dataset.copy);
  $('nav').setAttribute('aria-label', t('nav'));
  $('#language').textContent = state.language === 'en' ? 'मराठी' : 'English';
  $('#language').lang = state.language === 'en' ? 'mr' : 'en';
  $('#today-date').dateTime = today();
  $('#today-date').textContent = date(new Date(), { weekday: 'long', day: 'numeric', month: 'long' });
  $('#goal-value').textContent = state.goal || t('noGoal');
  $('#edit-goal').textContent = t(state.goal ? 'editGoal' : 'setGoal');
  $('#entry-count').textContent = number(state.entries.length);
  $('#product-count').textContent = number(state.products.length);
  const entries = [...state.entries].sort((a, b) => b.date.localeCompare(a.date));
  $('#entry-list').replaceChildren(...(entries.length ? entries.map(entry => record(
    date(asDate(entry.date), { day: 'numeric', month: 'short', year: 'numeric' }) + ' · ' + t('energy' + entry.energy),
    entry.note,
    [
      ['edit', () => {
        editEntry(entry);
        journal.elements.energy.focus();
      }],
      ['remove', () => {
        if (save({ ...state, entries: state.entries.filter(item => item.date !== entry.date) }, 'removed')) {
          if (editingDate === entry.date) resetJournal();
          journal.elements.date.focus();
        }
      }],
    ],
  )) : [element('li', t('noEntries'), 'record')]));
  $('#product-list').replaceChildren(...(state.products.length ? state.products.map(product => record(
    product.name,
    [t(product.category), product.note].filter(Boolean).join('\n'),
    [['remove', () => {
      if (save({ ...state, products: state.products.filter(item => item.id !== product.id) }, 'removed')) products.elements.name.focus();
    }]],
  )) : [element('li', t('noProducts'), 'record')]));
  const recent = entries.slice(0, 7).reverse();
  $('#trend-empty').hidden = recent.length > 0;
  $('#trend-list').hidden = recent.length === 0;
  $('#trend-list').replaceChildren(...recent.map(entry => {
    const item = element('li', '');
    const bar = element('span', '', 'bar');
    bar.setAttribute('aria-hidden', 'true');
    bar.style.setProperty('--score', entry.energy);
    const score = element('strong', number(entry.energy));
    score.setAttribute('aria-label', t('energy' + entry.energy));
    const day = element('time', date(asDate(entry.date), { month: 'short', day: 'numeric' }));
    day.dateTime = entry.date;
    item.append(score, bar, day);
    return item;
  }));
  showStatus(statusKey);
}

function resetJournal() {
  editingDate = null;
  journal.reset();
  journal.elements.date.value = today();
  journal.elements.date.max = today();
  journal.elements.date.readOnly = false;
  $('#cancel-entry').hidden = true;
}

function editEntry(entry) {
  editingDate = entry.date;
  for (const field of ['date', 'energy', 'note']) journal.elements[field].value = entry[field];
  journal.elements.date.readOnly = true;
  $('#cancel-entry').hidden = false;
}

journal.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(journal);
  const entry = { date: fields.get('date'), energy: Number(fields.get('energy')), note: fields.get('note').trim() };
  const entries = state.entries.filter(item => item.date !== entry.date);
  if (save({ ...state, entries: [...entries, entry] }, 'saved')) resetJournal();
});
journal.elements.date.addEventListener('change', () => {
  const match = state.entries.find(entry => entry.date === journal.elements.date.value);
  if (match) editEntry(match);
});
$('#cancel-entry').addEventListener('click', () => {
  resetJournal();
  journal.elements.date.focus();
});

products.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(products);
  const name = fields.get('name').trim();
  if (!name) {
    showStatus('blankProduct');
    products.elements.name.focus();
    return;
  }
  const product = { id: crypto.randomUUID(), name, category: fields.get('category'), note: fields.get('note').trim() };
  if (save({ ...state, products: [...state.products, product] }, 'saved')) products.reset();
});

$('#edit-goal').addEventListener('click', () => {
  goal.elements.goal.value = state.goal;
  $('#goal-dialog').showModal();
});
$('#cancel-goal').addEventListener('click', () => $('#goal-dialog').close());
goal.addEventListener('submit', (event) => {
  event.preventDefault();
  if (save({ ...state, goal: goal.elements.goal.value.trim() }, 'saved')) $('#goal-dialog').close();
});
$('#language').addEventListener('click', () => {
  save({ ...state, language: state.language === 'en' ? 'mr' : 'en' }, '');
});
$('#export').addEventListener('click', () => {
  const contents = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(contents);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'aarogya-mitra-' + today() + '.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showStatus('downloaded');
});
$('#delete').addEventListener('click', () => {
  if (!window.confirm(t('confirmDelete'))) return;
  if (save({ ...empty(), language: state.language }, 'deleted')) {
    resetJournal();
    products.reset();
  }
});

const views = Array.from(document.querySelectorAll('.view'));
let activeView = '';
function route(focus) {
  const hash = location.hash.slice(1);
  const selected = views.find(view => view.id === hash);
  if (hash === 'main') return;
  const page = selected || views[0];
  for (const view of views) view.hidden = view !== page;
  for (const link of document.querySelectorAll('nav a')) {
    if (link.hash === '#' + page.id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (focus && page.id !== activeView) {
    showStatus('');
    const heading = page.querySelector('h1');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  activeView = page.id;
}
window.addEventListener('hashchange', () => route(true));
resetJournal();
render();
route(false);

