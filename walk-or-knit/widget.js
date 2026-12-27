// Luca's day: walk or knit in Stavanger, and a card from a deck of 12 that is Luca.
const ZONE = "Europe/Oslo", API = "https://api.open-meteo.com/v1/forecast?latitude=58.97&longitude=5.73&hourly=temperature_2m,precipitation,wind_speed_10m,weather_code&daily=sunrise,sunset&forecast_days=6&timezone=Europe%2FOslo&timeformat=unixtime&wind_speed_unit=ms";
const FIRST = 7, N = 16, HOUR = 3600000, ROWS = 5;   // the strip: 7:00 to 23:00, 1 column of stitches per hour
const DRY = 0.1, GALE = 12;                          // mm in an hour, m/s
// Luca's 12 sides, each with real things to do: [what, the detail for large, where a tap goes]. A new one comes up each time.
const SONG = "https://open.spotify.com/track/", EPISODE = "https://open.spotify.com/episode/", RAVELRY = "https://www.ravelry.com/patterns/library/", FJORD = "https://www.fjordnorway.com/en/see-and-do/", FUJI = "https://fujixweekly.com/";
const DECK = [
  ["The Walker", "footprints", [["Hike Dalsnuten, 3.9 km", "Bus 29 to Gramstad, 235 m up", FJORD + "dalsnuten"], ["Hike Lifjell from Dale", "7.9 km, 461 m up, bus 29", FJORD + "lifjell-from-dale"],
    ["Boat out, hike Lifjell", "Hommersåk side, 9.8 km, easy", FJORD + "lifjell-from-hommersak"], ["Round the Stokkavatn lakes", "10.4 km of gravel, from town", FJORD + "store-og-litle-stokkavatn"]]],
  ["The Knitter", "yarn", [["Knit the Immigrant Mitten", "A Selbu star, waves, a compass", RAVELRY + "the-immigrant-mitten"], ["Knit Festive Nordic Mittens", "DROPS 253-57, in red, free", RAVELRY + "253-57-festive-nordic-mittens"],
    ["Knit Kvennavagn mittens", "Ursa Minor in wool, free", RAVELRY + "kvennavagn"], ["Watch The Sweater Detective", "Arne & Carlos in Setesdal", "https://arnecarlos.com/?p=7666"]]],
  ["The Photographer", "camera", [["Shoot Copenhagen Negative", "Recipe for your X-T30 III", FUJI + "tag/classic-negative-recipe/"], ["Try a rainy day recipe", "12 of them, very Stavanger", FUJI + "2026/02/04/12-fujifilm-recipes-for-rainy-days/"],
    ["Shoot Classic Retro", "Classic Negative, strong grain", FUJI + "2026/07/11/classic-retro-a-fujifilm-recipe-for-fifth-generation-cameras/"]]],
  ["The Chess Player", "horse", [["Watch Queen of Chess", "Judit Polgár, Netflix, 94 min", "https://www.netflix.com/title/81749912"], ["Replay Polgár v Kasparov", "Her 2002 win, move by move", "https://www.chess.com/article/view/judit-polgar-vs-garry-kasparov-1-0"],
    ["One game, no rematch", "Win or lose, then close it", "https://www.chess.com/play"]]],
  ["The Newcomer", "translate", [["Invite someone på norsk", "A 4 min lesson, then do it", EPISODE + "37kwYCu5Wd4eEzzYq5ddqI"], ["Play Ompa til du dør", "Kaizers Orchestra, sing along", SONG + "1yqiLScSRfdnhK5lf590yT"],
    ["Hear Tula Tenker Høyt", "Episode 24, motivation, 22 min", EPISODE + "2uRNhy4DyLSlsSCX3G3c2b"], ["One Duolingo lesson", "Just one, it counts", "https://www.duolingo.com/learn"]]],
  ["The Folk Dancer", "music-notes", [["Play Besh o droM, loud", "Ha megfogom az ördögöt, 4:56", SONG + "5M2wWxzAccDcuAbjLdTs8V"], ["Play Most múlik pontosan", "Csík Zenekar, 4:49", SONG + "4vRZvU8mTmJ9Ki78y6L1Um"], ["Watch a wild halling", "Hallgrim Hansegård of Frikar", "https://vimeo.com/67978407"],
    ["Teach a friend csárdás", "First steps video, in English", "https://welovebudapest.com/en/article/2019/01/31/learn-hungarian-folk-dance-with-new-video-for-english-speakers/"], ["Slow dance to The Luckiest", "Ben Folds, from About Time", SONG + "1fujSajijBpJlr5mRGKHJN"]]],
  ["The Collector", "guitar", [["Meet the Hardanger fiddle", "The Strad’s video intro", "https://thestrad.com/video/introduction-to-the-hardanger-fiddle/12986.article"], ["Watch Northern Resonance", "Nordic strings, full concert", "https://blogs.loc.gov/folklife/2024/04/homegrown-plus-northern-resonance/"],
    ["Read up on the tekerő", "Hungary’s own hurdy-gurdy", "https://magyarmuseum.org/hungarian-folk-instruments/hurdy-gurdy-tekero/"], ["Play what you can’t play", "Any one off your shelf", "https://www.youtube.com/results?search_query=learn+a+folk+instrument"]]],
  ["The Stargazer", "moon-stars", [["Play Holst’s Saturn", "Capricorn’s planet, 8:43", SONG + "4NtdoPNKkcjyf9HJS1s3A3"], ["Play Gula Gula in the dark", "Mari Boine, in Sámi, 3:43", SONG + "32BSP1ZPvuNLHuKVgyixU7"], ["Find the moon tonight", "@moon", "https://www.timeanddate.com/astronomy/norway/stavanger"]]],
  ["The Traveller", "airplane-tilt", [["Plan the Bèrnia loop", "Costa Blanca, 10 km, 4 hours", "https://www.komoot.com/smarttour/e1351360440/sierra-de-bernia-loop-trail"], ["Plan Roque Nublo", "Gran Canaria, 4.7 km loop", "https://www.komoot.com/smarttour/e1467741545/roque-nublo-loop-gran-canaria"],
    ["Plan Faro de l’Albir", "Costa Blanca, 5 km, 2 hours", "https://weather2travel.com/blog/costa-blanca-walking-trails-and-hiking-routes/"]]],
  ["The Founder", "storefront", [["Read how Selbu mittens won", "One knitter, then an industry", "https://arnecarlos.com/?p=9979"], ["Hear Yarn Library, S3 E12", "On making a living from knitting", EPISODE + "4oiHxUsCS7hwxWHPQBIy4r"], ["Ten minutes for Lucza", "One new photo for @lucza.design", "https://www.instagram.com/lucza.design/"]]],
  ["The Gamer", "game-controller", [["Play Down by the River", "Baldur’s Gate 3 score, 2:22", SONG + "4H1FlITv3PMErUOyQYgUDK"], ["Try SKALD, a Norwegian RPG", "8-bit looks, one developer", "https://store.steampowered.com/app/1069160"], ["Blast Jin’s Tekken 3 theme", "Rock cover by Lufca, 3:04", SONG + "5zUHm8TphfPi1tu3QJcUE7"]]],
  ["The Volunteer", "ticket", [["See what’s on at Folken", "Pick one gig, bring a friend", "https://www.folken.no/folken/program"], ["Play Eg vil ha deg", "Valkyrien Allstars, fiddles, 3:01", SONG + "5rcFVYaIod3LAvCuFhzbNN"]]],
];
const GO = [["Instagram", "camera", "https://www.instagram.com/lucsaa/"], ["LinkedIn", "briefcase", "https://www.linkedin.com/feed/"], ["Duolingo", "translate", "https://www.duolingo.com/learn"], ["Chess", "horse", "https://www.chess.com/play"]];
// Petrol when there is a walk in the day, warm brown when it is a day to knit: the 2 ends of Luca's wallpaper.
const WALK = { light: "#1C4650", dark: "#12313A" }, KNIT = { light: "#5E2F24", dark: "#3A1C15" };
const INK = "#FFFFFF", SOFT = "#FFFFFFD0", WELL = "#FFFFFF21", CORAL = "#FFB59E";

