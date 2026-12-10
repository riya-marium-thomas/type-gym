const CTL = {
  size:    { name: "Size",           fmt: v => v + "px" },
  lh:      { name: "Line height",    fmt: v => v.toFixed(2) },
  ls:      { name: "Letter spacing", fmt: v => (v > 0 ? "+" : "") + Math.round(v * 1000) / 10 + "%" },
  wght:    { name: "Weight",         fmt: v => "" + v },
  measure: { name: "Line length",    fmt: v => v + " chars" }
};
// Per kind of text: slider range, step, tolerance (full marks inside), zero (no marks beyond), and how far a round may push it.
// Closeness, 0 to 1: green is inside the designer's range, red is far from it.
const tone = x => x >= .999 ? "#a9d8b0" : x >= .5 ? "#f4d35e" : "#f2a59a";
const toneScore = n => tone(n >= 90 ? 1 : n >= 60 ? .6 : 0);
const SPEC = {
  display: {
    size: { min: 40, max: 130, step: 1, tol: .12, zero: .7, push: .75, log: true },
    lh:   { min: .7, max: 1.6, step: .01, tol: .05, zero: .45, push: .45 },
    ls:   { min: -.08, max: .2, step: .005, tol: .012, zero: .12, push: .12 },
    wght: { min: 100, max: 1000, step: 1, tol: 50, zero: 320, push: 380 }
  },
  text: {
    size: { min: 9, max: 24, step: .5, tol: .1, zero: .6, push: .6, log: true },
    lh:   { min: 1, max: 2.2, step: .01, tol: .08, zero: .6, push: .5 },
    ls:   { min: -.05, max: .15, step: .005, tol: .008, zero: .08, push: .08 },
    wght: { min: 100, max: 1000, step: 1, tol: 50, zero: 320, push: 380 },
    measure: { min: 30, max: 95, step: 1, tol: 9, zero: 35, push: 30 }
  }
};
const ROUNDS = 5;
const PLAN = [ { faults: 1, push: 1.6 }, { faults: 1, push: .8 }, { faults: 2, push: .7 }, { faults: 2, push: .55 }, { faults: 3, push: .45 } ];


const esc = t => t;
const FULL = t => Object.assign({ lh: 1.3, ls: 0, wght: 400, measure: 64 }, t);

/* ---------- posters: 20 headlines x 3 fixed layout and palette pairings = 60 ---------- */
const VOICE = {
  loud:  { wght: 800, lh: .9,  ls: -.02,  cw: .6,  titles: ["Loud", "Unmissable", "Shout it"] },
  firm:  { wght: 620, lh: .92, ls: -.015, cw: .56, titles: ["Firm, not shouting", "Confident and calm", "Clear across a room"] },
  light: { wght: 300, lh: .95, ls: -.01,  cw: .5,  titles: ["Light and quiet", "Thin and calm", "Barely a whisper"] }
};
const PAL = [["#101b3d","#f1ecdd","#ffd23f"],["#cfe0d2","#12301f","#12301f"],["#f3f1ec","#121212","#121212"],["#e4472b","#fff3e6","#fff3e6"],["#0e0e0e","#f4f4f0","#f4f4f0"],
             ["#1f3fd6","#eef1ff","#ffffff"],["#f6c9d0","#5a1220","#5a1220"],["#e9b83a","#16130a","#16130a"],["#153a2b","#d6f0dc","#a8f0c0"],["#d9d2f3","#231a5c","#231a5c"]];
const POSTERS = [
  ["Night","Market","Every Friday in July","Pier 9, from 6 pm until late.<br>Forty stalls, two stages, free entry.","loud"],
  ["Late","Ferry","Summer timetable","Last sailing moves to 23:40.<br>Fridays and Saturdays until September.","loud"],
  ["Open","Studio","One weekend only","Twelve workshops, doors from 10 am.<br>Bring something to print on.","loud"],
  ["Street","Food","Saturdays at noon","Thirty kitchens on Canal Row.<br>Come hungry, bring cash.","loud"],
  ["Flea","Market","First Sunday monthly","Old Depot yard, 8 am to 2 pm.<br>Records, tools, chairs, cameras.","loud"],
  ["Big","Swim","Midsummer morning","One mile across the bay at 7 am.<br>Entries close on 1 June.","loud"],
  ["Summer","Fair","Two days in August","Rides, bands and a dog show.<br>Riverside Park, gates at 11 am.","loud"],
  ["Speak","softly.","Design talks","A talk on restraint in interface type.<br>19 March, 7 pm, Room 204.","firm"],
  ["Slow","reading.","Design talks","An evening on type for long text.<br>2 April, 7 pm, Room 204.","firm"],
  ["Quiet","hours.","Design talks","Designing notifications people can ignore.<br>16 April, 7 pm, Room 204.","firm"],
  ["Small","presses","Book fair","Sixty independent publishers.<br>Town Hall, 10 am to 5 pm.","firm"],
  ["Repair","café","Every second Tuesday","Bring a lamp, a zip or a radio.<br>Volunteers fix it with you, free.","firm"],
  ["Night","school","Autumn term","Ten weeks of drawing, code or Italian.<br>Enrol at the library desk.","firm"],
  ["City","walks","Sundays at ten","Guided routes through the old docks.<br>Meet at the clock tower.","firm"],
  ["Paper","works","Upper gallery","Drawings and prints, 1960 to now.<br>Until 30 May.","light"],
  ["Thin","lines","Upper gallery","Six artists who draw with thread.<br>Until 30 May.","light"],
  ["Still","water","Lower gallery","Photographs of reservoirs at dawn.<br>Until 12 July.","light"],
  ["Glass","houses","Garden room","Models and plans of five greenhouses.<br>Until 12 July.","light"],
  ["Soft","ground","Print room","Etchings from the school collection.<br>Until 4 October.","light"],
  ["Slow","light","Lower gallery","Long exposures, one per season.<br>Until 4 October.","light"]
];
const LAYOUT = [
  c => `<div><div class="rule"></div><p class="head t">${c[0]}<br>${c[1]}</p></div><div><p class="kicker">${c[2]}</p><p class="meta">${c[3]}</p></div>`,
  c => `<div class="dot"></div><div><p class="head t gapb">${c[0]}<br>${c[1]}</p><p class="meta">${c[3]}</p></div>`,
  c => `<div class="hair"><p class="kicker">${c[2]}</p></div><div><p class="head t gapb">${c[0]}<br>${c[1]}</p><p class="meta">${c[3]}</p></div>`,
  c => `<p class="kicker">${c[2]}</p><p class="head t">${c[0]}<br>${c[1]}</p><p class="meta">${c[3]}</p>`,
  c => `<p class="kicker ctr">${c[2]}</p><p class="head t ctr">${c[0]}<br>${c[1]}</p><p class="meta ctr">${c[3]}</p>`,
  c => `<div class="padx"><p class="head t">${c[0]}<br>${c[1]}</p></div><div class="band"><p class="kicker">${c[2]}</p><p class="meta">${c[3]}</p></div>`,
  c => `<div class="ring"></div><div><p class="kicker">${c[2]}</p><p class="head t gapb">${c[0]}<br>${c[1]}</p><p class="meta">${c[3]}</p></div>`
];
const posterJobs = [];
POSTERS.filter((c, i) => [0, 2, 4, 7, 8, 10, 11, 13, 14, 15, 17, 19].includes(i)).forEach((c, i) => { for (let j = 0; j < 1; j++) {
  const v = VOICE[c[4]], lay = (i * 3 + 1) % 7, pal = PAL[(i * 7) % 10];
  const wide = w => [...w].reduce((a, ch) => a + (/[mwMW]/.test(ch) ? 1.5 : /[iltfrj.]/.test(ch) ? .6 : 1), 0);
  const n = Math.max(wide(c[0]), wide(c[1])), size = Math.max(56, Math.min(100, Math.floor(330 / (n * v.cw))));
  posterJobs.push({ id: `p${i}-${j}`, kind: "display", ctx: "Poster", pal, title: v.titles[j], controls: ["size", "lh", "ls", "wght"],
    target: FULL({ size, lh: v.lh, ls: v.ls, wght: v.wght }),
    html: () => `<div class="poster lay${lay}" style="--pb:${pal[0]};--pi:${pal[1]};--ph:${pal[2]}">${LAYOUT[lay](c)}</div>` });
} });

/* ---------- everyday UI: 17 components, 44 content variants ---------- */
const phone = (inner, dk) => `<div class="phone"><div class="screen ui${dk ? " dk" : ""}">${inner}</div></div>`;
const panel = (inner, dk, cls) => `<div class="panel ui${dk ? " dk" : ""} ${cls || ""}">${inner}</div>`;
const sk = n => Array.from({ length: n }, (_, i) => `<div class="sk" style="width:${[92, 78, 85, 60][i % 4]}%"></div>`).join("");
const rows = r => r.map(x => `<div class="row t"><span>${x[0]}</span><span class="tm">${x[1]}</span><span class="st${x[3] ? " late" : ""}">${x[2]}</span></div>`).join("");
const uiJobs = [];
const add = (comp, title, controls, target, variants, render, extra) => variants.forEach((v, n) =>
  uiJobs.push(Object.assign({ id: `${comp}${n}`, kind: "text", ctx: "UI", title, controls, target: FULL(target), v, html: dk => render(v, dk) }, extra || {})));

add("list", "Read at a glance", ["size", "lh", "ls", "wght"], { size: 14, lh: 1.4 }, [
  ["Departures", [["Eastgate via Old Quay", "18:42", "On time, four carriages"], ["Fernhill and the airport", "18:49", "Delayed by six minutes", 1], ["Marlow Junction", "18:55", "On time, boards at the rear"]]],
  ["Flights", [["Lisbon", "06:15", "Gate B14, boarding"], ["Reykjavik", "06:40", "Gate A3, delayed to 07:10", 1], ["Marseille", "07:05", "Gate B9, on time"]]],
  ["Today", [["Design review", "10:00", "Room 4, forty minutes"], ["Lunch with Ines", "12:30", "Canteen, upper floor"], ["Dentist", "16:15", "Moved from Thursday", 1]]]
], (v, dk) => phone(`<h2>${v[0]}</h2><div>${rows(v[1])}</div>`, dk));

add("para", "Clear first time", ["size", "lh", "ls", "wght"], { size: 15, lh: 1.5 }, [
  ["Quiet hours", "Notifications are held between 22:00 and 07:00, then delivered together in the morning. Calls from your favourites still ring."],
  ["Location", "Your location is used only while the map is open. It is never stored, and you can switch it off here at any time."],
  ["Backups", "Photos are backed up over Wi-Fi each night while your phone is charging. Videos longer than ten minutes are skipped."]
], (v, dk) => phone(`<h2>${v[0]}</h2><p class="para t">${v[1]}</p>`, dk));

add("btn", "A button to trust", ["size", "wght", "ls"], { size: 15, lh: 1.2, wght: 600 }, [
  ["Delete this draft?", "Cancel", "Delete draft"], ["Your basket has three items.", "Back", "Continue to payment"], ["You changed two settings.", "Discard", "Save changes"]
], (v, dk) => panel(`<p class="fx">${v[0]}</p><div class="btns"><span class="b gh t">${v[1]}</span><span class="b t">${v[2]}</span></div>`, dk));

add("toast", "Noticed, not shouted", ["size", "wght", "ls"], { size: 14, lh: 1.3, wght: 450 }, [
  ["Message archived", "Undo"], ["Link copied to clipboard", "Open"]
], (v, dk) => panel(`${mini("mail")}<div class="toast t"><span>${v[0]}</span><b>${v[1]}</b></div>`, dk));

add("chat", "Easy to follow", ["size", "lh", "wght"], { size: 16, lh: 1.35 }, [
  [["Are you still coming on Saturday?", 0], ["Yes, the 9:40 train. I will bring the tent.", 1], ["Perfect. I have the stove and coffee.", 0]],
  [["Did the parcel arrive?", 0], ["It came this morning, thank you!", 1], ["Good. The receipt is in the box.", 0]],
  [["Can we move the review to 3 pm?", 0], ["Works for me. Same room?", 1], ["Yes, room four.", 0]]
], (v, dk) => phone(`<div class="chat">${v.map(m => `<div class="bub${m[1] ? " me" : ""} t">${m[0]}</div>`).join("")}</div>`, dk));

add("field", "Help that helps", ["size", "lh", "wght"], { size: 13, lh: 1.4 }, [
  ["New password", "••••••••••", "Use at least twelve characters. A short sentence is easier to remember than a mix of symbols.", 0],
  ["Email", "ines@harbour", "That address is missing its ending, such as .com or .org.", 1],
  ["Card number", "4000 1234 56", "Sixteen digits on the front of your card. We never store it.", 0]
], (v, dk) => panel(`<span class="lab">${v[0]}</span><div class="inp${v[3] ? " bad" : ""}">${v[1]}</div><p class="help${v[3] ? " err" : ""} t">${v[2]}</p>`, dk));

add("tabs", "Tiny, but legible", ["size", "wght", "ls"], { size: 11, lh: 1.2, wght: 550, ls: .01 }, [
  ["Home", "Search", "Library", "Profile"], ["Today", "Inbox", "Calendar", "Settings"]
], (v, dk) => panel(`${mini("music")}<div class="tabs2">${v.map((x, i) => `<div class="tab2${i ? "" : " on"}"><i class="ic">${ico({ Home: "home", Search: "search", Library: "lib", Profile: "user", Today: "cal", Inbox: "inbox", Calendar: "cal", Settings: "gear" }[x])}</i><span class="t">${x}</span></div>`).join("")}</div>`, dk),
  { spec: { ls: { tol: .012 } } });

add("prod", "Scannable", ["size", "lh", "wght"], { size: 14, lh: 1.4 }, [
  ["Enamel mug", "£14", "Steel with a speckled glaze. Holds 350 ml and survives a campfire.", "#c9d7e8"],
  ["Desk lamp", "£68", "Folds flat, dims in five steps, and charges from any USB-C port.", "#e8d9c4"],
  ["Canvas tote", "£22", "Heavy cotton with an inside pocket. Carries a week of groceries.", "#d6e6cf"]
], (v, dk) => panel(`<div class="img" style="background:${v[3]}"></div><div class="split"><span class="h3">${v[0]}</span><span class="h3">${v[1]}</span></div><p class="desc t">${v[2]}</p>`, dk));

add("tbl", "Numbers that line up", ["size", "wght", "ls"], { size: 14, lh: 1.3 }, [
  ["March spending", [["Groceries", "£312.40"], ["Transport", "£96.00"], ["Eating out", "£148.75"], ["Subscriptions", "£41.97"]]],
  ["Storage", [["Photos", "48.2 GB"], ["Documents", "6.9 GB"], ["Mail", "3.1 GB"], ["Free", "41.8 GB"]]],
  ["Order summary", [["Enamel mug × 2", "£28.00"], ["Canvas tote", "£22.00"], ["Delivery", "£3.50"], ["Total", "£53.50"]]]
], (v, dk) => panel(`<span class="h3">${v[0]}</span><div>${v[1].map(r => `<div class="tr t"><span>${r[0]}</span><span>${r[1]}</span></div>`).join("")}</div>`, dk));

add("empty", "Friendly, not loud", ["size", "lh", "wght", "ls"], { size: 22, lh: 1.15, wght: 650, ls: -.01 }, [
  ["No messages yet", "When someone writes to you, it will show up here."],
  ["Nothing saved", "Tap the bookmark on any article to keep it for later."],
  ["You are all caught up", "New tasks will appear here as they are assigned."]
], (v, dk) => panel(`<div class="orb">${ico(/messages/.test(v[0]) ? "chat" : /saved/.test(v[0]) ? "bookmark" : "check")}</div><p class="eh t">${v[0]}</p><p class="fx mut">${v[1]}</p>`, dk, "empty"));

add("menu", "Easy to tap", ["size", "wght", "ls"], { size: 16, lh: 1.3, wght: 450 }, [
  ["Account", "Notifications", "Appearance", "Privacy", "Help"], ["Wi-Fi", "Bluetooth", "Mobile data", "Battery", "Storage"]
], (v, dk) => phone(`<div>${v.map(x => `<div class="mi t"><span>${x}</span><span class="chev">›</span></div>`).join("")}</div>`, dk));

add("tip", "A readable whisper", ["size", "lh", "wght"], { size: 12, lh: 1.3, wght: 450 }, [
  "Pin this chat to keep it at the top", "Export the table as a spreadsheet"
], (v, dk) => panel(`<div class="tip t">${v}</div><div class="icb"></div>`, dk, "tipwrap"));

add("chip", "Caps that breathe", ["size", "wght", "ls"], { size: 11, lh: 1.2, wght: 650, ls: .06 }, [
  [["Voice notes", "New"], ["Shared folders", "Beta"], ["Offline maps", "Soon"]], [["Standard", "Free"], ["Studio", "Popular"], ["Team", "Save 20%"]]
], (v, dk) => panel(`<div>${v.map(x => `<div class="mi"><span class="fx">${x[0]}</span><span class="chip t">${x[1]}</span></div>`).join("")}</div>`, dk),
  { spec: { ls: { tol: .02, zero: .11 } } });

add("art", "A long, easy read", ["size", "lh", "measure"], { size: 16, lh: 1.55, measure: 64 }, [
  ["How the harbour got its clock back", "The clock above the ferry terminal stopped in 1987 and nobody could agree who owned it. For thirty years it showed ten past four. Then a retired signal engineer asked for the key, climbed the tower with a torch, and found that a single brass pin had sheared. He made a new one at his kitchen table. The clock has kept time ever since."],
  ["The bakery that opens at midnight", "For forty years the ovens on Mill Lane have been lit at eleven and the door unlocked at twelve. Night nurses, taxi drivers and students queue together for the first trays. The owner says the bread is no different from anyone else's. What people come for, she thinks, is somewhere warm that is open when everything else is shut."],
  ["Why the bridge is painted every year", "The crew starts at the north tower each April and reaches the south bank in October. By then the salt has already begun on the far end again. Nobody has ever finished painting the bridge, and nobody expects to. The foreman keeps a notebook of every rivet they have replaced, and it now runs to eleven volumes."]
], (v, dk) => `<div class="article ui${dk ? " dk" : ""}"><h2>${v[0]}</h2><p class="para t">${v[1]}</p></div>`, { wide: true });

add("dlg", "Serious, but calm", ["size", "lh", "ls", "wght"], { size: 15, lh: 1.45 }, [
  ["Delete 14 photos?", "They will move to Recently Deleted and be removed for good after thirty days.", "Cancel", "Delete"],
  ["Leave without saving?", "You have changed the title and two paragraphs. Those edits will be lost.", "Keep editing", "Leave"],
  ["Sign out of all devices?", "You will need your password and a code from your phone to sign back in.", "Cancel", "Sign out"]
], (v, dk) => panel(`<span class="h3">${v[0]}</span><p class="para t">${v[1]}</p><div class="btns"><span class="b gh fxb">${v[2]}</span><span class="b fxb">${v[3]}</span></div>`, dk));

add("sr", "Skimmable", ["size", "lh", "wght"], { size: 14, lh: 1.45 }, [
  ["harbourtrust.example › history", "The terminal clock, 1921 to today", "Built for the first steam ferries, the clock stopped in 1987 and was repaired by a volunteer three decades later."],
  ["millbakery.example › about", "Open from midnight since 1984", "A family bakery that lights its ovens at eleven and sells the first loaves to the night shift."]
], (v, dk) => panel(`<span class="fx mut">${v[0]}</span><span class="h3 link">${v[1]}</span><p class="desc t">${v[2]}</p>`, dk));


add("note", "Lock-screen clear", ["size", "lh", "wght"], { size: 15, lh: 1.35 }, [
  ["Messages", "Ines", "Running ten minutes late. Order me a flat white?"],
  ["Calendar", "Design review in 15 minutes", "Room 4. Bring the latest build and the open questions."],
  ["Bank", "Payment received", "£240.00 from Harbour Trust arrived in your current account."]
], (v, dk) => panel(`<div class="split"><span class="fx mut">${v[0]}</span><span class="fx mut">now</span></div><span class="h3">${v[1]}</span><p class="para t">${v[2]}</p>`, dk));

add("segc", "Three choices, one glance", ["size", "wght", "ls"], { size: 13, lh: 1.2, wght: 550 }, [
  ["Day", "Week", "Month"], ["All", "Unread", "Flagged"]
], (v, dk) => panel(`<div class="segc">${v.map((x, i) => `<span class="t${i === 1 ? " on" : ""}">${x}</span>`).join("")}</div>${mini("money")}`, dk));

add("nav", "An anchoring title", ["size", "wght", "ls"], { size: 30, lh: 1.1, wght: 720, ls: -.015 }, [
  "Library", "Settings"
], (v, dk) => phone(`<p class="eh t">${v}</p><div>${mini(v === "Library" ? "music" : "settings")}</div>`, dk), { spec: { size: { min: 14, max: 48, step: 1 } } });

add("price", "Scannable benefits", ["size", "lh", "wght"], { size: 14, lh: 1.5 }, [
  ["Studio", "£12", ["Unlimited projects", "Shared libraries", "Version history for a year"]],
  ["Team", "£29", ["Everything in Studio", "Roles and permissions", "Priority support"]]
], (v, dk) => panel(`<span class="fx mut">${v[0]}</span><span class="price">${v[1]}<small> / month</small></span><div>${v[2].map(x => `<div class="li t">${x}</div>`).join("")}</div>`, dk));

add("stat", "Quiet labels", ["size", "wght", "ls"], { size: 12, lh: 1.3, wght: 500, ls: .01 }, [
  [["4,812", "Steps today"], ["6.4 km", "Distance"], ["41 min", "Active time"], ["7 h 20", "Sleep"]],
  [["£1,204", "Spent this month"], ["£296", "Left to spend"], ["12", "Subscriptions"], ["3", "Bills due"]],
  [["128", "Open tickets"], ["2 h 14", "Median reply"], ["94%", "Resolved"], ["17", "Waiting on us"]]
], (v, dk) => panel(`<div class="tiles">${v.map(x => `<div class="tile"><span class="num">${x[0]}</span><span class="desc t">${x[1]}</span></div>`).join("")}</div>`, dk),
  { spec: { ls: { tol: .012 } } });

add("cmt", "A readable comment", ["size", "lh", "ls", "wght"], { size: 15, lh: 1.45 }, [
  ["Ines R.", "The new export is much faster, but it drops the column order I set. Could it remember the last layout?"],
  ["Tomas K.", "Stayed four nights. The room was quiet and the breakfast generous. The lift is slow, so ask for a low floor."],
  ["Priya S.", "I like the direction. The second option reads more clearly on a phone, though the button feels a little small."]
], (v, dk) => panel(`<div class="split"><span class="h3">${v[0]}</span><span class="fx mut">2 days ago</span></div><p class="para t">${v[1]}</p>`, dk));

add("alert", "A warning, not an alarm", ["size", "lh", "wght"], { size: 14, lh: 1.4, wght: 450 }, [
  "Your trial ends in three days. Add a payment method to keep your projects.",
  "We could not reach the server. Your changes are saved on this device.",
  "This link expires tomorrow. Anyone who has it can still view the file until then."
], (v, dk) => panel(`<div>${mini("team", 2)}</div><div class="alert t"><i class="adot"></i><span>${v}</span></div>`, dk));

add("todo", "A tickable list", ["size", "wght", "ls"], { size: 16, lh: 1.3 }, [
  [["Book train tickets", 1], ["Renew passport", 0], ["Water the plants", 0], ["Call the landlord", 0]],
  [["Oat milk", 1], ["Tomatoes", 1], ["Bread flour", 0], ["Washing-up liquid", 0]]
], (v, dk) => phone(`<div>${v.map(x => `<div class="mi t"><span class="cb${x[1] ? " on" : ""}"></span><span class="gr${x[1] ? " done" : ""}">${x[0]}</span></div>`).join("")}</div>`, dk));

add("quote", "A quote that breathes", ["size", "lh", "wght"], { size: 22, lh: 1.3 }, [
  ["The details are not the details. They make the design.", "Charles Eames"],
  ["Have nothing in your house that you do not know to be useful, or believe to be beautiful.", "William Morris"]
], (v, dk) => panel(`<p class="para t">${v[0]}</p><span class="fx mut">${v[1]}</span>`, dk), { spec: { size: { min: 12, max: 40, step: 1 } } });

add("inbox", "Triage in seconds", ["size", "lh", "ls", "wght"], { size: 14, lh: 1.4 }, [
  ["Inbox", [["Harbour Trust", "09:12", "Your receipt for March"], ["Ines Romero", "08:47", "Re: Saturday, the 9:40 train"], ["Mill Lane Bakery", "Tue", "Your order is ready to collect"]]],
  ["Inbox", [["Design weekly", "10:30", "Five things about variable fonts"], ["Tomas Keller", "09:58", "Notes from the review"], ["City Library", "Mon", "Two books are due on Friday", 1]]]
], (v, dk) => phone(`<h2>${v[0]}</h2><div>${rows(v[1])}</div>`, dk));

add("play", "Readable mid-run", ["size", "wght", "ls"], { size: 18, lh: 1.25, wght: 650, ls: -.005 }, [
  ["Low Tide", "The Harbour Lights", "#c9d7e8"], ["Paper Boats", "Ines and the Signal", "#e8d9c4"]
], (v, dk) => panel(`<div class="img sq" style="background:${v[2]}"></div><div><p class="eh t">${v[0]}</p><span class="fx mut">${v[1]}</span></div><div class="sk" style="width:100%;height:4px"></div>`, dk));

add("onb", "A welcome worth reading", ["size", "lh", "wght"], { size: 16, lh: 1.5 }, [
  ["Plan the week in one place", "Add tasks as they come up, drag them onto a day, and see what fits before you promise anything."],
  ["Split bills without the maths", "Add what each person paid. We work out who owes what and send one tidy summary."]
], (v, dk) => phone(`<div class="orb">${ico("cal")}</div><h2>${v[0]}</h2><p class="para t">${v[1]}</p><span class="b fxb full">Get started</span>`, dk));


