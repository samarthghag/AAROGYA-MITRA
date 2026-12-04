import { createHash, randomBytes } from 'node:crypto';
import { NextResponse } from 'next/server';
import { empty, readData, RequestError, storageMode, updateData } from '../../../lib/store.mjs';
import { applyAction, insightPayload } from '../../../lib/wellness.mjs';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const secure = Boolean(process.env.VERCEL || process.env.COOKIE_SECURE === 'true');
const cookie = secure ? '__Host-aarogya_session' : 'aarogya_session';
const starterCookie = secure ? '__Host-aarogya_started' : 'aarogya_started';
const cookieOptions = { httpOnly:true, sameSite:'strict', secure, path:'/', maxAge:7776000 };
const hash = token => createHash('sha256').update(token).digest('hex');
const aiConfigured = () => Boolean(process.env.OPENROUTER_API_KEY && process.env.OPENROUTER_MODEL);
const promptModel = () => process.env.OPENROUTER_MODEL === 'nvidia/nemotron-3.5-super-vl:free';

function json(data, status = 200) {
  return NextResponse.json(data, { status, headers: { 'Cache-Control': 'private, no-store' } });
}

function session(request) {
  const token = request.cookies.get(cookie)?.value;
  return /^[A-Za-z0-9_-]{43}$/.test(token || '') ? token : null;
}

function response(data, token, starterSeen) {
  const result = json({
    data: data ?? empty(),
    storage: storageMode(),
    aiReady: aiConfigured() && !promptModel(),
    promptReady: aiConfigured() && promptModel(),
    needsStarter: storageMode() !== 'unavailable' && !starterSeen && !data?.starterSeeded,
  });
  result.cookies.set(cookie, token, cookieOptions);
  if (starterSeen || data?.starterSeeded) result.cookies.set(starterCookie, '1', cookieOptions);
  return result;
}

function failure(error) {
  if (error instanceof RequestError) return json({ error: error.message }, error.status);
  return json({ error: 'storage_unavailable' }, 503);
}

async function body(request) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) throw new RequestError(415, 'invalid_entry');
  const reader = request.body?.getReader();
  if (!reader) throw new RequestError(400, 'invalid_entry');
  const decoder = new TextDecoder();
  let text = '';
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > 8192) {
      await reader.cancel();
      throw new RequestError(413, 'invalid_entry');
    }
    text += decoder.decode(value, { stream: true });
  }
  try {
    const data = JSON.parse(text + decoder.decode());
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw Error();
    return data;
  } catch {
    throw new RequestError(400, 'invalid_entry');
  }
}

export async function GET(request) {
  try {
    const token = session(request) ?? randomBytes(32).toString('base64url');
    const data = storageMode() === 'unavailable' ? null : await readData(hash(token));
    return response(data, token, request.cookies.get(starterCookie)?.value === '1' && Boolean(session(request)));
  } catch (error) {
    return failure(error);
  }
}

export async function POST(request) {
  try {
    const host = request.headers.get('host');
    const scheme = secure ? 'https:' : request.nextUrl.protocol;
    if (!host || request.headers.get('origin') !== scheme + '//' + host) {
      throw new RequestError(403, 'request_denied');
    }
    const token = session(request);
    if (!token) throw new RequestError(401, 'session_missing');
    const id = hash(token);
    const input = await body(request);
    if (input.action === 'insight' || input.action === 'writing_prompt') return await createInsight(id, input);
    const starterSeen = request.cookies.get(starterCookie)?.value === '1';
    if (input.action === 'starter' && starterSeen) return response(await readData(id), token, true);
    const data = await updateData(id, previous => input.action === 'clear' ? null : applyAction(previous, input));
    return response(data, token, starterSeen || input.action === 'clear');
  } catch (error) {
    return failure(error);
  }
}

async function createInsight(id, input) {
  const prompt = input.action === 'writing_prompt';
  if (!aiConfigured() || prompt !== promptModel()) throw new RequestError(503, 'ai_unavailable');
  if ((!prompt && input.consent !== true) || !['en','mr'].includes(input.language)) throw new RequestError(400, 'invalid_entry');
  const day = new Date().toISOString().slice(0, 10);
  const entries = prompt ? null : (await readData(id))?.entries.filter(entry => !entry.starter) ?? [];
  if (entries && entries.length < 2) throw new RequestError(400, 'insufficient_entries');
  await updateData('openrouter-budget', previous => {
    const current = previous?.day === day ? previous : { day, total: 0, bySession: {} };
    const sessionCount = current.bySession[id] || 0;
    if (current.total >= 30 || sessionCount >= 2) throw new RequestError(429, 'ai_limit');
    return { ...current, total: current.total + 1, bySession: { ...current.bySession, [id]: sessionCount + 1 } };
  });

  try {
    const reply = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + process.env.OPENROUTER_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL,
        max_tokens: 240,
        ...(prompt ? { reasoning: { enabled: false } } : { provider: { zdr: true, data_collection: 'deny' } }),
        messages: [
          { role: 'system', content: (prompt ? 'Write exactly one brief, general journal question in plain text. ' : 'Summarize self-reported energy patterns in at most three short plain-text sentences. Mention limited data. ') + 'Use ' + (input.language === 'mr' ? 'Marathi' : 'English') + '. Give no diagnosis, advice, or product recommendations.' },
          { role: 'user', content: prompt ? 'A general journal prompt about energy, rest, or everyday routines.' : JSON.stringify(insightPayload(entries)) },
        ],
      }),
      signal: AbortSignal.timeout(12000),
    });
    if (!reply.ok) throw Error();
    const summary = (await reply.json()).choices?.[0]?.message?.content;
    if (typeof summary !== 'string' || !summary.trim()) throw Error();
    return json({ summary: summary.trim().slice(0, 1500) });
  } catch {
    throw new RequestError(502, 'ai_failed');
  }
}