// parts and dates of the kit, as they are
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const draw = (d, w, h, paint) => Path({ d, width: w, height: h, ...paint });
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o });
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    round: (icon, label, action, args, o = {}) => Button({ action, args }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o })),
    tile: (name, o = {}) => Icon(name, { font: 20, color: accent, width: 36, height: 36, background: well, cornerRadius: 12, ...o }),
    hero: (label, value, font = 34, o = {}) => VStack({ align: "leading", spacing: 2 }, t(label, 15, "regular", { color: gray }), t(value, font, "bold", { contentTransition: "numericText", accentable: true, ...o })),
    pair: (title, line, font = 15, o = {}) => VStack({ align: "leading", spacing: font > 13 ? 6 : 4, maxWidth: "infinity", frameAlign: "leading" }, t(title, font, "semibold", o), line ? t(line, font, "regular", { color: gray, ...o }) : null),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));

// The sign that the moon stands in: its longitude from the main terms of Meeus, chapter 47, right to about 0.2 degrees.
const SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
const moonSign = now => {
  const T = (now / DAY + 2440587.5 - 2451545) / 36525, s = d => Math.sin(d * Math.PI / 180), D = 297.8502 + 445267.1115 * T, M = 357.5291 + 35999.0503 * T, A = 134.9634 + 477198.8675 * T, F = 93.2721 + 483202.0175 * T;
  const at = 218.3165 + 481267.8813 * T + 6.2888 * s(A) + 1.274 * s(2 * D - A) + 0.6583 * s(2 * D) + 0.2136 * s(2 * A) - 0.1851 * s(M) - 0.1143 * s(2 * F) + 0.0588 * s(2 * D - 2 * A) + 0.0571 * s(2 * D - M - A) + 0.0533 * s(2 * D + A) + 0.0458 * s(2 * D - M) - 0.0409 * s(M - A) - 0.0347 * s(D) - 0.0304 * s(M + A);
  return SIGNS[Math.floor((at % 360 + 360) % 360 / 30)];
};