/* ---------- rich specimens: real content, modelled on well-made product UI ---------- */
const AVC = ["#7a6ff0", "#e0679a", "#2f9e8f", "#e48a3a", "#4a7fe0", "#9a6bd6", "#3aa35b", "#d4544a"];
const avatar = (name, i, cls) => `<i class="av ${cls || ""}" style="background:${AVC[i % AVC.length]}">${name.split(" ").map(w => w[0]).join("").slice(0, 2)}</i>`;
const ICON = {
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>', down: '<path d="M12 5v14M6 13l6 6 6-6"/>', swap: '<path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/>',
  home: '<path d="M4 11l8-7 8 7v9h-5v-6h-6v6H4z"/>', search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>', lib: '<path d="M5 4v16M10 4v16M15 5l4 15"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>', inbox: '<path d="M4 13l3-8h10l3 8v6H4z"/><path d="M4 13h5l1 2h4l1-2h5"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  chat: '<path d="M5 5h14v10H9l-4 4z"/>', bookmark: '<path d="M7 4h10v16l-5-4-5 4z"/>', check: '<path d="M5 12l4 4 10-10"/>', back: '<path d="M20 7H9l-5 5 5 5h11z"/><path d="M12 10l4 4M16 10l-4 4"/>'
};
const ico = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const rich = (inner, dk, cls) => `<div class="rc ui${dk ? " dk" : ""} ${cls || ""}">${inner}</div>`;
// Realistic context for components that sit inside a screen, instead of grey placeholder bars.
const MINI = {
  mail: [["Harbour Trust", "Your receipt for March", "09:12"], ["Ines Romero", "Re: Saturday, the 9:40 train", "08:47"], ["Mill Lane Bakery", "Your order is ready", "Tue"]],
  music: [["Low Tide", "The Harbour Lights · 12 songs", "38 min"], ["Paper Boats", "Ines and the Signal · 9 songs", "31 min"], ["Night Ferry", "Mixed by Tomas · 20 songs", "1 h 12"]],
  money: [["Groceries", "Mill Lane Market", "−£42.18"], ["Salary", "Harbour Trust", "+£2,840.00"], ["Transport", "City Rail", "−£6.40"]],
  team: [["Ines Romero", "Design lead", "Online"], ["Tomas Keller", "Engineering", "Away"], ["Priya Shah", "Research", "Online"]],
  settings: [["Wi-Fi", "Harbour Home 5G", "On"], ["Bluetooth", "Two devices connected", "On"], ["Notifications", "Quiet from 22:00", "›"]]
};
const MINI_ICON = { settings: [["wifi", "#2f8fd8"], ["bt", "#3b6fe0"], ["bell", "#e2533c"]], money: [["bag", "#e2683c"], ["data", "#2e9d6e"], ["tram", "#6f5bd9"]] };
const COVERS = ["linear-gradient(135deg,#ff9a5a,#d6336c)", "linear-gradient(135deg,#7dd3c0,#2a6fdb)", "linear-gradient(135deg,#2b2d42,#8d99ae)"];
const mini = (k, n) => MINI[k].slice(0, n || 3).map((r, i) => `<div class="mrow">${MINI_ICON[k] ? ii(MINI_ICON[k][i][0], MINI_ICON[k][i][1]) : k === "music" ? `<i class="av" style="background:${COVERS[i]}"></i>` : avatar(r[0], i + k.length, "rd")}<div class="tx"><b>${r[0]}</b><span>${r[1]}</span></div><span class="sd">${r[2]}</span></div>`).join("");
const sparkline = (pts, col) => { const w = 300, h = 70, mx = Math.max(...pts), mn = Math.min(...pts), X = i => i / (pts.length - 1) * w, Y = v => 6 + (1 - (v - mn) / (mx - mn || 1)) * (h - 14);
  const d = pts.map((v, i) => `${i ? "L" : "M"}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join(""), id = "g" + Math.random().toString(36).slice(2, 7);
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".18"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs><path d="${d}L${w} ${h}L0 ${h}Z" fill="url(#${id})"/><path d="${d}" fill="none" stroke="${col}" stroke-width="2" vector-effect="non-scaling-stroke"/><circle cx="${X(pts.length - 1)}" cy="${Y(pts[pts.length - 1])}" r="3.5" fill="${col}"/></svg>`; };

add("goal", "A figure that leads", ["size", "wght", "ls"], { size: 40, lh: 1.1, wght: 600 }, [
  ["Kyoto in April", "¥412,000", "of ¥600,000", 69, [["Mar 28", "Round-up from coffee", "+¥640"], ["Mar 25", "Monthly transfer", "+¥40,000"]], "#d9485f"],
  ["New bike", "£1,180", "of £1,650", 72, [["12 Feb", "Sold the old wheels", "+£95"], ["1 Feb", "Monthly transfer", "+£120"]], "#1c7c6c"]
], (v, dk) => rich(`<div class="g-head"><span class="g-ic" style="background:${v[5]}">${ico("flag")}</span><div><b class="g-name">${v[0]}</b><span class="mut g-sub">Savings goal</span></div><span class="g-more">${ico("more")}</span></div>
  <div><p class="fig t">${v[1]}</p><span class="mut g-of">${v[2]}</span></div>
  <div class="g-track"><i style="width:${v[3]}%;background:${v[5]}"></i>${Array.from({ length: 9 }, (_, i) => `<b style="left:${(i + 1) * 10}%"></b>`).join("")}</div>
  <div class="g-list">${v[4].map(r => `<div><span class="mut">${r[0]}</span><span>${r[1]}</span><span class="g-amt">${r[2]}</span></div>`).join("")}</div>`, dk),
  { spec: { size: { min: 22, max: 72, step: 1 } } });

add("orders", "Rows you can scan", ["size", "wght", "ls"], { size: 13, lh: 1.3 }, [
  ["Kiln & Co. orders", [["#4821", "Speckled mug, set of 2", "#c9b79c", "Shipped", 2, "£36.00"], ["#4820", "Ash serving board", "#a98b6a", "Packing", 1, "£54.00"], ["#4819", "Linen napkins", "#c7d0c2", "Shipped", 4, "£28.00"], ["#4818", "Stoneware bowl", "#8fa3b5", "Returned", 1, "£19.50"], ["#4817", "Beeswax candles", "#e9cf8a", "Shipped", 6, "£21.00"], ["#4816", "Olive-wood spoon", "#9b8a5e", "Packing", 3, "£15.75"]]],
  ["Field Notes Press orders", [["#1203", "Dot-grid notebook", "#d9c9a8", "Shipped", 3, "£24.00"], ["#1202", "Brass pencil", "#c8a24a", "Packing", 1, "£32.00"], ["#1201", "Riso print, harbour", "#e07a5f", "Shipped", 1, "£45.00"], ["#1200", "Canvas pencil roll", "#7d8f74", "Returned", 1, "£18.00"], ["#1199", "Wax seal kit", "#9c3d3d", "Shipped", 2, "£38.00"], ["#1198", "Index cards, 200", "#e8e4da", "Packing", 5, "£12.50"]]]
], (v, dk) => rich(`<div class="rowx"><span class="ttl">${v[0]}</span><span class="o-tabs"><span class="on">All</span><span>Open</span><span>Returns</span></span></div>
  <div class="o-tbl">${v[1].map(r => `<div class="o-row t"><span class="mut o-id">${r[0]}</span><span class="o-item"><i style="background:${r[2]}"></i>${r[1]}</span><span class="o-st o-${r[3].toLowerCase()}">${r[3]}</span><span class="mut o-q">× ${r[4]}</span><span class="o-tot">${r[5]}</span></div>`).join("")}</div>`, dk, "wide"), { wide: true });

add("pin", "Keys you can hit", ["size", "wght"], { size: 26, lh: 1.2, wght: 400 }, [
  ["Locker 214", "Enter your four-digit code", 2], ["Bike dock 07", "Enter the code from your pass", 3]
], (v, dk) => rich(`<div class="p-top"><span class="p-lock">${ico("lock")}</span><b>${v[0]}</b><span class="mut">${v[1]}</span></div>
  <div class="p-dots">${[0, 1, 2, 3].map(i => `<i class="${i < v[2] ? "on" : ""}"></i>`).join("")}</div>
  <div class="p-keys t">${["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", ico("del")].map(k => `<span class="${k ? "" : "e"}">${k}</span>`).join("")}</div>
  <span class="p-link">Forgot your code?</span>`, dk, "pinc"), { spec: { size: { min: 12, max: 44, step: 1 } } });

add("week", "An agenda at a glance", ["size", "lh", "wght"], { size: 15, lh: 1.33 }, [
  ["Week 11", [["Mon", 9], ["Tue", 10], ["Wed", 11, 1], ["Thu", 12], ["Fri", 13]], [["08:30", "Swim, lanes 3–4", "Leisure centre", "#3c8dde"], ["11:00", "Pitch rehearsal", "Room 2 · with Marta", "#e2683c"], ["14:30", "Pick up prints", "Harbour Street", "#5aa469"]]],
  ["Week 34", [["Mon", 18], ["Tue", 19, 1], ["Wed", 20], ["Thu", 21], ["Fri", 22]], [["07:45", "Train to Porto", "Coach 4, seat 61", "#8a63d2"], ["13:00", "Lunch with Joaquim", "Café Majestic", "#e2683c"], ["17:30", "Studio visit", "Rua das Flores 12", "#3c8dde"]]]
], (v, dk) => rich(`<div class="rowx"><span class="ttl">${v[0]}</span><span class="w-nav">${ico("left")}${ico("right")}</span></div>
  <div class="w-days">${v[1].map(d => `<span class="${d[2] ? "on" : ""}"><small>${d[0]}</small>${d[1]}</span>`).join("")}</div>
  <div class="w-sched">${v[2].map(e => `<div class="w-ev"><span class="mut w-tm">${e[0]}</span><div class="w-blk t" style="--ec:${e[3]}">${e[1]}<span class="w-sub">${e[2]}</span></div></div>`).join("")}</div>`, dk));

add("pass", "Small labels, still clear", ["size", "wght", "ls"], { size: 12.5, lh: 1.3 }, [
  ["Harbour Air", "OPO", "Porto", "KEF", "Reykjavík", [["Gate", "B14"], ["Seat", "17A"], ["Boards", "06:15"]], "#f2c14e"],
  ["Northline Rail", "EDB", "Edinburgh", "INV", "Inverness", [["Coach", "C"], ["Seat", "42"], ["Departs", "10:04"]], "#7fc8a9"]
], (v, dk) => rich(`<div class="bp-top" style="--bp:${v[6]}"><b>${v[0]}</b><span>${ico("plane")}</span></div>
  <div class="bp-route"><div><b>${v[1]}</b><span class="t mut">${v[2]}</span></div><i></i><div class="r"><b>${v[3]}</b><span class="t mut">${v[4]}</span></div></div>
  <div class="bp-cut"></div>
  <div class="trio">${v[5].map(m => `<div><span class="t mut">${m[0]}</span><b>${m[1]}</b></div>`).join("")}</div>
  <div class="bp-code">${Array.from({ length: 38 }, (_, i) => `<i style="width:${[1, 3, 2, 1, 4, 2][i % 6]}px"></i>`).join("")}</div>`, dk, "bpass"));

add("sleep", "Numbers that sum up", ["size", "wght"], { size: 20, lh: 1.2, wght: 500 }, [
  ["Last night", "7 h 42 min", "23:18 – 07:04", [[3, 8], [2, 14], [1, 10], [2, 12], [3, 4], [2, 16], [1, 8], [0, 2], [2, 14], [3, 6], [2, 6]], [["1 h 36", "Deep"], ["1 h 58", "REM"], ["12 min", "Awake"]]],
  ["Sunday", "8 h 05 min", "22:51 – 06:58", [[3, 6], [2, 10], [1, 14], [2, 10], [3, 6], [2, 12], [1, 12], [2, 10], [0, 3], [2, 12], [3, 5]], [["1 h 52", "Deep"], ["2 h 10", "REM"], ["9 min", "Awake"]]]
], (v, dk) => rich(`<div class="rowx"><span class="lab2">${v[0]}</span><span class="mut" style="font-size:13px">${v[2]}</span></div><div class="s-tot">${v[1]}</div>
  <div class="s-hyp">${v[3].map(b => `<i class="s${b[0]}" style="flex:${b[1]}"></i>`).join("")}</div>
  <div class="s-key"><span><i class="s3"></i>Light</span><span><i class="s2"></i>REM</span><span><i class="s1"></i>Deep</span><span><i class="s0"></i>Awake</span></div>
  <div class="trio">${v[4].map(m => `<div><span class="t">${m[0]}</span><span class="mut" style="font-size:13px">${m[1]}</span></div>`).join("")}</div>`, dk), { spec: { size: { min: 12, max: 36, step: .5 } } });

add("recipe", "Caps that stay readable", ["size", "wght", "ls"], { size: 12, lh: 1.2, wght: 500, ls: .05 }, [
  ["Charred leeks with romesco", "#e8a33d", [["Prep", "15 min"], ["Cook", "25 min"], ["Serves", "4"]], ["4 leeks, halved", "2 roasted peppers", "60 g toasted almonds", "1 tbsp sherry vinegar"]],
  ["Miso butter mushrooms", "#8c6a43", [["Prep", "10 min"], ["Cook", "12 min"], ["Serves", "2"]], ["400 g mixed mushrooms", "2 tbsp white miso", "30 g butter", "Spring onions to finish"]]
], (v, dk) => rich(`<div class="rc-hero" style="--rh:${v[1]}"><i></i><i></i><i></i></div><b class="rc-name">${v[0]}</b>
  <div class="rc-meta">${v[2].map(m => `<div><span class="k t">${m[0]}</span><b>${m[1]}</b></div>`).join("")}</div>
  <div class="rc-ing">${v[3].map(x => `<span>${x}</span>`).join("")}</div>`, dk), { spec: { ls: { tol: .02, zero: .11 } } });

add("trains", "Readable on the wrist", ["size", "wght"], { size: 13, lh: 1.2, wght: 600 }, [
  ["Harbour St", [["12", "Eastgate", "2", "#e2683c"], ["N4", "Fernhill", "6", "#3c8dde"], ["7", "Old Quay", "11", "#5aa469"]]],
  ["Central", [["R2", "Airport", "1", "#8a63d2"], ["9", "Marlow Jct", "8", "#e2683c"], ["S1", "Riverside", "14", "#d0a21f"]]]
], v => `<div class="wt"><div class="wt-h"><span>${v[0]}</span><span>${ico("tram")}</span></div>${v[1].map(r => `<div class="wt-r"><span class="wt-b" style="background:${r[3]}">${r[0]}</span><span class="t">${r[1]}</span><b>${r[2]}<small>min</small></b></div>`).join("")}</div>`);


/* ---------- the everyday components, rebuilt as parts of real products ---------- */
Object.assign(ICON, {
  flag: '<path d="M6 21V4M6 4h11l-2 4 2 4H6"/>', more: '<circle cx="6" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18" cy="12" r="1.2"/>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>', del: '<path d="M9 6h11v12H9l-5-6z"/><path d="M12 10l4 4M16 10l-4 4"/>',
  left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>', plane: '<path d="M3 13l18-7-5 14-4-6z"/><path d="M12 14l9-8"/>', tram: '<rect x="6" y="4" width="12" height="13" rx="3"/><path d="M6 11h12M9 20l-1.5 1.5M15 20l1.5 1.5M10 14.5h.01M14 14.5h.01"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.8 1c0 1.7-2.3 2-2.3 3.5M12 17h.01"/>', star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"/>',
  play: '<path d="M8 5l11 7-11 7z"/>', prev: '<path d="M18 6l-8 6 8 6zM6 6v12"/>', next: '<path d="M6 6l8 6-8 6zM18 6v12"/>', heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  aa: '<path d="M3 18l5-12 5 12M5 14h6M15 18l3-7 3 7M16 16h4"/>', plus: '<path d="M12 5v14M5 12h14"/>', bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  wifi: '<path d="M3 9a14 14 0 0 1 18 0M6 12.5a9 9 0 0 1 12 0M9 16a4 4 0 0 1 6 0M12 19.5h.01"/>', moon: '<path d="M19 14A8 8 0 0 1 10 5a8 8 0 1 0 9 9z"/>', send: '<path d="M4 12l16-8-6 16-3-6z"/>',
  bt: '<path d="M7 7l10 10-5 4V3l5 4L7 17"/>', bat: '<rect x="3" y="7" width="16" height="10" rx="2.5"/><path d="M21 10.5v3"/>', disk: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  data: '<path d="M7 20V10M12 20V4M17 20v-6"/>', eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', folder: '<path d="M3 6h6l2 2h10v11H3z"/>', map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>', pinI: '<path d="M9 4h6l-1 6 3 3H7l3-3zM12 13v8"/>', sheet: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M10 4v16"/>',
  down2: '<path d="M12 4v12M6 10l6 6 6-6M5 20h14"/>', fire: '<path d="M12 21c4 0 6.5-2.6 6.5-6.3 0-4.2-3.5-6-4.5-10.2C11.5 7 9.2 8.6 9.2 11.4 8 10.6 7.5 9.4 7.5 8.6 6 10.3 5.5 12.6 5.5 14.7 5.5 18.4 8 21 12 21z"/>'
});
const toggle = on => `<span class="x-tg${on ? " on" : ""}"><i></i></span>`;
const ii = (n, c) => `<span class="x-ii" style="background:${c}">${ico(n)}</span>`;
const sheetTop = (back, right) => `<div class="x-bar"><span class="x-back">${ico("left")}${back}</span>${right || ""}</div>`;
const PAINT = ["#ffd9c7", "#d7e8ff", "#e3f3d8", "#f3dcf5", "#fff0bf"];
const RENDER = {
  list: (v, dk) => rich(`<div class="rowx"><div><b class="x-h">${v[0]}</b><span class="mut x-sm">${v[0] === "Today" ? "Three things left" : '<i class="x-live"></i>Live times'}</span></div><span class="x-chip">${ico(v[0] === "Flights" ? "plane" : v[0] === "Today" ? "cal" : "tram")}${v[0] === "Flights" ? "Terminal 1" : v[0] === "Today" ? "Thursday" : "Harbour St"}</span></div>
    <div>${v[1].map((r, i) => `<div class="x-dep">${v[0] === "Today" ? `<span class="x-line x-tdy">${ii(["cal", "chat", "help"][i], ["#3c8dde", "#e2683c", "#5aa469"][i])}</span>` : `<span class="x-line" style="background:${["#e2683c", "#3c8dde", "#5aa469"][i]}">${(v[0] === "Flights" ? ["TP", "FI", "AF"] : ["12", "N4", "7"])[i]}</span>`}<div class="row t"><span>${r[0]}</span><span class="tm">${r[1]}</span><span class="st${r[3] ? " late" : ""}">${r[2]}</span></div></div>`).join("")}</div>`, dk),
  inbox: (v, dk) => rich(`<div class="rowx"><b class="x-h">${v[0]}</b><span class="x-search">${ico("search")}Search mail</span></div>
    <div>${v[1].map((r, i) => `<div class="x-mail">${avatar(r[0], i + 2, "rd")}<div class="row t"><span>${r[0]}</span><span class="tm">${r[1]}</span><span class="st${r[3] ? " late" : ""}">${r[2]}</span></div>${i < 2 ? '<i class="x-unread"></i>' : ""}</div>`).join("")}</div>`, dk),
  para: (v, dk) => rich(`${sheetTop("Settings")}<b class="x-h">${v[0]}</b>
    <div class="x-set">${ii({ "Quiet hours": "moon", Location: "pin", Backups: "folder" }[v[0]] || "gear", { "Quiet hours": "#6f5bd9", Location: "#2f8fd8", Backups: "#2e9d6e" }[v[0]] || "#888")}<span>${v[0]}</span>${toggle(1)}</div>
    <p class="para t">${v[1]}</p>`, dk),
  chat: (v, dk) => rich(`<div class="x-chathd">${ico("left")}${avatar(v[0][1] ? "Me" : "Ines Romero", 1, "rd")}<div><b>Ines</b><span class="mut x-sm">Active now</span></div></div>
    <div class="chat">${v.map(m => `<div class="bub${m[1] ? " me" : ""} t">${m[0]}</div>`).join("")}</div>
    <div class="x-compose"><span>Message</span>${ico("mic")}<i>${ico("send")}</i></div>`, dk),
  field: (v, dk) => rich(`<b class="x-h">${/pass/i.test(v[0]) ? "Create your account" : /mail/i.test(v[0]) ? "Where should we write?" : "Payment details"}</b>
    <div class="x-fld"><span class="lab">${v[0]}</span><div class="inp${v[3] ? " bad" : ""}">${v[1]}${/pass/i.test(v[0]) ? ico("eye") : ""}</div><p class="help${v[3] ? " err" : ""} t">${v[2]}</p></div>
    <span class="x-btn off">Continue</span>`, dk),
  btn: (v, dk) => rich(`<div class="x-doc"><span class="x-thumb" style="background:${PAINT[v[0].length % 5]}"></span><div><b>${/draft/.test(v[0]) ? "Spring newsletter" : /basket/.test(v[0]) ? "Your basket" : "Display settings"}</b><span class="mut x-sm">Edited 4 minutes ago</span></div></div>
    <p class="fx">${v[0]}</p><div class="btns"><span class="b gh t">${v[1]}</span><span class="b t">${v[2]}</span></div>`, dk),
  prod: (v, dk) => rich(`<div class="x-art" style="background:${v[3]}">${{ "Enamel mug": '<svg viewBox="0 0 120 90"><rect x="34" y="22" width="44" height="52" rx="6" fill="#fff" opacity=".92"/><path d="M78 34h8a10 10 0 0 1 0 20h-8" stroke="#fff" stroke-width="7" fill="none" opacity=".92"/><g fill="#5b6b7d" opacity=".45"><circle cx="45" cy="36" r="1.6"/><circle cx="62" cy="44" r="1.6"/><circle cx="51" cy="58" r="1.6"/><circle cx="68" cy="62" r="1.6"/></g></svg>',
      "Desk lamp": '<svg viewBox="0 0 120 90"><path d="M40 80h40" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M60 78V44l18-16" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M70 18l22 8-12 16z" fill="#fff"/></svg>',
      "Canvas tote": '<svg viewBox="0 0 120 90"><path d="M48 32a12 12 0 0 1 24 0" stroke="#fff" stroke-width="5" fill="none"/><path d="M34 32h52l-4 50H38z" fill="#fff" opacity=".92"/></svg>' }[v[0]] || ""}<span class="x-fav">${ico("heart")}</span></div>
    <div class="split"><span class="h3">${v[0]}</span><span class="h3">${v[1]}</span></div><span class="x-rate">${ico("star")}4.8 <span class="mut">· 212 reviews</span></span><p class="desc t">${v[2]}</p>
    <div class="rowx"><span class="x-sw"><i style="background:${v[3]}"></i><i style="background:#2f3640"></i><i style="background:#e9e2d4"></i></span><span class="x-btn">${ico("bag")}Add</span></div>`, dk),
  tbl: (v, dk) => rich(`<div class="x-rcpt"><span class="mut x-sm">${/Order/.test(v[0]) ? "Kiln &amp; Co. · 14 March" : /Storage/.test(v[0]) ? "This phone · 100 GB" : "Budget · March"}</span><b class="x-h">${v[0]}</b>
    ${/Storage/.test(v[0]) ? `<div class="x-stack"><i style="flex:48;background:#2f8fd8"></i><i style="flex:7;background:#e2683c"></i><i style="flex:3;background:#5aa469"></i><i style="flex:42"></i></div>` : ""}
    <div>${v[1].map(r => `<div class="tr t"><span>${r[0]}</span><span>${r[1]}</span></div>`).join("")}</div></div>`, dk),
  empty: (v, dk) => rich(`<div class="x-empty"><div class="x-halo">${ico(/messages/.test(v[0]) ? "chat" : /saved/.test(v[0]) ? "bookmark" : "check")}</div><p class="eh t">${v[0]}</p><p class="fx mut">${v[1]}</p><span class="x-btn">${/messages/.test(v[0]) ? "Start a conversation" : /saved/.test(v[0]) ? "Browse articles" : "View completed"}</span></div>`, dk),
  menu: (v, dk) => rich(`<b class="x-h">Settings</b><div class="x-prof">${avatar("Ines Romero", 3, "rd")}<div><b>Ines Romero</b><span class="mut x-sm">ines@harbour.example</span></div>${ico("right")}</div>
    <div class="x-grp">${v.map((x, i) => `<div class="mi t">${ii(({ Account: "user", Notifications: "bell", Appearance: "sun", Privacy: "lock", Help: "help", "Wi-Fi": "wifi", Bluetooth: "bt", "Mobile data": "data", Battery: "bat", Storage: "disk" })[x], ["#2f8fd8", "#e2683c", "#6f5bd9", "#2e9d6e", "#8a8f98"][i])}<span class="gr">${x}</span><span class="chev">›</span></div>`).join("")}</div>`, dk),
  tip: (v, dk) => rich(`<div class="x-tipzone"><div class="tip t">${v}</div><div class="x-tools">${(/Pin/.test(v) ? ["pinI", "copy", "bell", "more"] : ["down2", "sheet", "copy", "more"]).map((n, i) => `<span class="${i ? "" : "on"}">${ico(n)}</span>`).join("")}</div></div>`, dk),
  chip: (v, dk) => rich(`<b class="x-h">${/Voice/.test(v[0][0]) ? "What's new" : "Plans"}</b><div>${v.map((x, i) => `<div class="mi">${ii(["mic", "folder", "map", "user", "star", "fire"][i + (/Voice/.test(v[0][0]) ? 0 : 3)], ["#e2683c", "#2f8fd8", "#2e9d6e"][i])}<span class="fx gr">${x[0]}</span><span class="chip t">${x[1]}</span></div>`).join("")}</div>`, dk),
  art: (v, dk) => `<div class="article ui${dk ? " dk" : ""}"><div class="x-read"><span>${ico("left")}Today</span><span class="x-ricons">${ico("aa")}${ico("bookmark")}</span></div><i class="x-prog"></i><span class="x-kick">Local · 6 min read</span><h2>${v[0]}</h2><p class="para t">${v[1]}</p></div>`,
  dlg: (v, dk) => `<div class="x-dim ui${dk ? " dk" : ""}"><div class="x-under">${mini("mail")}</div><div class="x-modal"><span class="h3">${v[0]}</span><p class="para t">${v[1]}</p><div class="btns"><span class="b gh fxb">${v[2]}</span><span class="b fxb x-danger">${v[3]}</span></div></div></div>`,
  sr: (v, dk) => rich(`<div class="x-search big">${ico("search")}<span>${/clock/.test(v[1]) ? "harbour clock history" : "bakery open at midnight"}</span></div>
    <div class="x-res"><div class="x-site"><span class="x-fi" style="background:${/harbour/.test(v[0]) ? "#2f8fd8" : "#e2683c"}">${v[0][0].toUpperCase()}</span><span class="fx mut">${v[0]}</span></div><span class="h3 link">${v[1]}</span><p class="desc t">${v[2]}</p></div>
    <div class="x-res faint"><div class="x-site"><span class="x-fi" style="background:#5aa469">W</span><span class="fx mut">wiki.example › ${/clock/.test(v[1]) ? "Harbour_Terminal" : "Mill_Lane"}</span></div><span class="h3 link">${/clock/.test(v[1]) ? "Harbour Terminal" : "Mill Lane"}</span></div>`, dk),
  note: (v, dk) => `<div class="x-lock"><div class="x-time">07:12<small>Thursday 4 December</small></div><div class="x-ntf ui${dk ? " dk" : ""}"><div class="split"><span class="x-app">${ii({ Messages: "chat", Calendar: "cal", Bank: "data" }[v[0]], { Messages: "#2e9d6e", Calendar: "#e2683c", Bank: "#2f8fd8" }[v[0]])}${v[0]}</span><span class="fx mut">now</span></div><span class="h3">${v[1]}</span><p class="para t">${v[2]}</p></div><div class="x-ntf ui ghost${dk ? " dk" : ""}"></div></div>`,
  price: (v, dk) => rich(`<div class="rowx"><span class="x-plan">${v[0]}</span>${v[0] === "Team" ? '<span class="x-chip hot">Best for 3+</span>' : ""}</div><span class="price">${v[1]}<small> / month</small></span>
    <div>${v[2].map(x => `<div class="li t x-li">${ico("check")}${x}</div>`).join("")}</div><span class="x-btn full">Choose ${v[0]}</span>`, dk),
  stat: (v, dk) => rich(`<div class="rowx"><b class="x-h">${/Steps/.test(v[0][1]) ? "Today" : /Spent/.test(v[0][1]) ? "This month" : "Support"}</b><span class="x-chip">${ico("cal")}Live</span></div><div class="tiles">${v.map((x, i) => `<div class="tile" style="background:${PAINT[i]}"><span class="num">${x[0]}</span><span class="desc t">${x[1]}</span><span class="x-mini">${[3, 5, 4, 7, 6, 8, 7].map((h, j) => `<i style="height:${(h + i * j) % 9 + 3}px"></i>`).join("")}</span></div>`).join("")}</div>`, dk),
  cmt: (v, dk) => rich(`<div class="x-rv">${avatar(v[0], v[0].length, "rd")}<div><b>${v[0]}</b><span class="x-stars">${Array.from({ length: 5 }, (_, i) => `<i class="${i < 4 + (v[0].length % 2) ? "on" : ""}">${ico("star")}</i>`).join("")}<span class="mut x-sm">2 days ago</span></span></div></div>
    <p class="para t">${v[1]}</p><div class="x-help"><span>Helpful · 14</span><span>Reply</span></div>`, dk),
  todo: (v, dk) => { const d = v.filter(x => x[1]).length; return rich(`<div class="rowx"><div><b class="x-h">${/train/.test(v[0][0]) ? "Before Friday" : "Shopping"}</b><span class="mut x-sm">${d} of ${v.length} done</span></div><span class="x-ring" style="--p:${d / v.length * 100}"></span></div>
    <div>${v.map(x => `<div class="mi t"><span class="cb${x[1] ? " on" : ""}">${x[1] ? ico("check") : ""}</span><span class="gr${x[1] ? " done" : ""}">${x[0]}</span></div>`).join("")}</div><span class="x-add">${ico("plus")}Add item</span>`, dk); },
  quote: (v, dk) => rich(`<span class="x-qm">“</span><p class="para t">${v[0]}</p><div class="x-by"><i></i><span class="fx mut">${v[1]}</span></div>`, dk, "x-quote"),
  play: (v, dk) => rich(`<div class="rowx x-sm mut play-top"><span>${ico("left")}</span><span>Playing from <b>Evening walk</b></span><span>${ico("more")}</span></div>
    <div class="x-cover" style="--c1:${v[2]}"><i></i><i></i><i></i></div>
    <div class="rowx"><div><p class="eh t">${v[0]}</p><span class="fx mut">${v[1]}</span></div><span class="x-heart">${ico("heart")}</span></div>
    <div class="x-scrub"><i style="width:38%"></i></div><div class="rowx mut x-sm"><span>1:24</span><span>−2:17</span></div>
    <div class="x-ctrl">${ico("prev")}<i>${ico("play")}</i>${ico("next")}</div>`, dk),
  onb: (v, dk) => rich(`<div class="x-ill"><i></i><i></i><i></i><i></i></div><div class="x-dots"><i class="on"></i><i></i><i></i></div><h2>${v[0]}</h2><p class="para t">${v[1]}</p><span class="x-btn full">Get started</span><span class="x-skip mut">I already have an account</span>`, dk)
};
uiJobs.forEach(j => { const c = j.id.replace(/\d+$/, ""); if (RENDER[c]) j.html = dk => RENDER[c](j.v, dk); });

/* ---------- Material 3 Expressive specimens: 100 screens from everyday apps ---------- */
Object.assign(ICON, {
  pause: '<path d="M8 5v14M16 5v14"/>', camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>', image: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.5"/><path d="M20 15l-5-5-9 9"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', trash: '<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>',
  share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  bolt: '<path d="M13 3L5 13h6l-1 8 8-10h-6z"/>', drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>', leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19c3-5 6-8 10-10"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>', video: '<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="M16 10l5-3v10l-5-3"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1C10.7 20 4 13.3 4 5a1 1 0 0 1 1-1z"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 7l9 6 9-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>', walk: '<circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2-6 3 3v3M9 12l2-4 4 2 2 3M11 8l-2 4"/>', bed: '<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>',
  wallet: '<path d="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1z"/><path d="M4 7l11-3v3M16 13h.01"/>', card: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/>', tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
  gift: '<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-6-1.5S10 9 12 9c2 0 6 1 6-1.5S14 5 12 9"/>', car: '<path d="M5 16V12l2-5h10l2 5v4M3 16h18M7 19v-3M17 19v-3"/><circle cx="7.5" cy="13" r=".8"/><circle cx="16.5" cy="13" r=".8"/>',
  repeat: '<path d="M17 3l3 3-3 3M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 0 1-3 3H4"/>', shuffle: '<path d="M16 4h4v4M4 20L20 4M20 16v4h-4M14 14l6 6M4 4l5 5"/>', coffee: '<path d="M5 9h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 11h2a2 2 0 0 1 0 4h-2M9 3v3M12 3v3"/>',
  bike: '<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-7h6l2 7M10 9L8 6H6M16 9l-4 7"/>', book: '<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 20a2 2 0 0 0 2 1h13"/>',
  spark: '<path d="M12 3l2 6 6 3-6 3-2 6-2-6-6-3 6-3z"/>', thumb: '<path d="M7 11v9H4v-9zM7 11l4-8a2 2 0 0 1 2 2v4h5a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 16.8 20H7"/>', reply: '<path d="M10 8L4 13l6 5M4 13h10a6 6 0 0 1 6 6"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>', attach: '<path d="M20 11l-8 8a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  sort: '<path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/>', cart: '<path d="M3 4h2l2.5 11h10L20 7H6.2"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>', home2: '<path d="M4 11l8-7 8 7v9h-5v-6h-6v6H4z"/>',
  explore: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>', person: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/>', vol: '<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
  thermo: '<path d="M10 4a2 2 0 0 1 4 0v10a4 4 0 1 1-4 0z"/><path d="M12 9v8"/>', fan: '<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5C11 6 13 3 15.5 4.5S14 10 12 10.5zM13.5 12c4.5-1 7.5 1 6 3.5S14 14 13.5 12zM12 13.5c1 4.5-1 7.5-3.5 6S10 14 12 13.5zM10.5 12C6 13 3 11 4.5 8.5S10 10 10.5 12z"/>',
  bulb: '<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4z"/>', tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8"/>', key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>', cloud: '<path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1 0 9z"/>', rain: '<path d="M7 15a4 4 0 0 1-.5-8A6 6 0 0 1 18 6a4.5 4.5 0 0 1 0 9z"/><path d="M8 19l-1 2M12 19l-1 2M16 19l-1 2"/>',
  pill: '<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-35 12 12)"/><path d="M9.5 8.5l5 7"/>', run: '<circle cx="15" cy="4.5" r="1.8"/><path d="M5 21l4-5 3 2 1-5 3 3h3M8 12l2-4h4l2 3"/>',
  wave: '<path d="M3 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0"/>', target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', bag2: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  ticket: '<path d="M3 8a2 2 0 0 0 0 4v0a2 2 0 0 1 0 4v2h18v-2a2 2 0 0 1 0-4 2 2 0 0 1 0-4V6H3z" transform="translate(0 -1)"/><path d="M14 5v14" stroke-dasharray="2 2"/>', hotel: '<path d="M3 20V5M21 20v-6H3M3 14h18v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>', food: '<path d="M7 3v8a2 2 0 0 0 2 2v8M5 3v5M9 3v5M17 3c-2 0-3 3-3 6s1 4 3 4v8"/>'
});
const ic = (n, cls) => `<svg class="i ${cls || ""}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n] || ICON.spark}</svg>`;
// Tonal scheme from a hue, the way Material builds one from a seed colour.
const SCH = (h, dk, c = 1) => {
  const H = x => `hsl(${(h + x + 360) % 360}`;
  const v = dk ? { p: `${H(0)} ${70 * c}% 80%)`, op: `${H(0)} ${55 * c}% 18%)`, pc: `${H(0)} ${38 * c}% 30%)`, opc: `${H(0)} ${80 * c}% 91%)`, sc: `${H(0)} ${16 * c}% 26%)`, osc: `${H(0)} ${30 * c}% 89%)`,
      tc: `${H(55)} ${34 * c}% 30%)`, otc: `${H(55)} ${70 * c}% 90%)`, sf: `${H(0)} ${10 * c}% 9%)`, sfc: `${H(0)} ${10 * c}% 13%)`, sfch: `${H(0)} ${9 * c}% 18%)`, os: `${H(0)} ${12 * c}% 91%)`, osv: `${H(0)} ${10 * c}% 74%)`, ol: `${H(0)} ${8 * c}% 29%)`, er: "#ffb4ab", erc: "#93000a", oerc: "#ffdad6" }
    : { p: `${H(0)} ${48 * c}% 40%)`, op: "#fff", pc: `${H(0)} ${85 * c}% 89%)`, opc: `${H(0)} ${60 * c}% 17%)`, sc: `${H(0)} ${32 * c}% 89%)`, osc: `${H(0)} ${25 * c}% 20%)`,
      tc: `${H(55)} ${80 * c}% 88%)`, otc: `${H(55)} ${55 * c}% 18%)`, sf: `${H(0)} ${40 * c}% 98.6%)`, sfc: `${H(0)} ${22 * c}% 94.5%)`, sfch: `${H(0)} ${18 * c}% 91%)`, os: `${H(0)} ${12 * c}% 11%)`, osv: `${H(0)} ${9 * c}% 31%)`, ol: `${H(0)} ${10 * c}% 81%)`, er: "#ba1a1a", erc: "#ffdad6", oerc: "#410002" };
  return Object.entries(v).map(([k, x]) => `--${k}:${x}`).join(";");
};
const scr = (h, dk, inner, cls, c) => `<div class="m3 ${dk ? "dk" : ""} ${cls || ""}" style="${SCH(h, dk, c)}">${inner}</div>`;
// Expressive shapes: scalloped "cookies", clovers, soft bursts.
// More Material 3 Expressive shapes, drawn as paths: arch, slanted pill, gem, puffy diamond.
const SHAPES = { arch: "M8 96 Q8 100 12 100 H88 Q92 100 92 96 V46 A42 42 0 0 0 8 46Z", pill: "M30 96 A26 26 0 0 1 12 52 L52 12 A26 26 0 0 1 88 48 L48 88 A26 26 0 0 1 30 96Z",
  gem: "M50 2 Q56 2 60 6 L92 38 Q98 44 96 52 L84 88 Q82 96 74 96 H26 Q18 96 16 88 L4 52 Q2 44 8 38 L40 6 Q44 2 50 2Z", puffy: "M50 2 Q62 22 82 18 Q78 38 98 50 Q78 62 82 82 Q62 78 50 98 Q38 78 18 82 Q22 62 2 50 Q22 38 18 18 Q38 22 50 2Z" };
// Light rain: a sun peeking out behind a cloud, with three drops.
const WEATHER = `<svg class="shape" viewBox="0 0 120 110" style="width:104px;height:96px"><circle cx="82" cy="34" r="22" fill="#ffc94d"/>
  <g stroke="#ffc94d" stroke-width="5" stroke-linecap="round"><path d="M82 2v6M110 14l-4 4M116 40h-6M54 14l4 4"/></g>
  <path d="M30 78 Q10 78 10 60 Q10 44 26 42 Q30 24 50 24 Q68 24 74 40 Q96 38 98 58 Q98 78 78 78Z" fill="var(--sf)" stroke="var(--p)" stroke-width="5" stroke-linejoin="round"/>
  <g fill="var(--p)"><path d="M34 88 q5 8 0 12 q-5 -4 0 -12Z"/><path d="M54 92 q5 8 0 12 q-5 -4 0 -12Z"/><path d="M74 88 q5 8 0 12 q-5 -4 0 -12Z"/></g></svg>`;
// A cheerful pot plant on a soft blob, in the screen's own colours.
// A friendly water bottle that fills to pct of the day's goal.
const BOTTLE = pct => { const y = 144 - 1.18 * pct; return `<svg viewBox="0 0 100 150" style="width:96px;height:144px;flex:none"><defs><clipPath id="btl"><path d="M40 26 h20 q0 10 14 16 q12 6 12 22 V128 q0 16 -16 16 H30 q-16 0 -16 -16 V64 q0 -16 12 -22 q14 -6 14 -16z"/></clipPath></defs>
  <rect x="35" y="4" width="30" height="16" rx="5" fill="var(--p)"/><rect x="41" y="18" width="18" height="10" fill="var(--sfch)"/>
  <g clip-path="url(#btl)"><rect width="100" height="150" fill="var(--sc)"/><path d="M0 ${y} q12.5 -7 25 0 t25 0 t25 0 t25 0 V150 H0z" fill="var(--p)"/>
  <circle cx="40" cy="104" r="3.5" fill="var(--op)"/><circle cx="60" cy="104" r="3.5" fill="var(--op)"/><path d="M44 113 q6 6 12 0" fill="none" stroke="var(--op)" stroke-width="3" stroke-linecap="round"/></g></svg>`; };
const PLANT = `<svg class="shape" viewBox="0 0 140 140" style="width:140px;height:140px"><path d="M70 6 Q98 4 116 24 Q136 46 130 76 Q124 110 96 126 Q66 142 36 124 Q8 106 8 72 Q8 40 30 20 Q48 6 70 6Z" fill="var(--tc)"/>
  <g stroke="#2f8f57" stroke-width="5" stroke-linecap="round" fill="none"><path d="M70 92 V52"/><path d="M70 78 Q56 74 50 62"/><path d="M70 70 Q84 66 90 54"/></g>
  <path d="M70 54 Q52 46 56 24 Q76 30 70 54Z" fill="#3fae6c"/><path d="M50 62 Q30 64 26 46 Q46 40 50 62Z" fill="#57c483"/><path d="M90 54 Q112 54 114 34 Q92 32 90 54Z" fill="#57c483"/>
  <path d="M44 88 H96 L90 122 Q89 128 83 128 H57 Q51 128 50 122Z" fill="var(--p)"/><rect x="40" y="82" width="60" height="12" rx="6" fill="var(--p)"/><rect x="40" y="82" width="60" height="12" rx="6" fill="#000" opacity=".12"/>
  <circle cx="61" cy="106" r="2.6" fill="var(--op)"/><circle cx="79" cy="106" r="2.6" fill="var(--op)"/><path d="M63 113 Q70 120 77 113" stroke="var(--op)" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <ellipse cx="55" cy="112" rx="3.5" ry="2" fill="#ff9aa8" opacity=".8"/><ellipse cx="85" cy="112" rx="3.5" ry="2" fill="#ff9aa8" opacity=".8"/></svg>`;
const shape = (n, amp, fill, size, style) => { if (SHAPES[n]) return `<svg class="shape" viewBox="0 0 100 100" style="width:${size}px;height:${size}px;${style || ""}"><path d="${SHAPES[n]}" fill="${fill}"/></svg>`; const R = 50, pts = []; for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 2, r = R * (1 - amp + amp * Math.cos(n * a)) * .96; pts.push(`${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`); }
  return `<svg class="shape" viewBox="0 0 100 100" style="width:${size}px;height:${size}px;${style || ""}"><polygon points="${pts.join(" ")}" fill="${fill}"/></svg>`; };
