// What If: three odd ingredients, one idea. A magnet board for Luca's maker and event brain.
const SETS = [
  ["Macramé", "Knitting", "Crochet", "Folk dance", "Tarot", "Chess", "Film photos", "Embroidery", "Astrology", "Live fiddle", "Weaving", "Old recipes", "Love letters", "Candlelight", "Storytelling", "Shadow play", "Paper cutting", "Choir singing"],
  ["a sardine tin", "a lighthouse", "brown cheese", "a stave church", "the aurora", "a sauna", "a fjord ferry", "an oil rig", "driftwood", "a wool mill", "a waffle iron", "thick fog", "seaweed", "a silver pin", "a ruin bar", "red paprika", "Busó masks", "a thermal bath", "a rowing boat", "lost mittens", "a raincoat", "moss", "a mailbox", "sea salt"],
  ["a welcome gift", "a gala dinner", "a place card", "a team game", "a pillow gift", "a city walk", "a winter coat", "a photo wall", "a bar menu", "a tote bag", "a night market", "a reel series", "a lampshade", "a farewell", "a kit in a box", "a stage set", "a pop-up shop", "a table runner", "a wall hanging", "a map", "a workshop", "a name badge"],
];
const ASKS = ["What do people keep?", "How does it feel in hand?", "What do they hear first?", "Who would never expect it?", "Does it fit in a pocket?", "Does it work in the rain?", "What would grandma say?", "What is the invitation?", "What if nobody may talk?", "What does it smell like?", "What if it costs 50 kr?"];
const STARTERS = [[0, 1, 17], [5, 2, 3], [3, 14, 1]];   // Macramé, a lighthouse, a table runner, and so on: 3 mixes that wait to be opened
const SYSTEM = "You are the sharp, playful idea partner of an event producer and textile maker in Norway. Ideas are concrete, buildable and surprising, never generic. Reply in plain English with exactly two lines. Line 1: a name of 2 to 4 words, at most 24 characters. Line 2: one sentence of at most 80 characters that says what it is. No quotes, dashes, emoji, markdown or labels. Include no private or company information.";

// parts and dates of the kit, as they are
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const DAY = 86400000, dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => { const p = {}; for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(new Date(when))) p[type] = +value; return dayAt(p.year, p.month, p.day); };
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });

// Plum, white ink, apricot. Every surface is see-through white, so that it stays readable on a clear Home Screen.
const GROUND = { light: "#43204F", dark: "#2C1435" }, INK = "#FFFFFF", SOFT = "#FFFFFFD0", TILE = "#FFFFFF2B", HELD = "#FFFFFF52", KEY = "#FFFFFF4D", APRICOT = "#FFC58A";
const LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const t = (s, font, weight = "regular", o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o }), soft = (s, font, o = {}) => t(s, font, "regular", { color: SOFT, ...o });
const root = { containerBackground: { linear: [GROUND, GROUND] }, tint: APRICOT, color: INK, lineGap: 3, padding: 4, ...FULL };
const key = (label, action, args, o = {}) => Button({ action, args, maxWidth: "infinity" }, t(label, 15, "semibold", { height: 40, maxWidth: "infinity", background: KEY, cornerRadius: 14, ...o }));
const spin = (h, o = {}) => Button({ action: "spin" }, Icon("shuffle", { label: "Spin a new mix", font: 17, weight: "semibold", color: INK, width: h + 8, height: h, background: TILE, cornerRadius: 14, ...o }));

