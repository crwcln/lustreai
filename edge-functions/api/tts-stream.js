const VOICES = ['Kore', 'Charon', 'Puck', 'Aoede', 'Fenrir', 'Zephyr'];
const json = (b, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { 'Content-Type': 'application/json' } });
const ndjson = b => new Response(JSON.stringify(b) + '\n' + JSON.stringify({ done: true }) + '\n', { headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store', 'X-Accel-Buffering': 'no' } });

function body(text, voice) {
  return JSON.stringify({
    contents: [{ parts: [{ text: 'Say this clearly, calmly and confidently, like a trusted shop mentor: ' + text }] }],
    generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } },
  });
}

function rateOf(mime) {
  return +(/rate=(\d+)/.exec(mime || '') || [])[1] || 24000;
}

function chunks(line) {
  if (!line.startsWith('data:')) return [];
  try {
    const j = JSON.parse(line.slice(5).trim());
    return (j.candidates?.[0]?.content?.parts || []).map(p => p.inlineData?.data ? { pcm: p.inlineData.data, rate: rateOf(p.inlineData.mimeType) } : null).filter(Boolean);
  } catch { return []; }
}

async function fallback(key, model, payload) {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: payload,
  });
  if (!res.ok) { const d = await res.json().catch(() => ({})); return json({ error: d?.error?.message || 'TTS failed.' }, res.status); }
  const d = await res.json();
  const part = d.candidates?.[0]?.content?.parts?.find(x => x.inlineData);
  if (!part) return json({ error: 'No audio returned.' }, 502);
  return ndjson({ pcm: part.inlineData.data, rate: rateOf(part.inlineData.mimeType) });
}

export async function onRequestPost({ request, env }) {
  const key = env.GEMINI_API_KEY;
  if (!key) return json({ error: 'GEMINI_API_KEY is not set.' }, 500);
  let p; try { p = await request.json(); } catch { return json({ error: 'Invalid JSON.' }, 400); }
  const text = String(p.text || '').slice(0, 260);
  if (!text) return json({ error: 'No text.' }, 400);
  const voice = VOICES.includes(p.voice) ? p.voice : 'Kore';
  const model = env.GEMINI_TTS_MODEL || 'gemini-2.5-flash-preview-tts';
  const payload = body(text, voice);
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: payload,
  }).catch(() => null);
  if (!res || res.status === 404 || res.status === 405 || !res.body) return fallback(key, model, payload);
  if (!res.ok) { const d = await res.json().catch(() => ({})); return json({ error: d?.error?.message || 'TTS failed.' }, res.status); }

  const reader = res.body.getReader(), dec = new TextDecoder(), enc = new TextEncoder();
  let buf = '';
  const stream = new ReadableStream({
    async pull(controller) {
      try {
        for (;;) {
          const { value, done } = await reader.read();
          if (done) {
            for (const line of buf.split('\n')) for (const c of chunks(line)) controller.enqueue(enc.encode(JSON.stringify(c) + '\n'));
            controller.enqueue(enc.encode(JSON.stringify({ done: true }) + '\n'));
            controller.close();
            return;
          }
          buf += dec.decode(value, { stream: true });
          const lines = buf.split('\n'); buf = lines.pop();
          let sent = false;
          for (const line of lines) for (const c of chunks(line)) { controller.enqueue(enc.encode(JSON.stringify(c) + '\n')); sent = true; }
          if (sent) return;
        }
      } catch (e) {
        try { controller.close(); } catch {}
      }
    },
    cancel() { try { reader.cancel(); } catch {} },
  });
  return new Response(stream, { headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store', 'X-Accel-Buffering': 'no' } });
}