const wavy = (pct, h) => { const w = 300, x = w * pct / 100; let d = ""; for (let i = 0; i <= x; i += 3) d += `${i ? "L" : "M"}${i} ${6 + 3.2 * Math.sin(i / 7)}`;
  return `<svg class="wave" viewBox="0 0 ${w} 12" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="var(--p)" stroke-width="4" stroke-linecap="round"/><path d="M${x + 10} 6H${w - 2}" stroke="var(--sc)" stroke-width="4" stroke-linecap="round"/><circle cx="${w - 3}" cy="6" r="2.5" fill="var(--p)"/></svg>`; };
const line = (pts, fill) => { const w = 300, h = 80, mx = Math.max(...pts), mn = Math.min(...pts), X = i => i / (pts.length - 1) * w, Y = v => 6 + (1 - (v - mn) / (mx - mn || 1)) * (h - 12);
  const d = pts.map((v, i) => `${i ? "L" : "M"}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join("");
  return `<svg class="ln" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${fill ? `<path d="${d}L${w} ${h}L0 ${h}Z" fill="var(--pc)" opacity=".7"/>` : ""}<path d="${d}" fill="none" stroke="var(--p)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`; };
const AVP = ["#8e6bd8", "#d9577e", "#2f8f83", "#d97a2b", "#3f6fd1", "#6f8f2f", "#b5487a", "#0f7f9c"];
const av = (name, i, cls) => `<i class="av ${cls || ""}" style="background:${AVP[i % 8]}">${name[0]}</i>`;
// Little illustrated scenes, drawn in code, used wherever a screen needs a photo.
// Each sits over its own gradient sky, so it can be used as a CSS background.
const SCENES = [
  // 0 · a hut on a hill at sunset
  `<circle cx="150" cy="44" r="18" fill="#ffe6a8"/><path d="M0 104 Q60 64 120 88 T200 80 V140 H0Z" fill="#c9506a" opacity=".55"/><path d="M0 118 Q70 86 140 108 T200 104 V140 H0Z" fill="#8f2f4f" opacity=".8"/>
   <path d="M58 96 l18 -16 18 16z" fill="#4a1d2f"/><rect x="62" y="96" width="28" height="16" fill="#f6d2b0"/><rect x="72" y="102" width="7" height="10" fill="#4a1d2f"/><rect x="82" y="99" width="5" height="5" fill="#ffd37a"/>`,
  // 1 · a sailing boat on the sea
  `<circle cx="46" cy="40" r="14" fill="#fff" opacity=".85"/><path d="M0 92 H200 V140 H0Z" fill="#245a9c" opacity=".75"/><path d="M0 100 q12 -5 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0" stroke="#bfe3f0" stroke-width="2.5" fill="none" opacity=".8"/>
   <path d="M0 116 q12 -5 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0" stroke="#bfe3f0" stroke-width="2.5" fill="none" opacity=".5"/><path d="M104 40 V86 H82z" fill="#fff"/><path d="M108 48 V86 H128z" fill="#ffe0b8"/><path d="M76 88 H136 l-8 10 H84z" fill="#c8463d"/>`,
  // 2 · a bowl of noodles with steam
  `<rect x="0" y="96" width="200" height="44" fill="#b4582f" opacity=".55"/><path d="M60 82 h80 a40 34 0 0 1 -80 0z" fill="#fff"/><path d="M67 96 q33 13 66 0" fill="none" stroke="#e86a3a" stroke-width="4" stroke-linecap="round"/>
   <ellipse cx="100" cy="82" rx="40" ry="7" fill="#f7d58c"/><circle cx="88" cy="80" r="7" fill="#fff6e8"/><circle cx="88" cy="80" r="3.5" fill="#f2b33d"/><path d="M106 79 l14 -3" stroke="#4f8a3a" stroke-width="4" stroke-linecap="round"/>
   <path d="M118 60 L150 34 M124 62 L158 40" stroke="#6b3a1f" stroke-width="3" stroke-linecap="round"/><path d="M84 66 q-6 -10 0 -18 q6 -8 0 -16 M100 64 q-6 -10 0 -18 q6 -8 0 -16" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`,
  // 3 · mountains under a moon
  `<circle cx="150" cy="36" r="13" fill="#fff8e6"/><circle cx="40" cy="28" r="1.6" fill="#fff"/><circle cx="74" cy="18" r="1.2" fill="#fff"/><circle cx="110" cy="30" r="1.4" fill="#fff"/><circle cx="20" cy="54" r="1.2" fill="#fff"/>
   <path d="M-10 140 L60 56 L130 140Z" fill="#6a4c99" opacity=".75"/><path d="M60 56 L74 73 L66 70 L58 78 L50 68Z" fill="#fff" opacity=".9"/><path d="M70 140 L140 70 L210 140Z" fill="#4b3576"/><path d="M140 70 L152 82 L144 80 L136 88 L128 82Z" fill="#fff" opacity=".9"/>`,
  // 4 · round trees and a path
  `<circle cx="160" cy="34" r="12" fill="#fff6c9" opacity=".9"/><path d="M0 100 Q100 84 200 100 V140 H0Z" fill="#2f7d5a"/><path d="M92 140 Q100 116 104 100 Q108 116 122 140Z" fill="#e7d3a6" opacity=".9"/>
   <rect x="40" y="76" width="4" height="26" fill="#3d2a1e"/><circle cx="42" cy="66" r="18" fill="#1f6b4a"/><rect x="150" y="80" width="4" height="22" fill="#3d2a1e"/><circle cx="152" cy="70" r="15" fill="#2b8a5c"/><rect x="74" y="86" width="3" height="14" fill="#3d2a1e"/><circle cx="75.5" cy="80" r="10" fill="#3fa36b"/>`,
  // 5 · a city skyline at dusk
  `<circle cx="40" cy="38" r="10" fill="#ffd9a0"/><g fill="#1e2638"><rect x="10" y="74" width="26" height="66"/><rect x="40" y="58" width="22" height="82"/><rect x="66" y="84" width="30" height="56"/><rect x="100" y="48" width="20" height="92"/><rect x="124" y="70" width="28" height="70"/><rect x="156" y="62" width="34" height="78"/></g>
   <g fill="#ffd37a">${[[16, 82], [24, 96], [46, 66], [52, 86], [46, 106], [72, 92], [84, 106], [106, 58], [106, 80], [112, 100], [130, 78], [140, 94], [162, 72], [176, 88], [164, 104]].map(p => `<rect x="${p[0]}" y="${p[1]}" width="4" height="5"/>`).join("")}</g>`,
  // 6 · a plant on a shelf by the window
  `<rect x="120" y="14" width="64" height="70" rx="6" fill="#fff" opacity=".55"/><path d="M152 14 V84 M120 49 H184" stroke="#eea07f" stroke-width="3"/><rect x="0" y="108" width="200" height="8" fill="#9c5a3c"/>
   <path d="M64 108 l-6 -30 h40 l-6 30z" fill="#d8724f"/><path d="M78 78 C70 60 52 58 44 50 C60 50 74 58 78 70 C78 54 86 40 96 34 C94 50 88 64 80 78 M80 78 C90 64 104 62 114 60 C106 70 94 76 80 78" fill="#3f8f5a"/>`,
  // 7 · a night train crossing open fields
  `<path d="M0 96 Q60 82 120 92 T200 88 V140 H0Z" fill="#9fd08a"/><path d="M0 108 Q80 96 200 110 V140 H0Z" fill="#6fae6a"/><circle cx="150" cy="40" r="12" fill="#fff3c2"/><path d="M20 60 h30 M30 70 h40 M140 70 h30" stroke="#fff" stroke-width="2" opacity=".5" stroke-linecap="round"/>
   <g fill="#34406e"><rect x="-6" y="76" width="50" height="16" rx="4"/><rect x="47" y="76" width="50" height="16" rx="4"/><path d="M100 76 h30 q18 2 24 16 h-54z"/></g><g fill="#ffe9a8"><rect x="2" y="80" width="8" height="5" rx="1"/><rect x="14" y="80" width="8" height="5" rx="1"/><rect x="26" y="80" width="8" height="5" rx="1"/><rect x="53" y="80" width="8" height="5" rx="1"/><rect x="65" y="80" width="8" height="5" rx="1"/><rect x="77" y="80" width="8" height="5" rx="1"/><rect x="106" y="80" width="8" height="5" rx="1"/><path d="M119 80 h10 q6 1 9 5 h-19z"/></g><path d="M0 93 H200" stroke="#4d6b4a" stroke-width="2"/>`
];
const SKY = ["linear-gradient(180deg,#ffb48a,#f6d2c4)", "linear-gradient(180deg,#8fd0ee,#d6f0f7)", "linear-gradient(180deg,#ffd97a,#ffeccc)", "linear-gradient(180deg,#2d2a5e,#8a6fbf)", "linear-gradient(180deg,#bfe8d0,#e9f7ee)", "linear-gradient(180deg,#f08a6a,#7a4a8c)", "linear-gradient(180deg,#fbe3cc,#f7cfb6)", "linear-gradient(180deg,#9ec4ff,#d9e6ff)"];
const sceneURL = i => `url(data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 140' preserveAspectRatio='xMidYMid slice'>${SCENES[i].replace(/"/g, "'")}</svg>`).replace(/'/g, "%27").replace(/\(/g, "%28").replace(/\)/g, "%29")})`;
const GR = SCENES.map((_, i) => `${sceneURL(i)} center/cover no-repeat, ${SKY[i]}`);
// Objects for product and media images, drawn the same way as the scenes.
const OBJ = {
  mug: ["#e9efe4", `<ellipse cx="100" cy="116" rx="44" ry="6" fill="#000" opacity=".08"/><rect x="70" y="50" width="54" height="64" rx="8" fill="#7b8f5a"/><path d="M124 64 h10 a14 14 0 0 1 0 28 h-10" fill="none" stroke="#7b8f5a" stroke-width="8"/><ellipse cx="97" cy="52" rx="27" ry="5" fill="#5f7344"/><g fill="#fff" opacity=".5"><circle cx="82" cy="70" r="1.6"/><circle cx="102" cy="82" r="1.6"/><circle cx="90" cy="98" r="1.6"/><circle cx="112" cy="94" r="1.6"/></g>`],
  beanie: ["#f6e3d3", `<ellipse cx="100" cy="116" rx="48" ry="6" fill="#000" opacity=".08"/><path d="M56 100 Q56 46 100 46 Q144 46 144 100z" fill="#c8553d"/><rect x="52" y="94" width="96" height="20" rx="6" fill="#a8432f"/><path d="M64 98 V112 M76 98 V112 M88 98 V112 M100 98 V112 M112 98 V112 M124 98 V112 M136 98 V112" stroke="#8e3626" stroke-width="2"/><circle cx="100" cy="40" r="10" fill="#e9b8a6"/>`],
  tote: ["#e6eef6", `<ellipse cx="100" cy="122" rx="46" ry="6" fill="#000" opacity=".08"/><path d="M80 56 a20 22 0 0 1 40 0" fill="none" stroke="#c9b28a" stroke-width="6"/><path d="M62 56 H138 L132 120 H68Z" fill="#e8dcc2"/><rect x="82" y="78" width="36" height="22" rx="3" fill="#2f5f8f"/>`],
  socks: ["#eef0dc", `<path d="M70 30 h26 v56 l18 14 a12 12 0 0 1 -14 20 l-30 -22z" fill="#8a6fbf"/><path d="M70 30 h26 v10 h-26z" fill="#fff" opacity=".6"/><path d="M110 36 h26 v56 l18 14 a12 12 0 0 1 -14 20 l-30 -22z" fill="#e0a43a"/><path d="M110 36 h26 v10 h-26z" fill="#fff" opacity=".6"/>`],
  shoes: ["#f3e4dc", `<ellipse cx="100" cy="112" rx="60" ry="6" fill="#000" opacity=".08"/><path d="M44 104 q0 -24 22 -26 l22 -2 q8 14 36 18 q22 3 22 12 v4 H44z" fill="#9b6a44"/><path d="M44 106 H146 v6 H44z" fill="#4a2f1e"/><path d="M70 84 h18" stroke="#c9a074" stroke-width="3" stroke-linecap="round"/>`],
  camera: ["#e4e9f0", `<ellipse cx="100" cy="114" rx="52" ry="6" fill="#000" opacity=".08"/><rect x="52" y="50" width="96" height="60" rx="8" fill="#2b2f36"/><rect x="52" y="62" width="96" height="10" fill="#c9b79c"/><rect x="62" y="42" width="22" height="10" rx="3" fill="#2b2f36"/><circle cx="104" cy="82" r="20" fill="#1a1d22" stroke="#9aa3ad" stroke-width="4"/><circle cx="104" cy="82" r="8" fill="#3b5a8a"/><circle cx="136" cy="58" r="3" fill="#e2683c"/>`],
  lamp: ["#e7eef5", `<ellipse cx="100" cy="118" rx="34" ry="5" fill="#000" opacity=".08"/><rect x="82" y="110" width="36" height="7" rx="3" fill="#2f3a4a"/><path d="M100 110 V70 L120 52" stroke="#2f3a4a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M110 40 l30 10 -16 22z" fill="#e2683c"/><circle cx="128" cy="70" r="16" fill="#ffd37a" opacity=".45"/>`],
  candles: ["#f7efe0", `<ellipse cx="100" cy="116" rx="50" ry="6" fill="#000" opacity=".08"/>${[[64, 60], [92, 44], [120, 56]].map(c => `<rect x="${c[0]}" y="${c[1]}" width="18" height="${114 - c[1]}" rx="3" fill="#f0d27a"/><path d="M${c[0] + 9} ${c[1] - 4} v4" stroke="#333" stroke-width="2"/><path d="M${c[0] + 9} ${c[1] - 18} q6 8 0 12 q-6 -4 0 -12z" fill="#e8743c"/>`).join("")}`],
  throw: ["#efe9e1", `<ellipse cx="100" cy="116" rx="56" ry="6" fill="#000" opacity=".08"/><rect x="50" y="78" width="100" height="36" rx="10" fill="#d8c9b0"/><rect x="56" y="54" width="88" height="30" rx="10" fill="#e6dccb"/><path d="M56 66 h88 M50 92 h100" stroke="#c4b296" stroke-width="2"/><path d="M146 84 v26 M150 86 v22" stroke="#c4b296" stroke-width="2" stroke-dasharray="2 3"/>`],
  kettle: ["#e9eef1", `<ellipse cx="100" cy="116" rx="44" ry="6" fill="#000" opacity=".08"/><path d="M66 112 q-4 -42 34 -50 q38 8 34 50z" fill="#c0c7cf"/><path d="M66 74 L44 54" stroke="#c0c7cf" stroke-width="6" stroke-linecap="round"/><path d="M84 56 q16 -18 32 0" fill="none" stroke="#3b3f45" stroke-width="5"/><rect x="94" y="52" width="12" height="6" rx="3" fill="#3b3f45"/>`],
  napkins: ["#eef0ea", `<ellipse cx="100" cy="114" rx="50" ry="6" fill="#000" opacity=".08"/><rect x="56" y="88" width="88" height="22" rx="4" fill="#c7d0c2"/><rect x="60" y="70" width="80" height="20" rx="4" fill="#9fae98"/><rect x="64" y="54" width="72" height="18" rx="4" fill="#c7d0c2"/><path d="M100 54 v56" stroke="#7d8c76" stroke-width="2" stroke-dasharray="3 3"/>`],
  pizza: ["#f6e6cf", `<circle cx="100" cy="72" r="50" fill="#e3a857"/><circle cx="100" cy="72" r="42" fill="#d9472f"/><g fill="#fff3dc"><circle cx="84" cy="58" r="9"/><circle cx="114" cy="62" r="8"/><circle cx="96" cy="88" r="9"/><circle cx="120" cy="86" r="7"/></g><g fill="#3f8f3a"><circle cx="92" cy="70" r="4"/><circle cx="108" cy="78" r="4"/><circle cx="78" cy="80" r="3.5"/></g>`],
  pizza2: ["#f3e1d6", `<circle cx="100" cy="72" r="50" fill="#e3a857"/><circle cx="100" cy="72" r="42" fill="#c8362a"/><g fill="#7a1f17">${[[82, 56], [112, 58], [96, 74], [122, 80], [80, 86], [104, 94]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="6"/>`).join("")}</g><path d="M70 64 q30 -10 60 4" stroke="#f2c14e" stroke-width="3" fill="none" opacity=".8"/>`],
  pizza3: ["#ebe6dc", `<circle cx="100" cy="72" r="50" fill="#e3a857"/><circle cx="100" cy="72" r="42" fill="#f1e2c4"/><g fill="#8a6a4a">${[[84, 60], [112, 58], [98, 80], [122, 84], [78, 84]].map(p => `<path d="M${p[0] - 7} ${p[1]} a7 6 0 0 1 14 0z"/><rect x="${p[0] - 2}" y="${p[1]}" width="4" height="6" fill="#d9c2a0"/>`).join("")}</g>`],
  bed: ["#e8eef6", `<rect x="0" y="100" width="200" height="40" fill="#c9b79c" opacity=".6"/><rect x="40" y="58" width="120" height="50" rx="6" fill="#fff"/><rect x="40" y="40" width="120" height="22" rx="6" fill="#8fa3b5"/><rect x="50" y="62" width="42" height="16" rx="6" fill="#eef2f6"/><rect x="108" y="62" width="42" height="16" rx="6" fill="#eef2f6"/><rect x="40" y="82" width="120" height="26" rx="4" fill="#d9e3ee"/><rect x="150" y="14" width="34" height="40" rx="4" fill="#fff" opacity=".7"/>`],
  book: ["#f3ead7", `<ellipse cx="100" cy="122" rx="40" ry="5" fill="#000" opacity=".08"/><rect x="66" y="18" width="70" height="102" rx="4" fill="#2f5f8f"/><rect x="66" y="18" width="8" height="102" fill="#244a70"/><path d="M84 52 q18 -16 40 0 q-20 14 -40 0z" fill="#f2c14e"/><path d="M84 76 h40 M84 84 h28" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`],
  palette: ["#f1e8f4", `<path d="M100 30 c40 0 64 24 60 50 c-3 18 -24 12 -30 22 c-6 12 6 22 -14 26 c-44 8 -76 -18 -76 -50 c0 -28 26 -48 60 -48z" fill="#f6e7d0"/><circle cx="76" cy="58" r="9" fill="#e2683c"/><circle cx="102" cy="48" r="9" fill="#f2c14e"/><circle cx="128" cy="60" r="9" fill="#3c8dde"/><circle cx="70" cy="86" r="9" fill="#5aa469"/><circle cx="114" cy="100" r="8" fill="#fff" stroke="#e0cfb4" stroke-width="2"/>`],
  tram: ["#e3eef6", `<rect x="0" y="108" width="200" height="32" fill="#b9c3cc"/><path d="M0 114 h200" stroke="#7d8790" stroke-width="2"/><rect x="50" y="44" width="100" height="62" rx="10" fill="#f2c14e"/><rect x="58" y="54" width="22" height="20" rx="3" fill="#cfe6f5"/><rect x="86" y="54" width="22" height="20" rx="3" fill="#cfe6f5"/><rect x="114" y="54" width="28" height="20" rx="3" fill="#cfe6f5"/><rect x="50" y="84" width="100" height="6" fill="#e2683c"/><path d="M100 44 V28 L118 22" stroke="#3b3f45" stroke-width="2.5" fill="none"/><circle cx="70" cy="106" r="6" fill="#3b3f45"/><circle cx="130" cy="106" r="6" fill="#3b3f45"/>`]
};
const objURL = n => `url(data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 140' preserveAspectRatio='xMidYMid slice'>${OBJ[n][1].replace(/"/g, "'")}</svg>`).replace(/'/g, "%27").replace(/\(/g, "%28").replace(/\)/g, "%29")})`;
const SC_IDX = { hut: 0, sea: 1, bowl: 2, peaks: 3, trees: 4, city: 5, plant: 6, train: 7 };
const ART = n => n in SC_IDX ? GR[SC_IDX[n]] : `${objURL(n)} center/cover no-repeat, ${OBJ[n][0]}`;
const qr = size => { const n = 21; let seed = 7, cells = ""; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const finder = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="var(--os)"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="var(--sf)"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="var(--os)"/>`;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const inF = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12); if (!inF && rnd() < .48) cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`; }
  return `<svg viewBox="-1 -1 23 23" style="width:${size}px;height:${size}px;background:var(--sf);border-radius:8px" shape-rendering="crispEdges"><g fill="var(--os)">${cells}</g>${finder(0, 0)}${finder(14, 0)}${finder(0, 14)}</svg>`; };
const pic = (i, cls, inner) => `<div class="img ${cls || ""}" style="--g:${typeof i === "string" ? ART(i) : GR[i % 8]}">${inner || ""}</div>`;
const nav = (items, on) => `<div class="nav opt">${items.map((x, i) => `<div class="${i === on ? "on" : ""}"><span class="ico">${ic(x[0])}</span><span class="lm">${x[1]}</span></div>`).join("")}</div>`;
const NAV = { home: [["home2", "Home"], ["explore", "Explore"], ["heart", "Saved"], ["person", "You"]], chat: [["chat", "Chats"], ["phone", "Calls"], ["person", "People"], ["gear", "Settings"]] };
const cbx = on => `<span class="cb${on ? " on" : ""}">${on ? '<svg viewBox="0 0 24 24"><path d="M5 12l4 4 10-10"/></svg>' : ""}</span>`;
const stars = n => `<span class="stars">${Array.from({ length: n }, () => ic("star")).join("")}</span>`;

const ROLE = { dl: [57, 1.12, 400], dm: [45, 1.16, 400], ds: [36, 1.22, 400], hl: [32, 1.25, 400], hm: [28, 1.29, 400], hs: [24, 1.33, 400], tl: [22, 1.27, 400], tm: [16, 1.5, 500], ts: [14, 1.43, 500], bl: [16, 1.5, 400], bm: [14, 1.43, 400], bs: [12, 1.33, 400], ll: [14, 1.43, 500], lm: [12, 1.33, 500] };
const BRIEF = { dl: "A hero number", dm: "A hero number", ds: "A headline that lands", hl: "A headline that lands", hm: "A title with presence", hs: "A title with presence", tl: "A clear title", tm: "Titles you can scan", ts: "Small titles, still firm", bl: "Easy reading", bm: "Comfortable body text", bs: "Small print, still readable", ll: "Labels you can tap", lm: "Tiny labels, still legible" };
uiJobs.length = 0;
let mN = 0;
// E(category, role, hue, render, options). Role names follow the Material 3 type scale; an "E" suffix is the Expressive emphasized style.
const E = (cat, role, hue, render, o = {}) => {
  const emph = role.endsWith("E"), r = emph ? role.slice(0, -1) : role, R = ROLE[r], caps = !!o.caps, n = ++mN;
  const size = o.size || R[0], wght = R[2] + (emph ? 100 : 0) + (o.w || 0), lh = o.lh || R[1];
  const fam = /^[dh]/.test(r) ? "head" : /^t/.test(r) ? "title" : /^b/.test(r) ? "body" : "label";
  const controls = o.c || (fam === "body" ? ["size", "lh", "wght"] : fam === "head" && o.ml ? ["size", "lh", "wght"] : ["size", "wght", "ls"]);
  const spec = {};
  if (size >= 20) spec.size = { min: Math.floor(size * .5), max: Math.ceil(size * 1.8), step: 1, tol: size >= 40 ? .13 : .11 };
  else spec.size = { tol: .1 };
  spec.wght = { tol: 60 }; spec.ls = { tol: caps ? .02 : .015, zero: caps ? .11 : .08 }; spec.lh = { tol: .08 };
  const cls = `${r}${emph ? " e" : ""}${caps ? " caps" : ""} t`;
  const t = (txt, tag, extra) => `<${tag || "span"} class="${cls} ${extra || ""}">${txt}</${tag || "span"}>`;
  uiJobs.push({ id: `m${n}`, cat, kind: "text", ctx: "UI", caps, hue, tint: o.tint, title: o.brief || BRIEF[r], controls, spec,
    target: FULL({ size, lh, wght, ls: caps ? .05 : 0 }), html: function (dk) { return render(t, !!dk, this.hue); } });
};
/* Checklists and tasks */
E("Checklists", "bl", 265, (t, dk, h) => scr(h, dk, `<div class="bar"><span class="ib">${ic("menu")}</span><span class="tl f1" style="text-align:left">Weekend</span><span class="ib">${ic("more")}</span></div>
  <div class="list">${[["Fix the bike's back brake", 1], ["Return library books", 1], ["Repot the fig tree", 0], ["Buy film for the trip", 0], ["Call Grandma Lena", 0]].map(x => `<div class="li">${cbx(x[1])}${t(x[0], "span", "f1" + (x[1] ? " v" : ""))}</div>`).join("")}</div>
  <div class="row sb opt"><span class="lm v">2 of 5 done</span><span class="fab ext">${ic("plus")}New task</span></div>`));
E("Checklists", "tmE", 140, (t, dk, h) => scr(h, dk, `<div class="row sb"><div class="col"><span class="lm v">TODAY · 4 LEFT</span><span class="hs e">Studio move</span></div><span class="ring" style="--pv:60"><span class="ll">60%</span></span></div>
  <div class="list sgl">${[["Label the boxes", "Kitchen, desk, books"], ["Book the van", "Saturday, 8 to 12"], ["Cancel the internet", "Last day the 30th"], ["Measure the new hallway", "For the shelving unit"]].map((x, i) => `<div class="li">${cbx(i === 0)}<div class="col f1">${t(x[0])}<span class="bm v ell">${x[1]}</span></div></div>`).join("")}</div>`));
E("Checklists", "bm", 20, (t, dk, h) => scr(h, dk, `<span class="hm">Packing for Lisbon</span><div class="chips"><span class="chip on">${ic("check")}Clothes</span><span class="chip">Toiletries</span><span class="chip">Tech</span></div>
  <div class="card">${["Linen shirt × 3", "Light rain jacket", "Walking sandals", "Swimsuit and towel", "A good paperback"].map((x, i) => `<div class="row">${cbx(i < 2)}${t(x, "span", "f1")}</div>`).join("")}</div>`));
E("Checklists", "ll", 200, (t, dk, h) => scr(h, dk, `<span class="tl">Morning routine</span>${wavy(40)}
  <div class="grid2">${[["drop", "Water", "1 of 2"], ["sun", "Stretch", "Done"], ["book", "Read", "10 min"], ["coffee", "No phone", "Until 9"]].map((x, i) => `<div class="tile" style="${i === 1 ? "background:var(--pc);color:var(--opc)" : ""}">${ic(x[0])}${t(x[1])}<span class="bs v">${x[2]}</span></div>`).join("")}</div>`));
E("Checklists", "bl", 330, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="hs">Groceries</span><span class="tag p">Shared with Omar</span></div>
  <div class="list dv">${[["Oat milk", "2 cartons", 1], ["Sourdough loaf", "From Mila's", 0], ["Lemons", "4", 0], ["Chickpeas", "2 tins", 0], ["Coriander", "1 bunch", 1]].map(x => `<div class="li">${cbx(x[2])}${t(x[0], "span", "f1")}<span class="bm v">${x[1]}</span></div>`).join("")}</div>
  <div class="compose opt"><span class="f1">${ic("plus")}Add an item</span></div>`));
E("Checklists", "tm", 95, (t, dk, h) => scr(h, dk, `<span class="lm v">PROJECT · APP LAUNCH</span><span class="hm e">Release checklist</span>
  <div class="list">${[["Freeze strings for translation", "Done Tue", 1], ["Store screenshots, 6 sizes", "Ana · due Thu", 0], ["Privacy labels reviewed", "Legal · due Thu", 0], ["Staged rollout at 10%", "Fri 10:00", 0]].map(x => `<div class="li"><span class="lead ${x[2] ? "" : "sc"}">${ic(x[2] ? "check" : "clock")}</span><div class="col f1">${t(x[0])}<span class="bm v">${x[1]}</span></div></div>`).join("")}</div>`));

/* Onboarding */
E("Onboarding", "hmE", 280, (t, dk, h) => scr(h, dk, `<div class="img ph" style="--g:var(--pc)">${shape(8, .08, "var(--p)", 120, "left:50%;top:50%;transform:translate(-50%,-50%)")}${shape(4, .2, "var(--tc)", 60, "right:30px;top:16px")}</div>
  ${t("Save the songs you hum", "p")}<p class="bl v">Hum, whistle or sing a few seconds and we'll find it.</p><span class="btn lg fill w">Get started</span>`, "", ), { lh: 1.2, brief: "A welcome that lands" });
E("Onboarding", "bl", 160, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="row" style="gap:6px"><i class="dot"></i><i class="dot" style="background:var(--ol)"></i><i class="dot" style="background:var(--ol)"></i></span><span class="btn txt">Skip</span></div>
  <div class="center col" style="gap:12px">${PLANT}<span class="hm">Plants, on schedule</span>${t("Tell us what you grow and where it sits. We'll remind you to water, feed and turn it towards the light.", "p")}</div>
  <div class="row sb"><span class="ib tn">${ic("left")}</span><span class="ib fl">${ic("right")}</span></div>`));
E("Onboarding", "tm", 30, (t, dk, h) => scr(h, dk, `<div class="col" style="gap:4px"><span class="hs e">What are you into?</span><p class="bm v">Pick three or more. You can change these later.</p></div>
  <div class="chips">${["Street food", "Hiking", "Film photography", "Jazz", "Pottery", "Cycling", "Board games", "Architecture", "Running"].map((x, i) => `<span class="chip ${[0, 2, 4, 7].includes(i) ? "on" : ""}">${[0, 2, 4, 7].includes(i) ? ic("check") : ""}${t(x)}</span>`).join("")}</div>
  <span class="btn lg fill w">Continue</span>`, "", ), { c: ["size", "wght", "ls"] });
E("Onboarding", "bm", 220, (t, dk, h) => scr(h, dk, `<span class="hm">Allow notifications?</span>
  <div class="card">${[["bell", "Price drops", "When something you saved gets cheaper"], ["bag2", "Order updates", "Shipped, out for delivery, delivered"], ["gift", "Gift reminders", "A week before birthdays you add"]].map(x => `<div class="row"><span class="lead sq">${ic(x[0])}</span><div class="col f1"><span class="tm">${x[1]}</span>${t(x[2])}</div></div>`).join("")}</div>
  <div class="row"><span class="btn out f1">Not now</span><span class="btn fill f1">Allow</span></div>`));
E("Onboarding", "hlE", 350, (t, dk, h) => scr(h, dk, `<div class="car"><div style="--g:${ART("peaks")}"><span class="ts">Lofoten</span></div><div style="--g:${ART("hut")}"><span class="ts">Kyoto</span></div><div style="--g:${GR[3]}"></div></div>
  ${t("Trips planned with your friends", "p")}<p class="bm v">Share one plan, vote on places, split costs as you go.</p><div class="row"><span class="btn lg fill f1">Create account</span><span class="btn lg out">Sign in</span></div>`, "", ), { ml: 1 });
E("Onboarding", "ll", 120, (t, dk, h) => scr(h, dk, `<span class="lm v">STEP 2 OF 3</span>${wavy(66)}<span class="hs">How active are you?</span>
  <div class="list sgl">${[["Mostly sitting", "Desk job, little walking"], ["Lightly active", "Walks, the odd class", 1], ["Very active", "Training most days"]].map(x => `<div class="li"><span class="rb${x[2] ? " on" : ""}"></span><div class="col f1">${t(x[0])}<span class="bs v">${x[1]}</span></div></div>`).join("")}</div><span class="btn lg fill w">Next</span>`));

/* Home and dashboards */
E("Home", "hmE", 250, (t, dk, h) => scr(h, dk, `<div class="row sb"><div class="col"><span class="bm v">Good morning</span>${t("Hi, Noor")}</div>${av("Noor", 1, "")}</div>
  <div class="search">${ic("search")}<span class="f1">Search recipes</span>${ic("mic")}</div>
  <div class="car opt"><div style="--g:${GR[2]}"><span class="tm">Saffron rice</span></div><div style="--g:${GR[4]}"><span class="ts">Greens</span></div><div style="--g:${GR[6]}"></div></div>
  ${nav(NAV.home, 0)}`));
E("Home", "tm", 45, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Home</span><span class="ib tn">${ic("plus")}</span></div>
  <div class="grid2">${[["bulb", "Living room", "3 lights on", 1], ["thermo", "Heating", "20.5°", 0], ["fan", "Bedroom fan", "Off", 0], ["lock", "Front door", "Locked", 1]].map(x => `<div class="tile" style="${x[3] ? "background:var(--pc);color:var(--opc)" : ""}"><span class="row sb">${ic(x[0])}<span class="sw${x[3] ? " on" : ""}" style="transform:scale(.8);transform-origin:right"></span></span>${t(x[1])}<span class="bs v">${x[2]}</span></div>`).join("")}</div>`));
E("Home", "dlE", 205, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tm">Halden Park</span><span class="ib">${ic("more")}</span></div>
  <div class="row sb"><div>${t("18°", "span", "tnum")}<p class="bm v">Light rain until 15:00</p></div>${WEATHER}</div>
  <div class="row sb opt" style="margin-top:16px">${["Now", "13", "14", "15", "16"].map((x, i) => `<div class="col center" style="gap:4px"><span class="lm v">${x}</span>${ic(i < 3 ? "rain" : "cloud", "sm")}<span class="ts">${[18, 18, 17, 17, 16][i]}°</span></div>`).join("")}</div>`), { brief: "A hero number" });
E("Home", "ts", 300, (t, dk, h) => scr(h, dk, `<span class="hm">Library</span><div class="chips nw"><span class="chip on">Playlists</span><span class="chip">Albums</span><span class="chip">Artists</span><span class="chip">Podcasts</span></div>
  <div class="grid2">${["Sunday slow", "Run club", "Deep focus", "Kitchen disco"].map((x, i) => `<div class="col" style="gap:6px">${pic(i + 2, "sm")}${t(x)}<span class="bs v">${[24, 41, 60, 33][i]} songs</span></div>`).join("")}</div>`));
E("Home", "tmE", 15, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Your day</span><span class="tag">Thu 4 Dec</span></div>
  <div class="card pc"><span class="lm">NEXT · IN 25 MIN</span>${t("Dentist, Dr Okafor")}<span class="bm v">Harbour Clinic · 2nd floor</span></div>
  <div class="card">${[["coffee", "Coffee with Jun", "13:00"], ["bike", "Spin class", "18:30"]].map(x => `<div class="row"><span class="lead sc">${ic(x[0])}</span>${t(x[1], "span", "f1")}<span class="bm v tnum">${x[2]}</span></div>`).join("")}</div>`));
E("Home", "lm", 185, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Feed</span><span class="row" style="gap:4px"><span class="ib">${ic("search")}</span><span class="ib">${ic("bell")}</span></span></div>
  ${[["train", "Travel · 6 min", "The quiet return of night trains", "Sleeper routes are back across Europe. We rode three of them."], ["bowl", "Food · 4 min", "One pot, five weeknights", "A broth you make on Sunday and change every evening."], ["peaks", "Outdoors · 9 min", "Walking the ridge before dawn", "What a head torch and an early alarm get you."]].map(x => `<div class="col" style="gap:0;margin-bottom:8px">${t(x[1], "span", "v")}<div style="height:8px"></div>${pic(x[0], "ph")}<span class="tm" style="margin-top:12px">${x[2]}</span><p class="bm v" style="margin-top:4px">${x[3]}</p></div>`).join("")}`), { brief: "Tiny labels, still legible" });
E("Home", "tmE", 75, (t, dk, h) => scr(h, dk, `<div class="row sb" style="align-items:flex-start"><div class="col" style="gap:2px"><span class="bm v">Balance</span><span class="dm e tnum">£2,416.08</span></div><span class="ib tn">${ic("eye")}</span></div>
  <div class="row"><span class="btn fill f1">${ic("plus")}Add</span><span class="btn ton f1">${ic("send")}Send</span><span class="ib tn">${ic("more")}</span></div>
  <div class="col" style="gap:4px;margin-top:8px">${t("Recent")}<div class="list">${[["coffee", "Hearth Coffee", "−£3.40"], ["tram", "Metro top-up", "−£20.00"], ["bag", "Corner Market", "−£18.62"]].map(x => `<div class="li"><span class="lead sq">${ic(x[0])}</span><span class="f1 bl">${x[1]}</span><span class="tm tnum">${x[2]}</span></div>`).join("")}</div></div>`), { brief: "A section title" });

/* Health and charts */
E("Health", "dmE", 145, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tm">Steps</span><span class="segb" style="width:150px;height:32px"><span class="on lm">Day</span><span class="lm">Week</span></span></div>
  <div>${t("9,214", "span", "tnum")}<span class="bm v"> of 10,000</span></div>
  <div class="bars thin">${[2, 1, 1, 3, 9, 14, 6, 4, 8, 12, 5, 3, 10, 16, 7, 2].map((x, i) => `<i class="${i === 13 ? "on" : ""}" style="height:${x * 6}%"></i>`).join("")}</div><div class="ax lm v"><span>00</span><span>06</span><span>12</span><span>18</span></div>`));
