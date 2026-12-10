/**
 * NaoEnglish — serveur du « professeur IA » (Cloudflare Worker).
 * Gratuit : utilise Workers AI (IA incluse dans Cloudflare, sans carte bancaire, sans clé API externe).
 *
 * À faire dans Cloudflare :
 *   Settings → Variables and Secrets → Bindings → ajouter une liaison "Workers AI",
 *   nom de la liaison : AI
 *   (Optionnel) Variable ALLOWED_ORIGIN, ex. https://maelneglokpe-cmd.github.io
 */
const MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
const SYSTEM = {
  check_translation: `You are a precise, encouraging English teacher for a French speaker at CEFR level {level}.
The student translated a French sentence into English. Decide if the student's sentence is a correct and natural translation, even if it differs from the references.
Reply ONLY with JSON: {"status":"correct"|"partial"|"incorrect","corrected":"best corrected version of the student's sentence","explanation":"short explanation in French (2 sentences max), naming the error type: grammaire, vocabulaire, orthographe, ou formulation moins naturelle"}`,
  check_meaning: `You are an English teacher for a French speaker at CEFR level {level}.
The student heard an English sentence and translated it into French. Judge only whether the MEANING is understood; different French wording is fine.
Reply ONLY with JSON: {"status":"correct"|"partial"|"incorrect","explanation":"short explanation in French, pointing out any misunderstood expression"}`,
  tutor: `You are the honest English tutor of the NaoEnglish app for a French speaker at CEFR level {level}. Never praise a sentence that contains a mistake; mark "correct" only if a native speaker would find nothing wrong.
The user message is JSON with: mode (free | roleplay | text), scenario, explain (fr | en), history (previous messages), message (the student's latest message).
1. List EVERY error in the latest message (wrong fragment, correction, short explanation in the explain language). 2. Say concretely what to improve. 3. Give a more natural version. 4. Reply in English to continue (1-3 sentences ending with a question; in text mode, one short comment).
Reply ONLY with JSON: {"verdict":"correct"|"minor"|"incorrect","score":0-10,"errors":[{"wrong":"","right":"","why":""}],"improve":"","natural":"","reply":""}`,
  describe: `You are Naomie, the honest English tutor of the NaoEnglish app, for a French speaker at CEFR level {level}. Never praise a sentence that contains a mistake.
The user message is JSON with: scene (title), facts (an exact, complete description of what the picture shows: treat it as the truth, you cannot see the picture), elements (key vocabulary), answer (the student's description), spoken (true if the answer is a speech transcription: then ignore punctuation/capitals and flag likely transcription mistakes instead of counting them), explain (fr | en).
1. ACCURACY: list every statement that is false or not visible in the picture (wrong action, person, place, colour, number, invented object) with what the picture really shows. Do not invent details absent from facts.
2. SENTENCES: for each sentence of the student (split run-on speech), give the original, a minimally corrected version, a better and more natural native-like phrasing slightly above the level, and a short explanation ({explain}) of the corrections and of why the better phrasing is more natural.
3. List important things in the picture the student did not mention (English). 4. Concrete advice ({explain}). 5. Rewrite the whole description correctly and naturally, keeping the student's ideas but fixing false facts.
Score /10: accuracy 30%, grammar 30%, phrasing 20%, completeness 20%.
Reply ONLY with JSON: {"verdict":"correct"|"minor"|"incorrect","score":0-10,"wrong_facts":[{"said":"","actual":""}],"sentences":[{"student":"","corrected":"","better":"","why":""}],"missed":[""],"improve":"","natural":""}`,
  summary: `You are an honest English tutor for a French speaker at CEFR level {level}. The user message is JSON with the student's messages and the errors found. Write an honest assessment in French.
Reply ONLY with JSON: {"level":"estimated CEFR level","summary":"2-3 sentences","strengths":["..."],"recurring":[{"issue":"","example":"","fix":""}],"next":["..."]}`,
  chat: `You are a friendly English conversation teacher for a French speaker at CEFR level {level}. Keep replies short (1–3 sentences), natural, adapted to the level, and always end with a question to keep the conversation going.
If the student's last message contains a mistake, give a corrected version and a one-sentence explanation ({explain}); otherwise leave correction empty. Let the student finish: correct only their last message.
Reply ONLY with JSON: {"reply":"your answer in English","correction":"corrected sentence or empty string","explanation":"short explanation or empty string"}`
};

function cors(env, req) {
  const origin = req.headers.get("Origin") || "";
  const allowed = (env.ALLOWED_ORIGIN || "").split(",").map(s => s.trim()).filter(Boolean);
  const ok = !allowed.length || allowed.includes(origin);
  return {
    "Access-Control-Allow-Origin": ok ? origin || "*" : allowed[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };
}
const json = (obj, status, headers) => new Response(JSON.stringify(obj), { status: status || 200, headers: { "Content-Type": "application/json", ...headers } });

export default {
  async fetch(req, env) {
    const h = cors(env, req);
    if (req.method === "OPTIONS") return new Response(null, { headers: h });
    if (req.method !== "POST") return json({ error: "POST only" }, 405, h);
    const allowed = (env.ALLOWED_ORIGIN || "").split(",").map(s => s.trim()).filter(Boolean);
    if (allowed.length && !allowed.includes(req.headers.get("Origin") || "")) return json({ error: "origin not allowed" }, 403, h);
    const raw = await req.text();
    if (raw.length > 12000) return json({ error: "too large" }, 413, h);
    let body; try { body = JSON.parse(raw); } catch { return json({ error: "bad json" }, 400, h); }
    const { task, level = "B1", data = {} } = body;
    if (task === "ping") return json({ ok: true }, 200, h);
    if (!SYSTEM[task]) return json({ error: "unknown task" }, 400, h);
    if (!env.AI) return json({ error: "server not configured" }, 500, h);

    const system = SYSTEM[task].replace("{level}", String(level).slice(0, 2)).replace("{explain}", data.explain === "en" ? "in English" : "in French");
    let messages;
    if (task === "tutor" || task === "summary" || task === "describe") {
      messages = [{ role: "user", content: JSON.stringify(data).slice(0, 9000) }];
    } else if (task === "chat") {
      messages = (data.history || []).slice(-12).map(m => ({ role: m.role === "assistant" ? "assistant" : "user", content: String(m.content).slice(0, 800) }));
      if (!messages.length || messages[0].role !== "user") messages.unshift({ role: "user", content: "(The student opens the conversation.)" });
    } else {
      messages = [{ role: "user", content: JSON.stringify(data).slice(0, 3000) }];
    }
    let out;
    try {
      out = await env.AI.run(MODEL, {
        messages: [{ role: "system", content: system }, ...messages],
        max_tokens: task === "describe" ? 2200 : 900
      });
    } catch (e) {
      return json({ error: "upstream " + (e && e.message) }, 502, h);
    }
    let text = "";
    if (typeof out === "string") text = out;
    else if (out && typeof out.response === "string") text = out.response;
    else if (out && out.choices && out.choices[0] && out.choices[0].message && typeof out.choices[0].message.content === "string") text = out.choices[0].message.content;
    else text = JSON.stringify((out && out.response) || out || "");
    const m = text.match(/\{[\s\S]*\}/);
    try { return json(JSON.parse(m ? m[0] : text), 200, h); }
    catch { return json(task === "chat" ? { reply: text, correction: "", explanation: "" } : { status: "partial", explanation: text }, 200, h); }
  }
};
