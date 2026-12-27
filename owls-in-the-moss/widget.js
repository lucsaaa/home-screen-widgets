// Owls in the Moss: a Norwegian idiom a day, what it literally says, what it means, and its English twin on a tap.
// [id, the idiom, a short form, the literal picture, icon, the English twin, what it means, how it sounds at work]
const ALL = [
  ["owl", "Det er ugler i mosen", "Ugler i mosen", "There are owls in the moss", "leaf", "I smell a rat", "Something is not right here", "Prisen er altfor lav. Her er det ugler i mosen."],
  ["beard", "Stå med skjegget i postkassa", "Skjegget i postkassa", "Beard stuck in the mailbox", "mailbox", "In a pickle", "Stuck in an awkward spot", "Bussen kom ikke, og vi sto der med skjegget i postkassa."],
  ["texas", "Helt texas", "Helt texas", "Completely Texas", "cowboy-hat", "It was a zoo", "Total chaos", "Det var helt texas på flyplassen i dag."],
  ["cat", "Gå som katten rundt grøten", "Katten rundt grøten", "Like a cat round porridge", "cat", "Beat around the bush", "Avoid the real topic", "Ikke gå som katten rundt grøten. Hva koster det?"],
  ["egg", "Klar som et egg", "Klar som et egg", "Ready as an egg", "egg", "Raring to go", "All set, let’s go", "Salen er ferdig, og jeg er klar som et egg."],
  ["butter", "Midt i smørøyet", "Midt i smørøyet", "Middle of the butter eye", "bowl-steam", "Right in the sweet spot", "The best possible place", "Hotellet ligger midt i smørøyet."],
  ["bear", "Gjøre noen en bjørnetjeneste", "En bjørnetjeneste", "Do someone a bear’s favour", "paw-print", "Do more harm than good", "Help that makes it worse", "Han ville hjelpe, men det ble en bjørnetjeneste."],
  ["ice", "Ha is i magen", "Is i magen", "Have ice in your stomach", "snowflake", "Hold your nerve", "Stay calm and wait", "Ha is i magen, kunden svarer snart."],
  ["salad", "Tråkke i salaten", "Tråkke i salaten", "Step in the salad", "bowl-food", "Put your foot in it", "Say or do the wrong thing", "Beklager, jeg tråkket i salaten i møtet."],
  ["sun", "Snakker om sola, så skinner den", "Snakker om sola", "Talk of the sun, it shines", "sun", "Speak of the devil", "Said when they walk in", "Snakker om sola! Der kommer du jo."],
  ["fish", "Ta det for god fisk", "God fisk", "Take it for good fish", "fish", "Take it at face value", "Believe it without checking", "Kunden tok forklaringen for god fisk."],
  ["soup", "Koke suppe på en spiker", "Suppe på en spiker", "Cook soup on a nail", "cooking-pot", "Make stone soup", "Do a lot with very little", "Lite budsjett? Vi koker suppe på en spiker."],
  ["berry", "Være på bærtur", "På bærtur", "Be on a berry trip", "cherries", "Barking up the wrong tree", "Totally wrong about it", "Beklager, der var jeg helt på bærtur."],
  ["cheese", "Født bak en brunost", "Bak en brunost", "Born behind a brown cheese", "cheese", "Born yesterday", "Naive, easy to fool", "Tror du jeg er født bak en brunost?"],
  ["wirkola", "Hoppe etter Wirkola", "Etter Wirkola", "Jump after Wirkola", "person-simple-ski", "A tough act to follow", "Go on right after a star", "Å holde tale etter henne er å hoppe etter Wirkola."],
  ["water", "Ta seg vann over hodet", "Vann over hodet", "Take water over your head", "waves", "Bite off more than you can chew", "Take on too much", "Fem arrangementer på en uke? Da tar vi oss vann over hodet."],
  ["tooth", "Få blod på tann", "Blod på tann", "Get blood on your tooth", "tooth", "Catch the bug", "Want more after a first try", "Etter den første konserten fikk jeg blod på tann."],
  ["sack", "Kjøpe katta i sekken", "Katta i sekken", "Buy the cat in the sack", "tote-simple", "Buy a pig in a poke", "Buy without checking first", "Se lokalet først. Ikke kjøp katta i sekken."],
  ["iron", "Gi jernet", "Gi jernet", "Give it the iron", "barbell", "Pedal to the metal", "Go all in, full effort", "Siste dag nå. Kom igjen, gi jernet!"],
  ["advice", "Nå er gode råd dyre", "Gode råd er dyre", "Good advice is now pricey", "coins", "Up the creek", "Trouble, what now?", "Lydteknikeren er syk. Nå er gode råd dyre."],
  ["butterfly", "Ha sommerfugler i magen", "Sommerfugler i magen", "Butterflies in the stomach", "butterfly", "Butterflies in your stomach", "Nervous in a good way", "Jeg har sommerfugler i magen før gallaen."],
  ["finger", "Ha en finger med i spillet", "En finger i spillet", "Have a finger in the game", "hand-pointing", "Have a hand in it", "Be partly behind it", "Her har kokken hatt en finger med i spillet."],
  ["brook", "Mange bekker små gjør en stor å", "Mange bekker små", "Small brooks, big river", "drop", "Every little helps", "Small steps add up", "Vi sparer litt hver dag. Mange bekker små!"],
  ["hike", "Ut på tur, aldri sur", "Ut på tur, aldri sur", "Out on a hike, never grumpy", "boot", "Come rain or shine", "Good mood in any weather", "Regn igjen? Ut på tur, aldri sur!"],
  ["fire", "Ha mange jern i ilden", "Mange jern i ilden", "Many irons in the fire", "fire", "Many irons in the fire", "Busy with many plans", "Jeg har mange jern i ilden før jul."],
  ["home", "Borte bra, men hjemme best", "Hjemme best", "Away is good, home is best", "house-line", "East, west, home’s best", "Home is still the best place", "Fin tur, men borte bra, hjemme best."],
].map(([id, no, short, literal, icon, twin, means, use]) => ({ id, no, short, literal, icon, twin, means, use }));
const START = 20802;   // the day of the first idiom, December 15, 2026