E("Health", "bm", 355, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Heart rate</span><span class="tag er">${ic("heart", "sm")}Live</span></div>
  <div class="row" style="align-items:flex-end;gap:6px"><span class="dm tnum">72</span><span class="tm v" style="padding-bottom:8px">bpm</span></div>${line([64, 66, 70, 69, 75, 92, 110, 104, 88, 76, 72, 71, 74, 72], 1)}
  ${t("Your resting rate this week averaged 61 bpm, two lower than last month.", "p", "v")}`));
E("Health", "tmE", 260, (t, dk, h) => scr(h, dk, `<span class="hs">Sleep</span><div class="row" style="gap:16px"><span class="ring" style="--pv:86;--rs:96px;--rw:12px"><span class="tl e">86</span></span><div class="col"><span class="ds tnum">7h 21m</span><span class="bm v">23:40 – 07:01</span></div></div>
  <div class="grid3">${[["Deep", "1h 34m"], ["REM", "1h 52m"], ["Awake", "16m"]].map(x => `<div class="tile"><span class="bs v">${x[0]}</span>${t(x[1], "span", "tnum")}</div>`).join("")}</div>`));
E("Health", "lm", 25, (t, dk, h) => scr(h, dk, `<span class="tl">Activity</span><div class="row" style="justify-content:center;position:relative;height:216px;margin:8px 0">
  <span class="ring" style="--pv:78;--rs:216px;--rw:18px;--rc:#e8436f"><span class="ring" style="--pv:62;--rs:168px;--rw:18px;--rc:#7bd34b"><span class="ring" style="--pv:90;--rs:120px;--rw:18px;--rc:#36b5e8"></span></span></span></div>
  <div class="row" style="justify-content:space-between;align-items:flex-start">${[["Move", "468 kcal", "#e8436f"], ["Exercise", "37 min", "#7bd34b"], ["Stand", "10 hrs", "#36b5e8"]].map(x => `<div class="col center" style="gap:2px;flex:1"><span class="row" style="gap:6px;justify-content:center"><i class="dot" style="background:${x[2]}"></i>${t(x[0])}</span><span class="tm tnum">${x[1]}</span></div>`).join("")}</div>`));

E("Health", "bs", 190, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Water</span><span class="ib tn">${ic("plus")}</span></div>
  <div class="row" style="gap:24px">${BOTTLE(64)}<div class="col" style="gap:2px"><span class="dm tnum">1.6 L</span><span class="bm v">of 2.5 L goal</span></div></div>
  <div class="row sb">${["250 ml", "330 ml", "500 ml"].map(x => `<span class="chip">${x}</span>`).join("")}</div>${t("Logged 09:10, 11:45, 14:20 and 15:05. You usually slow down after 17:00.", "p", "v")}`));
E("Health", "tm", 40, (t, dk, h) => scr(h, dk, `<span class="hs">Medication</span><div class="list sgl">${[["Vitamin D", "1 capsule · with breakfast", "08:00", 1], ["Iron", "1 tablet · with juice", "13:00", 0], ["Magnesium", "2 tablets · before bed", "22:00", 0]].map(x => `<div class="li"><span class="lead ${x[3] ? "" : "tc"}">${ic("pill")}</span><div class="col f1">${t(x[0])}<span class="bs v">${x[1]}</span></div><span class="ll tnum">${x[2]}</span></div>`).join("")}</div><span class="btn ton w">${ic("plus")}Add medication</span>`));
E("Health", "hsE", 100, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="lm v">MORNING RUN · RIVERSIDE</span><span class="ib">${ic("share")}</span></div>${t("5.42 km in 28:16", "p")}
  <div class="map" style="--mp:var(--sfc)"><svg viewBox="0 0 300 150"><path d="M30 120 C 60 60, 110 140, 150 80 S 230 30, 270 60" fill="none" stroke="var(--p)" stroke-width="5" stroke-linecap="round"/></svg></div>
  <div class="grid3">${[["Pace", "5'13\""], ["Elev.", "42 m"], ["Avg HR", "154"]].map(x => `<div class="col"><span class="bs v">${x[0]}</span><span class="tm tnum">${x[1]}</span></div>`).join("")}</div>`));
E("Health", "bm", 310, (t, dk, h) => scr(h, dk, `<span class="tl">How are you feeling?</span><div class="row sb">${["Rough", "Low", "Okay", "Good", "Great"].map((x, i) => `<div class="col center" style="gap:6px">${shape([3, 4, 6, 8, 10][i], .14, i === 3 ? "var(--p)" : "var(--sc)", 46)}<span class="lm ${i === 3 ? "" : "v"}">${x}</span></div>`).join("")}</div>
  <div class="field o"><span class="lm">Note</span>${t("Slept well, long walk at lunch. A bit tired after the late meeting.", "span")}</div><span class="btn lg fill w">Save entry</span>`), { tint: [2] }); // a mood check-in always sits on the teal

/* Chat */
E("Chat", "bl", 220, (t, dk, h) => scr(h, dk, `<div class="bar"><span class="ib">${ic("left")}</span>${av("Tomás", 2, "s")}<div class="col f1" style="text-align:left"><span class="tm">Tomás</span><span class="bs v">Online</span></div><span class="ib">${ic("video")}</span></div>
  <div class="thread">${t("Are we still on for the climbing gym?", "div", "bub them")}${t("Yes! 7 pm. I'll bring the spare chalk bag.", "div", "bub me")}${t("Legend. First round of tea is on me.", "div", "bub them")}</div>
  <div class="compose"><span class="f1">${ic("smile")}Message</span><span class="fab" style="width:48px;height:48px">${ic("mic")}</span></div>`));
E("Chat", "tm", 280, (t, dk, h) => scr(h, dk, `<div class="search">${ic("menu")}<span class="f1">Search chats</span>${av("Me", 5, "s")}</div>
  <div class="list">${[["Book club", "Priya: Chapter 9 was wild", "2m", 3], ["Dad", "Photo", "1h", 0], ["Climbing crew", "Tomás: see you at 7", "3h", 1], ["Yuki Tanaka", "Thanks for the recipe!", "Tue", 0]].map((x, i) => `<div class="li">${av(x[0], i + 1)}<div class="col f1">${t(x[0], "span", "ell")}<span class="bm v ell">${x[1]}</span></div><div class="col" style="align-items:flex-end;gap:4px"><span class="bs v">${x[2]}</span>${x[3] ? `<span class="badge">${x[3]}</span>` : ""}</div></div>`).join("")}</div>
  <div class="row opt" style="justify-content:flex-end"><span class="fab ext">${ic("edit")}Start chat</span></div>`));
E("Chat", "bm", 165, (t, dk, h) => scr(h, dk, `<div class="bar"><span class="ib">${ic("left")}</span><span class="stack">${av("A", 0, "xs")}${av("B", 3, "xs")}${av("C", 6, "xs")}</span><span class="tm f1" style="text-align:left">Flat 4B</span><span class="ib">${ic("more")}</span></div>
  <div class="thread"><span class="bs v" style="align-self:center">Today</span><div class="col" style="gap:2px"><span class="lm v">Aisha</span>${t("Boiler man is coming Thursday between 8 and 12. Can someone be in?", "div", "bub them")}</div>
  ${t("I can, I'm working from home that day.", "div", "bub me")}<div class="col" style="gap:2px"><span class="lm v">Ben</span>${t("Thank you 🙏", "div", "bub them")}</div></div>`));
E("Chat", "bs", 30, (t, dk, h) => scr(h, dk, `<div class="bar"><span class="ib">${ic("left")}</span>${av("Grace", 1, "s")}<span class="tm f1" style="text-align:left">Grace</span></div>
  <div class="thread"><div class="bub them" style="padding:6px;max-width:72%">${pic("hut", "sm")}<span class="bm" style="padding:6px 8px 2px;display:block">The view from the hut</span></div>
  <div class="bub me" style="display:flex;align-items:center;gap:10px;width:64%;box-sizing:border-box;padding:8px 14px 8px 8px"><span class="ib" style="width:32px;height:32px;background:var(--op);color:var(--p)">${ic("play", "sm")}</span><span class="f1">${wavy(0).replace('stroke="var(--sc)"', 'stroke="var(--op)" opacity=".5"').replace('fill="var(--p)"/></svg>', 'fill="var(--op)"/></svg>')}</span><span class="ll tnum">0:24</span></div></div>
  <div class="chips">${["Love it", "Where is this?", "Jealous!"].map(x => `<span class="chip">${t(x)}</span>`).join("")}</div>`), { brief: "Small print, still readable", c: ["size", "wght", "ls"] });
E("Chat", "ll", 245, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Calls</span><span class="ib">${ic("search")}</span></div>
  <div class="tabs">${["All", "Missed", "Contacts"].map((x, i) => `<span class="${i ? "" : "on"}">${t(x)}</span>`).join("")}</div>
  <div class="list">${[["Mum", "Incoming · 12 min", "09:41"], ["Kofi Mensah", "Missed", "Yesterday", 1], ["Dr Hale's office", "Outgoing · 3 min", "Mon"]].map((x, i) => `<div class="li">${av(x[0], i + 4)}<div class="col f1"><span class="tm">${x[0]}</span><span class="bm ${x[3] ? "" : "v"}" style="${x[3] ? "color:var(--er)" : ""}">${x[1]}</span></div><span class="ib">${ic("phone")}</span></div>`).join("")}</div>`));
E("Chat", "tl", 0, (t, dk, h) => scr(h, dk, `<div class="center col" style="gap:10px;padding-top:6px">${shape(9, .07, "var(--pc)", 110, "position:absolute;opacity:0")}${av("Ines", 3, "l")}${t("Ines Duarte")}<span class="bm v">Product designer · Porto</span>
  <div class="row">${["chat", "phone", "video", "mail"].map(x => `<span class="ib tn sq" style="width:56px;height:56px;border-radius:18px">${ic(x)}</span>`).join("")}</div></div>
  <div class="card">${[["phone", "+351 912 445 018", "Mobile"], ["mail", "ines@duarte.studio", "Work"]].map(x => `<div class="row">${ic(x[0])}<div class="col"><span class="bl">${x[1]}</span><span class="bs v">${x[2]}</span></div></div>`).join("")}</div>`));
E("Chat", "bm", 125, (t, dk, h) => scr(h, dk, `<div class="bar"><span class="ib">${ic("left")}</span><span class="tm f1" style="text-align:left">Assistant</span><span class="ib">${ic("more")}</span></div>
  <div class="thread" style="gap:16px"><div class="bub me">Plan a 3-hour walk near Sintra</div><div class="col" style="gap:10px"><span class="row lm v" style="gap:6px"><span class="lead" style="width:24px;height:24px">${ic("spark", "sm")}</span>Assistant</span>${t("Here's a loop from the station: up through the Moorish Castle walls, across to Pena's park, and back down the old cobbled path. Mostly shaded, about 9 km.", "p")}
  <div class="chips" style="margin-top:4px"><span class="chip">${ic("map")}Open in Maps</span><span class="chip">Shorter route</span></div></div></div>
  <div class="compose opt"><span class="f1">Ask a follow-up</span><span class="fab" style="width:48px;height:48px">${ic("send")}</span></div>`));

/* Social */
E("Social", "bm", 330, (t, dk, h) => scr(h, dk, `<div class="row">${av("Marisol", 1)}<div class="col f1"><span class="tm">Marisol Vega</span><span class="bs v">2 h · Oaxaca</span></div><span class="ib">${ic("more")}</span></div>
  ${t("Finally learned to make tlayudas from my tía. The secret is a very hot comal and patience.", "p")}${pic("pizza3", "ph")}
  <div class="pacts"><span>${ic("heart")}<span class="ll">1.2k</span></span><span>${ic("chat")}<span class="ll">86</span></span><span>${ic("share")}</span><span style="margin-left:auto">${ic("bookmark")}</span></div>`));
E("Social", "lm", 285, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl e">Moments</span><span class="row" style="gap:4px"><span class="ib">${ic("heart")}</span><span class="ib">${ic("send")}</span></span></div>
  <div class="story">${["You", "kenji", "amaraa", "lou.b", "felix"].map((x, i) => `<div>${av(x, i)}${t(x)}</div>`).join("")}</div>${pic(4, "ph")}<div class="pacts"><span>${ic("heart")}</span><span>${ic("chat")}</span><span>${ic("send")}</span></div>`));
E("Social", "hsE", 50, (t, dk, h) => scr(h, dk, `<div class="img" style="--g:${ART("peaks")};margin:-16px -16px 0;border-radius:12px 12px 0 0;height:96px"></div>
  <div class="row sb" style="margin-top:-48px;align-items:flex-end;position:relative;z-index:1"><i class="av" style="width:80px;height:80px;font-size:30px;background:${AVP[0]};box-shadow:0 0 0 4px var(--sf)">R</i><span class="btn fill">Follow</span></div>
  <div class="col" style="gap:4px">${t("Rafa Oliveira")}<span class="bm v">@rafa.draws · Illustrator in Porto</span></div>
  <div class="row" style="gap:20px">${[["412", "Posts"], ["18.4k", "Followers"], ["301", "Following"]].map(x => `<div class="col"><span class="tm tnum">${x[0]}</span><span class="bs v">${x[1]}</span></div>`).join("")}</div>`));
E("Social", "bl", 215, (t, dk, h) => scr(h, dk, `<div class="bar"><span class="ib">${ic("close")}</span><span class="tl f1" style="text-align:left">New post</span><span class="btn fill">Post</span></div>
  <div class="row" style="align-items:flex-start">${av("You", 5, "")}<div class="col f1" style="gap:8px"><span class="chip" style="align-self:flex-start;height:28px;padding:0 10px">${ic("globe")}Everyone</span>${t("Hot take: the best seat on any train is backwards, by the window, with a flask of tea.", "p")}</div></div>
  <div class="div"></div><div class="row sb"><span class="row" style="gap:0">${["image", "camera", "pin", "smile"].map(x => `<span class="ib" style="color:var(--p)">${ic(x)}</span>`).join("")}</span><span class="row" style="gap:8px"><span class="bs v">198 left</span><span class="ring" style="--pv:30;--rs:24px;--rw:3px"></span></span></div>`));
E("Social", "bm", 10, (t, dk, h) => scr(h, dk, `<span class="tl">Comments</span><div class="list">${[["Ada", "This is the cosiest thing I've seen all week.", "1.1k"], ["Wen", "What lens did you use? The colours are so soft.", "342"], ["Bo", "Saving this for my trip in March.", "88"]].map((x, i) => `<div class="li" style="align-items:flex-start">${av(x[0], i + 2, "s")}<div class="col f1"><span class="ts">${x[0]} <span class="bs v">· ${i + 1}h</span></span>${t(x[1])}<span class="lm v" style="margin-top:4px">Reply</span></div><span class="col center v" style="gap:2px">${ic("heart", "sm")}<span class="bs">${x[2]}</span></span></div>`).join("")}</div>
  <div class="compose opt">${av("Me", 5, "s")}<span class="f1">Add a comment</span></div>`));
E("Social", "tm", 110, (t, dk, h) => scr(h, dk, `<span class="hs">Notifications</span><div class="chips"><span class="chip on">All</span><span class="chip">Mentions</span><span class="chip">Follows</span></div>
  <div class="list">${[["Kenji", "liked your photo", "heart"], ["Amaraa", "started following you", "person"], ["Lou", "mentioned you in a comment", "chat"], ["Felix", "shared your post", "share"]].map((x, i) => `<div class="li">${av(x[0], i)}<span class="f1">${t(x[0])} <span class="bm v">${x[1]}</span></span>${pic(i, "", "").replace('class="img "', 'class="img" style="width:40px;height:40px;border-radius:10px;--g:' + GR[i] + '"')}</div>`).join("")}</div>`));
E("Social", "ts", 165, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Explore</span><span class="ib">${ic("filter")}</span></div><div class="search" style="height:48px">${ic("search")}<span class="f1">Search</span></div>
  <div class="grid3" style="grid-auto-rows:84px">${["Ceramics", "Trail runs", "Synths", "Bread", "Bonsai", "Zines"].map((x, i) => `<div class="img lab" style="--g:${ART(["mug", "peaks", "city", "bowl", "plant", "book"][i])};height:84px;display:flex;align-items:flex-end;padding:8px;color:#fff">${t(x)}</div>`).join("")}</div>`));
E("Social", "bl", 270, (t, dk, h) => scr(h, dk, `<div class="row">${av("Sam", 7)}<div class="col f1"><span class="tm">Sam Whitfield</span><span class="bs v">Poll · ends in 6 h</span></div></div>
  ${t("Which café should host the next sketch meetup?", "p")}
  <div class="col" style="gap:6px">${[["Lantern Café", 54, 1], ["Hearth Coffee", 31], ["The Reading Room", 15]].map(x => `<div style="position:relative;height:44px;border-radius:14px;background:var(--sfc);overflow:hidden"><i style="position:absolute;inset:0 auto 0 0;width:${x[1]}%;background:${x[2] ? "var(--pc)" : "var(--sc)"}"></i><span class="row sb" style="position:relative;height:100%;padding:0 14px"><span class="tm">${x[0]}</span><span class="ll tnum">${x[1]}%</span></span></div>`).join("")}</div><span class="bs v">212 votes</span>`));

