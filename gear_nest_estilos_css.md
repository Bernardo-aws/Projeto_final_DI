@font-face {
  font-family: "Freezer";
  src: local("Freezer"), local("FreezerFilled"), url("FreezerFilled.ttf") format("truetype"), url("Freezer.ttf") format("truetype");
  font-display: swap;
}

:root {
  --bg: #f9f7f3;
  --panel: #efebe3;
  --card: #fbf9f5;
  --ink: #2b2824;
  --muted: #6f6a61;
  --line: #e0d9cc;
  --accent: #c4623f;
  --t0: #3d8b5e;
  --t1: #4f7ca8;
  --t2: #8a63b0;
  --t3: #c9962e;
  --serif: Arial, "Helvetica Neue", Helvetica, sans-serif;
  --sans: Arial, "Helvetica Neue", Helvetica, sans-serif;
  box-sizing: border-box;
  padding-top: env(safe-area-inset-top, 0px);
  padding-bottom: env(safe-area-inset-bottom, 0px);
  color-scheme: light;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --bg: #2b2a27;
    --panel: #2d2c28;
    --card: #33322e;
    --ink: #efebe3;
    --muted: #a8a296;
    --line: #44423c;
    --accent: #d9805c;
    --t0: #5ab07e;
    --t1: #6c9bc9;
    --t2: #a883cf;
    --t3: #e0ae45;
    color-scheme: dark;
  }
}

:root[data-theme="dark"] {
  --bg: #2b2a27;
  --panel: #2d2c28;
  --card: #33322e;
  --ink: #efebe3;
  --muted: #a8a296;
  --line: #44423c;
  --accent: #d9805c;
  --t0: #5ab07e;
  --t1: #6c9bc9;
  --t2: #a883cf;
  --t3: #e0ae45;
  color-scheme: dark;
}

* { box-sizing: border-box; }
html { scroll-padding-top: env(safe-area-inset-top, 0px); scroll-behavior: smooth; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--serif);
  line-height: 1.5;
  overflow-x: hidden;
  transition: background-color 0.25s ease, color 0.25s ease;
}
body::before {
  content: "";
  position: fixed;
  inset: 0 0 auto;
  height: env(safe-area-inset-top, 0px);
  background: var(--bg);
  z-index: 10;
}
body.lock { overflow: hidden; }

[data-view][hidden] { display: none !important; }

/* ================= BARRA SUPERIOR (HOME) ================= */
.top-nav {
  position: sticky;
  top: 0;
  z-index: 25;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 10px 34px;
  background: color-mix(in srgb, var(--panel) 92%, transparent);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--line);
}
.brand-link {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  cursor: pointer;
  font-weight: 700;
  font-size: 1.05rem;
  color: var(--ink);
  letter-spacing: -0.01em;
}
.brand-link svg {
  height: 46px;
  width: auto;
  display: block;
}
.nav-links {
  display: flex;
  align-items: center;
  gap: 24px;
}
.nav-links a {
  text-decoration: none;
  color: var(--muted);
  font-size: 0.92rem;
  font-weight: 600;
  transition: color 0.2s;
}
.nav-links a:hover { color: var(--ink); }

.nav-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}
.btn-theme {
  all: unset;
  cursor: pointer;
  font-family: var(--sans);
  font-size: 0.85rem;
  padding: 8px 14px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--card);
  color: var(--ink);
  transition: border-color 0.2s, background 0.2s;
}
.btn-theme:hover { border-color: var(--accent); }

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  background: var(--accent);
  color: #fff;
  font-family: var(--sans);
  font-weight: 600;
  font-size: 0.9rem;
  padding: 10px 18px;
  border-radius: 10px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px color-mix(in srgb, var(--accent) 35%, transparent);
  filter: brightness(1.06);
}

/* ================= LOGO GRANDE + CARROSSEL 3D COVERFLOW ================= */
.top-showcase {
  background: radial-gradient(circle at 50% 14%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 60%), var(--panel);
  border-bottom: 1px solid var(--line);
  padding: 26px 0 48px;
  overflow: hidden;
}