// THE DAY. A column i is the hour FIRST + i. An hour is good for a walk if it is light, dry and not a gale.
const isLight = (d, i) => { const mid = d.h0 + (i + 0.5) * HOUR; return mid > d.rise && mid < d.set; };
const isGood = (d, i) => isLight(d, i) && d.r[i] <= DRY && d.v[i] < GALE;
const runOf = (d, from = 0) => { let best = null, a = -1; for (let i = Math.max(0, from); i <= N; i++) { if (i < N && isGood(d, i)) { if (a < 0) a = i; } else if (a >= 0) { if (!best || i - a > best[1] - best[0]) best = [a, i]; a = -1; } } return best; };
const high = (d, i) => (!isLight(d, i) ? 0 : d.v[i] >= GALE ? 1 : d.r[i] <= DRY ? ROWS : d.r[i] <= 0.3 ? 3 : d.r[i] <= 1 ? 2 : 1);
const spanOf = (ctx, [a, b]) => { const x = FIRST + a, y = FIRST + b, h = v => (v + 11) % 12 + 1; return ctx.units.hours === 12 ? h(x) + "-" + h(y) + (y % 24 < 12 ? " am" : " pm") : x + "-" + y; };
const clock = (ctx, ms) => formatOf(ctx.units.hours === 12 ? "en-US" : "en-GB", { hour: ctx.units.hours === 12 ? "numeric" : "2-digit", minute: "2-digit", hour12: ctx.units.hours === 12, timeZone: ZONE }).format(new Date(ms));
const deg = (ctx, v) => (ctx.units.temperature === "fahrenheit" ? Math.round(v * 1.8 + 32) + "°F" : Math.round(v) + "°C");
const midday = (d, run) => d.t[run ? Math.floor((run[0] + run[1] - 1) / 2) : 5];