// parts and dates of the kit, as they are
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const draw = (d, w, h, paint) => Path({ d, width: w, height: h, ...paint });
const DAY = 86400000, dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => { const p = {}; for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(new Date(when))) p[type] = +value; return dayAt(p.year, p.month, p.day); };
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });

// Forest green, white ink, butter yellow. Surfaces are see-through white, so that all stays readable on a clear Home Screen.
const GROUND = { light: "#17452F", dark: "#0D2A1C" }, INK = "#FFFFFF", SOFT = "#FFFFFFD0", WELL = "#FFFFFF26", KEY = "#FFFFFF47", BUTTER = "#FFD56B";
const LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const t = (s, font, weight = "regular", o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o }), soft = (s, font, o = {}) => t(s, font, "regular", { color: SOFT, ...o });
const root = { containerBackground: { linear: [GROUND, GROUND] }, tint: BUTTER, color: INK, lineGap: 3, padding: 4, ...FULL };
const key = (label, action, o = {}) => Button({ action, maxWidth: "infinity" }, t(label, 15, "semibold", { height: 40, maxWidth: "infinity", background: KEY, cornerRadius: 14, ...o }));

// The Mosulv, the moss wolf of this widget (the idiom had wolves before it had owls): one half-closed eye, one raised brow, a ribbed scarf.
// With antlers it carries the literal thing of the idiom.
const HEAD = [["M", 0.12, 0.04], ["Q", 0.3, 0.1, 0.36, 0.23], ["Q", 0.5, 0.18, 0.64, 0.23], ["Q", 0.7, 0.1, 0.88, 0.04], ["C", 0.93, 0.22, 0.92, 0.34, 0.89, 0.43], ["L", 0.97, 0.58], ["Q", 0.84, 0.58, 0.77, 0.64], ["Q", 0.64, 0.8, 0.5, 0.82], ["Q", 0.36, 0.8, 0.23, 0.64], ["Q", 0.16, 0.58, 0.03, 0.58], ["L", 0.11, 0.43], ["C", 0.08, 0.34, 0.07, 0.22, 0.12, 0.04], ["Z"]];
const LINES = [["M", 0.22, 0.44], ["L", 0.44, 0.44], ["M", 0.57, 0.34], ["Q", 0.67, 0.24, 0.78, 0.33], ["M", 0.43, 0.7], ["Q", 0.55, 0.74, 0.63, 0.65]];
const SOLID = [["M", 0.26, 0.44], ["L", 0.42, 0.44], ["A", 0.34, 0.44, 0.08, 0, 180], ["Z"], ["M", 0.74, 0.46], ["A", 0.67, 0.46, 0.07, 0, 360], ["Z"], ["M", 0.43, 0.55], ["Q", 0.5, 0.52, 0.57, 0.55], ["L", 0.5, 0.62], ["Z"]];
const SCARF = [["M", 0.14, 0.76], ["Q", 0.5, 1.02, 0.86, 0.76], ["M", 0.74, 0.86], ["L", 0.82, 1]];
const ANTLERS = [["M", 0.4, 0.43], ["C", 0.38, 0.32, 0.16, 0.34, 0.16, 0.06], ["M", 0.19, 0.22], ["L", 0.04, 0.15], ["M", 0.6, 0.43], ["C", 0.62, 0.32, 0.84, 0.34, 0.84, 0.06], ["M", 0.81, 0.22], ["L", 0.96, 0.15]];
const wolf = (s, color = BUTTER) => { const pen = { stroke: color, lineWidth: s / 18, lineCap: "round" };
  return ZStack({ width: s, height: s, label: "The moss wolf" }, draw(SCARF, s, s, { stroke: { color, opacity: 0.45 }, lineWidth: s / 8, lineCap: "butt" }), draw(SCARF, s, s, { stroke: color, lineWidth: s / 8, lineCap: "butt", dash: [s / 24, s / 24] }), draw(HEAD, s, s, { fill: { color, opacity: 0.25 } }), draw(HEAD, s, s, pen), draw(LINES, s, s, pen), draw(SOLID, s, s, { fill: color })); };