// The mix of now: the person's own of today, else a fresh one for the day. What is held stays.
const mixOf = ctx => { const s = ctx.state, today = dayOf(ctx.now, ctx.timeZone); if (s.day === today || s.day === 0 || s.pitch) return s.m; return SETS.map((set, k) => (s.held[k] ? s.m[k] : (today * [7, 11, 5][k] + k * 3) % set.length)); };
const settle = ctx => { ctx.state.m = mixOf(ctx); ctx.state.day = dayOf(ctx.now, ctx.timeZone); };
const named = m => m.map((i, k) => SETS[k][i]), line = m => named(m).join(" + ");
const clean = s => s.replace(/["“”*#`_()]/g, "").replace(/\s*[–—]\s*/g, ", ").replace(/^\s*(name|line ?\d|\d[.)]|idea)\s*:?\s*/i, "").trim();
const clip = (s, n) => { if (s.length <= n) return s; const c = s.slice(0, n + 1); return c.slice(0, Math.max(c.lastIndexOf(" "), 8)).replace(/[\s,;:.]+$/, ""); };

// A magnet: one ingredient. A tap holds it in its place for the next spin. Each stands a step to the side of the one above.
const magnet = (ctx, m, k, w, h, font, step) => { const on = ctx.state.held[k], word = SETS[k][m[k]];
  return Button({ action: "hold", args: { k }, offset: { x: step } }, HStack({ spacing: 8, width: w, height: h, padding: { horizontal: 12 }, background: on ? HELD : TILE, cornerRadius: 12 },
    t(word, font, "semibold", { ...LEFT, contentTransition: "interpolate" }), Icon("push-pin", { font: 17, style: on ? "fill" : "regular", color: on ? APRICOT : "#FFFFFFB0", label: on ? "Held, " + word : "Hold " + word }))); };
const board = (ctx, m, w, h, font, steps) => VStack({ align: "leading", spacing: 8, width: w, frameAlign: "leading" }, [0, 1, 2].map(k => magnet(ctx, m, k, w - Math.max(...steps), h, font, steps[k])));
const mainKey = (ctx, o) => (ctx.state.pitch && !ctx.state.pitch.kept ? key("Keep it", "keep", undefined, o) : key("Pitch it", "pitch", undefined, o));
const askOf = (ctx, m) => (ctx.state.miss ? "No answer. Try once more." : ASKS[(m[0] + m[1] + m[2]) % ASKS.length]);
// Under the magnets: a question that opens the idea, then the idea itself.
const zone = (ctx, m, h) => { const p = ctx.state.pitch; return VStack({ align: "leading", spacing: 6, height: h, ...LEFT }, t(p ? p.name : "What if they were one thing?", 20, "bold", { ...LEFT, color: p ? APRICOT : INK, minScale: 0.8, accentable: true }), soft(p ? p.text : askOf(ctx, m), 15, { lineLimit: 2, ...LEFT })); };
const ideas = (ctx, rowH) => { const kept = ctx.state.kept, own = kept.length > 0;
  return List({ id: "ideas", spacing: 0 }, Header({ height: 32 }, t(own ? (kept.length === 1 ? "1 kept idea" : kept.length + " kept ideas") : "Mixes to start from", 17, "semibold", LEFT)),
    own ? kept.map(x => HStack({ spacing: 8, height: rowH, ...LEFT }, VStack({ align: "leading", spacing: 4, ...LEFT }, t(x.name, 13, "semibold", LEFT), soft(x.text, 13, { lineLimit: 2, ...LEFT })), Button({ action: "drop", args: { id: x.id } }, Icon("x", { label: "Remove " + x.name, font: 17, color: SOFT, width: 32, height: 32, frameAlign: "trailing" }))))
      : STARTERS.map(m => HStack({ height: 44, ...LEFT }, Button({ action: "open", args: { m }, maxWidth: "infinity" }, HStack({ spacing: 8, height: 36, ...LEFT }, t(line(m), 13, "regular", LEFT), Icon("arrow-right", { label: "Open this mix", font: 17, color: SOFT })))))); };

widget = {
  layout: 2,
  initialState: { m: [0, 0, 0], held: [false, false, false], day: 0, pitch: null, miss: false, kept: [], n: 0, view: "mix" },
  refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now); },
  actions: {
    spin(ctx) { settle(ctx); const s = ctx.state; s.m = s.m.map((i, k) => (s.held[k] ? i : (i + 1 + Math.floor(Math.random() * (SETS[k].length - 1))) % SETS[k].length)); if (s.held.every(Boolean)) s.held = [false, false, false]; s.pitch = null; s.miss = false; },
    hold(ctx, { k }) { settle(ctx); ctx.state.held[k] = !ctx.state.held[k]; },
    async pitch(ctx) { settle(ctx); const s = ctx.state, [a, b, c] = named(s.m);
      try { const rows = (await claude.ask("Fuse all three into one idea: " + a + ", " + b + ", " + c + "." + (s.pitch ? " Make it very different from this one: " + s.pitch.name + "." : ""), { system: SYSTEM, maxTokens: 120 })).split("\n").map(clean).filter(Boolean);
        if (!rows.length) throw new Error("no text"); s.pitch = { name: clip(rows[0], 26), text: clip(rows.slice(1).join(" ") || line(s.m), 78), kept: false }; s.miss = false; } catch (e) { s.miss = true; s.pitch = null; } },
    keep(ctx) { const s = ctx.state; if (!s.pitch || s.pitch.kept) return; s.n += 1; s.kept = [{ id: s.n, name: s.pitch.name, text: s.pitch.text, m: s.m }, ...s.kept].slice(0, 24); s.pitch.kept = true; s.pitch.id = s.n; },
    drop(ctx, { id }) { const s = ctx.state; s.kept = s.kept.filter(x => x.id !== id); if (s.pitch?.id === id) s.pitch = { ...s.pitch, id: 0, kept: false }; },
    open(ctx, { m }) { settle(ctx); Object.assign(ctx.state, { m, held: [false, false, false], pitch: null, miss: false, view: "mix" }); },
    view(ctx) { ctx.state.view = ctx.state.view === "mix" ? "ideas" : "mix"; },
  },
  leftOut: { small: ["hold", "pitch", "keep", "drop", "open", "view"], medium: ["drop", "open", "view"], extraLarge: ["view"] },
  render(ctx) {
    const f = ctx.family, s = ctx.state, m = mixOf(ctx), p = s.pitch, W = ctx.width - 40;
    if (f === "small") return VStack({ ...root, align: "leading", spacing: 0 }, VStack({ align: "leading", spacing: 4 }, named(m).map((word, k) => t(word, 13, "bold", { height: 25, padding: { horizontal: 8 }, background: TILE, cornerRadius: 8, offset: { x: [0, 12, 4][k] }, contentTransition: "interpolate" }))), Spacer({ minLength: 0 }),
      Button({ action: "spin", maxWidth: "infinity", margin: { horizontal: -4, bottom: -4 } }, HStack({ spacing: 6, height: 36, maxWidth: "infinity", background: KEY, cornerRadius: "concentric" }, Icon("shuffle", { font: 17, color: INK }), t("What if", 15, "regular", { padding: { trailing: 4 } }))));
    const bulb = (size, o) => Icon("lightbulb", { font: size, ...(p ? { style: "fill" } : { style: "duotone", fill: { color: APRICOT, opacity: 0.3 } }), color: APRICOT, label: p ? "An idea" : "No idea yet", ...o });
    if (f === "medium") { const keys = HStack({ spacing: 8, width: 118 }, spin(36, { width: 38 }), mainKey(ctx, { height: 36, font: 13 }));
      return p ? VStack({ ...root, align: "leading", spacing: 0 }, HStack({ align: "top", spacing: 12, ...LEFT }, VStack({ align: "leading", spacing: 6, ...LEFT }, t(p.name, 20, "bold", { ...LEFT, color: APRICOT, accentable: true, minScale: 0.8 }), t(p.text, 15, "regular", { lineLimit: 3, ...LEFT })), bulb(28)), Spacer({ minLength: 0 }), HStack({ align: "bottom", spacing: 12 }, soft(p.kept ? "Kept with your ideas" : line(m), 13, { lineLimit: 2, width: 172, frameAlign: "leading" }), keys))
        : HStack({ ...root, spacing: 12 }, board(ctx, m, 172, 35, 15, [0, 10, 4]), VStack({ align: "leading", spacing: 4, width: 118, maxHeight: "infinity" }, HStack({ spacing: 6, ...LEFT }, t("What if", 15, "bold", LEFT), bulb(28)), soft(askOf(ctx, m), 13, { lineLimit: 2, ...LEFT }), Spacer({ minLength: 0 }), keys)); }
    const xl = f === "extraLarge", count = s.kept.length;
    const head = HStack({ spacing: 8, height: 32, ...LEFT }, t("What if", 17, "semibold", LEFT), xl ? null : Button({ action: "view", margin: { trailing: -4 } }, HStack({ spacing: 6, width: 104, height: 32, background: TILE, cornerRadius: 12 }, Icon(s.view === "mix" ? "lightbulb" : "shuffle", { font: 17, color: INK }), t(s.view === "mix" ? (count ? "Ideas " + count : "Ideas") : "Mix", 13, "semibold", { padding: { trailing: 4 } }))));
    const top = { ...root, align: "leading", spacing: 0, padding: { top: 0, horizontal: 4, bottom: 0 } };
    if (!xl && s.view !== "mix") return VStack(top, head, Spacer({ height: 8 }), ideas(ctx, 60));
    const mix = [head, Spacer({ height: 8 }), board(ctx, m, W, 46, 20, [0, 44, 16]), Spacer({ height: 14 }), zone(ctx, m, 70)], keys = HStack({ spacing: 8, margin: { horizontal: -4 } }, spin(40), mainKey(ctx));
    return xl ? VStack(top, mix, Spacer({ height: 8 }), keys, Spacer({ height: 12 }), ideas(ctx, 60)) : VStack(top, mix, Spacer({ minLength: 0 }), keys);
  },
};