/* Lists */
E("Lists", "tm", 205, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Inbox</span>${av("Me", 6, "s")}</div><div class="chips nw"><span class="chip on">Primary</span><span class="chip">Updates</span><span class="chip">Promotions</span></div>
  <div class="list">${[["Harbour Lettings", "Your viewing is confirmed", "Saturday at 11:00, flat 3 on Quay Road.", "09:12"], ["Kim from Cartograph", "Re: Map print sizes", "I can do A2 by Friday if that works?", "08:30"], ["Night Owl Cinema", "Tickets for Paris, Texas", "Screen 2, seats F7 and F8.", "Wed"]].map((x, i) => `<div class="li" style="align-items:flex-start">${av(x[0], i + 2)}<div class="col f1"><span class="row sb">${t(x[0], "span", "ell")}<span class="bs v">${x[3]}</span></span><span class="bm ell">${x[1]}</span><span class="bm v ell">${x[2]}</span></div></div>`).join("")}</div>`));
E("Lists", "bl", 85, (t, dk, h) => scr(h, dk, `<div class="bar"><span class="ib">${ic("left")}</span><span class="tl f1" style="text-align:left">Contacts</span><span class="ib">${ic("search")}</span></div>
  <span class="ts pc">A</span><div class="list">${["Abena Owusu", "Adrián Castillo", "Agnes Lindqvist"].map((x, i) => `<div class="li">${av(x, i)}${t(x)}</div>`).join("")}</div><span class="ts pc">B</span><div class="list">${["Bao Nguyen", "Beatriz Ramos"].map((x, i) => `<div class="li">${av(x, i + 3)}${t(x)}</div>`).join("")}</div>`));
E("Lists", "tm", 25, (t, dk, h) => scr(h, dk, `<span class="hs">Downloads</span><div class="list dv">${[["doc", "Lease agreement.pdf", "2.4 MB · Today"], ["image", "Passport scan.jpg", "860 KB · Mon"], ["music", "Field recording 03.wav", "41 MB · 28 Nov"], ["video", "Sunset timelapse.mp4", "120 MB · 21 Nov"]].map(x => `<div class="li"><span class="lead sq">${ic(x[0])}</span><div class="col f1">${t(x[1], "span", "ell")}<span class="bs v">${x[2]}</span></div><span class="ib">${ic("more")}</span></div>`).join("")}</div>`));
E("Lists", "tmE", 320, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Podcasts</span><span class="ib">${ic("search")}</span></div><div class="list">${[["The Slow Kitchen", "Ep. 88 · Fermenting at home", "38 min left", 40], ["Small Rooms", "Ep. 12 · A studio in 20 m²", "Played", 100], ["Deep Field", "Ep. 204 · Moons of Saturn", "52 min", 0]].map((x, i) => `<div class="li"><span class="lead img" style="background:${ART(["bowl", "plant", "peaks"][i])}"></span><div class="col f1" style="gap:2px;min-width:0">${t(x[0])}<span class="bm v ell">${x[1]}</span><span class="bs v">${x[2]}</span></div><span class="ib fl">${ic("play")}</span></div>`).join("")}</div>`));
E("Lists", "bm", 175, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Leaderboard</span><span class="tag">This week</span></div><div class="list sgl">${[["Hana", "12,840"], ["You", "11,906"], ["Diego", "10,212"], ["Wren", "9,880"], ["Pavel", "8,105"]].map((x, i) => `<div class="li" style="${x[0] === "You" ? "background:var(--pc);color:var(--opc)" : ""}"><span class="tm tnum" style="width:18px">${i + 1}</span>${av(x[0], i, "s")}${t(x[0], "span", "f1")}<span class="tm tnum">${x[1]}</span></div>`).join("")}</div>`), { c: ["size", "wght", "ls"] });
E("Lists", "ll", 60, (t, dk, h) => scr(h, dk, `<span class="hs">Recently deleted</span><p class="bm v">Items are removed for good after 30 days.</p><div class="list">${[["Notes from the workshop", "4 days left"], ["Shopping, December", "12 days left"], ["Ideas for the zine", "27 days left"]].map(x => `<div class="li"><span class="lead sq tc">${ic("doc")}</span><div class="col f1"><span class="bl">${x[0]}</span><span class="bs v">${x[1]}</span></div><span class="btn txt">${t("Restore")}</span></div>`).join("")}</div><span class="btn out w" style="color:var(--er)">${t("Delete all")}</span>`));
E("Lists", "tm", 235, (t, dk, h) => scr(h, dk, `<span class="hs">Your orders</span><div class="list dv">${[["Wool throw, oat", "Arriving tomorrow", 1], ["Pour-over kettle", "Delivered 28 Nov", 0], ["Linen pillowcases ×2", "Delivered 19 Nov", 0]].map((x, i) => `<div class="li"><span class="lead img" style="background:${ART(["throw", "kettle", "napkins"][i])}"></span><div class="col f1">${t(x[0])}<span class="bm ${x[2] ? "pc" : "v"}">${x[1]}</span></div><span class="ib">${ic("right")}</span></div>`).join("")}</div>`));

/* Bottom sheets and overlays */
E("Sheets", "bl", 270, (t, dk, h) => scr(h, dk, `<div class="bg">${pic(7, "ph")}<span class="tl">Photos</span></div>
  <div class="bsheet"><span class="handle"></span><span class="tm">Share to</span><div class="row sb">${["Ola", "Bea", "Ivo", "Mei"].map((x, i) => `<div class="col center" style="gap:6px">${av(x, i, "l")}<span class="bs">${x}</span></div>`).join("")}</div>
  <div class="list">${[["copy", "Copy link"], ["download", "Save to device"], ["image", "Use as wallpaper"]].map(x => `<div class="li">${ic(x[0] === "download" ? "down2" : x[0])}${t(x[1])}</div>`).join("")}</div></div>`, "over"));
E("Sheets", "tm", 150, (t, dk, h) => scr(h, dk, `<div class="bg"><div class="map" style="height:150px"><svg viewBox="0 0 300 150"><path d="M0 100 L300 40 M80 0 L120 150 M200 0 L180 150" stroke="#fff" stroke-width="8"/></svg><span class="pin" style="left:44%;top:30%"></span></div></div>
  <div class="bsheet"><span class="handle"></span>${t("Fernhill Botanic Garden")}<div class="row" style="gap:6px"><span class="bm">4.7</span>${stars(5)}<span class="bm v">(2,140) · Garden · 1.2 km</span></div>
  <div class="row"><span class="btn fill">${ic("map")}Directions</span><span class="btn ton">${ic("bookmark")}Save</span></div></div>`, "over"), { c: ["size", "wght", "ls"], brief: "A title in a sheet" });
E("Sheets", "bm", 30, (t, dk, h) => scr(h, dk, `<div class="bg"><span class="tl">Cart</span><div class="card">${["Oat throw", "Pour-over kettle"].map(x => `<div class="row sb"><span class="bl">${x}</span><span class="tm">£38</span></div>`).join("")}</div></div>
  <div class="bsheet"><span class="handle"></span><span class="tl">Delivery</span><div class="list">${[["Standard", "3–5 days", "Free", 0], ["Next day", "Order by 21:00", "£4.95", 1], ["Pick up", "Corner Shop, 300 m", "Free", 0]].map(x => `<div class="li"><span class="rb${x[3] ? " on" : ""}"></span><div class="col f1"><span class="tm">${x[0]}</span>${t(x[1])}</div><span class="tm">${x[2]}</span></div>`).join("")}</div><span class="btn lg fill w">Pay £80.95</span></div>`, "over"));
E("Sheets", "ll", 210, (t, dk, h) => scr(h, dk, `<div class="bg"><span class="tl">Gallery</span><div class="grid3">${[0, 1, 2, 3, 4, 5].map(i => `<div class="img" style="--g:${GR[i]};height:70px;border-radius:8px"></div>`).join("")}</div></div>
  <div class="bsheet"><span class="handle"></span><div class="row sb"><span class="tm">Filters</span><span class="btn txt">Reset</span></div><div class="chips">${["Photos", "Videos", "Screenshots", "Favourites", "Last 30 days", "Edited"].map((x, i) => `<span class="chip ${i % 3 === 0 ? "on" : ""}">${t(x)}</span>`).join("")}</div><span class="btn fill w">Show 214 items</span></div>`, "over"));
E("Sheets", "bl", 0, (t, dk, h) => scr(h, dk, `<div class="bg"><span class="tl">Notes</span><div class="card">Meeting notes · 3 Dec</div><div class="card">Gift ideas</div></div>
  <div class="bsheet"><span class="handle"></span><div class="list">${[["edit", "Rename"], ["copy", "Duplicate"], ["share", "Share"], ["pinI", "Pin to top"]].map(x => `<div class="li">${ic(x[0])}${t(x[1])}</div>`).join("")}<div class="li" style="color:var(--er)">${ic("trash")}${t("Delete note")}</div></div></div>`, "over"));
E("Sheets", "hsE", 95, (t, dk, h) => scr(h, dk, `<div class="bg"><span class="tl">Wallet</span><div class="card pc" style="height:80px">Debit ·· 4417</div></div>
  <div class="bsheet center"><span class="handle"></span><span class="stamp">${shape(12, .06, "var(--pc)", 72)}${ic("coffee")}</span>${t("Paid Hearth Coffee", "span")}<span class="dm e tnum">£7.80</span><span class="bm v">Today 09:14 · Debit ·· 4417</span><span class="btn ton w">Done</span></div>`, "over"));
E("Sheets", "bm", 325, (t, dk, h) => scr(h, dk, `<div class="bg"><span class="tl">Player</span>${pic(5, "sm")}</div>
  <div class="bsheet"><span class="handle"></span><span class="tm">Sleep timer</span><div class="segb">${["15m", "30m", "45m", "1h", "End"].map((x, i) => `<span class="${i === 1 ? "on" : ""} ll">${x}</span>`).join("")}</div>${t("Playback fades out over the last minute, then pauses. Your place is saved.", "p", "v")}<span class="btn fill w">Start timer</span></div>`, "over"));

/* Dialogs, snackbars, menus */
E("Dialogs", "bm", 15, (t, dk, h) => scr(h, dk, `<span class="tl">Albums</span><div class="grid2">${[0, 1, 2, 3].map(i => pic(i, "sm")).join("")}</div><div class="scrim"></div>
  <div class="dlg">${ic("trash")}<span class="hs">Delete album?</span>${t("The 48 photos inside stay in your library. Only the album is removed.", "p", "v")}<div class="row" style="justify-content:flex-end"><span class="btn txt">Cancel</span><span class="btn txt">Delete</span></div></div>`, "dlgw"));
E("Dialogs", "hs", 230, (t, dk, h) => scr(h, dk, `<span class="tl">Settings</span><div class="card">Account</div><div class="card">Privacy</div><div class="scrim"></div>
  <div class="dlg center">${shape(8, .1, "var(--p)", 60)}${t("Turn on backup?")}<p class="bm v">Photos back up over Wi-Fi while charging.</p><span class="btn fill w">Turn on</span><span class="btn txt w">Not now</span></div>`, "dlgw"), { brief: "A dialog title" });
E("Dialogs", "bm", 300, (t, dk, h) => scr(h, dk, `<span class="tl">Documents</span><div class="list">${["Tax return 2026", "Lease, Quay Road", "Insurance"].map(x => `<div class="li"><span class="lead sq">${ic("doc")}</span><span class="bl">${x}</span></div>`).join("")}</div>
  <div class="snack">${t("“Insurance” moved to Archive", "span", "f1")}<span class="btn txt">Undo</span></div>`));
E("Dialogs", "bl", 115, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Draft</span><span class="ib tn">${ic("more")}</span></div><div class="row" style="justify-content:flex-end"><div class="menu" style="width:210px">${[["edit", "Edit"], ["copy", "Make a copy"], ["share", "Share"], ["bookmark", "Move to folder"], ["trash", "Delete"]].map((x, i) => `<div class="${i === 1 ? "on" : ""}">${ic(x[0])}${t(x[1])}</div>`).join("")}</div></div>`));
E("Dialogs", "tm", 50, (t, dk, h) => scr(h, dk, `<span class="tl">Choose a ringtone</span><div class="list">${["Harbour bells", "Paper birds", "Tide", "Morning glass", "Kettle drum"].map((x, i) => `<div class="li"><span class="rb${i === 2 ? " on" : ""}"></span>${t(x)}</div>`).join("")}</div><div class="row" style="justify-content:flex-end"><span class="btn txt">Cancel</span><span class="btn fill">OK</span></div>`), { brief: "Options you can scan" });
E("Dialogs", "bm", 185, (t, dk, h) => scr(h, dk, `<div class="row"><span class="lead tc">${ic("bolt")}</span><div class="col f1"><span class="tm">Battery saver on</span>${t("Some background activity is paused until you charge above 20%.", "span", "v")}</div></div><div class="row" style="justify-content:flex-end"><span class="btn txt">Settings</span><span class="btn ton">Got it</span></div>`));

/* Search */
E("Search", "bl", 245, (t, dk, h) => scr(h, dk, `<div class="search">${ic("left")}<span class="f1" style="color:var(--os)">tram to the beach</span>${ic("close")}</div><div class="list">${["tram to the beach on sunday", "tram 15 timetable", "tram to belém tower", "tram tickets day pass"].map(x => `<div class="li">${ic("search")}${t(x, "span", "f1")}${ic("right")}</div>`).join("")}</div>`));
E("Search", "ll", 70, (t, dk, h) => scr(h, dk, `<div class="search">${ic("search")}<span class="f1">Search stays</span>${av("Me", 3, "s")}</div><div class="chips">${[["cal", "Any week"], ["person", "2 guests"], ["filter", "Filters"]].map(x => `<span class="chip">${ic(x[0])}${t(x[1])}</span>`).join("")}</div>
  <span class="tm">Recent</span><div class="list">${[["Ericeira", "12–15 Jan · 2 guests"], ["Porto, Ribeira", "Any week · 1 guest"]].map(x => `<div class="li"><span class="lead sq sc">${ic("clock")}</span><div class="col"><span class="bl">${x[0]}</span><span class="bs v">${x[1]}</span></div></div>`).join("")}</div>`));
E("Search", "tm", 135, (t, dk, h) => scr(h, dk, `<div class="search" style="height:48px">${ic("search")}<span class="f1" style="color:var(--os)">ramen</span>${ic("filter")}</div><span class="lm v">32 PLACES NEARBY</span>
  <div class="list">${[["Kumo Ramen", "4.6 · Japanese · 450 m", "Open"], ["Shio & Co.", "4.4 · Noodles · 900 m", "Busy"], ["Ramen Rōshi", "4.8 · Japanese · 1.4 km", "Closes 22:00"]].map((x, i) => `<div class="li"><span class="lead img" style="background:${GR[i]}"></span><div class="col f1">${t(x[0])}<span class="bm v">${x[1]}</span><span class="bs pc">${x[2]}</span></div></div>`).join("")}</div>`));
E("Search", "tl", 355, (t, dk, h) => scr(h, dk, `<div class="search" style="height:48px">${ic("search")}<span class="f1" style="color:var(--os)">velvet</span><span class="ib">${ic("close")}</span></div>
  <div class="col" style="gap:8px;margin-top:16px">${t("No matches for “velvet”")}<p class="bm v">Check the spelling, or try a broader word.</p></div>
  <div class="col" style="gap:8px;margin-top:8px"><span class="lm v">Try instead</span><div class="chips">${["Fabric", "Corduroy", "Suede", "Wool"].map(x => `<span class="chip">${ic("search")}${x}</span>`).join("")}</div></div>`), { ml: 1, brief: "Calm, not alarming" });

/* Settings */
E("Settings", "tm", 210, (t, dk, h) => scr(h, dk, `<span class="hm">Settings</span><div class="search" style="height:48px">${ic("search")}<span class="f1">Search settings</span></div>
  <div class="list">${[["wifi", "Network", "Wi-Fi, mobile, hotspot"], ["bell", "Notifications", "History, conversations"], ["bat", "Battery", "64% · about 9 h left"], ["sun", "Display", "Dark theme, font size"]].map(x => `<div class="li"><span class="lead">${ic(x[0])}</span><div class="col f1">${t(x[1])}<span class="bm v">${x[2]}</span></div></div>`).join("")}</div>`));
E("Settings", "bl", 145, (t, dk, h) => scr(h, dk, `<div class="bar"><span class="ib">${ic("left")}</span><span class="tl f1" style="text-align:left">Notifications</span></div>
  <div class="list sgl">${[["Show on lock screen", 1], ["Notification dot", 1], ["Vibrate for calls", 0], ["Bubbles", 1]].map(x => `<div class="li">${t(x[0], "span", "f1")}<span class="sw${x[1] ? " on" : ""}"></span></div>`).join("")}</div><p class="bs v">Bubbles show conversations as floating icons above other apps.</p>`));
E("Settings", "bm", 30, (t, dk, h) => scr(h, dk, `<div class="bar"><span class="ib">${ic("left")}</span><span class="tl f1" style="text-align:left">Display</span></div>
  <div class="card"><span class="tm">Text size</span><div class="slider" style="--sv:45"><i></i><b></b></div>${t("Preview: The morning ferry leaves at ten past seven, and the café on the pier opens just before.", "p")}</div>
  <div class="row sb card"><span class="bl">Bold text</span><span class="sw"></span></div>`));
E("Settings", "ts", 275, (t, dk, h) => scr(h, dk, `<div class="row" style="gap:14px">${av("Kai", 7, "l")}<div class="col f1"><span class="tl">Kai Morgan</span><span class="bm v">kai.morgan@post.example</span></div></div><span class="btn out w">Manage your account</span>
  <div class="grid2">${[["lock", "Security", "2 tips"], ["cloud", "Storage", "68% used"], ["card", "Payments", "Visa ·· 4417"], ["person", "Family", "3 members"]].map(x => `<div class="tile">${ic(x[0])}${t(x[1])}<span class="bs v">${x[2]}</span></div>`).join("")}</div>`));
E("Settings", "ll", 340, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Quick settings</span><span class="ib">${ic("edit")}</span></div><div class="slider" style="--sv:70"><i></i><b></b></div>
  <div class="grid2">${[["wifi", "Harbour 5G", 1], ["bt", "Bluetooth", 1], ["moon", "Do not disturb", 0], ["bolt", "Battery saver", 0], ["bulb", "Torch", 0], ["key", "Hotspot", 0]].map(x => `<div class="row" style="height:60px;border-radius:${x[2] ? "30px" : "20px"};padding:0 14px;background:${x[2] ? "var(--p)" : "var(--sfch)"};color:${x[2] ? "var(--op)" : "var(--os)"}">${ic(x[0])}${t(x[1], "span", "ell")}</div>`).join("")}</div>`));

/* Shopping */
E("Shopping", "tm", 20, (t, dk, h) => scr(h, dk, `${pic("mug", "ph").replace("</div>", `<span class="ib tn" style="position:absolute;right:10px;top:10px;background:var(--sf)">${ic("heart")}</span></div>`)}<div class="row sb">${t("Stoneware mug, moss")}<span class="tl">£18</span></div>
  <div class="row" style="gap:6px;margin-top:-12px">${stars(5)}<span class="bs v">4.9 (318)</span></div><div class="row" style="gap:8px">${["#7b8f5a", "#c9b79c", "#2f3a4a"].map((c, i) => `<i style="width:28px;height:28px;border-radius:50%;background:${c};box-shadow:${i ? "none" : "0 0 0 2px var(--sf), 0 0 0 4px var(--p)"}"></i>`).join("")}</div><span class="btn lg fill w">${ic("bag2")}Add to bag</span>`));
E("Shopping", "ts", 340, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">New in</span><span class="ib">${ic("cart")}</span></div><div class="chips nw"><span class="chip on">All</span><span class="chip">Knitwear</span><span class="chip">Shoes</span><span class="chip">Bags</span></div>
  <div class="grid2">${[["Ribbed beanie", "£24"], ["Canvas tote", "£30"], ["Merino socks", "£12"], ["Suede loafers", "£110"]].map((x, i) => `<div class="col" style="gap:4px"><div class="img" style="--g:${ART(["beanie", "tote", "socks", "shoes"][i])};height:96px;border-radius:${["24px", "40px 12px", "12px 40px", "24px"][i]}"></div>${t(x[0])}<span class="bm v">${x[1]}</span></div>`).join("")}</div>`));
E("Shopping", "bm", 160, (t, dk, h) => scr(h, dk, `<div class="bar"><span class="ib">${ic("left")}</span><span class="tl f1" style="text-align:left">Bag</span><span class="tag p">3 items</span></div>
  <div class="list dv">${[["Wool throw, oat", "£64"], ["Beeswax candles ×6", "£21"], ["Linen napkins", "£28"]].map((x, i) => `<div class="li"><span class="lead img" style="background:${ART(["throw", "candles", "napkins"][i])}"></span><div class="col f1"><span class="tm">${x[0]}</span><span class="row" style="gap:8px"><span class="ib tn" style="width:28px;height:28px">−</span><span class="ll">1</span><span class="ib tn" style="width:28px;height:28px">+</span></span></div><span class="tm">${x[1]}</span></div>`).join("")}</div>
  <div class="kv">${t("Subtotal")}<span class="tm">£113.00</span></div><span class="btn lg fill w">Checkout</span>`));
E("Shopping", "lm", 0, (t, dk, h) => scr(h, dk, `<span class="tl">Track order</span><div class="card"><div class="row sb"><span class="tm">Arriving today</span><span class="tag p">On the way</span></div><span class="bm v">By 18:00 · 4 stops away</span></div>
  <div class="col" style="gap:0">${[["Ordered", "Mon 1 Dec", 1], ["Shipped", "Tue 2 Dec", 1], ["Out for delivery", "Today 07:40", 1], ["Delivered", "", 0]].map((x, i) => `<div class="row" style="align-items:flex-start"><div class="col center" style="gap:0"><i style="width:14px;height:14px;border-radius:50%;background:${x[2] ? "var(--p)" : "var(--sc)"}"></i>${i < 3 ? `<i style="width:2px;height:38px;margin:2px 0;background:${x[2] ? "var(--p)" : "var(--sc)"}"></i>` : ""}</div><div class="col f1" style="margin-top:-4px;gap:0"><span class="tm">${x[0]}</span>${t(x[1] || "Waiting")}</div></div>`).join("")}</div>`));
E("Shopping", "hl", 120, (t, dk, h) => scr(h, dk, `<div class="img ph" style="--g:var(--tc);display:flex;flex-direction:column;justify-content:center;padding:20px;color:var(--otc)"><span class="lm">WINTER MARKET</span>${t("Up to 40% off cosy things", "span")}</div>
  <div class="row sb"><span class="tm">Ends Sunday</span><span class="btn fill">Shop now</span></div>`), { ml: 1, brief: "A banner headline" });

/* Travel and maps */
E("Travel", "tmE", 215, (t, dk, h) => scr(h, dk, `<div class="search">${ic("menu")}<span class="f1">Where to?</span>${av("Me", 2, "s")}</div><div class="map"><svg viewBox="0 0 300 150"><path d="M0 110 Q 150 40 300 90" stroke="#fff" stroke-width="10" fill="none"/><path d="M60 0 L 110 150" stroke="#fff" stroke-width="6"/></svg><span class="pin" style="left:46%;top:28%"></span></div>
  <div class="list">${[["home2", "Home", "Quay Road 14"], ["bag2", "Work", "Studio 3, Mill Lane"]].map(x => `<div class="li"><span class="lead sc">${ic(x[0])}</span><div class="col">${t(x[1])}<span class="bm v">${x[2]}</span></div></div>`).join("")}</div>`));
E("Travel", "dsE", 195, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tag p">${ic("plane", "sm")}On time</span><span class="bm v">Fri 12 Dec</span></div>
  <div class="row sb">${t("LIS", "span")}<div class="f1" style="border-top:2px dashed var(--ol);margin:0 6px"></div>${ic("plane")}<div class="f1" style="border-top:2px dashed var(--ol);margin:0 6px"></div>${t("CPH", "span")}</div>
  <div class="row sb bm v"><span>Lisbon 06:40</span><span>Copenhagen 11:05</span></div><div class="grid3 card">${[["Gate", "B12"], ["Seat", "21C"], ["Boards", "06:05"]].map((x, i) => `<div class="col" style="gap:2px;align-items:${["flex-start", "center", "flex-end"][i]}"><span class="bs v">${x[0]}</span><span class="tm tnum">${x[1]}</span></div>`).join("")}</div>`), { brief: "Codes you read at a glance" });
E("Travel", "bm", 35, (t, dk, h) => scr(h, dk, `${pic("hut", "ph")}<div class="row sb"><span class="tl">Casa do Rio</span><span class="row" style="gap:4px">${ic("star", "sm")}<span class="ll">4.92</span></span></div>${t("A whitewashed house on the Douro with a fig tree, a shaded terrace and a kitchen that opens to the vines.", "p", "v")}
  <div class="row sb"><span class="tm">€140 <span class="bm v">night</span></span><span class="btn fill">Reserve</span></div>`));
E("Travel", "tm", 280, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Lisbon, 3 days</span>${`<span class="stack">${av("A", 0, "xs")}${av("B", 2, "xs")}${av("C", 4, "xs")}</span>`}</div><div class="segb"><span class="on ll">Day 1</span><span class="ll">Day 2</span><span class="ll">Day 3</span></div>
  <div class="col" style="gap:16px">${[["09:00", "Pastéis at Manteigaria", "coffee"], ["11:00", "Tram 28 to Graça", "tram"], ["13:30", "Lunch at Zé da Mouraria", "food"], ["17:00", "Sunset at Senhora do Monte", "sun"]].map(x => `<div class="row" style="gap:16px"><span class="lead sq sc">${ic(x[2])}</span><div class="col f1" style="gap:2px"><span class="bs v tnum">${x[0]}</span>${t(x[1], "span")}</div></div>`).join("")}</div>`));
E("Travel", "ll", 165, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Ride</span><span class="ib">${ic("close")}</span></div><div class="list sgl">${[["car", "Standard", "4 min away · 4 seats", "€9.40", 1], ["bike", "E-bike", "Dock 120 m", "€2.10", 0], ["car", "Large", "9 min away · 6 seats", "€14.80", 0]].map(x => `<div class="li" style="${x[4] ? "background:var(--pc);color:var(--opc)" : ""}"><span class="lead sq">${ic(x[0])}</span><div class="col f1"><span class="tm">${x[1]}</span><span class="bs ${x[4] ? "" : "v"}">${x[2]}</span></div><span class="tm">${x[3]}</span></div>`).join("")}</div><span class="btn lg fill w">${t("Confirm Standard")}</span>`));
E("Travel", "bs", 90, (t, dk, h) => scr(h, dk, `<span class="lm v">TICKET</span><span class="hs e">Harbour Ferries</span><div class="card hi"><div class="row sb"><div class="col"><span class="tl">Old Quay</span>${t("Departs 07:10")}</div>${ic("right")}<div class="col" style="text-align:right"><span class="tl">Isla Verde</span>${t("Arrives 07:55")}</div></div></div>
  <div class="center col" style="gap:12px">${qr(120)}${t("Adult return · valid today only", "span", "v")}</div>`), { c: ["size", "wght", "ls"] });

/* Media */
E("Media", "hsE", 300, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="ib">${ic("down2")}</span><span class="lm v">PLAYING FROM · SUNDAY SLOW</span><span class="ib">${ic("more")}</span></div><div class="img ph" style="height:180px;--g:${ART("sea")}"></div>
  <div class="row sb"><div class="col">${t("Low Tide")}<span class="bm v">The Harbour Lights</span></div><span class="ib">${ic("heart")}</span></div>${wavy(38)}
  <div class="row sb"><span class="ib">${ic("shuffle")}</span><span class="ib tn">${ic("prev")}</span><span class="fab lg" style="background:var(--p);color:var(--op)">${ic("pause")}</span><span class="ib tn">${ic("next")}</span><span class="ib">${ic("repeat")}</span></div>`));
E("Media", "ts", 10, (t, dk, h) => scr(h, dk, `<span class="tl">Continue watching</span><div class="col" style="gap:10px">${[["The Lighthouse Keepers", "S2 · E4 · 22 min left", 70], ["Salt & Stone", "Documentary · 51 min left", 20]].map((x, i) => `<div class="row"><div class="img" style="--g:${ART(["sea", "peaks"][i])};width:120px;height:68px;border-radius:8px;flex:none"><i style="position:absolute;left:8px;right:8px;bottom:8px;height:4px;border-radius:2px;background:rgba(255,255,255,.4)"><b style="display:block;width:${x[2]}%;height:100%;background:#fff;border-radius:2px"></b></i></div><div class="col f1">${t(x[0])}<span class="bs v">${x[1]}</span></div></div>`).join("")}</div>`));
E("Media", "tm", 255, (t, dk, h) => scr(h, dk, `<div class="row" style="gap:14px"><div class="img" style="--g:${ART("sea")};width:110px;height:110px;border-radius:8px;flex:none"></div><div class="col"><span class="lm v">ALBUM · 2026</span><span class="hs e">Paper Boats</span><span class="bm v">Ines and the Signal</span></div></div>
  <div class="row"><span class="fab" style="background:var(--p);color:var(--op)">${ic("play")}</span><span class="ib tn">${ic("shuffle")}</span><span class="ib">${ic("heart")}</span></div>
  <div class="list">${["Fold", "Harbour Wall", "Little Engine", "Tides Out"].map((x, i) => `<div class="li"><span class="bm v tnum" style="width:16px">${i + 1}</span><div class="col f1">${t(x)}<span class="bs v">${["3:12", "4:05", "2:48", "5:30"][i]}</span></div>${ic("more")}</div>`).join("")}</div>`));
E("Media", "bl", 45, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Audiobook</span><span class="tag">Ch. 7 of 22</span></div><div class="row" style="gap:14px"><div class="img" style="--g:${ART("book")};width:84px;height:120px;border-radius:8px;flex:none"></div><div class="col"><span class="tm">The Cartographer's Daughter</span><span class="bm v">Read by Amara Osei</span></div></div>
  ${t("“She folded the map along the old creases, the way her father had, so the sea always ended up on the outside.”", "p")}<div class="row sb"><span class="ib">${ic("left")}</span><span class="fab" style="background:var(--p);color:var(--op)">${ic("pause")}</span><span class="ib">${ic("right")}</span></div>`));
E("Media", "lm", 330, (t, dk, h) => scr(h, dk, `<div class="img ph lab" style="--g:${GR[5]};height:170px;display:flex;align-items:flex-end;padding:14px;color:#fff"><span class="tag" style="position:absolute;top:12px;left:12px;background:#e53935;color:#fff">LIVE</span><span class="tm">Harbour Jazz Night</span></div>
  <div class="row">${av("H", 4, "s")}<div class="col f1"><span class="ts">Harbour Hall</span>${t("2.4k watching")}</div><span class="btn fill sm">Follow</span></div><div class="row" style="gap:6px">${["Chat", "Clips", "Schedule"].map((x, i) => `<span class="chip ${i ? "" : "on"}">${t(x)}</span>`).join("")}</div>`));
E("Media", "bm", 200, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Photos</span><span class="row" style="gap:4px"><span class="ib">${ic("search")}</span>${av("Me", 1, "s")}</span></div><span class="tm">Memories</span>
  <div class="car"><div style="--g:${ART("peaks")}"><span class="col"><span class="tm">Lofoten</span><span class="bs">1 year ago</span></span></div><div style="--g:${ART("candles")}"><span class="ts">Mum's 60th</span></div><div style="--g:${GR[2]}"></div></div>
  ${t("Today, 9 photos · Mill Lane, Porto", "span", "v seclab")}<div class="grid3">${[3, 4, 5].map(i => `<div class="img" style="--g:${GR[i]};height:64px;border-radius:12px"></div>`).join("")}</div>`));

/* Finance */
E("Finance", "dlE", 160, (t, dk, h) => scr(h, dk, `<span class="bm v">Spent this month</span>${t("£1,284", "span", "tnum")}<span class="bm v">£316 left of £1,600</span>
  <div class="bars">${[30, 52, 41, 66, 48, 80, 35].map((x, i) => `<i class="${i === 5 ? "on" : ""}" style="height:${x}%"></i>`).join("")}</div><div class="ax lm v">${["M", "T", "W", "T", "F", "S", "S"].map(x => `<span>${x}</span>`).join("")}</div>`), { brief: "A hero number" });
E("Finance", "tm", 75, (t, dk, h) => scr(h, dk, `<span class="tl">Transactions</span><div class="chips nw"><span class="chip on">All</span><span class="chip">Income</span><span class="chip">Bills</span><span class="chip">Groceries</span></div>
  <span class="lm v">TODAY</span><div class="list">${[["coffee", "Hearth Coffee", "Card ·· 4417", "−£3.40"], ["bag2", "Corner Market", "Card ·· 4417", "−£18.62"], ["wallet", "Freelance · Kiln & Co.", "Transfer", "+£640.00"]].map(x => `<div class="li"><span class="lead">${ic(x[0])}</span><div class="col f1">${t(x[1], "span", "ell")}<span class="bs v">${x[2]}</span></div><span class="tm tnum" style="${x[3][0] === "+" ? "color:var(--p)" : ""}">${x[3]}</span></div>`).join("")}</div>`));
E("Finance", "bm", 300, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Split the bill</span><span class="tag p">Dinner at Lume</span></div><div class="center col"><span class="dm e tnum">£186.40</span><span class="bm v">4 people · £46.60 each</span></div>
  <div class="list">${[["Ola", "Paid", 1], ["Ben", "Paid", 1], ["Mei", "Waiting", 0]].map((x, i) => `<div class="li">${av(x[0], i + 2, "s")}<span class="bl f1">${x[0]}</span>${t(x[1], "span", x[2] ? "pc" : "v")}</div>`).join("")}</div><span class="btn fill w">Remind Mei</span>`), { c: ["size", "wght", "ls"] });
E("Finance", "tmE", 130, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Savings goals</span><span class="ib tn">${ic("plus")}</span></div>${[["Camper van", 62, "£7,440 of £12,000", "car"], ["Emergency fund", 88, "£2,640 of £3,000", "bolt"]].map(x => `<div class="card"><div class="row"><span class="lead">${ic(x[3])}</span>${t(x[0], "span", "f1")}<span class="ll">${x[1]}%</span></div><div class="lin"><i style="width:${x[1]}%"></i></div><span class="bs v">${x[2]}</span></div>`).join("")}`));
E("Finance", "lm", 25, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Portfolio</span><span class="segb" style="height:32px;width:170px">${["1D", "1M", "1Y"].map((x, i) => `<span class="${i === 1 ? "on" : ""}">${t(x)}</span>`).join("")}</span></div><span class="ds tnum">£12,906.33</span><span class="tag p" style="align-self:flex-start">+2.8% this month</span>${line([40, 42, 41, 45, 44, 47, 46, 50, 49, 52, 51, 55], 1)}`));

/* Calendar and time */
E("Calendar", "bm", 240, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">January 2027</span><span class="row" style="gap:4px"><span class="ib">${ic("left")}</span><span class="ib">${ic("right")}</span></span></div>
  <div class="cal7">${["S", "M", "T", "W", "T", "F", "S"].map(x => `<span class="h lm">${x}</span>`).join("")}${Array.from({ length: 28 }, (_, i) => { const d = i - 4; return `<span class="${d < 1 ? "o" : d === 14 ? "on" : d > 14 && d < 18 ? "rg" : ""}">${d < 1 ? 27 + d + 4 : d}</span>`; }).join("")}</div>
  <div class="card">${t("Ericeira surf trip · 14–17 Jan. Four nights at Casa Mar.", "span")}</div>`));