const thing = (x, s, color = BUTTER) => Icon(x.icon, { font: s / 1.2, style: "duotone", color, fill: { color, opacity: 0.3 }, width: s, height: s, label: x.literal });
const carrier = (x, s) => { const h = s * 1.4; return ZStack({ align: "bottom", width: s, height: h }, draw(ANTLERS, s, h, { stroke: BUTTER, lineWidth: s / 18, lineCap: "round" }), wolf(s), VStack({ width: s, height: h }, thing(x, s > 70 ? 33.6 : 24), Spacer({ minLength: 0 }))); };

// The deck: what is not known yet. The idiom of the day, until a tap moves on.
const deckOf = s => ALL.filter(x => !s.known.includes(x.id));
const nowOf = ctx => { const s = ctx.state, today = dayOf(ctx.now, ctx.timeZone), deck = deckOf(s); return (s.day === today && ALL.find(x => x.id === s.id)) || deck[((today - START) % deck.length + deck.length) % deck.length]; };
const open = ctx => ctx.state.side === 1 && ctx.state.day === dayOf(ctx.now, ctx.timeZone);
const after = (ctx, x, n = 1) => { const deck = deckOf(ctx.state).filter(y => y.id !== x.id), at = ALL.indexOf(x); return [...deck.filter(y => ALL.indexOf(y) > at), ...deck.filter(y => ALL.indexOf(y) < at)].slice(0, n); };
const turn = (ctx, x, side) => Object.assign(ctx.state, { id: x.id, side, day: dayOf(ctx.now, ctx.timeZone) });