.top-logo-hero {
  max-width: 1240px;
  margin: 0 auto 14px;
  padding: 0 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.top-logo-hero svg {
  width: min(440px, 84vw);
  height: auto;
  display: block;
  filter: drop-shadow(0 12px 24px rgba(0, 0, 0, 0.12));
  animation: floatLogo 5s ease-in-out infinite;
}

@keyframes floatLogo {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
}

.top-logo-subtitle {
  margin: 4px 0 0;
  font-size: 0.96rem;
  color: var(--muted);
  font-weight: 500;
}
.top-logo-subtitle b {
  color: var(--ink);
  font-weight: 700;
}

.coverflow-stage {
  position: relative;
  width: 100%;
  max-width: 1320px;
  height: 475px;
  margin: 0 auto;
  display: grid;
  place-items: center;
  perspective: 1400px;
  user-select: none;
}

.cf-card {
  position: absolute;
  width: min(630px, 88vw);
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 20px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition:
    transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.55s ease,
    filter 0.55s ease,
    box-shadow 0.55s ease,
    border-color 0.3s ease;
  will-change: transform, opacity, filter;
}

.cf-card.is-center {
  z-index: 10;
  transform: translate3d(0, 0, 0) scale(1);
  opacity: 1;
  filter: blur(0px) brightness(1);
  border: 2px solid var(--tone, var(--accent));
  box-shadow: 0 28px 60px rgba(0, 0, 0, 0.24);
  cursor: ew-resize;
}

.cf-card.is-prev {
  z-index: 5;
  transform: translate3d(-56%, 12px, -160px) scale(0.78);
  opacity: 0.55;
  filter: blur(2.5px) brightness(0.9);
  cursor: pointer;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.14);
}
.cf-card.is-next {
  z-index: 5;
  transform: translate3d(56%, 12px, -160px) scale(0.78);
  opacity: 0.55;
  filter: blur(2.5px) brightness(0.9);
  cursor: pointer;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.14);
}
.cf-card.is-prev:hover {
  opacity: 0.86;
  filter: blur(1px) brightness(0.97);
  transform: translate3d(-53%, 8px, -125px) scale(0.81);
}
.cf-card.is-next:hover {
  opacity: 0.86;
  filter: blur(1px) brightness(0.97);
  transform: translate3d(53%, 8px, -125px) scale(0.81);
}

.cf-card.is-hidden-left {
  z-index: 1;
  transform: translate3d(-92%, 22px, -280px) scale(0.64);
  opacity: 0;
  filter: blur(6px);
  pointer-events: none;
}
.cf-card.is-hidden-right {
  z-index: 1;
  transform: translate3d(92%, 22px, -280px) scale(0.64);
  opacity: 0;
  filter: blur(6px);
  pointer-events: none;
}

.slide-img {
  position: relative;
  height: 320px;
  overflow: hidden;
  background: color-mix(in srgb, var(--tone, var(--accent)) 16%, var(--card));
  border-bottom: 3px solid var(--tone, var(--accent));
}
.slide-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
  transition: transform 0.6s ease;
}
.cf-card.is-center:hover .slide-img img { transform: scale(1.04); }

.slide-tier {
  position: absolute;
  top: 14px;
  right: 14px;
  padding: 5px 11px;
  border-radius: 8px;
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--tone, var(--accent));
  background: color-mix(in srgb, var(--card) 90%, transparent);
  backdrop-filter: blur(4px);
  z-index: 2;
}
.slide-index {
  position: absolute;
  top: 14px;
  left: 14px;
  padding: 5px 10px;
  border-radius: 8px;
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--ink);
  background: color-mix(in srgb, var(--card) 86%, transparent);
  z-index: 2;
}
.slide-body { padding: 18px 24px 22px; }
.slide-body small {
  font-size: 0.82rem;
  color: var(--muted);
  display: block;
  margin-bottom: 2px;
}
.slide-body h3 {
  margin: 0 0 6px;
  font-size: 1.38rem;
}
.slide-body p {
  margin: 0;
  font-size: 0.92rem;
  color: var(--muted);
  line-height: 1.45;
}

.carousel-footer-bar {
  max-width: 1180px;
  margin: 18px auto 0;
  padding: 0 28px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}
.carousel-controls {
  display: flex;
  align-items: center;
  gap: 10px;
}
.scroll-hint {
  font-size: 0.78rem;
  color: var(--muted);
  background: var(--card);
  border: 1px solid var(--line);
  padding: 6px 12px;
  border-radius: 99px;
}
.c-btn {
  all: unset;
  cursor: pointer;
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: var(--card);
  border: 1px solid var(--line);
  color: var(--ink);
  font-weight: 700;
  transition: border-color 0.2s, transform 0.15s;
}
.c-btn:hover {
  border-color: var(--accent);
  transform: scale(1.05);
}