E("Calendar", "ts", 15, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Thursday</span><span class="tag p">Today</span></div><div class="col" style="gap:8px">${[["09:00", "Stand-up", "15 min", "var(--sc)", "var(--osc)"], ["10:30", "Design crit: onboarding", "Room 4 · 1 h", "var(--pc)", "var(--opc)"], ["13:00", "Lunch with Jun", "Hearth Coffee", "var(--tc)", "var(--otc)"], ["16:00", "Focus time", "No meetings", "var(--sfch)", "var(--os)"]].map(x => `<div class="col" style="gap:2px;background:${x[3]};color:${x[4]};border-radius:16px;padding:12px 16px"><span class="bs tnum" style="opacity:.75">${x[0]} · ${x[2]}</span>${t(x[1])}</div>`).join("")}</div>`));
E("Calendar", "dsE", 285, (t, dk, h) => scr(h, dk, `<span class="tl">Alarms</span>${[["06:45", "Weekdays", 1], ["08:30", "Sat, Sun", 0], ["13:15", "Nap · Once", 0]].map(x => `<div class="card ${x[2] ? "pc" : ""}"><div class="row sb">${t(x[0], "span", "tnum")}<span class="sw${x[2] ? " on" : ""}"></span></div><span class="bm v">${x[1]}</span></div>`).join("")}`));
E("Calendar", "dl", 175, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Timer</span><span class="ib">${ic("more")}</span></div><div class="center col" style="position:relative"><span class="ring" style="--pv:64;--rs:200px;--rw:10px"><span class="col center">${t("04:12", "span", "tnum")}<span class="bm v">of 6:30 · Eggs</span></span></span></div>
  <div class="row" style="justify-content:center;gap:16px"><span class="btn lg ton">${ic("plus")}1 min</span><span class="fab lg" style="background:var(--p);color:var(--op)">${ic("pause")}</span></div>`), { brief: "A hero number" });

/* Forms */
E("Forms", "bl", 205, (t, dk, h) => scr(h, dk, `<span class="hm e">Create account</span><div class="col" style="gap:16px">${[["Full name", "Leila Haddad"], ["Email", "leila@haddad.studio"]].map(x => `<div class="field o"><span class="lm">${x[0]}</span>${t(x[1])}</div>`).join("")}<div class="field o err"><span class="lm">Password</span><span class="bl">••••••</span></div><span class="bs" style="color:var(--er);margin-top:-12px">At least 10 characters</span></div><span class="btn lg fill w">Continue</span>`));
E("Forms", "bs", 65, (t, dk, h) => scr(h, dk, `<span class="hs">Payment</span><div class="col" style="gap:18px"><div class="field o"><span class="lm">Card number</span><span class="bl row sb" style="display:flex">4000 1234 5678 9010${ic("card")}</span></div><div class="row"><div class="field o f1"><span class="lm">Expiry</span><span class="bl">08/29</span></div><div class="field o f1"><span class="lm">CVC</span><span class="bl">•••</span></div></div></div>
  <div class="row">${cbx(1)}${t("Save this card for next time. We store it encrypted and you can remove it at any time.", "span", "v f1")}</div><span class="btn lg fill w">Pay £48.00</span>`));
E("Forms", "ll", 315, (t, dk, h) => scr(h, dk, `<span class="hs">Book a table</span><span class="tm">Party size</span><div class="grp">${["1", "2", "3", "4", "5+"].map((x, i) => `<span class="btn ${i === 1 ? "on" : ""}">${t(x)}</span>`).join("")}</div><span class="tm">Time</span>
  <div class="chips">${["18:30", "19:00", "19:30", "20:15", "21:00"].map((x, i) => `<span class="chip ${i === 2 ? "on" : ""}">${t(x)}</span>`).join("")}</div><span class="btn lg fill w">Reserve for 2 at 19:30</span>`));
E("Forms", "bm", 100, (t, dk, h) => scr(h, dk, `<span class="hs">Rate your stay</span><div class="row" style="gap:6px;color:#e9a800">${[1, 2, 3, 4, 5].map(i => `<span style="opacity:${i < 5 ? 1 : .3}">${ic("star").replace('class="i ', 'class="i " style="width:34px;height:34px;fill:currentColor;stroke:none"')}</span>`).join("")}</div>
  <div class="chips">${["Clean", "Quiet", "Great host", "Good location"].map((x, i) => `<span class="chip ${i < 3 ? "on" : ""}">${x}</span>`).join("")}</div><div class="field"><span class="lm v">Tell others more</span>${t("Lovely light in the mornings. The bakery downstairs opens at seven.", "span")}</div><span class="btn lg fill w">Submit</span>`));
E("Forms", "tm", 35, (t, dk, h) => scr(h, dk, `<div class="bar"><span class="ib">${ic("close")}</span><span class="tl f1" style="text-align:left">New event</span><span class="btn fill">Save</span></div>
  <div class="field"><span class="lm v">Title</span><span class="tl">Pottery class</span></div><div class="list">${[["clock", "Sat 6 Dec · 10:00 – 12:30"], ["pin", "Clay Corner, Mill Lane"], ["bell", "30 minutes before"], ["person", "Invite people"]].map(x => `<div class="li">${ic(x[0])}${t(x[1])}</div>`).join("")}</div>`));

/* Smart home, fitness, food and more */
E("Home", "dmE", 30, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Thermostat</span><span class="tag">Heating</span></div><div class="center col">${shape(12, .045, "var(--pc)", 210, "position:absolute;opacity:.0")}<span class="ring" style="--pv:68;--rs:200px;--rw:14px;--rc:var(--p)"><span class="col center">${t("21.5°", "span", "tnum")}<span class="bm v">Inside 19.8°</span></span></span></div>
  <div class="row" style="justify-content:center;gap:24px"><span class="fab" style="border-radius:50%">−</span><span class="fab" style="border-radius:50%">+</span></div>`), { brief: "A hero number" });
E("Home", "bm", 90, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Front door</span><span class="tag er">● Live</span></div><div class="img ph" style="--g:linear-gradient(160deg,#4b5563,#1f2937)"><span class="lm" style="position:absolute;left:12px;bottom:10px;color:#fff">CAM 1 · 14:02</span></div>
  ${t("A parcel was left at 13:48. The driver rang twice and left it behind the plant pot.", "p")}<div class="row"><span class="btn ton f1">${ic("mic")}Talk</span><span class="btn fill f1">${ic("lock")}Unlock</span></div>`));
E("Health", "hm", 5, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="lm v">WORKOUT · 4 OF 8</span><span class="ib">${ic("close")}</span></div>${t("Goblet squats", "span")}<div class="center col"><span class="ring" style="--pv:40;--rs:170px;--rw:12px"><span class="col center"><span class="dm tnum">0:24</span><span class="bm v">rest</span></span></span></div>
  <div class="row sb"><span class="bm v">3 sets × 12 · 16 kg</span><span class="btn fill">Next</span></div>`), { brief: "An exercise you can read mid-set" });
E("Everyday apps", "bl", 25, (t, dk, h) => scr(h, dk, `${pic(2, "ph")}<span class="hm e">Smoky white bean stew</span><div class="chips">${[["clock", "35 min"], ["fire", "Easy"], ["person", "Serves 4"]].map(x => `<span class="chip">${ic(x[0])}${x[1]}</span>`).join("")}</div>${t("Soften onions slowly, then add paprika and tomato. Simmer the beans until the sauce clings.", "p", "v")}`));
E("Everyday apps", "tm", 105, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Ingredients</span><div class="row" style="gap:6px"><span class="ib tn">−</span><span class="tm">4</span><span class="ib tn">+</span></div></div><div class="list dv">${[["Butter beans", "2 tins"], ["Smoked paprika", "2 tsp"], ["Chopped tomatoes", "400 g"], ["Kale", "1 handful"], ["Sourdough", "To serve"]].map(x => `<div class="li">${t(x[0], "span", "f1")}<span class="bm v">${x[1]}</span></div>`).join("")}</div>`), { brief: "Ingredients you can scan" });
E("Everyday apps", "bm", 15, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Lume Pizza</span><span class="tag p">20–30 min</span></div><div class="chips nw"><span class="chip on">Pizza</span><span class="chip">Sides</span><span class="chip">Drinks</span></div>
  <div class="list dv">${[["Margherita", "San Marzano, fior di latte, basil", "£11"], ["Nduja & honey", "Spicy Calabrian sausage, hot honey", "£14"], ["Funghi", "Wild mushrooms, thyme, garlic oil", "£13"]].map((x, i) => `<div class="li"><div class="col f1"><span class="tm">${x[0]}</span>${t(x[1])}<span class="tm" style="margin-top:4px">${x[2]}</span></div><span class="lead img" style="background:${ART(["pizza", "pizza2", "pizza3"][i])}"></span></div>`).join("")}</div>`));
E("Everyday apps", "tl", 260, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="ib">${ic("close")}</span>${wavy(60).replace('class="wave"', 'class="wave" style="width:200px"')}<span class="row ll" style="gap:4px;color:#e64a19">${ic("fire", "sm")}12</span></div>
  <span class="lm v">TRANSLATE THIS SENTENCE</span>${t("Onde fica a estação de comboios?", "p")}
  <div class="chips">${["Where", "is", "the", "train", "station", "bus", "?"].map((x, i) => `<span class="chip ${i < 2 ? "on" : ""}">${x}</span>`).join("")}</div><span class="btn lg fill w">Check</span>`), { brief: "A prompt you read once" });
E("Everyday apps", "bm", 215, (t, dk, h) => scr(h, dk, `<span class="tl">Your courses</span>${[["Watercolour basics", "Lesson 6 of 12 · Wet on wet", 50, "palette"], ["Portuguese A2", "Unit 4 · At the market", 32, "tram"]].map(x => `<div class="card" style="background:linear-gradient(to right, color-mix(in srgb, var(--pc) 75%, var(--sf)) ${x[2]}%, color-mix(in srgb, var(--pc) 28%, var(--sf)) ${x[2]}%)"><div class="row"><span class="lead img" style="background:${ART(x[3])}"></span><div class="col f1" style="gap:2px;min-width:0"><span class="tm">${x[0]}</span>${t(x[1])}</div><span class="ll tnum">${x[2]}%</span></div></div>`).join("")}<span class="btn ton w">Browse courses</span>`));
E("Everyday apps", "bl", 40, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="ib">${ic("left")}</span><span class="lm v">CHAPTER 3</span><span class="ib">${ic("bookmark")}</span></div>${t("The ferry came in sideways, the way it always did when the wind was up, and the boy on the pier caught the rope on the second throw. Nobody clapped. They never did. But the woman at the café window lifted her cup to him, and he decided that counted.", "p")}<div class="lin opt"><i style="width:38%"></i></div>`), { ml: 1 });
E("Everyday apps", "hlE", 195, (t, dk, h) => scr(h, dk, `<span class="lm pc">CITY · 6 MIN READ</span>${t("The bus route that stitched a city back together", "p")}<div class="row">${av("Ana", 3, "s")}<div class="col"><span class="ts">Ana Ribeiro</span><span class="bs v">4 Dec 2026</span></div></div>${pic("city", "ph")}`), { ml: 1, brief: "A headline that lands" });
E("Everyday apps", "bm", 50, (t, dk, h) => scr(h, dk, `<div class="search" style="height:48px">${ic("menu")}<span class="f1">Search notes</span>${ic("grid")}</div><div class="grid2">${[["Gift ideas", "Mum: the blue scarf from the market. Dad: a good pocket knife.", "var(--tc)"], ["Wi-Fi at the cabin", "Network: Hytta. Ask Erik for the password.", "var(--sfc)"], ["Books", "Piranesi, The Overstory, A Month in the Country", "var(--sfc)"], ["Bread", "500 g flour, 350 g water, 10 g salt, 100 g starter", "var(--pc)"]].map(x => `<div class="tile" style="background:${x[2]}"><span class="ts">${x[0]}</span>${t(x[1])}</div>`).join("")}</div>`));
E("Everyday apps", "ts", 230, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Drive</span><span class="ib">${ic("grid")}</span></div><div class="card sc"><div class="row sb"><span class="tm">Storage</span><span class="bm">68 of 100 GB</span></div><div class="lin" style="background:var(--sf)"><i style="width:68%"></i></div></div>
  <div class="grid2">${[["folder", "Taxes 2026", "14 files"], ["folder", "Wedding", "212 files"], ["doc", "CV, 2026", "Edited today"], ["image", "Studio photos", "48 files"]].map(x => `<div class="tile">${ic(x[0])}${t(x[1])}<span class="bs v">${x[2]}</span></div>`).join("")}</div>`));
E("Everyday apps", "bm", 205, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Next 7 days</span>${ic("cloud")}</div><div class="list">${[["Today", "rain", 12, 17], ["Fri", "cloud", 11, 16], ["Sat", "sun", 13, 20], ["Sun", "sun", 14, 21], ["Mon", "rain", 10, 15]].map(x => `<div class="li"><span class="tm" style="width:56px">${x[0]}</span>${ic(x[1])}<span class="bm v tnum" style="width:28px;text-align:right">${x[2]}°</span><div class="lin f1"><i style="left:${(x[2] - 8) * 6}%;width:${(x[3] - x[2]) * 6}%"></i></div><span class="tm tnum">${x[3]}°</span></div>`).join("")}</div>${t("Rain clears by Saturday morning. A good weekend for the coast path.", "p", "v")}`));
E("Everyday apps", "ll", 15, (t, dk, h) => scr(h, dk, `<span class="hm e">Choose a class</span><div class="chips nw">${["All", "Yoga", "Spin", "HIIT", "Pilates"].map((x, i) => `<span class="chip ${i === 1 ? "on" : ""}">${t(x)}</span>`).join("")}</div>
  <div class="list sgl">${[["Slow flow", "07:00 · 45 min · Studio A", "4 spots"], ["Vinyasa", "12:15 · 30 min · Studio B", "Full"], ["Yin & breath", "19:30 · 60 min · Studio A", "9 spots"]].map(x => `<div class="li"><div class="col f1"><span class="tm">${x[0]}</span><span class="bs v">${x[1]}</span></div><span class="tag ${x[2] === "Full" ? "er" : "p"}">${x[2]}</span></div>`).join("")}</div>`));
E("Social", "bm", 345, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Events nearby</span><span class="ib">${ic("filter")}</span></div>${[["SAT 6", "Night market on the quay", "Old Quay · 180 going", 0], ["SUN 7", "Zine swap & coffee", "The Reading Room · 42 going", 3]].map(x => `<div class="card out row" style="flex-direction:row;align-items:center"><div class="col center" style="width:52px;height:56px;border-radius:16px;background:var(--pc);color:var(--opc);justify-content:center;flex:none"><span class="lm">${x[0].split(" ")[0]}</span><span class="tl">${x[0].split(" ")[1]}</span></div><div class="col f1"><span class="tm">${x[1]}</span>${t(x[2])}</div></div>`).join("")}<span class="btn ton w">See all events</span>`));
E("Home", "tm", 150, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Garden</span><span class="tag p">3 need water</span></div><div class="list sgl">${[["Fiddle-leaf fig", "Water today · bright, indirect", "drop", 1], ["Basil", "Water today · windowsill", "drop", 1], ["Snake plant", "In 9 days", "leaf", 0], ["Monstera", "Water today · turn towards light", "drop", 1]].map(x => `<div class="li"><span class="lead ${x[3] ? "" : "sc"}">${ic(x[2])}</span><div class="col f1">${t(x[0])}<span class="bs v">${x[1]}</span></div>${x[3] ? `<span class="ib tn">${ic("check")}</span>` : ""}</div>`).join("")}</div>`));
E("Lists", "bm", 120, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Wishlist</span><span class="ib">${ic("share")}</span></div><div class="grid2">${[["Film camera, 35 mm", "£220", "camera"], ["Wool socks", "£16", "socks"], ["Bike lights", "£34", "lamp"], ["Ceramic planter", "£28", "plant"]].map(x => `<div class="col" style="gap:4px"><div class="img" style="--g:${ART(x[2])};height:90px"></div>${t(x[0], "span", "pri")}<span class="tm">${x[1]}</span></div>`).join("")}</div>`), { c: ["size", "wght", "ls"] });
E("Chat", "bm", 75, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Voice note</span><span class="ib">${ic("close")}</span></div><div class="center col" style="gap:14px">${shape(10, .1, "var(--pc)", 150, "")}<span class="ds tnum">0:18</span></div>${t("Recording… release to send, slide left to cancel.", "p", "v")}<div class="row" style="justify-content:center;gap:18px"><span class="ib tn">${ic("trash")}</span><span class="fab lg" style="background:var(--er);color:#fff;border-radius:50%">${ic("mic")}</span><span class="ib tn">${ic("send")}</span></div>`));
E("Finance", "ts", 210, (t, dk, h) => scr(h, dk, `<span class="tl">Send money</span><div class="story">${["Ola", "Ben", "Mei", "Yaw", "Ivo"].map((x, i) => `<div>${av(x, i, "l").replace("av l", "av l").replace('style="', 'style="box-shadow:none;')}${t(x)}</div>`).join("")}</div>
  <div class="center col"><span class="dl tnum">£25</span><span class="bm v">to Mei · for concert tickets</span></div><div class="kbd opt">${["1", "2", "3", "4", "5", "6"].map(x => `<span>${x}</span>`).join("")}</div><span class="btn lg fill w">Send</span>`));
E("Travel", "bm", 260, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Hotel</span><span class="tag p">Confirmed</span></div>${pic("bed", "sm")}<span class="tm" style="margin-top:8px">The Linen House, Porto</span>
  <div class="grid2" style="margin-top:-8px"><div class="tile"><span class="bs v">Check-in</span><span class="tm">Fri 12 Dec</span><span class="bs v">From 15:00</span></div><div class="tile"><span class="bs v">Check-out</span><span class="tm">Mon 15 Dec</span><span class="bs v">By 11:00</span></div></div>${t("Ring the bell by the blue door. The lift is small, so ask for help with big bags.", "p", "v")}`));
E("Media", "ts", 100, (t, dk, h) => scr(h, dk, `<span class="tl">Radio</span><div class="list sgl">${[["Harbour FM", "Morning show with Kit", 1], ["Lo-fi Lighthouse", "Beats to study to", 0], ["Classic Kitchen", "Jazz until noon", 0], ["Sea Area Forecast", "Shipping, every hour", 0]].map((x, i) => `<div class="li" style="${x[2] ? "background:var(--pc);color:var(--opc)" : ""}"><span class="lead sq" style="background:${GR[i]}"></span><div class="col f1">${t(x[0])}<span class="bs ${x[2] ? "" : "v"}">${x[1]}</span></div>${ic(x[2] ? "vol" : "play")}</div>`).join("")}</div>`));
E("Settings", "bm", 0, (t, dk, h) => scr(h, dk, `<div class="bar"><span class="ib">${ic("left")}</span><span class="tl f1" style="text-align:left">Privacy</span></div><div class="card tc"><div class="row">${ic("eye")}<span class="tm f1">Privacy check-up</span></div>${t("Review who can see your location, photos and activity. Takes about two minutes.", "span")}<span class="btn fill" style="align-self:flex-start">Start</span></div>
  <div class="list">${[["pin", "Location", "3 apps"], ["camera", "Camera", "5 apps"], ["mic", "Microphone", "2 apps"]].map(x => `<div class="li">${ic(x[0])}<span class="bl f1">${x[0] === "pin" ? "Location" : x[1]}</span><span class="bm v">${x[2]}</span></div>`).join("")}</div>`));
E("Health", "tm", 330, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Cycle</span><span class="tag">Day 14</span></div><div class="row sb">${Array.from({ length: 7 }, (_, i) => `<div class="col center" style="gap:4px"><span class="lm v">${["M", "T", "W", "T", "F", "S", "S"][i]}</span><span style="width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:${i === 3 ? "var(--p)" : i > 3 ? "var(--tc)" : "var(--sfc)"};color:${i === 3 ? "var(--op)" : "inherit"}" class="ll">${11 + i}</span></div>`).join("")}</div>
  <div class="card tc">${t("Fertile window, next 3 days")}<span class="bm v">Predictions improve the more you log.</span></div><span class="btn ton w">${ic("plus")}Log symptoms</span>`));
E("Home", "ts", 55, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Shortcuts</span><span class="ib">${ic("plus")}</span></div><div class="grid3">${[["bolt", "Leaving home", "var(--pc)", "var(--opc)"], ["moon", "Bedtime", "var(--tc)", "var(--otc)"], ["car", "Drive", "var(--sc)", "var(--osc)"], ["coffee", "Morning", "var(--sfch)", "var(--os)"], ["music", "Focus", "var(--sfch)", "var(--os)"], ["phone", "Call Mum", "var(--sfch)", "var(--os)"]].map((x, i) => `<div class="tile center" style="background:${x[2]};color:${x[3]};border-radius:${i % 2 ? "28px" : "50% 50% 28px 28px"};padding:14px 6px">${ic(x[0])}${t(x[1])}</div>`).join("")}</div>`));
E("Shopping", "bm", 290, (t, dk, h) => scr(h, dk, `<div class="row sb"><span class="tl">Reviews</span><span class="row" style="gap:4px"><span class="hs">4.7</span>${stars(5)}</span></div><div class="col" style="gap:4px">${[5, 4, 3, 2, 1].map((n, i) => `<div class="row" style="gap:8px"><span class="bs v">${n}</span><div class="lin f1"><i style="width:${[72, 18, 6, 2, 2][i]}%"></i></div></div>`).join("")}</div>
  <div class="card"><div class="row">${av("Joss", 5, "s")}<span class="ts f1">Joss · Verified</span>${stars(5)}</div>${t("Keeps tea hot for hours and the lid doesn't leak in my bag. The moss colour is even nicer in person.", "p")}</div>`));
E("Lists", "tm", 5, (t, dk, h) => scr(h, dk, `<span class="tl">Saved places</span><div class="segb"><span class="on ll">${ic("list", "sm")}List</span><span class="ll">${ic("map", "sm")}Map</span></div><div class="list">${[["Kumo Ramen", "Japanese · Want to go"], ["Fernhill Garden", "Garden · Favourite"], ["Lantern Café", "Café · Want to go"], ["Old Quay Market", "Market · Saturdays"]].map((x, i) => `<div class="li"><span class="lead ${["", "tc", "sc", ""][i]}">${ic(["food", "leaf", "coffee", "bag2"][i])}</span><div class="col f1">${t(x[0])}<span class="bm v">${x[1]}</span></div>${ic("more")}</div>`).join("")}</div>`));
E("Onboarding", "bl", 45, (t, dk, h) => scr(h, dk, `<div class="center col" style="gap:14px;padding-top:6px"><div style="position:relative;width:120px;height:120px">${shape("arch", 0, "var(--pc)", 120, "position:absolute;inset:0")}<span style="position:absolute;inset:0;display:grid;place-items:center;padding-top:14px;color:var(--opc)">${ic("lock").replace('class="i ', 'class="i " style="width:48px;height:48px"')}</span></div><span class="hm">Your notes stay yours</span>${t("Everything is encrypted on this phone before it syncs. Not even we can read it.", "p", "v")}</div><span class="btn lg fill w">Set a passcode</span>`));
E("Dialogs", "ts", 260, (t, dk, h) => scr(h, dk, `<span class="tl">Edit photo</span>${pic(0, "ph")}<div class="row" style="justify-content:center"><div class="row" style="gap:4px;background:var(--sfch);border-radius:28px;padding:6px">${[["image", "Crop"], ["sun", "Light"], ["drop", "Colour"], ["spark", "Effects"]].map((x, i) => `<span class="col center" style="gap:2px;padding:6px 10px;border-radius:22px;${i === 1 ? "background:var(--p);color:var(--op)" : ""}">${ic(x[0])}${t(x[1])}</span>`).join("")}</div></div><div class="slider" style="--sv:62"><i></i><b></b></div>`), { brief: "Labels on a floating toolbar" });

// Targets from published design systems: Material 3 (Roboto, closest to Roboto Flex), Apple HIG (iOS) and IBM Carbon.
// The target sits between them; the tolerance covers where they disagree, narrowed where they disagree wildly.
// Accessibility floor: no interface target below 12px, and nothing under 11px scores full marks.
// Letter spacing is 0 unless the text is all caps: Roboto Flex's optical size axis already adjusts spacing for each size.
const SOURCED = {
  list:  { t: { size: 15, lh: 1.35 },              tol: { size: .12, lh: .08 } },   // M3 body 14-16 / iOS 15-17 / Carbon 14, leading 1.29-1.5
  inbox: { t: { size: 15, lh: 1.35 },              tol: { size: .12, lh: .08 } },
  para:  { t: { size: 15, lh: 1.5 },               tol: { size: .12, lh: .08 } },   // M3 body 1.43-1.5 / Carbon body-01 1.43
  cmt:   { t: { size: 15, lh: 1.5 },               tol: { size: .12, lh: .08 } },
  onb:   { t: { size: 16, lh: 1.5 },               tol: { size: .1, lh: .08 } },    // M3 body large 16/24
  art:   { t: { size: 16, lh: 1.5, measure: 64 },  tol: { size: .1, lh: .08, measure: 9 } }, // Carbon body-long-02 16/24; 45-75 characters
  prod:  { t: { size: 14, lh: 1.43 },              tol: { size: .1, lh: .08 } },    // M3 body medium 14/20
  dlg:   { t: { size: 14, lh: 1.43 },              tol: { size: .1, lh: .08 } },
  sr:    { t: { size: 14, lh: 1.43 },              tol: { size: .1, lh: .08 } },
  alert: { t: { size: 14, lh: 1.43 },              tol: { size: .1, lh: .08 } },
  price: { t: { size: 14, lh: 1.43 },              tol: { size: .1, lh: .08 } },
  tbl:   { t: { size: 14, wght: 400 },             tol: { size: .1 } },
  note:  { t: { size: 15, lh: 1.33 },              tol: { size: .1, lh: .08 } },    // iOS subhead/body 15-17
  chat:  { t: { size: 16, lh: 1.35 },              tol: { size: .1, lh: .08 } },    // iOS body 17 / M3 body large 16
  menu:  { t: { size: 16, wght: 400 },             tol: { size: .1 } },
  todo:  { t: { size: 16, wght: 400 },             tol: { size: .1 } },
  btn:   { t: { size: 15, wght: 500, ls: 0 },       tol: { size: .12, wght: 90, ls: .015 } }, // M3 label large 14 medium / iOS 17
  segc:  { t: { size: 13.5, wght: 500, ls: 0 },    tol: { size: .1, wght: 90, ls: .015 } }, // iOS segmented 13 / M3 label large 14
  toast: { t: { size: 14, wght: 400, ls: 0 },       tol: { size: .1, ls: .015 } },   // M3 body medium, +0.25 tracking
  field: { t: { size: 12.5, lh: 1.33 },            tol: { size: .1, lh: .08 } },    // M3 body small 12/16 / Carbon helper 12/16 / iOS footnote 13
  tip:   { t: { size: 12, lh: 1.33 },              tol: { size: .1, lh: .08 } },    // M3 tooltip body small
  stat:  { t: { size: 12, wght: 500, ls: 0 },     tol: { size: .1, wght: 90, ls: .015 } },  // M3 label medium 12, +0.5 tracking
  tabs:  { t: { size: 12, wght: 500, ls: 0 },     tol: { size: .12, wght: 90, ls: .015 } }, // M3 nav label 12; iOS goes to 10pt, below the floor
  chip:  { t: { size: 12, wght: 500, ls: .05 },    tol: { size: .1, wght: 90, ls: .025 } }, // all caps: M3 label small, +0.5 tracking; raised to the 12px floor
  empty: { t: { size: 22, lh: 1.3, wght: 500, ls: 0 }, tol: { size: .12, lh: .08, wght: 90, ls: .015 } }, // M3 headline small 24/32 / iOS title 2 22
  quote: { t: { size: 22, lh: 1.33, wght: 400 },   tol: { size: .12, lh: .08 } },
  play:  { t: { size: 20, wght: 500, ls: 0 },      tol: { size: .1, wght: 90 } },   // iOS title 3 20 semibold / M3 title large 22
  goal: { t: { size: 40, wght: 600, ls: 0 },     tol: { size: .14, wght: 90, ls: .015 } }, // M3 display small 36 / iOS large title 34; money figures run larger
  orders: { t: { size: 13, wght: 400, ls: 0 },     tol: { size: .1, ls: .012 } },  // Carbon body-compact-01 14 / M3 body small 12 for dense tables
  pin: { t: { size: 26, wght: 400 },            tol: { size: .14, wght: 90 } },  // iOS keypad digits, regular
  week: { t: { size: 15, lh: 1.33 },             tol: { size: .1, lh: .08 } },   // iOS subhead/body
  pass: { t: { size: 12.5, wght: 400, ls: 0 },   tol: { size: .1, ls: .012 } },  // M3 body small 12 / iOS footnote 13
  sleep: { t: { size: 20, wght: 500 },            tol: { size: .12, wght: 90 } },  // iOS title 3 20
  recipe: { t: { size: 12, wght: 500, ls: .05 },    tol: { size: .1, wght: 90, ls: .02 } }, // all caps: M3 label medium 12
  trains: { t: { size: 13, wght: 600 },            tol: { size: .1, wght: 90 } },  // watchOS footnote 13, semibold
  nav:   { t: { size: 30, wght: 600, ls: 0 },       tol: { size: .14, wght: 120, ls: .015 } } // M3 headline medium 28 regular / iOS large title 34 bold
};
uiJobs.forEach(j => {
  const c = SOURCED[j.id.replace(/\d+$/, "")]; if (!c) return;
  Object.assign(j.target, c.t);
  j.spec = Object.assign({}, j.spec);
  Object.entries(c.tol).forEach(([k, v]) => j.spec[k] = Object.assign({}, j.spec[k], { tol: v }));
});
const JOBS = posterJobs.concat(uiJobs);

const SAY = {
  display: {
    size: { low: "Too small to carry across a room.", high: "Too big. The words crowd the edges." },
    lh:   { low: "The lines collide.", high: "The lines drift apart and stop reading as one headline." },
    ls:   { low: "Letters touch and clot together.", high: "Too airy. Big type wants tight spacing." },
    wght: { low: "Too light for this brief.", high: "Too heavy. The holes inside the letters close up." }
  },
  text: {
    size: { low: "Too small to read at a glance.", high: "Too large. Fewer words fit and the screen gets longer." },
    lh:   { low: "Lines are cramped, so the eye slips onto the wrong one.", high: "Lines float apart and the block stops holding together." },
    ls:   { low: "Letters crowd each other at this size.", high: "Spaced-out small text gets read letter by letter." },
    wght: { low: "Thin strokes break up on a screen.", high: "Too heavy. The letters fill in." },
    measure: { low: "Lines are too short. The eye keeps jumping back.", high: "Lines are too long. It is hard to find the next one." }
  }
};

