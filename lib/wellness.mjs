import { RequestError, empty } from './store.mjs';
import { addStarterEntries } from './starter.mjs';

const categories = ['hair', 'beard', 'nutrition', 'other'];
const duration = ['brief', 'hours', 'day', 'unknown'];

function reject() { throw new RequestError(400, 'invalid_entry'); }
function text(value, max, min = 0) {
  if (typeof value !== 'string') reject();
  const result = value.trim();
  if (result.length < min || result.length > max) reject();
  return result;
}
function integer(value, min, max) {
  if (!Number.isInteger(value) || value < min || value > max) reject();
  return value;
}
function member(value, values) {
  if (!values.includes(value)) reject();
  return value;
}
function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) reject();
  const date = new Date(value + 'T00:00:00Z');
  if (Number.isNaN(+date) || date.toISOString().slice(0, 10) !== value) reject();
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  if (value < '1900-01-01' || value > tomorrow) reject();
  return value;
}
function uuid(value) {
  if (typeof value !== 'string' || !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(value)) reject();
  return value;
}

export function applyAction(previous, input) {
  const data = previous ?? empty();
  switch (input.action) {
    case 'starter':
      return addStarterEntries(data, validDate(input.date), member(input.language, ['en','mr']));
    case 'goal':
      return { ...data, goal: {
        focus: member(input.focus, categories),
        text: text(input.text, 100, 2),
        weeklyTarget: input.weeklyTarget === undefined ? data.goal?.weeklyTarget ?? 4 : integer(input.weeklyTarget, 1, 7),
      } };
    case 'checkin': {
      const date = validDate(input.date);
      const entry = { date, energy: integer(input.energy, 1, 5), sleep: input.sleep === null ? null : integer(input.sleep, 0, 24), note: text(input.note, 500) };
      const entries = data.entries.filter(item => item.date !== date);
      if (entries.length >= 500) throw new RequestError(409, 'limit');
      return { ...data, entries: [...entries, entry].sort((a, b) => b.date.localeCompare(a.date)) };
    }
    case 'delete_checkin':
      return { ...data, entries: data.entries.filter(item => item.date !== validDate(input.date)) };
    case 'product': {
      const id = uuid(input.id);
      const current = data.products.findIndex(item => item.id === id);
      const before = data.products[current];
      const product = { id, category: member(input.category, categories), name: text(input.name, 80, 2), started: validDate(input.started), experience: text(input.experience, 500), duration: member(input.duration, duration),
        goal: input.goal === undefined ? before?.goal ?? '' : text(input.goal, 120),
        status: input.status === undefined ? before?.status ?? 'tracking' : member(input.status, ['tracking','changed','unchanged']),
        ...(before?.image && input.name.trim() === before.name ? { image:before.image } : {}),
      };
      if (current === -1 && data.products.length >= 50) throw new RequestError(409, 'limit');
      const products = [...data.products];
      if (current === -1) products.unshift(product);
      else products[current] = product;
      return { ...data, products };
    }
    case 'delete_product':
      return { ...data, products: data.products.filter(item => item.id !== uuid(input.id)) };
    case 'feedback': {
      if (input.consent !== true) reject();
      const id = uuid(input.id);
      if (data.feedback.some(item => item.id === id)) return data;
      if (data.feedback.length >= 20) throw new RequestError(409, 'limit');
      const feedback = { id, topic: member(input.topic, ['ease', 'features', 'accessibility', 'other']), message: text(input.message, 500, 3), consent: true, sentAt: new Date().toISOString() };
      return { ...data, feedback: [feedback, ...data.feedback] };
    }
    default: return reject();
  }
}

export function insightPayload(entries) {
  const recent = entries.slice(0, 7).reverse();
  const avg = list => list.length ? Math.round(list.reduce((a, b) => a + b, 0) / list.length * 10) / 10 : null;
  return {
    checkIns: recent.length,
    energyScoresInOrder: recent.map(entry => entry.energy),
    averageSleepHours: avg(recent.map(entry => entry.sleep).filter(value => value !== null)),
  };
}