.cf-dots {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 7px;
}
.cf-dot {
  all: unset;
  cursor: pointer;
  width: 8px;
  height: 8px;
  border-radius: 99px;
  background: var(--line);
  transition: width 0.25s ease, background 0.25s ease;
}
.cf-dot.active {
  width: 24px;
  background: var(--accent);
}

/* ================= PROPÓSITO E FUNCIONALIDADES ================= */
.hub-section {
  max-width: 1180px;
  margin: 0 auto;
  padding: 64px 28px 76px;
}

.hub-intro {
  text-align: center;
  max-width: 780px;
  margin: 0 auto 48px;
}
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border-radius: 99px;
  font-size: 0.78rem;
  font-weight: 600;
  background: color-mix(in srgb, var(--accent) 16%, transparent);
  color: var(--accent);
  border: 1px solid color-mix(in srgb, var(--accent) 30%, transparent);
  margin-bottom: 16px;
}
.hero-badge span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  animation: pulse 2s infinite;
}
@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(1.3); }
}
.hub-intro h1 {
  margin: 0 0 16px;
  font-size: clamp(2rem, 3.8vw, 3rem);
  line-height: 1.14;
  letter-spacing: -0.02em;
  font-weight: 700;
}
.hub-intro h1 em {
  font-style: normal;
  color: var(--accent);
}
.hub-intro p {
  margin: 0 auto 26px;
  font-size: 1.06rem;
  color: var(--muted);
  line-height: 1.6;
}
.hero-cta {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
  align-items: center;
}
.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  background: var(--card);
  color: var(--ink);
  font-weight: 600;
  font-size: 0.9rem;
  padding: 10px 18px;
  border-radius: 10px;
  border: 1px solid var(--line);
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s;
}
.btn-secondary:hover {
  border-color: var(--ink);
  background: var(--panel);
}

.purpose-box {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 34px 38px;
  margin-bottom: 52px;
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 28px;
}
.purpose-box h2 {
  margin: 0 0 10px;
  font-size: 1.55rem;
}
.purpose-box p {
  margin: 0;
  color: var(--muted);
  max-width: 68ch;
  line-height: 1.6;
}

.section-head {
  margin-bottom: 24px;
}
.section-head h2 {
  margin: 0;
  font-size: 1.65rem;
  letter-spacing: -0.01em;
}
.section-head p {
  margin: 4px 0 0;
  color: var(--muted);
  font-size: 0.95rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}
.feat-card {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  position: relative;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}
.feat-card.active {
  border: 2px solid var(--accent);
  background: linear-gradient(160deg, color-mix(in srgb, var(--accent) 8%, var(--card)), var(--card));
  cursor: pointer;
  text-decoration: none;
  color: inherit;
}
.feat-card.active:hover {
  transform: translateY(-5px);
  box-shadow: 0 16px 34px color-mix(in srgb, var(--accent) 18%, transparent);
}
.feat-card.soon {
  opacity: 0.72;
  border-style: dashed;
}
.feat-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  width: fit-content;
  font-size: 0.74rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 99px;
}
.feat-status.live {
  background: color-mix(in srgb, var(--t0) 20%, transparent);
  color: var(--t0);
}
.feat-status.dev {
  background: var(--panel);
  color: var(--muted);
  border: 1px solid var(--line);
}
.feat-card h3 {
  margin: 0;
  font-size: 1.28rem;
}
.feat-card p {
  margin: 0;
  font-size: 0.92rem;
  color: var(--muted);
  flex: 1;
  line-height: 1.55;
}
.feat-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  font-size: 0.92rem;
  color: var(--accent);
  margin-top: 6px;
}
.feat-card.active:hover .feat-cta span { transform: translateX(4px); }
.feat-cta span { transition: transform 0.2s ease; }