const $ = id => document.getElementById(id);
const NOTE = { size: ["too small", "too big"], lh: ["too tight", "too loose"], ls: ["too cramped", "too airy"], wght: ["too light", "too heavy"], measure: ["too narrow", "too wide"] };
// Marks up your own setting: a ring around the text and one handwritten note. Shown only on "Yours".
function annotate(on) {
  document.querySelectorAll(".note").forEach(n => n.remove()); document.querySelectorAll(".t.tmark").forEach(t => t.classList.remove("tmark"));
  const t = $("specimen").querySelector(".t"); if (!on || !S.note || !t) return;
  // Nothing is drawn on the text here: the selection rectangle and the cursor point at it during the correction.
}
const root = document.documentElement;
// The card's height is set from the window height once, and again only when the window's width changes (a rotation or a real resize).
// Scrolling on a phone shows and hides the browser's bars, which changes the window height; the card must not resize when that happens.
(function lockHeight() {
  let w = innerWidth; const set = () => root.style.setProperty("--vh0", innerHeight + "px");
  set(); // A phone changes height as its browser bars slide in and out, so there only a width change counts. With a mouse, any window resize counts.
  addEventListener("resize", () => { if (Math.abs(innerWidth - w) > 24 || matchMedia("(pointer: fine)").matches) { w = innerWidth; set(); } });
})();
const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
const S = { log: [], run: 0, round: 0, total: 0, scores: [], tpl: null, seen: {}, keys: [], start: {}, vals: {}, faults: [], locked: false };

const spec = k => Object.assign({}, SPEC[S.tpl.kind][k], S.tpl.spec && S.tpl.spec[k]);
const dist = (k, v, t) => spec(k).log ? Math.abs(Math.log2(v / t)) : Math.abs(v - t);
const axisScore = (k, v, t) => { const d = dist(k, v, t), s = spec(k); return d <= s.tol + 1e-9 ? 1 : Math.max(0, 1 - (d - s.tol) / (s.zero - s.tol)); };
const snap = (k, v) => { const s = spec(k); return Math.min(s.max, Math.max(s.min, Math.round(v / s.step) * s.step)); };

function applyTo(el, tpl, v) {
  const T = tpl.target, g = k => (k in v ? v[k] : T[k]);
  el.style.setProperty("--size", g("size")); el.style.setProperty("--opsz", Math.min(144, Math.max(8, g("size"))));
  el.style.setProperty("--lh", g("lh")); el.style.setProperty("--ls", g("ls")); el.style.setProperty("--wght", g("wght")); el.style.setProperty("--measure", g("measure"));
}
function apply(v) {
  const T = S.tpl.target, g = k => (k in v ? v[k] : T[k]);
  root.style.setProperty("--size", g("size"));
  root.style.setProperty("--opsz", Math.min(144, Math.max(8, g("size"))));
  root.style.setProperty("--lh", g("lh"));
  root.style.setProperty("--ls", g("ls"));
  root.style.setProperty("--wght", g("wght"));
  root.style.setProperty("--measure", g("measure"));
  fitCard();
}
// Coloured tiles behind interface specimens, so each card sits like a product shot.
const TILES = ["#ffd43b", "#3dd2c0", "#8b7cff", "#ff9e6e", "#3cb6f5", "#cfe5d9", "#92dff0", "#f6a5d0", "#b4b0ff", "#ffc46b"];
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function breakAxis(k, t, push) {
  const s = spec(k), want = s.push * push * rnd(.85, 1);
  const room = dir => s.log ? Math.abs(Math.log2((dir > 0 ? s.max : s.min) / t)) : Math.abs((dir > 0 ? s.max : s.min) - t);
  let dir = Math.random() < .5 ? 1 : -1;
  if (room(dir) < want * .6) dir = -dir;
  const d = Math.min(want, room(dir));
  return snap(k, s.log ? t * Math.pow(2, dir * d) : t + dir * d);
}

// Six card colours, softened from a reference palette (pink, mindaro, powder blue, citron, blush pop, cream), each with its hue.
// The hue drives the screen's colour scheme, and also the page behind the card: a dark shade of the same hue, with text in a pale tint of it.
const DECK = [["#e8a8b1", 353], ["#e8eba8", 61], ["#8da9c1", 207], ["#b9b978", 65], ["#d895bd", 326], ["#e5e5bc", 57]];
// Each setting has a small shape, used beside its slider and again on the last screen.
const GLYPH = { size: "star", lh: "pill", ls: "arrow", wght: "hex", measure: "dash" };
// Keep a screen inside the panel while the player drags the sliders.
// A screen that fits at the designer's setting must never poke out of the panel just because the player's text made it taller:
// in that case the whole screen is shown slightly smaller so all of it stays in view. A screen that is taller than the panel
// even at the designer's setting (a long feed, say) is left alone and runs off the bottom edge on purpose.
// Height the current screen card would have at a given set of values, measured on a hidden copy.
function cardHeightAt(vals) {
  const sp = $("specimen"), c = sp && sp.querySelector(":scope > .m3:not(.cardghost)"); if (!c) return 0;
  const h = document.createElement("div"), k = c.cloneNode(true);
  h.style.cssText = "position:absolute;visibility:hidden;pointer-events:none;left:0;top:0;width:" + c.offsetWidth + "px";
  k.querySelectorAll("[id]").forEach(e => e.removeAttribute("id")); k.removeAttribute("id"); k.style.width = "100%"; k.style.height = ""; k.style.marginTop = "";
  h.appendChild(k); sp.appendChild(h); applyTo(h, S.tpl, vals); const out = k.offsetHeight; h.remove(); return out;
}
// A broken setting must not blow the card up. If the starting values make the card more than about 15% taller than the designer's version,
// each broken setting that adds height is flipped to the other side of its target (too big becomes too small, too loose becomes too tight),
// and if that is not enough it is pulled halfway back towards the target. The card then stays compact and centred all round.
function tameStart() {
  const T = S.tpl.target, base = cardHeightAt(T); if (!base) return;
  const ok = () => cardHeightAt(S.start) <= base * 1.15 + 8;
  if (ok()) return;
  for (const k of ["size", "lh", "measure", "ls", "wght"]) {
    if (!S.faults.includes(k)) continue;
    const s = spec(k), was = S.start[k], t = T[k], alt = snap(k, s.log ? t * t / was : t - (was - t));
    const gap = v => s.log ? Math.abs(Math.log2(v / t)) : Math.abs(v - t);
    const trial = Object.assign({}, S.start, { [k]: alt });
    if (gap(alt) >= gap(was) * .4 && cardHeightAt(trial) < cardHeightAt(S.start)) S.start[k] = alt;
    if (ok()) break;
  }
  for (let i = 0; i < 3 && !ok(); i++) S.faults.forEach(k => { const s = spec(k), t = T[k], v = S.start[k]; S.start[k] = snap(k, s.log ? Math.sqrt(v * t) : (v + t) / 2); });
  S.keys.forEach(k => { S.vals[k] = S.start[k]; });
}
function fitCard() {
  const sp = $("specimen"), c = sp && sp.querySelector(":scope > .m3:not(.cardghost)"); if (!c || !S.tpl) return;
  c.classList.remove("fit1", "fit2", "scrolls"); c.style.zoom = "";
  // A card is never scaled and never clipped: it is as tall as its text makes it and sits centred in the panel.
  // The panel does not follow it. Once per round the card is measured at the designer's setting and at the starting setting,
  // and the panel is sized for the taller of the two, so the controls underneath stay put while a slider is dragged.
  const key = S.tpl.id + ":" + c.offsetWidth + ":" + c.classList.contains("dk") + ":" + S.round;
  if (fitCard.key !== key) {
    fitCard.key = key; fitCard.base = cardHeightAt(S.tpl.target);
    fitCard.box = Math.max(fitCard.base, cardHeightAt(S.start && Object.keys(S.start).length ? S.start : S.tpl.target));
  }
  c.style.height = ""; c.style.removeProperty("overflow"); c.style.flex = "none"; c.style.marginTop = "";
  // Only a card taller than the panel itself hangs from the top and runs off the bottom.
  const stg = $("stage"), scs = getComputedStyle(stg), room = stg.clientHeight - parseFloat(scs.paddingTop) - parseFloat(scs.paddingBottom) - parseFloat(getComputedStyle(sp).paddingBottom);
  c.style.setProperty("max-height", Math.max(120, Math.round(room)) + "px", "important"); // never taller than its area, so it cannot cover the controls
  sp.classList.toggle("bleed", c.offsetHeight > stg.clientHeight - 16);
}
addEventListener("resize", () => setTimeout(stack, 200));
addEventListener("resize", () => { clearTimeout(fitCard.t); fitCard.t = setTimeout(() => (typeof sizeStage === "function" && S.tpl && !S.locked ? sizeStage() : fitCard()), 120); });

function deckSwap() {
  const st = $("stage");
  // Motion: the card behind comes forward as the new panel straight away, in its own colour. The outgoing panel, with its screen still on it,
  // shrinks and drops out through the bottom, slow to start and then fast (ease-in). The next screen then settles in from slightly above.
  const sp = $("specimen");
  if (!reduce && sp.children.length && !st.classList.contains("sum")) {
    const old = sp.firstElementChild, r = old.getBoundingClientRect(), o = st.getBoundingClientRect(), g = old.cloneNode(true), pg = document.createElement("div");
    g.querySelectorAll("[id]").forEach(e => e.removeAttribute("id")); g.removeAttribute("id"); g.classList.add("cardghost");
    { const cs = getComputedStyle(root); ["--size", "--opsz", "--lh", "--ls", "--wght", "--measure"].forEach(k => g.style.setProperty(k, cs.getPropertyValue(k))); } /* the copy keeps the old round's type settings while it leaves */
    Object.assign(g.style, { left: (r.left - o.left) + "px", top: (r.top - o.top) + "px", width: r.width + "px", height: r.height + "px", maxHeight: "none" });
    pg.className = "deckghost"; pg.style.background = getComputedStyle(st).backgroundColor;
    // On glass the outgoing card is cropped along its own bottom edge (and left free on the other three sides) while it sinks and fades.
    if (document.body.classList.contains("glass")) pg.style.clipPath = `inset(-80px -80px ${Math.max(0, Math.round(o.bottom - r.bottom))}px -80px)`;
    pg.appendChild(g); st.appendChild(pg); setTimeout(() => pg.remove(), 420);
    sp.classList.remove("enter"); void sp.offsetWidth; sp.classList.add("enter");
  }
  // Flat, bold poster colours. Each screen takes its colour scheme from the tile it sits on; the two cards behind show the next two.
  // The cards waiting behind are the next rounds, so their colours are dealt with care: a colour never comes back within three cards,
  // and each new card is from a different colour family than the one in front of it (at least 60 degrees of hue apart).
  const hd = (a, b) => { const d = Math.abs(DECK[a][1] - DECK[b][1]) % 360; return Math.min(d, 360 - d); };
  const nxt = () => {
    const recent = [S.cur, ...(S.q || [])].filter(v => v != null).slice(-3), p1 = recent[recent.length - 1], p2 = recent[recent.length - 2];
    let best = 0, top = -1e9;
    DECK.forEach((_, c) => {
      if (recent.includes(c)) return;
      const d1 = p1 == null ? 180 : hd(c, p1), d2 = p2 == null ? 180 : hd(c, p2);
      const sc = (d1 >= 60 ? 1000 : 0) + (d2 >= 60 ? 60 : 0) + Math.random() * 100;
      if (sc > top) { top = sc; best = c; }
    });
    return best;
  };
  if (!S.q) { S.q = []; for (let i = 0; i < 3; i++) S.q.push(nxt()); }
  S.cur = S.q.shift(); S.q.push(nxt());
  const p = st.parentElement; p.style.setProperty("--d1", DECK[S.q[0]][0]); p.style.setProperty("--d2", DECK[S.q[1]][0]);
}
function newRound() {
  { const rc = $("recap"); if (rc) rc.remove(); document.body.classList.remove("recapping"); }
  deckSwap();
  S.run++; hidePtr();
  const plan = PLAN[S.round], roomy = $("stage").clientWidth >= 600;
  let pool = JOBS.filter(t => !S.seen[t.id] && (roomy || !t.wide));
  if (!pool.length) { S.seen = {}; pool = JOBS.filter(t => roomy || !t.wide); }
  pool = pool.filter(t => !t.tint || t.tint.includes(S.cur)); // some screens only sit on colours that suit their subject
  const wantUi = S.round !== 2, sub = pool.filter(t => (t.kind === "text") === wantUi);
  S.tpl = pick(sub.length ? sub : pool); S.seen[S.tpl.id] = 1;
  S.keys = S.tpl.controls;
  S.faults = shuffle(S.keys).slice(0, Math.min(plan.faults, S.keys.length));
  if (S.round === 0 && S.keys.includes("size")) S.faults = ["size"]; // round one is unmistakable: the text is plainly the wrong size
  S.start = {}; S.vals = {};
  S.keys.forEach(k => { S.start[k] = S.faults.includes(k) ? breakAxis(k, S.tpl.target[k], plan.push) : S.tpl.target[k]; S.vals[k] = S.start[k]; });
  S.locked = false;
  S.dark = Math.random() < .35; S.note = null; annotate(false); marks(null);
  if (S.tpl.kind === "text" && S.tpl.hue != null && S.cur != null) S.tpl.hue = DECK[S.cur][1];
  $("specimen").innerHTML = S.tpl.html(S.dark);
  tameStart();
  requestAnimationFrame(fitCard);
  // One colour in three strengths. On a screen round the colour is the card's: the panel in the colour itself, the page behind in a dark shade of the same hue,
  // and text in the colour itself, lightened a little. On a poster round the colours come from the poster: the panel is a mid-tone between its two colours,
  // the page is its darker colour deepened, and text is its lighter colour.
  { const ui = S.tpl.kind === "text", h = [...S.tpl.id].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7), st = $("stage"), b = document.body, pal = !ui && S.tpl.pal;
    const lum = x => { const n = parseInt(x.slice(1), 16); return .299 * (n >> 16) + .587 * (n >> 8 & 255) + .114 * (n & 255); };
    const on = ui && S.cur != null, lt = pal && (lum(pal[0]) > lum(pal[1]) ? pal[0] : pal[1]), dk = pal && (lt === pal[0] ? pal[1] : pal[0]);
    st.classList.toggle("tiled", ui || !!pal);
    if (ui) st.style.setProperty("--tile", S.tpl.hue != null && S.cur != null ? DECK[S.cur][0] : TILES[h % TILES.length]);
    else if (pal) st.style.setProperty("--tile", pal[0]); // the blurred page behind a poster is made from the poster's own background colour
    b.classList.add("duo"); b.classList.remove("duo-pale");
    // Rim light for the glass look, caught from the card above: a light screen throws a bright near-white edge, a dark screen a dimmer tinted one.
    const dim = ui ? S.dark : pal && lum(pal[0]) < 110, light = on ? DECK[S.cur][0] : pal ? lt : "#fff";
    b.classList.toggle("dimcard", !!dim);
    if (on) {
      paintPage(DECK[S.cur][1], light, dim);
      // If the screen has a picture, the page takes the picture's main colour instead of the card's.
      const id = S.tpl.id; dominantHue(h => { if (S.tpl && S.tpl.id === id && !$("stage").classList.contains("sum")) paintPage(h, `hsl(${h} 56% 80%)`, dim); });
    } else {
      // A poster round takes its page colour from the poster: its background colour sets the hue, or its most colourful ink if the background is near white or black.
      // A black and white poster has no hue to give, so its page stays neutral.
      const hs = x => { const n = parseInt(x.slice(1), 16), r = (n >> 16) / 255, g = (n >> 8 & 255) / 255, bl = (n & 255) / 255, mx = Math.max(r, g, bl), mn = Math.min(r, g, bl), c = mx - mn;
        return [c ? Math.round(((mx === r ? ((g - bl) / c + 6) % 6 : mx === g ? (bl - r) / c + 2 : (r - g) / c + 4) * 60)) : 0, c]; };
      const bgc = pal ? hs(pal[0]) : [0, 0], best = bgc[1] > .1 ? bgc : pal ? [pal[2], pal[1]].map(hs).reduce((a, k) => k[1] > a[1] ? k : a) : [0, 0];
      if (best[1] > .1) paintPage(best[0], `hsl(${best[0]} 56% 80%)`, dim);
      else {
        b.style.setProperty("--duo", "#171717"); b.style.setProperty("--duo2", "transparent"); b.style.setProperty("--duo3", "transparent");
        b.style.setProperty("--duo-ink", "#fff"); b.style.setProperty("--duo-light", "#e9e9e6");
        b.style.setProperty("--rim", "rgba(255,255,255,.3)"); b.style.setProperty("--rim-hi", "rgba(255,255,255,.75)");
      }
    } }
  S.prevTpl = S.tpl; $("stage").classList.remove("sum");
  $("ctxLabel").textContent = ""; $("ctxLabel").classList.remove("mk");
  $("roundLabel").textContent = `Round ${S.round + 1} of ${PLAN.length}`;
  $("roundHint").textContent = S.faults.length === 1 ? "One setting is off. Find it and fix it." : `${["", "", "Two", "Three", "Four"][S.faults.length] || S.faults.length} settings are off. Find them and fix them.`;
  $("briefTitle").textContent = S.tpl.title;
  $("seg").hidden = true; document.querySelector(".rail").classList.add("playing");
  $("play").hidden = false; $("result").hidden = true; $("summary").hidden = true;
  renderControls(); renderPips(); apply(S.vals); sizeStage(); glassBg(); stack(); reflect();
}

// The two frosted sheets behind the current card, standing for the next two rounds. They are siblings of the card, so they can sit behind it,
// and they are re-placed whenever the card changes size.
function stack() {
  const sp = $("specimen"), el = sp && sp.querySelector(":scope > .m3:not(.cardghost), :scope > .poster"); if (!el) return;
  [[1, 12, 10], [2, 26, 19]].forEach(([n, inset, up]) => {
    let s = sp.querySelector(":scope > .stk" + n); if (!s) { s = document.createElement("div"); s.className = "stk stk" + n; s.setAttribute("aria-hidden", "true"); sp.appendChild(s); }
    s.style.width = Math.max(0, el.offsetWidth - inset * 2) + "px"; s.style.transform = `translate(${el.offsetLeft + inset}px, ${el.offsetTop - up}px)`;
  });
  if (stack.el !== el && window.ResizeObserver) { if (stack.ro) stack.ro.disconnect(); stack.ro = new ResizeObserver(() => stack()); stack.ro.observe(el); stack.el = el; }
  clearTimeout(stack.t); stack.t = setTimeout(() => reflect(true), 60); // the card changed, so refresh its reflection once it settles
}
// Reflection, as light only: how strongly the card lights the top edge of the controls sheet depends on how close the sheet is to it.
// --near goes from 0, when the sheet's top edge is 120px or more below the card, to 1 when it has slid up to the card's bottom edge.
function reflect() {
  const sp = $("specimen"), rail = document.querySelector(".rail"), el = sp && sp.querySelector(":scope > .m3:not(.cardghost), :scope > .poster");
  if (!el || !rail) return;
  const gap = rail.getBoundingClientRect().top - el.getBoundingClientRect().bottom;
  rail.style.setProperty("--near", Math.min(1, Math.max(0, 1 - gap / 120)).toFixed(2));
  // The fixed sheet behind the controls starts just under the card, close above the first line of the controls.
  let sb = $("sheetbg"); if (!sb) { sb = document.createElement("div"); sb.id = "sheetbg"; sb.setAttribute("aria-hidden", "true"); document.body.insertBefore(sb, document.querySelector(".wrap")); }
  const cr = el.getBoundingClientRect(), pb = document.querySelector(".pile").getBoundingClientRect().bottom;
  sb.style.setProperty("--sheet-top", Math.round(pb - 8) + "px"); // fixed to the bottom of the card's area, so it does not move when the card changes size
  // The controls are hidden wherever they have scrolled above the sheet's top edge, so they slide away under that edge.
  const pile = document.querySelector(".pile"), glass = document.body.classList.contains("glass") && !$("stage").classList.contains("sum");
  const b = pile && glass ? Math.round(pile.getBoundingClientRect().bottom - rail.getBoundingClientRect().top) : 0;
  // Nothing shows above the sheet's top edge (8px above the bottom of the card's area); just inside the edge the controls fade in over 26px.
  const m = b > 0 ? `linear-gradient(to bottom, transparent ${Math.max(0, b - 6)}px, #000 ${b + 20}px)` : "";
  rail.style.webkitMaskImage = m; rail.style.maskImage = m;
}
addEventListener("scroll", () => { if (reflect.raf) return; reflect.raf = requestAnimationFrame(() => { reflect.raf = 0; reflect(); }); }, { passive: true });
// Colours for the page and controls of a screen round, all from one hue: a dark base, a slightly brighter and a much darker tone of it for depth,
// a light version for the main button and a pale tint for text. dim says the screen card is dark, which makes the rim light weaker.
function paintPage(h, light, dim) { paintPage.last = [h, light, dim];
  const b = document.body;
  b.style.setProperty("--duo", `hsl(${h} 44% 15%)`);
  b.style.setProperty("--duo2", `hsl(${(h + 8) % 360} 50% 21% / .7)`);
  b.style.setProperty("--duo3", `hsl(${(h + 352) % 360} 48% 8% / .85)`);
  b.style.setProperty("--duo-ink", `color-mix(in srgb, ${light} 52%, #fff)`); b.style.setProperty("--duo-light", light);
  b.style.setProperty("--rim", dim ? `color-mix(in srgb, ${light} 42%, transparent)` : `color-mix(in srgb, color-mix(in srgb, ${light} 30%, #fff) 85%, transparent)`);
  b.style.setProperty("--rim-hi", dim ? `color-mix(in srgb, ${light} 80%, #fff)` : `color-mix(in srgb, ${light} 22%, #fff)`);
}
// The main colour of the picture on the current screen card, if it has one. The picture is drawn small into a hidden canvas, its pixels are sorted into
// twelve hue groups weighted by how colourful they are, and the heaviest group wins. Calls back with a hue, or not at all if there is no picture.
function dominantHue(done) {
  const el = document.querySelector("#specimen > .m3:not(.cardghost) .img"); if (!el) return;
  const bg = getComputedStyle(el).backgroundImage, url = /url\("?(data:image\/svg\+xml[^"]+)"?\)/.exec(bg);
  const stops = (bg.replace(/url\([^)]*\)/g, "").match(/rgba?\([^)]+\)/g) || []);
  const cv = document.createElement("canvas"), W = cv.width = 40, H = cv.height = 28, cx = cv.getContext("2d", { willReadFrequently: true });
  if (stops.length) { const g = cx.createLinearGradient(0, 0, 0, H); stops.forEach((c, i) => g.addColorStop(stops.length > 1 ? i / (stops.length - 1) : 0, c)); cx.fillStyle = g; cx.fillRect(0, 0, W, H); }
  const finish = () => {
    let d; try { d = cx.getImageData(0, 0, W, H).data; } catch (e) { return; }
    const bins = Array.from({ length: 12 }, () => [0, 0, 0]);
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i] / 255, g = d[i + 1] / 255, bl = d[i + 2] / 255, mx = Math.max(r, g, bl), mn = Math.min(r, g, bl), c = mx - mn; if (c < .08) continue;
      const hh = (mx === r ? ((g - bl) / c + 6) % 6 : mx === g ? (bl - r) / c + 2 : (r - g) / c + 4) * 60, w = c * (1 - Math.abs(mx + mn - 1) * .6), k = bins[Math.floor(hh / 30) % 12];
      k[0] += w; k[1] += Math.cos(hh * Math.PI / 180) * w; k[2] += Math.sin(hh * Math.PI / 180) * w;
    }
    const top = bins.reduce((a, k) => k[0] > a[0] ? k : a, bins[0]); if (top[0] <= 0) return;
    done(Math.round((Math.atan2(top[2], top[1]) * 180 / Math.PI + 360) % 360));
  };
  if (!url) return finish();
  const im = new Image(); im.onload = () => { try { cx.drawImage(im, 0, 0, W, H); } catch (e) {} finish(); }; im.onerror = finish; im.src = url[1];
}
// Glass look: paint the page with a big blurred copy of the current card panel. Called once per round.
function glassBg() {
  const st = $("stage"); if (!st) return;
  document.body.classList.add("glass");
  let bg = $("glassbg"); if (!bg) { bg = document.createElement("div"); bg.id = "glassbg"; bg.setAttribute("aria-hidden", "true"); document.body.prepend(bg); }
  const w = st.offsetWidth, h = st.offsetHeight; if (!w || !h) return;
  const g = st.cloneNode(true), box = document.createElement("div");
  g.querySelectorAll("[id]").forEach(e => e.removeAttribute("id")); g.removeAttribute("id");
  g.querySelectorAll(".deckghost, .stage-top").forEach(e => e.remove());
  g.style.cssText = `width:${w}px;height:${h}px;margin:0;border-radius:0;background:${getComputedStyle(st).getPropertyValue("--tile") || "#888"};backdrop-filter:none;-webkit-backdrop-filter:none;box-shadow:none`;
  box.className = "gb"; box.style.width = w + "px"; box.style.height = h + "px";
  box.style.transform = `translate(-50%, -50%) scale(${(Math.max(innerWidth / w, innerHeight / h) * 1.35).toFixed(2)})`;
  box.appendChild(g); bg.appendChild(box);
  requestAnimationFrame(() => box.classList.add("on"));
  [...bg.querySelectorAll(".gb")].slice(0, -1).forEach(e => { e.classList.remove("on"); setTimeout(() => e.remove(), 600); });
}
// On a phone the card panel takes exactly the height left between the header and the controls sheet, measured for this round,
// so the sheet never covers the card. It is set once per round and does not change while the round is played or corrected.
const isPhone = () => matchMedia("(min-width: 0px)").matches;
function sizeStage() {
  const st = $("stage"), sp = $("specimen"); if (!st || !sp) return;
  document.body.classList.add("glass");
  const card = sp.querySelector(":scope > .m3:not(.cardghost)");
  if (!card || st.classList.contains("sum")) { st.style.removeProperty("height"); return fitCard(); }
  // The panel is sized to the card: the taller of its two measured heights plus 40px above and below, never under 400px so most rounds share one height.
  fitCard.key = null; fitCard();
  // The panel is pinned to the top of the window, so it always leaves at least 150px of the window for the controls to scroll in.
  const vh = parseFloat(root.style.getPropertyValue("--vh0")) || innerHeight, cap = Math.max(320, vh - 150);
  // Padding above and below the card is read from the styles, so each look can set its own. The glass look hugs the card; the flat look keeps a 400px minimum.
  const cs = getComputedStyle(st), pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(getComputedStyle(sp).paddingBottom), floor = document.body.classList.contains("glass") ? 240 : 400;
  st.style.setProperty("height", Math.min(cap, Math.max(Math.min(floor, cap), Math.round(fitCard.box + pad))) + "px", "important");
  fitCard.key = null; fitCard();
}

function renderControls() {
  const box = $("controls"); box.innerHTML = ""; box.style.setProperty("--cols", S.keys.length <= 4 ? S.keys.length : 3);
  S.keys.forEach(k => {
    const s = spec(k), d = document.createElement("div"); d.className = "ctl";
    d.innerHTML = `<label for="ax-${k}"><i class="glyph g-${GLYPH[k]}" aria-hidden="true"></i>${CTL[k].name}</label>
      <input type="range" class="th-${GLYPH[k]}" id="ax-${k}" min="${s.min}" max="${s.max}" step="${s.step}" value="${S.vals[k]}">`;
    box.appendChild(d);
    d.querySelector("input").addEventListener("input", e => { S.vals[k] = +e.target.value; apply(S.vals); });
  });
}

function renderPips() {
  if (!$("pips")) return;
  $("pips").innerHTML = "";
  for (let i = 0; i < ROUNDS; i++) {
    const p = document.createElement("div"); p.className = "pip";
    if (i < S.scores.length) p.classList.add("done"); else if (i === S.round) p.classList.add("now");
    $("pips").appendChild(p);
  }
  $("total").textContent = S.total;
}

function grade(n) { return n >= 90 ? { s: "good", t: "Sharp eye", e: "wide" } : n >= 70 ? { s: "trade", t: "Close", e: "open" } : n >= 40 ? { s: "off", t: "Getting there", e: "half" } : { s: "off", t: "Off the mark", e: "shut" }; }

function tween(ms, step, done) {
  if (reduce) { step(1); done && done(); return; }
  const t0 = performance.now();
  (function f(now) { const p = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - p, 3); step(e); if (p < 1) requestAnimationFrame(f); else done && done(); })(t0);
}

function lock() {
  if (S.locked) return; S.locked = true;
  const T = S.tpl.target, per = {};
  S.keys.forEach(k => per[k] = axisScore(k, S.vals[k], T[k]));
  const mean = ks => ks.length ? ks.reduce((a, k) => a + per[k], 0) / ks.length : 1;
  const rest = S.keys.filter(k => !S.faults.includes(k));
  // Score = how much of the starting error the player removed. A setting's error is 0 inside the designer's tolerance and 1 once it is far out.
  // Locking without touching anything scores 0, bringing every setting inside its tolerance scores 100, and making things worse cannot go below 0.
  const err0 = {}, err1 = {}; S.keys.forEach(k => { err0[k] = 1 - axisScore(k, S.start[k], T[k]); err1[k] = 1 - per[k]; });
  const sum = e => S.keys.reduce((a, k) => a + e[k], 0), E0 = sum(err0), E1 = sum(err1);
  const score = E0 > 0 ? Math.round(100 * Math.max(0, 1 - E1 / E0)) : (E1 > 0 ? 0 : 100);
  // Per setting, for the last screen: the share of that setting's own starting error that was removed. A setting that started right and was moved away keeps what is left of it.
  const gain = S.keys.map(k => err0[k] > 0 ? Math.max(0, 1 - err1[k] / err0[k]) : 1 - err1[k]);
  S.scores.push(score); S.total += score;
  { const w = S.keys.filter(k => per[k] < 1).sort((a, b) => per[a] - per[b])[0];
    S.log.push({ el: snapCard(), page: paintPage.last, tpl: S.tpl, dark: S.dark, vals: Object.assign({}, S.vals), score, per: S.keys.map(k => per[k]), gain, keys: S.keys.slice(), faults: S.faults.slice(), col: S.cur != null ? DECK[S.cur][0] : "#8c96fb", worst: w ? `${CTL[w].name} ${CTL[w].fmt(S.vals[w])} → ${CTL[w].fmt(T[w])}` : "", tone: w ? tone(per[w]) : tone(1) }); }

  $("play").hidden = true; $("result").hidden = false; document.querySelector(".rail").classList.remove("playing");
  const g = grade(score);
  $("verdict").dataset.s = g.s; $("verdict").querySelector("b").textContent = g.t;

  const ax = $("axes"); ax.innerHTML = "";
  S.keys.forEach(k => {
    const d = document.createElement("div"); d.dataset.k = k; d.style.setProperty("--hl", tone(per[k])); d.className = "axrow";
    const sp = spec(k), pos = v => (Math.min(sp.max, Math.max(sp.min, v)) - sp.min) / (sp.max - sp.min) * 100;
    const lo = pos(sp.log ? T[k] / Math.pow(2, sp.tol) : T[k] - sp.tol), hi = pos(sp.log ? T[k] * Math.pow(2, sp.tol) : T[k] + sp.tol), me = pos(S.vals[k]);
    const edge = me < lo ? lo : hi, gap = per[k] < 1 ? `<span class="gap" style="left:${Math.min(me, edge)}%;width:${Math.abs(me - edge)}%"></span>` : "";
    d.innerHTML = `<div class="ax-top"><span><i class="glyph g-${GLYPH[k]}" aria-hidden="true"></i>${CTL[k].name}</span><span class="val">${CTL[k].fmt(S.vals[k])} → ${CTL[k].fmt(T[k])}</span></div>
      <div class="track"><span class="zone" style="left:${lo}%;width:${hi - lo}%"></span>${gap}<i class="you" style="left:${me}%"></i></div>`;
    ax.appendChild(d);
  });

  const why = $("why"); why.innerHTML = "";
  const worst = S.keys.filter(k => per[k] < 1).sort((a, b) => per[a] - per[b])[0];
  const lines = worst ? [S.vals[worst] < T[worst] ? SAY[S.tpl.kind][worst].low : SAY[S.tpl.kind][worst].high] : [];
  why.hidden = true; $("reason").textContent = lines[0] || "";

  $("next").textContent = S.round + 1 < ROUNDS ? "Next" : "Result";

  S.note = worst ? { text: NOTE[worst][S.vals[worst] < T[worst] ? 0 : 1], tone: tone(per[worst]) } : null;
  root.style.setProperty("--score-w", 100); $("score").textContent = "0";
  apply(S.vals); annotate(true);
  correct(score);
}


