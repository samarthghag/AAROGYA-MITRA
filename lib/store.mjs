import { randomUUID } from 'node:crypto';
import { readFile, writeFile, rename, unlink } from 'node:fs/promises';
import { resolve } from 'node:path';
import { MongoClient } from 'mongodb';

export const empty = () => ({ goal: null, entries: [], products: [], feedback: [] });
export const storageMode = () => process.env.MONGODB_URI ? 'mongo' : process.env.VERCEL ? 'unavailable' : 'file';
export class RequestError extends Error {
  constructor(status, code) { super(code); this.status = status; }
}

let client;
function collection(name = 'wellness') {
  client ??= new MongoClient(process.env.MONGODB_URI, { maxPoolSize: 10, serverSelectionTimeoutMS: 5000 });
  return client.db(process.env.MONGODB_DB || 'aarogya_mitra').collection(name);
}

const file = () => resolve(process.cwd(), 'data.json');
const fileQueue = Symbol.for('aarogya-mitra:file-write-queue');

async function readDocument() {
  try {
    return JSON.parse(await readFile(file(), 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return {};
  }
}

function fromFile(id, update) {
  // Local file storage is designed for one running app process.
  const next = (globalThis[fileQueue] || Promise.resolve()).then(async () => {
    const all = await readDocument();
    const data = update(all[id] ?? null);
    if (data === null) delete all[id];
    else all[id] = data;
    const temporary = file() + '.' + randomUUID() + '.tmp';
    try {
      await writeFile(temporary, JSON.stringify(all, null, 2), { flag: 'wx', mode: 0o600 });
      await rename(temporary, file());
    } finally {
      await unlink(temporary).catch(() => {});
    }
    return data;
  });
  globalThis[fileQueue] = next.catch(() => {});
  return next;
}

export async function updateData(id, update) {
  const mode = storageMode();
  if (mode === 'file') return fromFile(id, update);
  if (mode !== 'mongo') throw new RequestError(503, 'storage_unavailable');

  const documents = collection();
  for (let attempt = 0; attempt < 6; attempt++) {
    const before = await documents.findOne({ _id: id });
    const data = update(before?.data ?? null);
    if (!before && data === null) return null;
    try {
      if (!before) {
        await documents.insertOne({ _id: id, data, version: randomUUID() });
        return data;
      }
      const filter = { _id: id, version: before.version };
      if (data === null) {
        if ((await documents.deleteOne(filter)).deletedCount) return null;
      } else if ((await documents.updateOne(filter, { $set: { data, version: randomUUID() } })).matchedCount) {
        return data;
      }
    } catch (error) {
      if (error.code !== 11000) throw error;
    }
  }
  throw new RequestError(409, 'retry');
}

export async function readData(id) {
  const mode = storageMode();
  if (mode === 'file') return (await readDocument())[id] ?? null;
  if (mode === 'mongo') return (await collection().findOne({ _id: id }))?.data ?? null;
  throw new RequestError(503, 'storage_unavailable');
}

export async function readProductArt(key, assetPath) {
  if (storageMode() !== 'mongo') {
    return { bytes:await readFile(resolve(process.cwd(), 'public', '.' + assetPath)), storage:'file' };
  }
  const assets = collection('product_art');
  const existing = await assets.findOne({ _id:key });
  if (existing) return { bytes:Buffer.from(existing.webp, 'base64'), storage:'mongo' };
  const bytes = await readFile(resolve(process.cwd(), 'public', '.' + assetPath));
  await assets.updateOne({ _id:key }, { $setOnInsert:{ webp:bytes.toString('base64') } }, { upsert:true });
  return { bytes, storage:'mongo' };
}