footer {
  background: var(--panel);
  border-top: 1px solid var(--line);
  padding: 36px 28px;
}
.footer-inner {
  max-width: 1180px;
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.footer-brand {
  display: flex;
  align-items: center;
  gap: 16px;
}
.footer-brand svg {
  height: 58px;
  width: auto;
}
.footer-copy {
  font-size: 0.85rem;
  color: var(--muted);
}

.reveal {
  opacity: 0;
  transform: translateY(22px);
  transition: opacity 0.65s ease, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* ================= GARAGEM DE CARTAS (VISÃO 2) ================= */
.app {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  grid-template-rows: auto 1fr;
  min-height: 100vh;
}
.side {
  grid-row: 1/3;
  position: sticky;
  top: env(safe-area-inset-top, 0px);
  align-self: start;
  height: calc(100dvh - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px));
  background: var(--panel);
  border-right: 1px solid var(--line);
  padding: 22px 14px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  overflow-y: auto;
}
.brand {
  font-size: 1.25rem;
  font-weight: 600;
  padding: 0 10px 14px;
  letter-spacing: -0.01em;
}
.brand small {
  display: block;
  font-family: var(--sans);
  font-size: 0.75rem;
  font-weight: 400;
  color: var(--muted);
  margin-top: 2px;
}
.side button {
  all: unset;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 9px;
  font-family: var(--sans);
  font-size: 0.9rem;
  color: var(--ink);
}
.side button:hover { background: var(--line); }
.side button[aria-pressed="true"] {
  background: var(--card);
  box-shadow: inset 0 0 0 1px var(--line);
  font-weight: 600;
}
.side button.sub { font-size: 0.86rem; }
.row {
  display: flex;
  align-items: center;
  gap: 2px;
  margin-top: 2px;
}
.row .flt { flex: 1; min-width: 0; }
.kids {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding-left: 16px;
}
.kids[hidden] { display: none; }
.side button.chev {
  width: 26px;
  height: 26px;
  padding: 0;
  justify-content: center;
  flex: none;
  border-radius: 7px;
  color: var(--muted);
  font-size: 0.8rem;
  transition: transform 0.15s;
}
.side button.chev[aria-expanded="false"] { transform: rotate(-90deg); }
button:focus-visible, input:focus-visible, .card:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--muted);
  flex: none;
}
.count {
  margin-left: auto;
  color: var(--muted);
  font-size: 0.8rem;
}

.top {
  position: sticky;
  top: env(safe-area-inset-top, 0px);
  z-index: 5;
  display: flex;
  align-items: center;
  gap: 22px;
  padding: 18px 34px;
  min-height: 118px;
  background: var(--panel);
  border-bottom: 1px solid var(--line);
}
.logo-home-link {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  color: inherit;
  border-radius: 12px;
  transition: transform 0.2s ease, opacity 0.2s ease;
  cursor: pointer;
}
.logo-home-link:hover {
  transform: scale(1.03);
  opacity: 0.92;
}
.top h1 {
  margin: 0;
  display: flex;
  align-items: center;
  flex: none;
}
.top h1 svg {
  display: block;
  height: 106px;
  width: auto;
}
.tagline {
  margin: 0 auto;
  font-family: var(--serif);
  font-size: 1.12rem;
  font-weight: 500;
  color: var(--muted);
  text-align: center;
  letter-spacing: -0.01em;
}
.tagline b { color: var(--ink); font-weight: 600; }
.top input {
  flex: 1;
  max-width: 380px;
  font-family: var(--sans);
  font-size: 0.92rem;
  padding: 9px 14px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--card);
  color: var(--ink);
}
.theme {
  all: unset;
  cursor: pointer;
  font-family: var(--sans);
  font-size: 0.85rem;
  padding: 8px 12px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--card);
}
.theme:hover { border-color: var(--accent); }