const look = ctx => {
  const today = dayOf(ctx.now, ZONE), days = (ctx.state.w?.days ?? []).filter(d => d.d >= today);
  if (!days.length || days[0].d !== today) return null;
  const i0 = Math.max(0, Math.floor((ctx.now - days[0].h0) / HOUR)), rest = Array.from({ length: N }, (_, i) => i).some(i => i >= i0 && isLight(days[0], i));
  const at = rest || days.length < 2 ? 0 : 1, d = days[at], when = at ? "tomorrow" : "today", run = runOf(d, at ? 0 : i0), live = !at && run && run[0] === i0 && ctx.now >= d.h0;
  const windy = !run && d.r.every((r, i) => !isLight(d, i) || r <= DRY);
  const dusk = Math.min(N - 1, Math.max(0, Math.floor((d.set - HOUR / 2 - d.h0) / HOUR))), golden = d.c[dusk] <= 2;   // golden light only under a sky that lets the sun through
  return { d, run, when, live, label: run ? (live ? "Walk until" : "Walk " + when) : (windy ? "Windy " : "Wet ") + when, value: !run ? "Knit" : live ? clock(ctx, d.h0 + run[1] * HOUR) : spanOf(ctx, run), short: !run ? "Knit" : spanOf(ctx, run).split(" ")[0],
    temp: deg(ctx, midday(d, run)), sky: run ? "dry" : windy ? "windy" : "rain", glow: (golden ? "Golden light " : "Sunset ") + clock(ctx, d.set - (golden ? HOUR : 0)), now: at || ctx.now < d.h0 ? -1 : i0, next: days.slice(at + 1) };
};
// A new side each day and at each tap. A side that comes back brings its next pick.
const cardOf = ctx => { const today = dayOf(ctx.now, ctx.timeZone), n = ctx.state.day === today ? ctx.state.n : 0, [name, icon, picks] = DECK[(today * 5 + n * 7) % DECK.length];
  const [what, more, url] = picks[(today + Math.floor(today / 12) + Math.floor(n / 12)) % picks.length]; return { name, icon, what, url, more: more === "@moon" ? "It stands in " + moonSign(ctx.now) : more }; };

// THE KNIT. V stitches, 16 across and 5 high. An hour grows out of the lower edge: 5 high is light and dry. The hours of the walk have the accent.
const knit = (look, w, h, accent) => {
  const cw = w / N, step = h / (ROWS + 0.26), drop = step * 1.26, fat = cw * 0.34, sets = { cloth: [], day: [], walk: [] };
  for (let i = 0; i < N; i++) { const up = look ? high(look.d, i) : 0, on = look?.run && i >= look.run[0] && i < look.run[1];
    for (let r = 0; r < ROWS; r++) { const y = h - drop - r * step, leaf = side => { const X = v => (i * cw + (side ? cw - v : v)) / w; return [["M", X(cw * 0.12), y / h], ["Q", X(cw * 0.29 + fat), (y + drop * 0.3) / h, X(cw * 0.46), (y + drop) / h], ["Q", X(Math.max(0, cw * 0.29 - fat)), (y + drop * 0.7) / h, X(cw * 0.12), y / h], ["Z"]]; };
      sets[r >= up ? "cloth" : on ? "walk" : "day"].push(...leaf(0), ...leaf(1)); } }
  const lay = (d, fill) => Array.from({ length: Math.ceil(d.length / 200) }, (_, k) => draw(d.slice(k * 200, k * 200 + 200), w, h, { fill }));
  return ZStack({ width: w, height: h, label: "Knitted hours of the day" }, lay(sets.cloth, "#FFFFFF33"), lay(sets.day, "#FFFFFF99"), lay(sets.walk, accent));
};
// The knit with a dot under this hour and the hours below it.
const strip = (ctx, look, w, h, s) => { const cw = w / N;
  return VStack({ align: "leading", spacing: 3, width: w }, knit(look, w, h, s.accent),
    ZStack({ align: "topLeading", width: w, height: 5, frameAlign: "topLeading" }, Circle({ width: 5, height: 5, fill: INK, hidden: !look || look.now < 0 || look.now >= N, offset: { x: Math.max(0, Math.min(N - 1, look?.now ?? 0)) * cw + cw / 2 - 2.5 } })),
    ZStack({ align: "topLeading", width: w, height: 16, frameAlign: "topLeading" }, [9, 12, 15, 18, 21].map(v => s.second(ctx.units.hours === 12 ? (v + 11) % 12 + 1 : v, 13, { width: 24, offset: { x: (v - FIRST + 0.5) * cw - 12 } })))); };

