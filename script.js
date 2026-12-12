// ---------- Moods: each quote gets one, and the whole page recolors ----------
// Edit colors or add your own. bg = base, a/b/c = glow colors, ink = text.
const MOODS = [
  { name: "midnight-aurora", bg: "#0B1929",  a: "#00E5C3", b: "#7B61FF", c: "#FFB86B", ink: "#EAF6FF" },
  { name: "lagoon",    bg: "#07202b", a: "#2ee6c5", b: "#2a7bff", c: "#9be15d", ink: "#effffb" },
  { name: "peach fizz", bg: "#2b1020", a: "#ff8a6b", b: "#ff4f9a", c: "#ffd36b", ink: "#fff3ee" },
  { name: "orchid",    bg: "#1c0f2b", a: "#d36bff", b: "#ff6bd0", c: "#6bb5ff", ink: "#fbf1ff" },
  { name: "moss",      bg: "#0f2118", a: "#8be36b", b: "#2fbf8f", c: "#e8e26b", ink: "#f2fff0" },
  { name: "hack red",  bg: "#2a0c14", a: "#ec3750", b: "#ff8c37", c: "#8b5cff", ink: "#fff1f3" },
];

// ---------- Elements ----------
const $ = (id) => document.getElementById(id);
const box = $("quote-box"), quoteEl = $("quote"), authorEl = $("author");
const dateEl = $("date"), copyBtn = $("copy");

// ---------- State ----------
const DAY_MS = 86400000;
let offset = 0;      // days away from today
let randomPick = null; // index when "Another vibe" is used

const mod = (n, m) => ((n % m) + m) % m;
const dayNumber = (d) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY_MS);

function currentIndex() {
  if (randomPick !== null) return randomPick;
  return mod(dayNumber(new Date()) + offset, QUOTES.length);
}

function dateLabel() {
  if (randomPick !== null) return "A random vibe";
  const d = new Date(Date.now() + offset * DAY_MS);
  const text = d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
  return offset === 0 ? "Today, " + text : text;
}

// ---------- Rendering ----------
function applyMood(mood) {
  const root = document.documentElement.style;
  root.setProperty("--bg", mood.bg);
  root.setProperty("--a", mood.a);
  root.setProperty("--b", mood.b);
  root.setProperty("--c", mood.c);
  root.setProperty("--ink", mood.ink);
}

function render() {
  const i = currentIndex();
  const [text, author] = QUOTES[i];
  quoteEl.textContent = "\u201C" + text + "\u201D";
  quoteEl.classList.toggle("long", text.length > 70);
  authorEl.textContent = author;
  dateEl.textContent = dateLabel();
  applyMood(MOODS[i % MOODS.length]);
  copyBtn.textContent = "Copy quote";
}

// Fade the old quote out, swap, fade back in.
function change(update) {
  box.classList.add("out");
  setTimeout(() => {
    update();
    render();
    box.classList.remove("out");
  }, 300);
}

// ---------- Buttons ----------
document.getElementById("share").addEventListener("click", () => {
  let quote = QUOTES[currentIndex()];
  let text = `"${quote[0]}" — ${quote[1]}`;

  if (navigator.share) {
    navigator.share({
      title: "Today's Said",
      text: text,
      url: window.location.href
    }).catch(() => {});
  } else {
    alert("Sharing not supported on this browser");
  }
});

copyBtn.addEventListener("click", async () => {
  const [text, author] = QUOTES[currentIndex()];
  try {
    await navigator.clipboard.writeText("\u201C" + text + "\u201D \u2014 " + author);
    copyBtn.textContent = "Copied";
  } catch {
    copyBtn.textContent = "Copy failed";
  }
});

let shownDay = dayNumber(new Date());
function tick() {
  let now = new Date();
  if (dayNumber(now) != shownDay) {
    shownDay = dayNumber(now);
    render();
  }
  let tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  let seconds = Math.floor((tomorrow - now) / 1000);
  let hours = String(Math.floor(seconds / 3600)).padStart(2, "0");
  let minutes = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  let secs = String(seconds % 60).padStart(2, "0");
  $("countdown").textContent = `Next quote in ${hours}:${minutes}:${secs}`;
}

render();
tick();
setInterval(tick, 1000);