main {
  padding: 26px 28px 64px;
  display: flex;
  flex-direction: column;
  gap: 96px;
}
.sec { scroll-margin-top: calc(138px + env(safe-area-inset-top, 0px)); }
.sec + .sec {
  padding-top: 44px;
  border-top: 1px solid var(--line);
}
.sec h2.st {
  margin: 0;
  font-size: 1.45rem;
  font-weight: 600;
}
.sec p.sd {
  margin: 2px 0 22px;
  font-family: var(--sans);
  font-size: 0.85rem;
  color: var(--muted);
}
.grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}
.grp {
  margin-bottom: 52px;
  scroll-margin-top: calc(138px + env(safe-area-inset-top, 0px));
}
.grp:last-child { margin-bottom: 0; }
.ch {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 14px;
  border-left: 4px solid var(--tone);
  padding: 2px 0 2px 12px;
  margin-bottom: 18px;
}
.ch span {
  font-family: var(--sans);
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--tone);
}
.ch i { font-style: normal; letter-spacing: 1px; }
.ch small {
  font-family: var(--sans);
  font-size: 0.82rem;
  color: var(--muted);
  flex-basis: 100%;
}
.card {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: border-color 0.15s;
}
.card:hover { border-color: var(--tone); }
.art {
  position: relative;
  height: 124px;
  display: grid;
  place-items: center;
  color: var(--tone);
  background: color-mix(in srgb, var(--tone) 14%, var(--card));
  border-bottom: 3px solid var(--tone);
}
.art img, .m-art img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.up {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 10px;
  border: 1px dashed var(--tone);
  background: color-mix(in srgb, var(--card) 88%, transparent);
  color: var(--ink);
  font-family: var(--sans);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s;
}
.up:hover { background: var(--card); }
.up svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.up input { display: none; }
.art .year, .art .rar, .art .fuel, .m-art .year, .m-art .rar, .m-art .fuel {
  z-index: 2;
  padding: 2px 7px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--card) 82%, transparent);
}
.year {
  position: absolute;
  top: 10px;
  left: 12px;
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--ink);
}
.rar {
  position: absolute;
  top: 10px;
  right: 12px;
  font-family: var(--sans);
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--tone);
  display: flex;
  gap: 6px;
  align-items: center;
}
.rar i { font-style: normal; letter-spacing: 1px; }
.fuel {
  position: absolute;
  left: 12px;
  bottom: 9px;
  font-family: var(--sans);
  font-size: 0.72rem;
  color: var(--muted);
}
.body {
  padding: 14px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}