widget = {
  layout: 2,
  initialState: { id: "", side: 0, day: 0, known: [] },
  refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now); },
  actions: {
    show(ctx) { turn(ctx, nowOf(ctx), 1); },
    next(ctx) { const x = nowOf(ctx); turn(ctx, after(ctx, x)[0] ?? x, 0); },
    know(ctx) { const x = nowOf(ctx), then = after(ctx, x)[0]; ctx.state.known = then ? [...new Set([...ctx.state.known, x.id])] : []; turn(ctx, then ?? ALL[(ALL.indexOf(x) + 1) % ALL.length], 0); },   // all known: the deck starts again
  },
  leftOut: { small: ["know"] },
  lockScreen: {
    circular: ctx => { const x = nowOf(ctx); return x.id === "owl" ? wolf(44, "#FFFFFF") : thing(x, 40, "#FFFFFF"); },
    rectangular: ctx => { const x = nowOf(ctx); return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text(x.short, { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6 }), Text(x.means, { font: 15, lineLimit: 2, color: "secondary" })); },
    inline: ctx => Text(nowOf(ctx).short, { lineLimit: 1 }),
  },
  render(ctx) {
    const f = ctx.family, x = nowOf(ctx), on = open(ctx), col = { ...root, align: "leading", spacing: 0 }, gap = height => Spacer({ minLength: 0, height }), flex = Spacer({ minLength: 0 });
    const pair = (h, o = {}) => HStack({ spacing: 8, margin: { horizontal: -4 }, ...o }, on ? [key("Next", "next", { height: h, background: WELL }), key("I know it", "know", { height: h })] : key("Show the twin", "show", { height: h }));
    // small: the idiom on 2 lines, in its short form where the whole one takes 3, and what it means
    if (f === "small") { const say = on ? x.twin : x.no.length > 20 || x.id === "advice" ? x.short : x.no, tight = say.length > 20 || say.split(" ").some(w => w.length > 11);
      return VStack(col, HStack({ align: "top", spacing: 4, height: 36, ...LEFT }, wolf(38), thing(x, 24), Spacer({ minLength: 0 }), Button({ action: on ? "next" : "show", margin: { top: -4, trailing: -4 } }, Icon(on ? "arrow-right" : "eye", { label: on ? "Next idiom" : "Show the twin", font: 17, color: INK, width: 40, height: 36, background: KEY, cornerRadius: 14 }))),
        flex, VStack({ align: "leading", spacing: 4, height: 86, maxWidth: "infinity", frameAlign: "bottomLeading" }, t(say, tight ? 15 : 17, "bold", { lineLimit: 3, ...LEFT, color: on ? BUTTER : INK, accentable: true }), soft(x.means, 13, { lineLimit: 2, ...LEFT }))); }
    if (f === "medium") return HStack({ ...root, spacing: 16 }, carrier(x, 80), VStack({ align: "leading", spacing: 0, ...FULL },
      VStack({ align: "leading", spacing: on ? 8 : 4, ...LEFT }, on ? [x.twin.length > 19 ? null : soft(x.short, 15, LEFT), t(x.twin, 20, "bold", { ...LEFT, color: BUTTER, accentable: true, ...(x.twin.length > 19 ? { lineLimit: 2 } : { minScale: 0.8 }) })]
        : [t(x.no, x.no.length > 21 ? 17 : 20, "bold", { ...LEFT, accentable: true, ...(x.no.length > 21 ? { lineLimit: 2 } : { minScale: 0.8 }) }), soft(x.literal, 15, LEFT)], t(x.means, 15, "regular", LEFT)),
      flex, pair(32, { margin: { trailing: -4, bottom: -4 } })));
    const xl = f === "extraLarge", top = xl ? 77 : 84;
    const body = [HStack({ spacing: 16, height: top, ...LEFT }, carrier(x, top / 1.4), VStack({ align: "leading", spacing: 4, ...LEFT }, soft("Norwegian idiom", 15, LEFT), t(x.literal, 17, "semibold", { lineLimit: 2, ...LEFT }))), gap(8),
      VStack({ align: "leading", spacing: 4, height: 98, ...LEFT }, t(x.no, 28, "bold", { lineLimit: 2, ...LEFT, accentable: true }), t(x.means, 17, "regular", LEFT)), gap(8), soft(x.use, 15, { lineLimit: 2, height: 42, maxWidth: "infinity", frameAlign: "topLeading" }), gap(8),
      t(on ? x.twin : "What is the English twin?", 20, "bold", { height: 26, ...LEFT, color: on ? BUTTER : INK, minScale: 0.8 })];
    if (!xl) return VStack(col, body, flex, pair(40, { margin: { horizontal: -4, bottom: -4 } }));
    return VStack(col, body, gap(10), pair(40), gap(12), List({ id: "more", spacing: 0 }, Header({ height: 32 }, t("Coming up", 17, "semibold", LEFT)),
      after(ctx, x, 3).map(y => HStack({ spacing: 12, height: 50, ...LEFT }, thing(y, 33.6), VStack({ align: "leading", spacing: 4, ...LEFT }, t(y.no, 13, "semibold", LEFT), soft(y.literal, 13, LEFT))))));
  },
};