widget = {
  layout: 2,
  initialState: { w: null, day: 0, n: 0 },
  refreshMinutes: 60,
  async load(ctx) {
    const r = await fetch(API);
    if (!r.ok) throw new Error("HTTP " + r.status + " for forecast: " + (await r.text()).slice(0, 200));
    const j = await r.json(), hourOf = ms => +formatOf("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: ZONE }).format(new Date(ms)), days = j.daily.time.map((s, i) => ({ d: dayOf(s * 1000, ZONE), rise: j.daily.sunrise[i] * 1000, set: j.daily.sunset[i] * 1000, h0: 0, t: [], r: [], v: [], c: [] }));
    j.hourly.time.forEach((s, i) => { const ms = s * 1000, h = hourOf(ms) - FIRST, d = days.find(x => x.d === dayOf(ms, ZONE)); if (!d || h < 0 || h >= N) return;
      if (h === 0) d.h0 = ms; d.t[h] = j.hourly.temperature_2m[i] ?? 0; d.r[h] = j.hourly.precipitation[i] ?? 0; d.v[h] = j.hourly.wind_speed_10m[i] ?? 0; d.c[h] = j.hourly.weather_code[i] ?? 3; });
    ctx.state.w = { at: ctx.now, days: days.filter(d => d.h0 && d.t.length === N) };
  },
  actions: {
    draw(ctx) { const today = dayOf(ctx.now, ctx.timeZone); if (ctx.state.day !== today) { ctx.state.day = today; ctx.state.n = 0; } ctx.state.n = (ctx.state.n + 1) % (DECK.length * 60); },
    async refresh(ctx) { await widget.load(ctx); },
  },
  leftOut: { small: ["draw", "refresh"], medium: ["refresh"] },
  timeline(ctx) { const next = Math.ceil((ctx.now + 1000) / HOUR) * HOUR; return Array.from({ length: 6 }, (_, i) => ({ at: next + i * HOUR, state: {} })); },
  lockScreen: {
    circular: ctx => { const l = look(ctx); return VStack({ spacing: 1 }, Icon(l && l.run ? "footprints" : "yarn", { font: 17, style: "fill", label: l && l.run ? "Walk" : "Knit" }), Text(l ? l.short : "Soon", { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6 })); },
    rectangular: ctx => { const l = look(ctx); return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
      Text(l ? (l.run ? l.label + " " + l.value : "Knit, " + l.label.toLowerCase()) : "Walk or knit?", { font: 15, weight: "semibold", lineLimit: 1 }), Text(l ? l.temp + ", " + l.sky : "Stavanger", { font: 15, lineLimit: 1 }), Text(cardOf(ctx).name, { font: 15, lineLimit: 1, color: "secondary" })); },
    inline: ctx => { const l = look(ctx); return Text(l ? (l.run ? l.label + " " + l.value : "Knit, " + l.label.toLowerCase()) : "Walk or knit?", { lineLimit: 1 }); },
  },
  render(ctx) {
    const f = ctx.family, l = look(ctx), W = ctx.width - 40, s = system({ ground: l && !l.run ? KNIT : WALK, well: WELL, ink: INK, gray: SOFT, accent: CORAL }), { t, second, hero, pair, round, tile, root } = s;
    const card = cardOf(ctx), LEFT = { maxWidth: "infinity", frameAlign: "leading" }, value = l ? l.value : "Walk or knit?", label = l ? l.label : "Stavanger";
    const top = font => hero(label, value, l ? font : 17, { minScale: 0.7 });
    if (f === "small") return VStack({ ...root, align: "leading", spacing: 0 }, HStack({ align: "top", spacing: 4, ...LEFT }, VStack({ align: "leading", height: 62, ...LEFT }, top(34))),
      Spacer({ minLength: 0 }), knit(l, W, 36, CORAL), Spacer({ minLength: 0 }), second(l ? l.temp + ", Stavanger" : "Forecast soon", 13));
    // Large has room for the detail too, as a third line.
    const words = full => (full ? VStack({ align: "leading", spacing: 6, ...LEFT }, t(card.name, 15, "semibold"), t(card.what, 15, "regular"), second(card.more, 13)) : pair(card.name, card.what, 13));
    const drawn = (full, size) => HStack({ spacing: 8, height: size, ...LEFT }, Link(card.url, { maxWidth: "infinity" }, HStack({ spacing: 12, ...LEFT }, tile(card.icon), words(full))), round("shuffle", "Draw another card", "draw", {}, { frameAlign: "trailing" }));
    if (f === "medium") return VStack({ ...root, align: "leading", spacing: 0 }, HStack({ align: "top", spacing: 12, height: 78, ...LEFT },
      VStack({ align: "leading", spacing: 4, ...LEFT }, VStack({ align: "leading", height: 54, ...LEFT }, top(28)), second(l ? l.glow.replace("Golden light", "Golden") : "Forecast soon", 15)), strip(ctx, l, 168, 51, s)),
      Spacer({ minLength: 0 }), drawn(false, 36));
    const xl = f === "extraLarge", stale = l && ctx.now - ctx.state.w.at > 3 * HOUR;
    const facts = VStack({ align: "leading", spacing: 6, width: 148, frameAlign: "leading" }, second(l ? l.temp + ", " + l.sky : "Forecast soon"), second(l ? l.glow : "Light and rain"), second("Moon in " + moonSign(ctx.now)));
    const head = HStack({ spacing: 8, height: 32, ...LEFT }, t("Luca in Stavanger", 17, "semibold", LEFT), stale ? Text({ date: ctx.state.w.at, style: "relative" }, { font: 13, color: SOFT, fixedSize: true, lineLimit: 1 }) : null, round("arrow-clockwise", "Refresh", "refresh", {}, { frameAlign: "trailing" }));
    const go = HStack({ spacing: 8, margin: { horizontal: -4 } }, GO.map(([name, icon, url]) => Link(url, { maxWidth: "infinity" }, VStack({ spacing: 4, height: 56, maxWidth: "infinity" }, Icon(icon, { font: 17, color: INK, height: 36, maxWidth: "infinity", background: WELL, cornerRadius: 12 }), t(name, 13, "regular")))));
    const body = [head, Spacer({ minLength: 0, height: 2 }), HStack({ align: "top", spacing: 12, height: 66, ...LEFT }, VStack({ align: "leading", ...LEFT }, top(34)), facts), Spacer({ height: 10 }), strip(ctx, l, W, 44, s), Spacer({ height: 10 }), drawn(true, 66)];
    if (!xl) return VStack({ ...root, align: "leading", spacing: 0, padding: { top: 0, leading: 4, trailing: 4, bottom: 4 } }, body, Spacer({ minLength: 8 }), go);
    const rows = (l ? l.next : []).slice(0, 4).map(d => { const run = runOf(d); return HStack({ spacing: 12, height: 36, ...LEFT }, Icon(run ? "footprints" : "yarn", { font: 17, color: CORAL }), t(sayDay(d.d, "en", { weekday: "short" }), 15, "semibold", { width: 44, frameAlign: "leading" }), t(run ? "Walk " + spanOf(ctx, run) : "Knit", 15, "regular", LEFT), second(deg(ctx, midday(d, run)), 15, { width: 48, frameAlign: "trailing" })); });
    return VStack({ ...root, align: "leading", spacing: 0, padding: { top: 0, leading: 4, trailing: 4, bottom: 4 } }, body, Spacer({ height: 14 }), go, Spacer({ height: 12 }),
      rows.length ? List({ id: "days", spacing: 0 }, Header({ height: 32 }, t("Next days", 17, "semibold", LEFT)), rows) : VStack({ spacing: 8, ...FULL }, Icon("yarn", { font: 34, style: "duotone", color: INK, fill: CORAL }), second("Days ahead come soon")));
  },
};