.body h3 {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 600;
  line-height: 1.2;
}
.meta {
  font-family: var(--sans);
  font-size: 0.8rem;
  color: var(--muted);
}
.tag {
  display: inline-block;
  font-family: var(--sans);
  font-size: 0.72rem;
  padding: 2px 8px;
  border-radius: 99px;
  background: color-mix(in srgb, var(--tone) 20%, transparent);
  color: var(--ink);
  width: fit-content;
}
.hist {
  margin: 0;
  font-size: 0.93rem;
  color: var(--muted);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.spec {
  font-family: var(--sans);
  font-size: 0.82rem;
  color: var(--muted);
  border-top: 1px solid var(--line);
  padding-top: 8px;
  margin-top: auto;
}
.empty {
  text-align: center;
  color: var(--muted);
  padding: 60px 0;
  font-family: var(--sans);
}

/* MODAL CARTA AMPLIADA */
.ov {
  position: fixed;
  inset: 0;
  z-index: 30;
  display: grid;
  place-items: center;
  padding: calc(20px + env(safe-area-inset-top, 0px)) 20px calc(20px + env(safe-area-inset-bottom, 0px));
  background: color-mix(in srgb, var(--ink) 55%, transparent);
}
.ov[hidden] { display: none; }
.modal {
  position: relative;
  width: min(940px, 100%);
  max-height: 100%;
  overflow: auto;
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 18px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
}
@media (prefers-reduced-motion: no-preference) {
  .modal { animation: pop 0.18s ease-out; }
  @keyframes pop { from { transform: scale(0.94); opacity: 0; } }
}
.m-art {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 320px;
  color: var(--tone);
  background: color-mix(in srgb, var(--tone) 14%, var(--card));
  border-right: 4px solid var(--tone);
}
.m-art .year { top: 18px; left: 20px; font-size: 1.6rem; }
.m-art .rar { top: 22px; right: 20px; font-size: 0.85rem; }
.m-art .fuel { left: 20px; bottom: 16px; font-size: 0.82rem; }
.m-info {
  padding: 28px 30px 30px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.m-info h2 {
  margin: 0;
  font-size: 1.9rem;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.01em;
  padding-right: 70px;
}
.m-info h4 {
  margin: 10px 0 0;
  font-size: 1.05rem;
  font-weight: 600;
}
.m-info p { margin: 0 0 8px; color: var(--muted); }
.m-info ul { margin: 0; padding-left: 20px; color: var(--muted); }
dl.fs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 16px;
  margin: 0;
  font-family: var(--sans);
  font-size: 0.86rem;
}
dl.fs div {
  border-bottom: 1px solid var(--line);
  padding-bottom: 6px;
}
dl.fs dt { color: var(--muted); font-size: 0.78rem; }
dl.fs dd { margin: 0; }
.close {
  all: unset;
  cursor: pointer;
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 1;
  font-family: var(--sans);
  font-size: 0.85rem;
  padding: 7px 12px;
  border-radius: 10px;
  background: var(--card);
  border: 1px solid var(--line);
}
.close:hover { background: var(--panel); }

/* ================= COMPARADOR DE PERFORMANCE (VISÃO 3) ================= */
.comp-wrap {
  max-width: 1180px;
  margin: 0 auto;
  padding: 36px 28px 76px;
}
.comp-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 36px;
}
.comp-header h1 {
  margin: 0 0 10px;
  font-size: clamp(1.8rem, 3.2vw, 2.5rem);
  letter-spacing: -0.02em;
}
.comp-header p {
  margin: 0;
  color: var(--muted);
  font-size: 1rem;
}
.comp-selectors {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: start;
  gap: 20px;
  margin-bottom: 34px;
}
.vs-badge {
  align-self: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-weight: 800;
  font-size: 1rem;
  background: var(--accent);
  color: #fff;
  box-shadow: 0 10px 24px color-mix(in srgb, var(--accent) 35%, transparent);
  margin-top: 28px;
}
.car-picker {
  position: relative;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 20px;
  transition: border-color 0.2s;
}
.car-picker:focus-within {
  border-color: var(--accent);
}
.picker-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--muted);
  margin-bottom: 10px;
}
.picker-status {
  font-size: 0.74rem;
  padding: 2px 8px;
  border-radius: 99px;
  background: color-mix(in srgb, var(--t0) 18%, transparent);
  color: var(--t0);
  text-transform: none;
  letter-spacing: 0;
}
.picker-status.warn {
  background: color-mix(in srgb, var(--t3) 20%, transparent);
  color: var(--t3);
}
.picker-input {
  width: 100%;
  font-family: var(--sans);
  font-size: 0.96rem;
  padding: 11px 14px;
  border-radius: 10px;
  border: 1px solid var(--line);
  background: var(--panel);
  color: var(--ink);
}
.picker-suggestions {
  position: absolute;
  left: 20px;
  right: 20px;
  top: calc(100% - 10px);
  z-index: 20;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 12px;
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.2);
  max-height: 240px;
  overflow-y: auto;
  margin-top: 6px;
}
.picker-suggestions[hidden] { display: none; }
.sug-item {
  all: unset;
  box-sizing: border-box;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  cursor: pointer;
  font-size: 0.9rem;
  border-bottom: 1px solid var(--line);
}
.sug-item:last-child { border-bottom: 0; }
.sug-item:hover { background: var(--panel); }
.sug-item small { color: var(--muted); font-size: 0.78rem; }

.comp-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  margin-bottom: 32px;
}
.comp-car-card {
  background: var(--card);
  border: 2px solid var(--tone, var(--line));
  border-radius: 18px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.comp-car-media {
  position: relative;
  height: 220px;
  background: color-mix(in srgb, var(--tone, var(--accent)) 14%, var(--card));
  border-bottom: 3px solid var(--tone, var(--accent));
}
.comp-car-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.comp-car-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--tone, var(--accent));
  background: color-mix(in srgb, var(--card) 90%, transparent);
}
.comp-car-body {
  padding: 20px 22px;
}
.comp-car-body small {
  color: var(--muted);
  font-size: 0.82rem;
  display: block;
  margin-bottom: 4px;
}
.comp-car-body h2 {
  margin: 0 0 8px;
  font-size: 1.45rem;
}
.comp-car-body p {
  margin: 0 0 14px;
  font-size: 0.9rem;
  color: var(--muted);
}
.comp-quick-specs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.comp-pill {
  font-size: 0.78rem;
  padding: 4px 10px;
  border-radius: 99px;
  background: var(--panel);
  border: 1px solid var(--line);
  color: var(--ink);
}