// Shows the change itself on the specimen while a control is corrected: blocks for spacing and leading, arrows for size and measure.
function marks(k, col) {
  let svg = $("marks");
  if (!k) { if (svg) svg.classList.add("off"); return; }
  const stage = $("stage"), t = $("specimen").querySelector(".t");
  if (!svg) { svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.id = "marks"; stage.appendChild(svg); }
  svg.classList.remove("off"); svg.classList.toggle("dk", !!S.dark); svg.style.setProperty("--mk", col);
  if (!t) return svg.innerHTML = "";
  const o = stage.getBoundingClientRect(), R = r => ({ l: r.left - o.left, r: r.right - o.left, t: r.top - o.top, b: r.bottom - o.top, w: r.width, h: r.height });
  const box = R(t.getBoundingClientRect()), fs = parseFloat(getComputedStyle(t).fontSize);
  const texts = [], w = document.createTreeWalker(t, NodeFilter.SHOW_TEXT); while (w.nextNode()) if (w.currentNode.data.trim()) texts.push(w.currentNode);
  const rng = document.createRange(), chars = [];
  texts.forEach(n => { for (let i = 0; i < n.data.length && chars.length < 400; i++) { rng.setStart(n, i); rng.setEnd(n, i + 1); const r = rng.getClientRects()[0]; if (r) chars.push({ c: n.data[i], ...R(r) }); } });
  const lines = []; chars.forEach(c => { const L = lines.find(l => Math.abs(l.t - c.t) < fs * .3); if (L) { L.l = Math.min(L.l, c.l); L.r = Math.max(L.r, c.r); L.b = Math.max(L.b, c.b); } else lines.push({ t: c.t, b: c.b, l: c.l, r: c.r }); });
  lines.sort((a, b) => a.t - b.t);
  let out = "";
  const rect = (x, y, w, h) => out += `<rect class="blk" x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}"/>`;
  const vArrow = (x, y1, y2, cls = "ar") => { if (Math.abs(y2 - y1) < 6) return; const a = Math.min(5, Math.abs(y2 - y1) / 3); out += `<path class="${cls}" d="M${x} ${y1}V${y2}M${x - a} ${y1 + a}L${x} ${y1}L${x + a} ${y1 + a}M${x - a} ${y2 - a}L${x} ${y2}L${x + a} ${y2 - a}"/>`; };
  const hArrow = (y, x1, x2) => { if (x2 - x1 < 12) return; out += `<path class="ar" d="M${x1} ${y}H${x2}M${x1 + 7} ${y - 7}L${x1} ${y}L${x1 + 7} ${y + 7}M${x2 - 7} ${y - 7}L${x2} ${y}L${x2 - 7} ${y + 7}"/>`; };
  const v = +getComputedStyle(t).getPropertyValue("--ls") || 0;
  if (k === "ls") chars.filter(c => c.c.trim() && lines[0] && Math.abs(c.t - lines[0].t) < fs * .3).slice(0, -1).forEach(c => { const g = Math.abs(v) * fs; rect(v >= 0 ? c.r - g : c.r, c.t + c.h * .15, g, c.h * .7); });
  if (k === "lh") {
    // Leading as the eye reads it: from one line's baseline to the cap height of the next.
    const base = l => l.t + (l.b - l.t) * .79, pairs = lines.slice(0, 4);
    if (pairs.length > 1) for (let i = 0; i + 1 < pairs.length; i++) { const a = pairs[i], b = pairs[i + 1], y1 = base(a), y2 = base(b) - .71 * fs, x = Math.min(a.l, b.l), x2 = Math.max(a.r, b.r); rect(x, y1, x2 - x, y2 - y1); if (fs >= 24) vArrow(x2 - 12, y1 + 2, y2 - 2, "ar in"); }
    else vArrow(box.r + 10, box.t, box.b);
  }
  if (k === "size" && lines[0]) vArrow(Math.max(4, lines[0].l - 12), lines[0].t, lines[0].b);
  if (k === "measure") hArrow(Math.max(6, box.t - 10), box.l, box.r);
  if (k === "wght" && lines[0]) rect(lines[0].l, lines[0].b + 3, lines[0].r - lines[0].l, Math.max(2, fs * (+getComputedStyle(t).getPropertyValue("--wght") || 400) / 4000));
  svg.setAttribute("viewBox", `0 0 ${o.width} ${o.height}`); svg.innerHTML = out;
}

// The correction, one control at a time, so each change can be seen on its own.
// Rewards: at 90 or more the wordmark does the intro's stretch; at 100 it stretches and Gym jumps.
function cheer(score) {
  if (score < 90 || reduce) return;
  const m = $("logo"), t0 = performance.now(), D = 1400;
  m.classList.toggle("pr", score === 100);
  (function f(now) {
    const u = (1 - Math.cos(2 * Math.PI * Math.min(1, (now - t0) / D))) / 2;
    m.style.setProperty("--lw", 720 - 300 * u); m.style.setProperty("--lw2", 520 + 200 * u);
    m.style.setProperty("--ld", 100 + 45 * u); m.style.setProperty("--lt", .005 + .05 * u);
    if (now - t0 < D) requestAnimationFrame(f); else m.classList.remove("pr");
  })(t0);
}

function correct(score) {
  const T = S.tpl.target, run = ++S.run, cur = Object.assign({}, S.vals);
  const steps = S.keys.filter(k => Math.abs(S.vals[k] - T[k]) > spec(k).step / 2);
  const ax = $("axes"), ctx = "";
  $("seg").hidden = true; apply(cur); if (score == null) annotate(false);
  // The correction is performed on the screen itself, where the player is looking: the text is selected like an object in a design tool,
  // a cursor takes hold of its corner, and a small box under the cursor says what is changing. The slider handles follow quietly.
  const rowOf = k => ax.querySelector(`.axrow[data-k="${k}"]`), dotOf = k => rowOf(k) && rowOf(k).querySelector(".you");
  const posOf = (k, v) => { const sp = spec(k); return (Math.min(sp.max, Math.max(sp.min, v)) - sp.min) / (sp.max - sp.min) * 100; };
  ax.querySelectorAll(".axrow").forEach(r => { const y = r.querySelector(".you"); if (y) { y.style.left = posOf(r.dataset.k, S.vals[r.dataset.k]) + "%"; y.classList.remove("grab"); } r.querySelectorAll(".was").forEach(w => w.remove()); const g = r.querySelector(".gap"); if (g) g.style.opacity = ""; });
  // The cursor and rectangle belong to this round's card: they are created inside the card's own container, positioned relative to it,
  // and tagged with the round. When the card is replaced by the next one they are destroyed with it, so they can never show on another card.
  const home = $("specimen"); ["ptr", "sel"].forEach(id => { const e = $(id); if (e) e.remove(); });
  let ptr = null;
  if (!ptr) { ptr = document.createElement("div"); ptr.id = "ptr"; ptr.dataset.round = S.round; ptr.setAttribute("aria-hidden", "true"); ptr.innerHTML = `<svg viewBox="0 0 28 30"><path d="M6 5 L23 11.8 L14.6 15.4 L11 24 Z" fill="#fff" stroke="#fff" stroke-width="5.4" stroke-linejoin="round"/><path d="M6 5 L23 11.8 L14.6 15.4 L11 24 Z" fill="#111" stroke="#111" stroke-width="3.6" stroke-linejoin="round"/></svg><span></span>`; home.appendChild(ptr); }
  let sel = null;
  if (!sel) { sel = document.createElement("div"); sel.id = "sel"; sel.dataset.round = S.round; sel.setAttribute("aria-hidden", "true"); home.appendChild(sel); }
  sel.classList.remove("on");
  ptr.classList.toggle("inv", !!S.dark && S.tpl.kind === "text"); // on a dark screen the cursor is white with a dark outline
  const tx = $("specimen").querySelector(".t"), lab = ptr.querySelector("span");
  // The selection hugs the text; the cursor holds its bottom-right corner.
  const box = () => { if (!tx) return null; const rg = document.createRange(); rg.selectNodeContents(tx); const r = rg.getBoundingClientRect(), st = $("stage").getBoundingClientRect(), b = r.width ? r : tx.getBoundingClientRect();
    const l = Math.max(st.left + 2, b.left - 6), t = Math.max(st.top + 2, b.top - 4), rr = Math.min(st.right - 2, b.right + 6), bb = Math.min(st.bottom - 2, b.bottom + 4); return { l, t, r: rr, b: bb }; };
  const hug = () => { const b = box(); if (!b) return null; const o = home.getBoundingClientRect(); sel.style.transform = `translate(${b.l - o.left}px, ${b.t - o.top}px)`; sel.style.width = b.r - b.l + "px"; sel.style.height = b.b - b.t + "px"; return [b.r, b.b]; };
  ptr.classList.remove("on", "down"); 
  let px = 0, py = 0; const place = (x, y) => { px = x; py = y; const o = home.getBoundingClientRect(), st = $("stage").getBoundingClientRect(); ptr.style.transform = `translate(${x - o.left - 3}px, ${y - o.top - 2}px)`; ptr.classList.toggle("flip", x > Math.min(innerWidth, st.right) - (lab.offsetWidth + 28)); ptr.classList.toggle("up", y > Math.min(innerHeight, st.bottom) - 64); };
  const dotXY = k => { const r = dotOf(k).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  { const r = $("stage").getBoundingClientRect(); place(r.left + r.width * .62, r.top + r.height * .55); }
  // The rectangle and cursor are re-pinned to the text on every frame for as long as the correction runs,
  // so they stay on it if the page scrolls or the layout shifts while nothing else is animating.
  let held = false, over = false;
  (function follow() { if (run !== S.run) { if (!over) hidePtr(); return; } if (over || !ptr.isConnected) return; if (sel.classList.contains("on")) { const c = hug(); if (held && c) place(c[0], c[1]); } requestAnimationFrame(follow); })();
  const finish = () => {
    over = true; ptr.classList.remove("on", "down"); sel.classList.remove("on");
    if (run !== S.run) return;
    marks(null); ax.classList.remove("stepping"); ax.querySelectorAll(".axrow").forEach(r => r.classList.remove("on"));
    $("ctxLabel").textContent = ctx; $("ctxLabel").classList.remove("mk"); $("seg").hidden = false; show("des");
    if (score != null) { $("score").textContent = score; root.style.setProperty("--score-w", 100 + score * 9); renderPips(); cheer(score); }
  };
  if (!steps.length || reduce) return finish();
  ax.classList.add("stepping");
  let i = 0;
  const step = () => {
    if (run !== S.run) return;
    if (i >= steps.length) return finish();
    const k = steps[i], from = cur[k];
    ax.querySelectorAll(".axrow").forEach(r => r.classList.toggle("on", r.dataset.k === k));
    $("ctxLabel").textContent = `${CTL[k].name} ${CTL[k].fmt(S.vals[k])} → ${CTL[k].fmt(T[k])}`;
    $("ctxLabel").style.setProperty("--hl", tone(axisScore(k, S.vals[k], T[k]))); $("ctxLabel").classList.add("mk");
    // Mark your setting first and hold, so the gap is seen before it closes.
    const col = tone(axisScore(k, S.vals[k], T[k]));
    marks(k, col);
    // Glide to the handle, then press it.
    const dot = dotOf(k), p0 = posOf(k, from), p1 = posOf(k, T[k]);
    lab.textContent = `${CTL[k].name} ${CTL[k].fmt(S.vals[k])} → ${CTL[k].fmt(T[k])}`; ptr.style.setProperty("--pc", col);
    $("ctxLabel").textContent = ""; $("ctxLabel").classList.remove("mk");
    if (tx) {
      const [sx, sy] = [px, py], y0 = scrollY; hug(); sel.classList.add("on"); ptr.classList.add("on"); held = false;
      tween(650, e => { if (run !== S.run) return; const c = hug(), dy = y0 - scrollY; place(sx + (c[0] - sx) * e, sy + dy + (c[1] - sy - dy) * e); },
        () => { if (run !== S.run) return; held = true; ptr.classList.add("down");
          if (dot) { dot.classList.add("grab"); const w = document.createElement("i"); w.className = "was"; w.style.left = p0 + "%"; dot.parentElement.insertBefore(w, dot); const g = rowOf(k).querySelector(".gap"); if (g) g.style.opacity = 0; } });
    }
    // Slow enough to follow: hold on your setting, ease to the designer's over about a second and a half, then rest before the next property.
    setTimeout(() => tween(k === "size" ? 1700 : 1400, e => {
      if (run !== S.run) return;
      cur[k] = from + (T[k] - from) * e; apply(cur); marks(k, col);
      if (dot) dot.style.left = p0 + (p1 - p0) * e + "%";
      if (tx) { const c = hug(); place(c[0], c[1]); }
      if (score != null) { const n = Math.round(score * (i + e) / steps.length); $("score").textContent = n; root.style.setProperty("--score-w", 100 + n * 9); }
    }, () => { i++; ptr.classList.remove("down"); if (dot) dot.classList.remove("grab"); setTimeout(() => { marks(null); setTimeout(step, 350); }, 800); }), 1000);
  };
  setTimeout(() => { if (run !== S.run) return; annotate(false); step(); }, S.note && score != null ? 800 : 450);
}

// Take the correction's cursor and rectangle off the screen. Called whenever the correction ends or is cut short (Next, Yours, Designer's, a new round).
function hidePtr() { ["ptr", "sel"].forEach(id => { const e = $(id); if (e) e.classList.remove("on", "down"); }); }
function show(which) {
  S.run++; hidePtr(); marks(null); annotate(which === "you");
  apply(which === "you" ? S.vals : S.tpl.target);
  $("segYou").setAttribute("aria-pressed", which === "you"); $("segDes").setAttribute("aria-pressed", which === "des");
}

function next() {
  S.run++; S.round++; hidePtr();
  if (S.round < ROUNDS) return newRound();
  const rank = S.total >= 450 ? "Loupe-grade eye" : S.total >= 375 ? "Sharp eye" : S.total >= 275 ? "Getting sharper" : "Still squinting";
  root.style.setProperty("--score-w", 100 + Math.round(S.total / 500 * 900));
  $("ctxLabel").textContent = ""; $("seg").hidden = true;
  S.note = null; annotate(false);
  // The last screen: one total, and a small grid. Each column is a setting (size, line height and so on) and each row is one card of the session, first card at the top.
  // A shape is as bright as the share of that setting's starting error the player removed on that card: dim for none, full colour for all of it.
  // A small grey dot means the setting was not in play on that card (it was not on the card, or it started right and was left alone).
  // Each setting has its own shape and colour, so the columns can be told apart without relying on colour. The shapes light up card by card while the total counts up.
  const best = S.log.reduce((a, r, i) => (a < 0 || r.score >= S.log[a].score ? i : a), -1), snaps = S.log.map(r => r.el);
  const hasSnaps = snaps.length > 0 && snaps.every(Boolean) && document.body.classList.contains("glass"), ANIM = hasSnaps && !reduce, OFF = ANIM ? (snaps.length - 1) * 200 + 1500 : 0;
  if (best >= 0 && S.log[best].page) paintPage(...S.log[best].page); // the last page takes the colour of the best-scoring card
  const FIN = { size: ["Size", "#8c96fb", "star"], lh: ["Height", "#f79ab0", "pill"], ls: ["Spacing", "#fbd84f", "arrow"], wght: ["Weight", "#43ccb4", "hex"], measure: ["Length", "#ffa463", "dash"] };
  const cell = (r, k) => { const j = (r.keys || []).indexOf(k); return j < 0 || !((r.faults || []).includes(k) || r.per[j] < 1) ? null : (r.gain || r.per)[j]; };
  const fk = Object.keys(FIN).filter(k => S.log.some(r => cell(r, k) != null));
  const towers = fk.map((k, i) => {
    const vals = S.log.map(r => cell(r, k));
    const cells = vals.map((v, row) => v == null ? '<i class="na"></i>' : `<i class="lit" style="--d:${OFF + 450 + row * 90 + i * 50}ms;--k:${Math.round(18 + v * 82)}%"></i>`).join("");
    const said = vals.map((v, row) => `card ${row + 1} ${v == null ? "not in play" : Math.round(v * 100) + "%"}`).join(", ");
    return `<div class="fin-col sh-${FIN[k][2]}" style="--rc:${FIN[k][1]}" role="img" aria-label="${CTL[k].name}: ${said}"><div class="fin-grid">${cells}</div><span class="fin-s">${FIN[k][0]}</span></div>`;
  }).join("");
  const DW = Math.min(240, innerWidth - 120), deckBox = hasSnaps ? `<div class="fin-deck" id="finDeck" aria-hidden="true" style="width:${DW}px;height:${(snaps.length - 1) * recap.strip() + Math.round(DW * recap.ratio())}px"></div>` : "";
  $("specimen").innerHTML = `<div class="fin" id="fin" style="--n:${fk.length}">${deckBox}<div class="fin-lab" id="finLab">${rank}</div><div class="fin-big" id="finNum">${reduce ? S.total : 0}</div><div class="fin-of">/ 500</div><div class="fin-bars">${towers}</div></div>`;
  $("stage").classList.add("sum"); $("stage").classList.remove("tiled"); $("stage").style.removeProperty("height"); // the last screen sizes itself; drop the height set for the round
  $("stage").style.setProperty("--fin", S.cur != null ? DECK[S.cur][0] : "#86e07a");
  if (!reduce) setTimeout(() => tween(S.log.length * 90 + 900, e => { const n = $("finNum"); if (n) n.textContent = Math.round(S.total * (recap.skip ? 1 : e)); }), OFF + 350);
  $("play").hidden = true; $("result").hidden = true; $("summary").hidden = false; $("copyNote").textContent = "";
  // A personal record only counts once there are three earlier sessions to beat.
  const h = hist.load(), pr = h.n >= 3 && S.total > h.best, gain = S.total - h.best, k = dayKey(new Date());
  h.days[k] = (h.days[k] || 0) + S.total; h.n++; h.best = Math.max(h.best, S.total); hist.save(h);
  $("review").hidden = true;
  if (pr) $("finLab").textContent = "New PR";
  renderProgress(h);
  S.resultText = `Type Gym: ${S.total}/500, ${rank}${pr ? ", new PR" : ""}. Rounds: ${S.scores.join(", ")}.`;
  renderPips();
  if (hasSnaps) recap(snaps, best, ANIM);
}

// A still copy of the card as the player locked it, kept for the last page.
function snapCard() {
  const c = document.querySelector("#specimen > .m3:not(.cardghost), #specimen > .poster"); if (!c) return null;
  const r = c.getBoundingClientRect(), g = c.cloneNode(true);
  g.querySelectorAll("[id]").forEach(e => e.removeAttribute("id")); g.removeAttribute("id");
  applyTo(g, S.tpl, S.vals);
  return { g, w: r.width, h: r.height, bg: getComputedStyle(c).backgroundColor };
}
// Last page: the played cards spring up into a loose stack, then tighten into one block above the score. Without motion they are simply placed.
function recap(snaps, best, anim) {
  recap.skip = false;
  const old = $("recap"); if (old) old.remove();
  const deck = $("finDeck"); if (!deck) return;
  const n = snaps.length, W = deck.clientWidth, H = Math.round(W * recap.ratio()), STRIP = recap.strip();
  const order = snaps.map((_, i) => i).filter(i => i !== best).concat(best >= 0 ? [best] : []); // back to front; the best card is in front
  const els = order.map(i => { const s = snaps[i], w = document.createElement("div"); w.className = "rc"; Object.assign(w.style, { width: W + "px", height: H + "px", background: s.bg }); Object.assign(s.g.style, { transform: `scale(${W / s.w})`, width: s.w + "px", height: s.h + "px" }); w.appendChild(s.g); return w; });
  const sc = p => 1 - (n - 1 - p) * .03;
  const settle = () => {
    els.forEach((w, p) => { w.style.transition = "none"; w.style.transform = `translate(${W * (1 - sc(p)) / 2}px, ${p * STRIP}px) scale(${sc(p)})`; w.style.opacity = 1; w.style.zIndex = p + 1; deck.appendChild(w); });
    const o = $("recap"); if (o) o.remove(); document.body.classList.remove("recapping");
  };
  if (!anim) return settle();
  scrollTo(0, 0);
  const o = document.createElement("div"); o.id = "recap"; o.setAttribute("aria-hidden", "true"); els.forEach(w => o.appendChild(w)); document.body.appendChild(o); document.body.classList.add("recapping");
  const M = Math.min(1.3, (innerWidth - 48) / W), GAP = 46, top = Math.round((innerHeight - ((n - 1) * GAP + H * M)) / 2);
  const loose = (p, dy) => { const s = M * sc(p); return `translate(${(innerWidth - W * s) / 2}px, ${top + p * GAP + (dy || 0)}px) scale(${s})`; };
  els.forEach((w, p) => { w.style.zIndex = p + 1; w.style.transform = loose(p, 120); });
  void o.offsetWidth;
  const steps = [], t1 = (n - 1) * 200 + 1150;
  els.forEach((w, p) => steps.push([p * 200, () => { w.style.opacity = 1; w.style.transform = loose(p); }]));
  steps.push([t1, () => { const r = deck.getBoundingClientRect(); els.forEach((w, p) => { w.style.transform = `translate(${r.left + scrollX + W * (1 - sc(p)) / 2}px, ${r.top + scrollY + p * STRIP}px) scale(${sc(p)})`; }); }]);
  steps.push([t1 + 320, () => document.body.classList.remove("recapping")]);
  steps.push([t1 + 1000, settle]);
  const timers = steps.map(([t, f]) => setTimeout(f, 60 + t));
  o.addEventListener("click", () => { timers.forEach(clearTimeout); recap.skip = true; const f = $("fin"), num = $("finNum"); if (f) f.classList.add("skip"); if (num) num.textContent = S.total; settle(); }, { once: true });
}
recap.strip = () => (innerWidth < 900 || innerHeight < 960 ? 24 : 32); recap.ratio = () => (innerWidth < 900 || innerHeight < 960 ? .5 : .58); // a tighter block on a phone, so Again stays on screen

// History lives in this browser only. It may be unavailable, so everything works without it.
let memHist = { days: {}, best: 0, n: 0 };
const hist = {
  load() { try { return JSON.parse(localStorage.getItem("typegym2")) || memHist; } catch (e) { return memHist; } },
  save(h) { memHist = h; try { localStorage.setItem("typegym2", JSON.stringify(h)); } catch (e) {} }
};
const dayKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function renderProgress(h) {
  const today = new Date(); today.setHours(12, 0, 0, 0);
  let streak = 0; for (const d = new Date(today); h.days[dayKey(d)]; d.setDate(d.getDate() - 1)) streak++;
  $("stats").innerHTML = `<span>Best <b>${h.best}</b></span><span>Streak <b>${streak}</b></span>`;
}

// Slide the top sheet off to review the next round; each round replays its correction once it is on top.
function peelDeck() {
  const deck = $("deck"); if (!deck || deck.querySelector(".sliding")) return;
  const live = [...deck.querySelectorAll(".sheet:not(.gone)")];
  if (live.length === 1) { deck.querySelectorAll(".sheet").forEach(x => x.classList.remove("gone", "top")); deck.querySelector(".sheet").classList.add("top"); $("review").textContent = "Review rounds"; return; }
  const top = live[0], nextEl = live[1];
  const done = () => { top.classList.add("gone"); top.classList.remove("sliding", "top"); };
  if (reduce) done(); else { top.classList.add("sliding"); setTimeout(done, 360); }
  nextEl.classList.add("top"); $("review").textContent = live.length === 2 ? "Back to score" : "Next round";
  const r = S.log[+nextEl.dataset.i]; applyTo(nextEl, r.tpl, r.vals);
  if (!reduce) setTimeout(() => tween(900, e => { const cur = {}; r.tpl.controls.forEach(k => cur[k] = r.vals[k] + (r.tpl.target[k] - r.vals[k]) * e); applyTo(nextEl, r.tpl, cur); }), 600);
  else applyTo(nextEl, r.tpl, r.tpl.target);
}

function restart() { S.round = 0; S.total = 0; S.scores = []; S.log = []; S.prevTpl = null; newRound(); }

$("lock").addEventListener("click", lock);
$("next").addEventListener("click", next);
$("again").addEventListener("click", restart);
$("review").addEventListener("click", peelDeck);
$("segYou").addEventListener("click", () => show("you"));
$("segDes").addEventListener("click", () => show("des"));
$("segRe").addEventListener("click", () => correct(null));
$("copy").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(S.resultText); $("copyNote").textContent = "Copied"; }
  catch (e) { $("copyNote").textContent = S.resultText; }
});


newRound();

const INTRO_HTML = $("intro").outerHTML;
function intro() {
  // Clicking the wordmark plays the intro again, so it can be seen without reloading the page.
  if (!$("intro")) { document.body.insertAdjacentHTML("beforeend", INTRO_HTML); }
  const el = $("intro"), m = el.querySelector(".mark"), gym = m.querySelector(".w2"), dots = [...el.querySelectorAll(".reps i")];
  let over = false;
  const end = () => { if (over) return; over = true; el.classList.add("out"); setTimeout(() => el.remove(), 750); };
  if (reduce) return el.remove();
  el.addEventListener("click", end);
  setTimeout(() => document.addEventListener("keydown", function k() { document.removeEventListener("keydown", k); end(); }), 0);
  // Three reps. On each one the wordmark stretches wide, Type goes light and Gym pumps heavy and lifts, then it all comes back down.
  // The background changes colour per rep and lands on the colour of the first card, so the intro hands over to the game.
  const cur = (S && S.cur) || 0, cols = [DECK[(cur + 3) % DECK.length][0], DECK[(cur + 5) % DECK.length][0], DECK[cur][0]];
  el.style.backgroundColor = cols[0];
  const kind = "fix";
  const reps = el.querySelector(".reps"), say = el.querySelector(".say"), REPS = 3, t0 = performance.now();
  const snap = v => 1 + 2.4 * Math.pow(v - 1, 3) + 1.4 * Math.pow(v - 1, 2); // eases to 1 with a small overshoot
  const clamp = v => Math.min(1, Math.max(0, v));
  const set = (k, v) => m.style.setProperty(k, v);
  let shown = -1;
  if (kind === "fix") {
    // The intro plays a round on the logo. It starts too small, too loose and too light, and each rep fixes one of those.
    const WAIT = 700, REP = 1150, HOLD = 900, names = ["Size", "Letter spacing", "Weight"], shapes = ["star", "arrow", "hex"];
    reps.classList.add("shapes"); dots.forEach((d, i) => { d.className = "g-" + shapes[i]; });
    // Background colour per rep, in the same dark tones as the game's page: two other card hues first, then the first round's own colour.
    const hues = [DECK[(cur + 3) % DECK.length][1], DECK[(cur + 5) % DECK.length][1]], bs = document.body.style;
    const tint = n => { const own = n >= 2 || !document.body.classList.contains("glass");
      el.style.setProperty("--id", own ? (bs.getPropertyValue("--duo") || "#1b1b1b") : `hsl(${hues[n]} 44% 15%)`);
      el.style.setProperty("--id2", own ? (bs.getPropertyValue("--duo2") || "#2a2a2a") : `hsl(${(hues[n] + 8) % 360} 50% 21% / .7)`); };
    tint(0);
    say.textContent = "Three things are off";
    (function f(now) {
      if (over) return;
      const t = now - t0 - WAIT; if (t > REP * REPS + HOLD) return end();
      const n = Math.min(REPS - 1, Math.max(0, Math.floor(t / REP)));
      const p = i => t < 0 ? 0 : snap(clamp((t - i * REP - 250) / 420)); // progress of fix i: waits a beat, then snaps into place
      if (t >= 0 && n !== shown) { shown = n; tint(n); say.textContent = names[n]; }
      if (t >= REP * REPS && shown !== 9) { shown = 9; say.textContent = "Let\u2019s do a few reps"; }
      dots.forEach((d, i) => d.classList.toggle("on", t >= i * REP + 250));
      const lock = t >= REP * REPS ? Math.sin(Math.PI * clamp((t - REP * REPS) / 380)) * .05 : 0;
      m.style.transform = `scale(${(.6 + .4 * p(0)) * (1 + lock)})`;
      set("--lt", .2 - .195 * p(1)); set("--lw", 260 + 460 * p(2)); set("--lw2", 260 + 260 * p(2)); set("--ld", 100);
      requestAnimationFrame(f);
    })(t0);
  } else {
    // The barbell. A bar opens between Type and Gym, and the word is lifted three times; at the top of each lift it is at its heaviest and widest, with a wobble.
    const WAIT = 600, REP = 1500, HOLD = 700;
    reps.classList.remove("shapes"); dots.forEach(d => { d.className = ""; });
    m.classList.add("bell"); say.textContent = "Let\u2019s do a few reps";
    (function f(now) {
      if (over) return;
      const t = now - t0 - WAIT; if (t > REP * REPS + HOLD) { m.classList.remove("bell"); return end(); }
      const n = Math.min(REPS - 1, Math.max(0, Math.floor(t / REP))), x = clamp((t - n * REP) / REP), live = t >= 0 && t < REP * REPS;
      // One lift: push up, hold and wobble, lower, rest.
      const u = !live ? 0 : x < .26 ? snap(x / .26) : x < .58 ? 1 : x < .8 ? 1 - Math.pow((x - .58) / .22, 2) : 0;
      const bar = t < 0 ? clamp((t + WAIT - 150) / 350) : t < REP * REPS ? 1 : 1 - clamp((t - REP * REPS) / 300); // the bar opens before the first lift and closes after the last
      const wob = live && x > .26 && x < .58 ? Math.sin((x - .26) * 60) * 1.2 * (1 - (x - .26) / .32) : 0;
      const land = live && x >= .8 ? Math.sin(Math.PI * clamp((x - .8) / .14)) : 0; // a small squash as it lands
      if (t >= 0 && n !== shown) { shown = n; el.style.backgroundColor = cols[n]; }
      dots.forEach((d, i) => d.classList.toggle("on", t >= 0 && (i < n || (i === n && x > .26) || t >= REP * REPS)));
      set("--gap", (.42 * snap(bar)).toFixed(3)); set("--bo", bar > .05 ? 1 : 0); set("--bx", m.querySelector(".w1").offsetWidth);
      set("--lw", 720 + 180 * u); set("--lw2", 520 + 380 * u); set("--ld", 100 + 28 * u); set("--lt", .005);
      m.style.transform = `translateY(${(.12 - .62 * u) * 1}em) rotate(${wob.toFixed(2)}deg) scale(${1 + .04 * land}, ${1 - .07 * land})`;
      requestAnimationFrame(f);
    })(t0);
  }
}
intro();
$("logo").style.cursor = "pointer"; $("logo").title = "Play the intro again";
$("logo").addEventListener("click", () => { if (!$("intro")) intro(); });
if (document.fonts && document.fonts.load) {
  document.fonts.load('400 20px "Roboto Flex"').then(f => { if (!f || !f.length) $("fontBanner").hidden = false; }).catch(() => { $("fontBanner").hidden = false; });
}
