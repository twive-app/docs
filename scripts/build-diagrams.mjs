// Builds the diagrams in images/diagrams/ (English) and images/diagrams/de/ (German) as SVG files – text in Neulis Neue converted to outlines (no font file
// needed to show them), in the colors of the dark site. The pages show them with <img src="/images/diagrams/….svg">.
//   npm run diagrams -- <Neulis_Neue_Bold.otf> <Neulis_Neue_Regular.otf>
// The .otf files aren't in the repository – use your licensed copies.
import opentype from "opentype.js";
import {readFileSync, writeFileSync, mkdirSync} from "node:fs";

const [, , boldFile, regularFile, outDir = "images/diagrams"] = process.argv;
if (!boldFile || !regularFile) {
    console.error("Usage: npm run diagrams -- <Neulis_Neue_Bold.otf> <Neulis_Neue_Regular.otf>");
    process.exit(1);
}
const load = f => { const b = readFileSync(f); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
const fonts = {bold: load(boldFile), regular: load(regularFile)};

// German texts of the diagrams in images/diagrams/de/ – every string the English ones show, except code and names.
// A missing entry stops the build.
const german = {
    "one conduit": "ein Conduit",
    "per app": "pro App",
    "subscribes, verifies,": "abonniert, prüft,",
    "sessions in Redis": "Sessions in Redis",
    "Your app": "Deine App",
    "no public endpoint": "kein öffentlicher",
    "of its own": "Endpunkt nötig",
    "webhook": "Webhook",
    "Twitch EventSub sends webhooks to the EventSub Gateway, which forwards the events to your app over a WebSocket": "Twitch EventSub schickt Webhooks an das EventSub Gateway, das die Events über einen WebSocket an deine App weiterleitet",
    "connect": "verbinden",
    "clientId, clientSecret, filters": "clientId, clientSecret, Filter",
    "sessionId, accessToken, authorized users": "sessionId, accessToken, autorisierte Nutzer",
    "the last s": "das letzte s",
    "your events – s = 1, 2, 3 …": "deine Events – s = 1, 2, 3 …",
    "The connection drops – the session waits 2 minutes by default": "Die Verbindung bricht ab – die Session wartet standardmäßig 2 Minuten",
    "connect again": "erneut verbinden",
    "sessionId, seq = the last s": "sessionId, seq = das letzte s",
    "missed events": "verpasste Events",
    "with their original s": "mit ihrem ursprünglichen s",
    "every heartbeatInterval": "alle heartbeatInterval",
    "Your client": "Dein Client",
    "Sequence of a connection: connect, HELLO, IDENTIFY, READY, heartbeats and events; after a disconnect: connect again, HELLO, RESUME, the missed events and RESUMED": "Ablauf einer Verbindung: verbinden, HELLO, IDENTIFY, READY, Heartbeats und Events; nach einem Abbruch: erneut verbinden, HELLO, RESUME, die verpassten Events und RESUMED",
    "Your server": "Dein Server",
    "webhooks": "Webhooks",
    "Your apps": "Deine Apps",
    "WebSocket clients": "WebSocket-Clients",
    "Reverse proxy": "Reverse Proxy",
    "never public": "nie öffentlich",
    "Layout of a self-hosted gateway: Twitch and your apps reach the reverse proxy over TLS, the proxy forwards api.example.com to SERVER_PORT and gateway.example.com to GATEWAY_PORT, the gateway uses a Redis that is never public": "Aufbau eines selbst gehosteten Gateways: Twitch und deine Apps erreichen den Reverse Proxy über TLS, der Proxy leitet api.example.com an SERVER_PORT und gateway.example.com an GATEWAY_PORT weiter, das Gateway nutzt ein Redis, das nie öffentlich ist",
    "Your apps' clients": "Clients deiner Apps",
    "Load balancer": "Load Balancer",
    "a new WebSocket goes to the instance with the fewest": "ein neuer WebSocket geht an die Instanz mit den wenigsten",
    "Instance A": "Instanz A",
    "Instance B": "Instanz B",
    "Instance C": "Instanz C",
    "holds the connection": "hält die Verbindung",
    "of your client": "deines Clients",
    "other clients": "andere Clients",
    "receives the webhook": "empfängt den Webhook",
    "sessions, replay buffers, locks, request buckets, Pub/Sub": "Sessions, Replay-Buffer, Locks, Request-Buckets, Pub/Sub",
    "any instance": "jede Instanz",
    "publish": "publish",
    "deliver to A": "an A ausliefern",
    "Several instances: clients and Twitch's webhooks reach any instance through the load balancer; the instance that receives an event hands it over Redis Pub/Sub to the instance that holds the client's connection; all share one Redis": "Mehrere Instanzen: Clients und Twitchs Webhooks erreichen über den Load Balancer jede Instanz; die Instanz, die ein Event empfängt, gibt es über Redis Pub/Sub an die Instanz mit der Verbindung des Clients weiter; alle teilen sich ein Redis",
    "Channel (user id)": "Kanal (User-ID)",
    "Process with shard": "Prozess mit Shard",
    "no channel (e.g. drops)": "kein Kanal (z. B. Drops)",
    "always shard 0": "immer Shard 0",
    "A session without a shard gets every channel – next to the sharded ones": "Eine Session ohne Shard bekommt jeden Kanal – neben den geshardeten",
    "Sharding with three shards: each channel goes to the process whose shard is its user id modulo 3; events of no channel go to shard 0; a session without a shard gets every channel": "Sharding mit drei Shards: Jeder Kanal geht an den Prozess, dessen Shard seine User-ID modulo 3 ist; Events ohne Kanal gehen an Shard 0; eine Session ohne Shard bekommt jeden Kanal",
    "what your users allowed": "was deine Nutzer erlaubt haben",
    "chat messages": "Chat-Nachrichten",
    "follows": "Follows",
    "subscriptions": "Subs",
    "cheers": "Cheers",
    "subscribed at Twitch, per app": "bei Twitch abonniert, pro App",
    "events – per session": "events – pro Session",
    "Chat bot": "Chat-Bot",
    "Alert service": "Alert-Dienst",
    "Cheers are allowed, but not in subscriptionTypes – the gateway doesn't subscribe them": "Cheers sind erlaubt, aber nicht in subscriptionTypes – das Gateway abonniert sie nicht",
    "Filters: the scopes decide what the gateway can subscribe to, subscriptionTypes what it subscribes to at Twitch for the whole application, events what reaches one session – e.g. a chat bot gets chat messages, an alert service follows and subscriptions": "Filter: Die Scopes entscheiden, was das Gateway abonnieren kann, subscriptionTypes, was es bei Twitch für die ganze Anwendung abonniert, events, was eine Session erreicht – z. B. bekommt ein Chat-Bot Chat-Nachrichten, ein Alert-Dienst Follows und Subs",
    "500 – background work": "500 – Hintergrundarbeit",
    "200 – your own calls": "200 – eigene Aufrufe",
    "Twitch's request bucket of one app: 800 points, refilled over a minute": "Twitchs Request-Bucket einer App: 800 Punkte, über eine Minute aufgefüllt",
    "the gateway's part: TWITCH_RATE_LIMIT_SHARE = 0.75 → 600 points": "Teil des Gateways: TWITCH_RATE_LIMIT_SHARE = 0.75 → 600 Punkte",
    "background work": "Hintergrundarbeit",
    "subscribing users, resyncs –": "Nutzer abonnieren, Resyncs –",
    "stops at the reserve": "stoppt bei der Reserve",
    "reserve": "Reserve",
    "kept for IDENTIFY, RESUME": "bleibt für IDENTIFY, RESUME",
    "and /twitch/subscriptions": "und /twitch/subscriptions",
    "By default the share is 1 (all 800 points) and the reserve 100": "Standardmäßig ist der Anteil 1 (alle 800 Punkte) und die Reserve 100",
    "Twitch's request bucket of an app: 800 points a minute; with TWITCH_RATE_LIMIT_SHARE 0.75 the gateway uses 600 of them, background work stops at the reserve of 100 points kept for IDENTIFY, RESUME and /twitch/subscriptions, and 200 points stay free for your own calls": "Twitchs Request-Bucket einer App: 800 Punkte pro Minute; mit TWITCH_RATE_LIMIT_SHARE 0.75 nutzt das Gateway 600 davon, Hintergrundarbeit stoppt bei der Reserve von 100 Punkten für IDENTIFY, RESUME und /twitch/subscriptions, und 200 Punkte bleiben frei für deine eigenen Aufrufe",
    "last client gone": "letzter Client weg",
    "day 0": "Tag 0",
    "day 30": "Tag 30",
    "day 180": "Tag 180",
    "No client connected": "Kein Client verbunden",
    "conduit and subscriptions stay;": "Conduit und Subscriptions",
    "events reach no client": "bleiben; Events erreichen",
    "Conduit deleted": "Conduit gelöscht",
    "with every subscription –": "mit allen Subscriptions –",
    "users are kept; the next": "Nutzer bleiben; das nächste",
    "IDENTIFY sets it all up again": "IDENTIFY richtet alles neu ein",
    "App removed": "App entfernt",
    "from Redis, users included –": "aus Redis, mit den Nutzern –",
    "they all have to authorize": "alle müssen deine App",
    "your app again": "erneut autorisieren",
    "Checked hourly – a connection that stays open counts as use. 0 turns a step off.": "Stündlich geprüft – eine offene Verbindung zählt als Nutzung. 0 schaltet einen Schritt ab.",
    "Users who authorize your app while its conduit is gone are missed – they have to authorize again.": "Wer deine App autorisiert, solange ihr Conduit weg ist, fehlt – und muss erneut autorisieren.",
    "Inactive apps: after GATEWAY_INACTIVE_APP_DAYS (30) without a client the conduit and its subscriptions are deleted, the users are kept; after GATEWAY_APP_RETENTION_DAYS (180) the app is removed completely and all users have to authorize again": "Inaktive Apps: Nach GATEWAY_INACTIVE_APP_DAYS (30) ohne Client werden der Conduit und seine Subscriptions gelöscht, die Nutzer bleiben; nach GATEWAY_APP_RETENTION_DAYS (180) wird die App vollständig entfernt und alle Nutzer müssen erneut autorisieren"
};
let language = "en";
/** The text in the language being built. */
const L = (str) => {
    if (language === "en") return str;
    if (!(str in german)) throw new Error(`No German text for "${str}"`);
    return german[str];
};

const themes = {
    dark: {
        bg: "#18171E", border: "#28263A", ink: "#F4F3FA", muted: "#A9A6BD", primary: "#A49CFF",
        box: "#111114", boxStroke: "#3A3456", main: "#241F45", mainStroke: "#A49CFF",
        line: "#4A4560", tag: "#241F45", note: "#2E2614", noteStroke: "#6B5520", noteText: "#F2D49B",
    },
};

/** Text as an outlined path; anchor start | middle | end. */
function text(str, x, y, size, weight, fill, anchor = "start") {
    const font = fonts[weight];
    const width = font.getAdvanceWidth(str, size);
    const x0 = anchor === "middle" ? x - width / 2 : anchor === "end" ? x - width : x;
    return {svg: `<path fill="${fill}" d="${font.getPath(str, x0, y, size).toPathData(2)}"/>`, width};
}

/** Several pieces on one line, centred together: [{str, size, weight, color, gap}]. */
function line(pieces, cx, y, t) {
    const widths = pieces.map(p => fonts[p.weight].getAdvanceWidth(p.str, p.size) + (p.gap ?? 0));
    let x = cx - widths.reduce((a, b) => a + b, 0) / 2;
    return pieces.map((p, i) => { const out = text(p.str, x + (p.gap ?? 0), y, p.size, p.weight, t[p.color]).svg; x += widths[i]; return out; }).join("");
}

const arrow = (x1, y, x2, color) => {
    const dir = x2 > x1 ? 1 : -1, tip = x2, base = x2 - dir * 10;
    return `<line x1="${x1}" y1="${y}" x2="${base}" y2="${y}" stroke="${color}" stroke-width="2"/>`
        + `<path d="M${base},${y - 5.5} L${tip},${y} L${base},${y + 5.5} z" fill="${color}"/>`;
};

const frame = (W, H, t, label, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
<title>${label}</title>
<rect x="0.75" y="0.75" width="${W - 1.5}" height="${H - 1.5}" rx="16" fill="${t.bg}" stroke="${t.border}" stroke-width="1.5"/>
${body}
</svg>
`;

function flow(t) {
    const W = 680, H = 200, bw = 150, y = 50, h = 100;
    const xs = [24, 265, 506];
    const boxes = [
        ["Twitch EventSub", [L("one conduit"), L("per app")], false],
        ["EventSub Gateway", [L("subscribes, verifies,"), L("sessions in Redis")], true],
        [L("Your app"), [L("no public endpoint"), L("of its own")], false],
    ];
    let s = "";
    boxes.forEach(([title, sub, main], i) => {
        const x = xs[i], cx = x + bw / 2;
        s += `<rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="14" fill="${main ? t.main : t.box}" stroke="${main ? t.mainStroke : t.boxStroke}" stroke-width="1.5"/>`;
        s += text(title, cx, y + 38, 14, "bold", t.ink, "middle").svg;
        sub.forEach((l, j) => { s += text(l, cx, y + 62 + j * 18, 12.5, "regular", t.muted, "middle").svg; });
    });
    [[xs[0] + bw, xs[1], L("webhook"), "HTTPS"], [xs[1] + bw, xs[2], "WebSocket", "wss://"]].forEach(([a, b, top, bottom]) => {
        s += arrow(a + 6, y + h / 2, b - 6, t.primary);
        s += text(top, (a + b) / 2, y + h / 2 - 10, 12.5, "bold", t.primary, "middle").svg;
        s += text(bottom, (a + b) / 2, y + h / 2 + 22, 12, "regular", t.muted, "middle").svg;
    });
    return frame(W, H, t, L("Twitch EventSub sends webhooks to the EventSub Gateway, which forwards the events to your app over a WebSocket"), s);
}

function lifecycle(t) {
    const W = 680, cx = 130, gx = 550, mid = (cx + gx) / 2;
    const rows = [
        ["c", L("connect"), "", "wss://gateway.example.com/?v=1"],
        ["g", "HELLO", "op 0", "heartbeatInterval"],
        ["c", "IDENTIFY", "op 1", L("clientId, clientSecret, filters")],
        ["g", "READY", "op 3", L("sessionId, accessToken, authorized users")],
        ["loop"],
        ["c", "HEARTBEAT", "op 4", L("the last s")],
        ["g", "HEARTBEAT_ACK", "op 5", ""],
        ["endloop"],
        ["g", "DISPATCH", "op 3", L("your events – s = 1, 2, 3 …")],
        ["note", L("The connection drops – the session waits 2 minutes by default")],
        ["c", L("connect again"), "", ""],
        ["g", "HELLO", "op 0", ""],
        ["c", "RESUME", "op 2", L("sessionId, seq = the last s")],
        ["g", L("missed events"), "op 3", L("with their original s")],
        ["g", "RESUMED", "op 3", "replayed, accessToken"],
    ];
    let body = "", y = 128, loopTop = 0;
    for (const r of rows) {
        if (r[0] === "loop") { loopTop = y - 12; y += 26; continue; }
        if (r[0] === "endloop") {
            body += `<rect x="48" y="${loopTop}" width="${W - 96}" height="${y - loopTop - 30}" rx="12" fill="none" stroke="${t.line}" stroke-width="1.5"/>`;
            const tag = text(L("every heartbeatInterval"), 62, loopTop + 17, 12, "regular", t.muted);
            body = body + `<rect x="48" y="${loopTop}" width="${tag.width + 28}" height="26" rx="12" fill="${t.tag}" stroke="${t.line}" stroke-width="1.5"/>` + tag.svg;
            y += 14; continue;
        }
        if (r[0] === "note") {
            body += `<rect x="48" y="${y - 8}" width="${W - 96}" height="38" rx="12" fill="${t.note}" stroke="${t.noteStroke}" stroke-width="1.5"/>`;
            body += text(r[1], W / 2, y + 16, 13, "bold", t.noteText, "middle").svg;
            y += 66; continue;
        }
        const [who, name, op, detail] = r;
        const [x1, x2, color] = who === "c" ? [cx, gx, t.primary] : [gx, cx, t.ink];
        body += arrow(x1, y, x2, color);
        const pieces = [{str: name, size: 14, weight: "bold", color: "ink"}];
        if (op) pieces.push({str: op, size: 11.5, weight: "regular", color: "muted", gap: 8});
        body += line(pieces, mid, y - 10, t);
        if (detail) { body += text(detail, mid, y + 21, 12.5, "regular", t.muted, "middle").svg; y += 64; }
        else y += 50;
    }
    const H = y + 4;
    let head = "";
    for (const [x, name, main] of [[cx, L("Your client"), false], [gx, "Gateway", true]]) {
        head += `<line x1="${x}" y1="78" x2="${x}" y2="${H - 24}" stroke="${t.line}" stroke-width="1.5" stroke-dasharray="4 5"/>`;
        head += `<rect x="${x - 86}" y="28" width="172" height="48" rx="12" fill="${main ? t.main : t.box}" stroke="${main ? t.mainStroke : t.boxStroke}" stroke-width="1.5"/>`;
        head += text(name, x, 58, 15, "bold", t.ink, "middle").svg;
    }
    return frame(W, H, t, L("Sequence of a connection: connect, HELLO, IDENTIFY, READY, heartbeats and events; after a disconnect: connect again, HELLO, RESUME, the missed events and RESUMED"), head + body);
}


/** An arrow in any direction, optionally dashed. */
const arrowTo = (x1, y1, x2, y2, color, dashed = false) => {
    const len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
    const bx = x2 - ux * 10, by = y2 - uy * 10, px = -uy * 5.5, py = ux * 5.5;
    return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${color}" stroke-width="2"${dashed ? ' stroke-dasharray="6 5"' : ""}/>`
        + `<path d="M${bx + px},${by + py} L${x2},${y2} L${bx - px},${by - py} z" fill="${color}"/>`;
};

/** A box with a title and optional lines below it. */
function box(t, x, y, w, h, title, sub = [], main = false, titleY = null) {
    const cx = x + w / 2, ty = titleY ?? y + h / 2 + (sub.length ? -sub.length * 9 + 5 : 5);
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${main ? t.main : t.box}" stroke="${main ? t.mainStroke : t.boxStroke}" stroke-width="1.5"/>`;
    s += text(title, cx, ty, 14, "bold", t.ink, "middle").svg;
    sub.forEach((l, i) => { s += text(l, cx, ty + 20 + i * 17, 12, "regular", t.muted, "middle").svg; });
    return s;
}

/** A small rounded tag with centred text. */
function pill(t, cx, cy, str, strong = false) {
    const w = fonts.bold.getAdvanceWidth(str, 12) + 22;
    return `<rect x="${cx - w / 2}" y="${cy - 14}" width="${w}" height="28" rx="14" fill="${strong ? t.main : t.bg}" stroke="${strong ? t.mainStroke : t.boxStroke}" stroke-width="1.2"/>`
        + text(str, cx, cy + 4.5, 12, "bold", t.ink, "middle").svg;
}

function layout(t) {
    const W = 680, H = 360;
    let s = "";
    // Internet | your server
    s += `<line x1="198" y1="24" x2="198" y2="${H - 20}" stroke="${t.line}" stroke-width="1.5" stroke-dasharray="4 5"/>`;
    s += text("Internet", 98, 32, 12, "bold", t.muted, "middle").svg;
    s += text(L("Your server"), 440, 32, 12, "bold", t.muted, "middle").svg;
    s += box(t, 20, 74, 150, 62, "Twitch EventSub", [L("webhooks")]);
    s += box(t, 20, 186, 150, 62, L("Your apps"), [L("WebSocket clients")]);
    s += box(t, 226, 48, 180, 226, L("Reverse proxy"), ["TLS"], false, 76);
    s += pill(t, 316, 132, "api.example.com");
    s += pill(t, 316, 220, "gateway.example.com");
    s += box(t, 466, 48, 194, 226, "EventSub Gateway", [], true, 76);
    s += pill(t, 563, 132, "SERVER_PORT 3000");
    s += pill(t, 563, 220, "GATEWAY_PORT 3001");
    s += box(t, 490, 300, 146, 48, "Redis", [], false, 330);
    s += text(L("never public"), 476, 330, 12, "regular", t.muted, "end").svg;
    s += arrowTo(170, 105, 248, 128, t.primary);
    s += text("HTTPS 443", 206, 98, 11.5, "bold", t.primary, "middle").svg;
    s += arrowTo(170, 217, 238, 220, t.primary);
    s += text("wss://", 212, 210, 11.5, "bold", t.primary, "middle").svg;
    s += arrowTo(392, 132, 492, 132, t.ink);
    s += arrowTo(400, 220, 484, 220, t.ink);
    s += text("127.0.0.1", 442, 122, 11, "regular", t.muted, "middle").svg;
    s += arrowTo(563, 274, 563, 298, t.ink);
    return frame(W, H, t, L("Layout of a self-hosted gateway: Twitch and your apps reach the reverse proxy over TLS, the proxy forwards api.example.com to SERVER_PORT and gateway.example.com to GATEWAY_PORT, the gateway uses a Redis that is never public"), s);
}

function instances(t) {
    const W = 680, H = 452;
    let s = "";
    s += box(t, 60, 24, 220, 56, L("Your apps' clients"));
    s += box(t, 400, 24, 220, 56, "Twitch EventSub");
    s += box(t, 60, 130, 560, 58, L("Load balancer"), [L("a new WebSocket goes to the instance with the fewest")]);
    const xs = [60, 250, 440], names = [L("Instance A"), L("Instance B"), L("Instance C")];
    const subs = [[L("holds the connection"), L("of your client")], [L("other clients")], [L("receives the webhook")]];
    xs.forEach((x, i) => { s += box(t, x, 244, 180, 72, names[i], subs[i], i !== 1); });
    s += box(t, 60, 372, 560, 58, "Redis", [L("sessions, replay buffers, locks, request buckets, Pub/Sub")]);
    s += arrowTo(170, 80, 170, 128, t.primary);
    s += text("WebSocket", 182, 109, 11.5, "bold", t.primary).svg;
    s += arrowTo(150, 188, 150, 242, t.primary);
    s += arrowTo(510, 80, 510, 128, t.ink);
    s += text(L("webhook"), 522, 109, 11.5, "bold", t.ink).svg;
    s += arrowTo(530, 188, 530, 242, t.ink);
    s += text(L("any instance"), 542, 220, 11.5, "regular", t.muted).svg;
    s += `<line x1="340" y1="316" x2="340" y2="372" stroke="${t.line}" stroke-width="1.5"/>`;
    s += arrowTo(530, 316, 530, 370, t.primary, true);
    s += text(L("publish"), 542, 348, 11.5, "bold", t.primary).svg;
    s += arrowTo(150, 372, 150, 318, t.primary, true);
    s += text(L("deliver to A"), 162, 348, 11.5, "bold", t.primary).svg;
    return frame(W, H, t, L("Several instances: clients and Twitch's webhooks reach any instance through the load balancer; the instance that receives an event hands it over Redis Pub/Sub to the instance that holds the client's connection; all share one Redis"), s);
}

function sharding(t) {
    const W = 680, H = 392;
    let s = "";
    s += text(L("Channel (user id)"), 119, 36, 12, "bold", t.muted, "middle").svg;
    s += text(L("Process with shard"), 561, 36, 12, "bold", t.muted, "middle").svg;
    s += pill(t, 340, 32, "shard = user id % 3", true);
    const left = [["141981764", 62], ["12826", 130], ["44322889", 198], [L("no channel (e.g. drops)"), 266]];
    left.forEach(([id, y]) => { s += box(t, 24, y, 190, 46, id); });
    const right = [["[2, 3]", 60, 85], ["[1, 3]", 140, 175], ["[0, 3]", 262, 289]];
    right.forEach(([sh, y]) => { s += box(t, 466, y, 190, 54, `shard ${sh}`, [], true); });
    const links = [[85, 87, "% 3 = 2"], [153, 167, "% 3 = 1"], [221, 182, "% 3 = 1"], [289, 289, L("always shard 0")]];
    links.forEach(([y1, y2, label]) => {
        s += arrowTo(214, y1, 464, y2, t.primary);
        s += text(label, 339, (y1 + y2) / 2 - 8, 11.5, "bold", t.primary, "middle").svg;
    });
    s += `<rect x="24" y="${H - 52}" width="${W - 48}" height="34" rx="12" fill="${t.note}" stroke="${t.noteStroke}" stroke-width="1.5"/>`;
    s += text(L("A session without a shard gets every channel – next to the sharded ones"), W / 2, H - 30, 12.5, "bold", t.noteText, "middle").svg;
    return frame(W, H, t, L("Sharding with three shards: each channel goes to the process whose shard is its user id modulo 3; events of no channel go to shard 0; a session without a shard gets every channel"), s);
}

/** Pills in a row, starting at x (or ending at x with align "end"); returns svg. */
function pills(t, x, cy, labels, align = "start", strong = false) {
    const ws = labels.map(l => fonts.bold.getAdvanceWidth(l, 12) + 22);
    const total = ws.reduce((a, b) => a + b, 0) + 8 * (labels.length - 1);
    let px = align === "end" ? x - total : align === "middle" ? x - total / 2 : x;
    return labels.map((l, i) => { const out = pill(t, px + ws[i] / 2, cy, l, strong); px += ws[i] + 8; return out; }).join("");
}

function filters(t) {
    const W = 680, H = 372;
    let s = "";
    const band = (x, y, w, h, title, sub, labels, main) => {
        let o = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${main ? t.main : t.box}" stroke="${main ? t.mainStroke : t.boxStroke}" stroke-width="1.5"/>`;
        o += text(title, x + 20, y + 32, 14, "bold", t.ink).svg;
        o += text(sub, x + 20, y + 52, 12, "regular", t.muted).svg;
        o += pills(t, x + w - 18, y + h / 2, labels, "end");
        return o;
    };
    s += band(20, 22, 640, 74, "Scopes", L("what your users allowed"), [L("chat messages"), L("follows"), L("subscriptions"), L("cheers")], false);
    s += arrowTo(340, 98, 340, 124, t.ink);
    s += band(70, 126, 540, 74, "subscriptionTypes", L("subscribed at Twitch, per app"), [L("chat messages"), L("follows"), L("subscriptions")], true);
    s += arrowTo(230, 202, 230, 234, t.primary);
    s += arrowTo(450, 202, 450, 234, t.primary);
    s += text(L("events – per session"), 340, 222, 12, "bold", t.primary, "middle").svg;
    for (const [x, title, labels] of [[110, L("Chat bot"), [L("chat messages")]], [350, L("Alert service"), [L("follows"), L("subscriptions")]]]) {
        s += `<rect x="${x}" y="236" width="220" height="92" rx="14" fill="${t.box}" stroke="${t.boxStroke}" stroke-width="1.5"/>`;
        s += text(title, x + 110, 266, 14, "bold", t.ink, "middle").svg;
        s += pills(t, x + 110, 298, labels, "middle", true);
    }
    s += text(L("Cheers are allowed, but not in subscriptionTypes – the gateway doesn't subscribe them"), W / 2, H - 18, 12, "regular", t.muted, "middle").svg;
    return frame(W, H, t, L("Filters: the scopes decide what the gateway can subscribe to, subscriptionTypes what it subscribes to at Twitch for the whole application, events what reaches one session – e.g. a chat bot gets chat messages, an alert service follows and subscriptions"), s);
}

function bucket(t) {
    const W = 680, H = 306, x0 = 40, bw = 600, k = bw / 800;
    const seg = [[500, L("500 – background work"), t.main, t.mainStroke], [100, "100", t.primary, t.primary], [200, L("200 – your own calls"), t.box, t.boxStroke]];
    let s = "";
    s += text(L("Twitch's request bucket of one app: 800 points, refilled over a minute"), W / 2, 38, 14, "bold", t.ink, "middle").svg;
    // Bracket over the gateway's part
    const gx2 = x0 + 600 * k;
    s += `<path d="M${x0},84 V76 H${gx2} V84" fill="none" stroke="${t.primary}" stroke-width="1.5"/>`;
    s += text(L("the gateway's part: TWITCH_RATE_LIMIT_SHARE = 0.75 → 600 points"), (x0 + gx2) / 2, 68, 12, "bold", t.primary, "middle").svg;
    let x = x0;
    for (const [pts, label, fill, stroke] of seg) {
        const w = pts * k;
        s += `<rect x="${x}" y="92" width="${w}" height="46" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
        s += text(label, x + w / 2, 120, 13, "bold", fill === t.primary ? t.bg : t.ink, "middle").svg;
        x += w;
    }
    s += `<rect x="${x0}" y="92" width="${bw}" height="46" rx="8" fill="none" stroke="${t.ink}" stroke-width="1.5"/>`;
    const notes = [
        [x0 + 250 * k, [L("background work"), L("subscribing users, resyncs –"), L("stops at the reserve")]],
        [x0 + 550 * k, [L("reserve"), "TWITCH_RATE_LIMIT_RESERVE,", L("kept for IDENTIFY, RESUME"), L("and /twitch/subscriptions")]],
    ];
    notes.forEach(([cx, lines], i) => {
        const tx = i === 0 ? x0 + 150 * k : x0 + 430 * k;
        s += `<line x1="${cx}" y1="140" x2="${cx}" y2="154" stroke="${t.line}" stroke-width="1.5"/>`;
        lines.forEach((l, j) => { s += text(l, i === 0 ? cx : cx, 170 + j * 17, 12, j === 0 ? "bold" : "regular", j === 0 ? t.ink : t.muted, "middle").svg; });
    });
    s += `<rect x="24" y="${H - 58}" width="${W - 48}" height="38" rx="12" fill="${t.note}" stroke="${t.noteStroke}" stroke-width="1.5"/>`;
    s += text(L("By default the share is 1 (all 800 points) and the reserve 100"), W / 2, H - 34, 12.5, "bold", t.noteText, "middle").svg;
    return frame(W, H, t, L("Twitch's request bucket of an app: 800 points a minute; with TWITCH_RATE_LIMIT_SHARE 0.75 the gateway uses 600 of them, background work stops at the reserve of 100 points kept for IDENTIFY, RESUME and /twitch/subscriptions, and 200 points stay free for your own calls"), s);
}

function inactivity(t) {
    const W = 680, H = 300, y = 78;
    const pts = [[120, L("last client gone"), L("day 0")], [340, "GATEWAY_INACTIVE_APP_DAYS", L("day 30")], [560, "GATEWAY_APP_RETENTION_DAYS", L("day 180")]];
    let s = "";
    s += `<line x1="${pts[0][0]}" y1="${y}" x2="${pts[1][0]}" y2="${y}" stroke="${t.noteStroke}" stroke-width="4"/>`;
    s += `<line x1="${pts[1][0]}" y1="${y}" x2="${pts[2][0]}" y2="${y}" stroke="${t.line}" stroke-width="4" stroke-dasharray="8 6"/>`;
    pts.forEach(([x, label, day], i) => {
        s += `<circle cx="${x}" cy="${y}" r="9" fill="${i === 0 ? t.main : t.bg}" stroke="${i === 0 ? t.mainStroke : t.ink}" stroke-width="2"/>`;
        s += text(day, x, y - 22, 14, "bold", t.ink, "middle").svg;
        s += text(label, x, y - 42, 11.5, "regular", t.muted, "middle").svg;
    });
    const cards = [
        [120, L("No client connected"), [L("conduit and subscriptions stay;"), L("events reach no client"), ...(language === "de" ? ["keinen Client"] : [])], false],
        [340, L("Conduit deleted"), [L("with every subscription –"), L("users are kept; the next"), L("IDENTIFY sets it all up again")], true],
        [560, L("App removed"), [L("from Redis, users included –"), L("they all have to authorize"), L("your app again")], true],
    ];
    cards.forEach(([cx, title, lines, warn]) => {
        s += `<rect x="${cx - 100}" y="112" width="200" height="104" rx="14" fill="${warn ? t.note : t.box}" stroke="${warn ? t.noteStroke : t.boxStroke}" stroke-width="1.5"/>`;
        s += text(title, cx, 140, 14, "bold", warn ? t.noteText : t.ink, "middle").svg;
        lines.forEach((l, j) => { s += text(l, cx, 164 + j * 17, 12, "regular", t.muted, "middle").svg; });
    });
    s += text(L("Checked hourly – a connection that stays open counts as use. 0 turns a step off."), W / 2, 252, 12, "regular", t.muted, "middle").svg;
    s += text(L("Users who authorize your app while its conduit is gone are missed – they have to authorize again."), W / 2, 272, 12, "regular", t.muted, "middle").svg;
    return frame(W, H, t, L("Inactive apps: after GATEWAY_INACTIVE_APP_DAYS (30) without a client the conduit and its subscriptions are deleted, the users are kept; after GATEWAY_APP_RETENTION_DAYS (180) the app is removed completely and all users have to authorize again"), s);
}

for (const [lang, dir] of [["en", outDir], ["de", `${outDir}/de`]]) {
    language = lang;
    const t = themes.dark;
    mkdirSync(dir, {recursive: true});
    writeFileSync(`${dir}/gateway-flow.svg`, flow(t));
    writeFileSync(`${dir}/connection-lifecycle.svg`, lifecycle(t));
    writeFileSync(`${dir}/self-hosting-layout.svg`, layout(t));
    writeFileSync(`${dir}/several-instances.svg`, instances(t));
    writeFileSync(`${dir}/sharding.svg`, sharding(t));
    writeFileSync(`${dir}/filters.svg`, filters(t));
    writeFileSync(`${dir}/rate-limit.svg`, bucket(t));
    writeFileSync(`${dir}/inactive-apps.svg`, inactivity(t));
}
console.log("written to", outDir, "and", `${outDir}/de`);