.comp-metrics {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}
.comp-metrics h3 {
  margin: 0;
  font-size: 1.3rem;
}
.metric-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.metric-head {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  font-size: 0.92rem;
}
.metric-val-a { text-align: left; font-weight: 700; }
.metric-val-b { text-align: right; font-weight: 700; }
.metric-title {
  text-align: center;
  font-size: 0.82rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--muted);
}
.win-tag {
  display: inline-block;
  font-size: 0.7rem;
  padding: 1px 7px;
  border-radius: 99px;
  background: color-mix(in srgb, var(--t0) 20%, transparent);
  color: var(--t0);
  margin: 0 6px;
  vertical-align: middle;
}
.metric-bars {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  height: 12px;
}
.bar-track {
  background: var(--panel);
  border-radius: 99px;
  overflow: hidden;
  display: flex;
}
.bar-track.left { justify-content: flex-end; }
.bar-fill {
  height: 100%;
  border-radius: 99px;
  transition: width 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}
.bar-fill.a { background: var(--accent); }
.bar-fill.b { background: var(--t1); }

/* ================= LINHA DO TEMPO AUTOMOTIVA (VISÃO 4) ================= */
.tl-wrap {
  max-width: 1340px;
  margin: 0 auto;
  padding: 36px 28px 84px;
}
.tl-header {
  text-align: center;
  max-width: 760px;
  margin: 0 auto 26px;
}
.tl-header h1 {
  margin: 0 0 10px;
  font-size: clamp(1.8rem, 3.2vw, 2.5rem);
  letter-spacing: -0.02em;
}
.tl-header p {
  margin: 0;
  color: var(--muted);
  font-size: 1rem;
  line-height: 1.6;
}
.tl-controls-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 24px;
}
.tl-filters {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}
.tl-filter-btn {
  all: unset;
  cursor: pointer;
  font-size: 0.84rem;
  font-weight: 600;
  padding: 7px 14px;
  border-radius: 99px;
  background: var(--card);
  border: 1px solid var(--line);
  color: var(--muted);
  transition: all 0.2s ease;
}
.tl-filter-btn:hover {
  border-color: var(--accent);
  color: var(--ink);
}
.tl-filter-btn[aria-pressed="true"] {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
  box-shadow: 0 6px 16px color-mix(in srgb, var(--accent) 30%, transparent);
}
.tl-nav-btns {
  display: flex;
  align-items: center;
  gap: 8px;
}

.timeline-scroller {
  position: relative;
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 24px 16px 32px;
  scroll-behavior: smooth;
  scrollbar-width: thin;
  scrollbar-color: var(--accent) var(--panel);
}
.timeline-scroller::-webkit-scrollbar {
  height: 9px;
}
.timeline-scroller::-webkit-scrollbar-track {
  background: var(--panel);
  border-radius: 99px;
}
.timeline-scroller::-webkit-scrollbar-thumb {
  background: var(--accent);
  border-radius: 99px;
}

.timeline-track {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 36px;
  width: max-content;
  padding: 24px 32px;
  min-height: 760px;
}
/* Eixo cronológico central contínuo com marcações de escala */
.timeline-track::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 6px;
  transform: translateY(-50%);
  background:
    repeating-linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.35) 0px,
      rgba(255, 255, 255, 0.35) 2px,
      transparent 2px,
      transparent 28px
    ),
    linear-gradient(90deg, var(--t0), var(--t1), var(--t2), var(--accent), var(--t3));
  border-radius: 99px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.14);
}
.tl-item {
  position: relative;
  width: 350px;
  flex: none;
  background: var(--card);
  border: 1px solid var(--line);
  border-top: 4px solid var(--tone, var(--accent));
  border-radius: 18px;
  overflow: visible;
  display: flex;
  flex-direction: column;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.08);
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}
/* Alternância cronológica: cards ímpares acima do eixo, pares abaixo do eixo */
.tl-item:nth-child(odd) {
  align-self: flex-start;
  margin-bottom: 54px;
}
.tl-item:nth-child(even) {
  align-self: flex-end;
  margin-top: 54px;
}
.tl-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.16);
  z-index: 4;
  cursor: pointer;
  border-color: var(--tone, var(--accent));
}
.tl-open-hint {
  margin-top: 10px;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--tone, var(--accent));
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
/* Haste vertical ligando o card ao eixo central */
.tl-stem {
  position: absolute;
  left: 50%;
  width: 3px;
  height: 46px;
  background: var(--tone, var(--accent));
  transform: translateX(-50%);
  z-index: 1;
}
.tl-item:nth-child(odd) .tl-stem {
  bottom: -47px;
}
.tl-item:nth-child(even) .tl-stem {
  top: -49px;
}
/* Nó circular posicionado exatamente sobre a linha do tempo central */
.tl-node {
  position: absolute;
  left: 50%;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--tone, var(--accent));
  border: 4px solid var(--bg);
  box-shadow: 0 0 0 3px var(--tone, var(--accent));
  transform: translateX(-50%);
  z-index: 3;
}
.tl-item:nth-child(odd) .tl-node {
  bottom: -57px;
}
.tl-item:nth-child(even) .tl-node {
  top: -59px;
}
.tl-media {
  position: relative;
  height: 156px;
  background: color-mix(in srgb, var(--tone, var(--accent)) 15%, var(--card));
  border-bottom: 2px solid var(--tone, var(--accent));
  border-radius: 14px 14px 0 0;
  overflow: hidden;
}
.tl-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s ease;
}
.tl-item:hover .tl-media img {
  transform: scale(1.05);
}
.tl-year-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 4px 11px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 800;
  color: var(--tone, var(--accent));
  background: color-mix(in srgb, var(--card) 92%, transparent);
  backdrop-filter: blur(4px);
}
.tl-era-tag {
  position: absolute;
  bottom: 8px;
  right: 10px;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 99px;
  background: color-mix(in srgb, var(--card) 92%, transparent);
  color: var(--ink);
}
.tl-content {
  padding: 15px 18px 16px;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.tl-item h3 {
  margin: 0 0 6px;
  font-size: 1.08rem;
  line-height: 1.25;
}
.tl-item p {
  margin: 0 0 12px;
  font-size: 0.84rem;
  color: var(--muted);
  line-height: 1.45;
  flex: 1;
}
.tl-tech-box {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 8px 11px;
  font-size: 0.76rem;
  display: flex;
  flex-direction: column;
  gap: 3px;
  margin-top: auto;
}
.tl-tech-box strong {
  color: var(--ink);
}
.tl-tech-box span {
  color: var(--muted);
}

/* ================= RESPONSIVIDADE ================= */
@media (max-width: 1000px) {
  .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .tagline { display: none; }
  .top input { margin-left: auto; }
}
@media (max-width: 960px) {
  .features-grid { grid-template-columns: 1fr; }
  .purpose-box { grid-template-columns: 1fr; }
  .nav-links { display: none; }
  .coverflow-stage { height: 435px; }
  .slide-img { height: 270px; }
}
@media (max-width: 820px) {
  .app { grid-template-columns: minmax(0, 1fr); }
  .side {
    grid-row: auto;
    position: static;
    height: auto;
    flex-direction: row;
    overflow-x: auto;
    border-right: 0;
    border-bottom: 1px solid var(--line);
    padding: 10px 14px;
    order: 2;
    gap: 4px;
  }
  .brand { display: none; }
  .side button.flt { white-space: nowrap; padding: 8px 10px; }
  .row, .kids, .kids[hidden] { display: contents; }
  .side button.chev { display: none; }
  .top { padding: 14px 16px; min-height: auto; }
  .top h1 svg { height: 64px; }
  .sec, .grp { scroll-margin-top: calc(104px + env(safe-area-inset-top, 0px)); }
  main { order: 3; padding: 18px 16px 40px; }
  .cf-card.is-prev { transform: translate3d(-24%, 10px, -140px) scale(0.8); }
  .cf-card.is-next { transform: translate3d(24%, 10px, -140px) scale(0.8); }
  .scroll-hint { display: none; }
  .carousel-footer-bar { justify-content: center; }
  .comp-selectors { grid-template-columns: 1fr; }
  .vs-badge { margin: 0 auto; }
  .comp-cards { grid-template-columns: 1fr; }
  .timeline-track {
    min-height: 700px;
    gap: 24px;
  }
  .tl-item {
    width: 300px;
  }
  .tl-controls-bar {
    justify-content: center;
  }
}
@media (max-width: 760px) {
  .modal { grid-template-columns: minmax(0, 1fr); }
  .m-art { min-height: 200px; border-right: 0; border-bottom: 4px solid var(--tone); }
  .m-info { padding: 22px 20px 26px; }
  .m-info h2 { font-size: 1.5rem; }
}
@media (max-width: 560px) {
  .top-nav { padding: 10px 16px; }
  .coverflow-stage { height: 390px; }
  .slide-img { height: 220px; }
  .grid { grid-template-columns: minmax(0, 1fr); }
  .top input { min-width: 0; }
}