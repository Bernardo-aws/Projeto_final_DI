/* ================= TOKENS DE COR E TIPOGRAFIA ================= */
:root {
  color-scheme: light dark;
  --bg: #f6f4ef;
  --panel: #efebe3;
  --card: #fffdf9;
  --ink: #232220;
  --muted: #6e6a61;
  --line: #e2ddd2;
  --accent: #c85a32;
  --t0: #7f8c7a;
  --t1: #4e7d8a;
  --t2: #8a6499;
  --t3: #b88428;
  --sans: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme=light]) {
    --bg: #1e1d1a;
    --panel: #252420;
    --card: #2b2a26;
    --ink: #efebe3;
    --muted: #a8a296;
    --line: #3a3832;
    --accent: #d9805c;
    --t0: #95a490;
    --t1: #72a3b0;
    --t2: #af8abe;
    --t3: #d9a441;
  }
}

:root[data-theme=dark] {
  --bg: #1e1d1a;
  --panel: #252420;
  --card: #2b2a26;
  --ink: #efebe3;
  --muted: #a8a296;
  --line: #3a3832;
  --accent: #d9805c;
  --t0: #95a490;
  --t1: #72a3b0;
  --t2: #af8abe;
  --t3: #d9a441;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--sans);
  line-height: 1.5;
  overflow-x: hidden;
}

body.lock {
  overflow: hidden;
}

[hidden] {
  display: none !important;
}

/* ================= TELA DE LOGIN / ACESSO AO HUB ================= */
.login-screen {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: radial-gradient(circle at 22% 20%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 55%),
              radial-gradient(circle at 82% 80%, color-mix(in srgb, var(--t1) 10%, transparent), transparent 55%),
              var(--bg);
}

.login-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px clamp(20px, 5vw, 56px);
  border-bottom: 1px solid var(--line);
  background: color-mix(in srgb, var(--panel) 85%, transparent);
  backdrop-filter: blur(10px);
}

.login-main {
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 460px);
  gap: clamp(24px, 5vw, 64px);
  align-items: center;
  max-width: 1120px;
  width: 100%;
  margin: 0 auto;
  padding: 36px clamp(20px, 5vw, 48px) 56px;
}

.login-pitch {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.login-pitch svg {
  width: min(310px, 75vw);
  height: auto;
  display: block;
}

.login-pitch h1 {
  margin: 4px 0 0;
  font-size: clamp(1.85rem, 3.4vw, 2.65rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.login-pitch h1 em {
  font-style: normal;
  color: var(--accent);
}

.login-pitch p {
  margin: 0;
  color: var(--muted);
  font-size: 1rem;
  max-width: 52ch;
}

.login-perks {
  display: grid;
  gap: 10px;
  margin-top: 8px;
}

.login-perk {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.9rem;
  color: var(--ink);
  background: color-mix(in srgb, var(--panel) 72%, transparent);
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 10px 14px;
}

.login-perk b {
  color: var(--accent);
}

.login-card {
  background: var(--card);
  border: 1.5px solid var(--line);
  border-top: 4px solid var(--accent);
  border-radius: 18px;
  padding: clamp(22px, 4vw, 32px);
  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.16);
}

.login-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  background: var(--panel);
  padding: 5px;
  border-radius: 11px;
  border: 1px solid var(--line);
  margin-bottom: 20px;
}

.login-tab {
  border: 0;
  background: transparent;
  color: var(--muted);
  font: inherit;
  font-size: 0.88rem;
  font-weight: 700;
  padding: 8px 10px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}

.login-tab.active {
  background: var(--card);
  color: var(--ink);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.login-card h2 {
  margin: 0 0 4px;
  font-size: 1.4rem;
}

.login-sub {
  margin: 0 0 18px;
  font-size: 0.88rem;
  color: var(--muted);
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.auth-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.auth-field label {
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--muted);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.auth-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.auth-input {
  width: 100%;
  border: 1.5px solid var(--line);
  background: var(--panel);
  color: var(--ink);
  border-radius: 10px;
  padding: 11px 13px;
  font: inherit;
  font-size: 0.94rem;
  transition: border-color 0.15s, background 0.15s;
}

.auth-input:focus {
  outline: none;
  border-color: var(--accent);
  background: var(--card);
}

.auth-input.is-invalid {
  border-color: #d94336;
}

.auth-input.is-valid {
  border-color: #3f9c68;
}

.auth-eye-btn {
  position: absolute;
  right: 10px;
  border: 0;
  background: transparent;
  color: var(--muted);
  font: inherit;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  padding: 4px 6px;
  border-radius: 6px;
}

.auth-eye-btn:hover {
  color: var(--ink);
  background: var(--line);
}

.auth-hint {
  font-size: 0.78rem;
  color: var(--muted);
  min-height: 1.1em;
}

.auth-hint.error {
  color: #d94336;
  font-weight: 600;
}

.auth-hint.ok {
  color: #3f9c68;
  font-weight: 600;
}

.auth-remember {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 0.84rem;
  color: var(--muted);
}

.auth-remember label {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;
  color: var(--ink);
  font-weight: 500;
}

.auth-remember input[type="checkbox"] {
  accent-color: var(--accent);
  width: 16px;
  height: 16px;
}

.auth-banner-error {
  padding: 10px 12px;
  border-radius: 9px;
  background: color-mix(in srgb, #d94336 14%, transparent);
  border: 1px solid color-mix(in srgb, #d94336 45%, transparent);
  color: #d94336;
  font-size: 0.84rem;
  font-weight: 600;
}

.user-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 11px;
  border-radius: 99px;
  background: var(--card);
  border: 1px solid var(--line);
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--ink);
}

.user-pill-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #3f9c68;
  flex: none;
}

/* ================= CABEÇALHO SUPERIOR ================= */
.top-nav {
  position: sticky;
  top: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px clamp(20px, 5vw, 56px);
  background: color-mix(in srgb, var(--panel) 88%, transparent);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--line);
}

.brand-link {
  display: flex;
  align-items: center;
  text-decoration: none;
  color: inherit;
}

.brand-link svg {
  width: 145px;
  height: auto;
  display: block;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 20px;
}

.nav-links a {
  text-decoration: none;
  color: var(--muted);
  font-size: 0.9rem;
  font-weight: 600;
  transition: color 0.15s;
}

.nav-links a:hover {
  color: var(--ink);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.btn-theme, .btn-secondary {
  border: 1px solid var(--line);
  background: var(--card);
  color: var(--ink);
  padding: 8px 13px;
  border-radius: 9px;
  font: inherit;
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: border-color 0.15s, transform 0.15s;
}

.btn-theme:hover, .btn-secondary:hover {
  border-color: var(--accent);
  transform: translateY(-1px);
}

.btn-primary {
  background: var(--accent);
  color: #fffdf9;
  border: 1px solid var(--accent);
  padding: 9px 18px;
  border-radius: 9px;
  font: inherit;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-shadow: 0 6px 18px color-mix(in srgb, var(--accent) 28%, transparent);
  transition: filter 0.15s, transform 0.15s;
}

.btn-primary:hover {
  filter: brightness(1.07);
  transform: translateY(-1px);
}

/* ================= SEÇÃO DE TOPO: LOGO + CARROSSEL 3D COVERFLOW ================= */
.top-showcase {
  position: relative;
  padding: 20px clamp(16px, 4vw, 48px) 44px;
  border-bottom: 1px solid var(--line);
  overflow: hidden;
  background: radial-gradient(circle at 50% 42%, color-mix(in srgb, var(--accent) 9%, transparent), transparent 68%);
}

.top-logo-hero {
  max-width: 1120px;
  margin: 0 auto 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.top-logo-hero svg {
  width: min(360px, 78vw);
  height: auto;
  display: block;
}

.top-logo-subtitle {
  margin: 2px 0 0;
  color: var(--muted);
  font-size: 0.92rem;
}

.top-logo-subtitle b {
  color: var(--ink);
}

.coverflow-stage {
  position: relative;
  max-width: 1380px;
  height: 500px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  perspective: 1400px;
  user-select: none;
}

.cf-card {
  position: absolute;
  width: min(560px, 78vw);
  background: var(--card);
  border: 1.5px solid var(--line);
  border-top: 4px solid var(--tone, var(--accent));
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 22px 50px rgba(0, 0, 0, 0.22);
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1),
              opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1),
              filter 0.65s ease,
              border-color 0.3s ease;
  will-change: transform, opacity;
  pointer-events: none;
  opacity: 0;
  transform: translate3d(0, 0, -320px) scale(0.65);
}

.cf-card.is-center {
  opacity: 1;
  z-index: 10;
  pointer-events: auto;
  cursor: grab;
  border-color: color-mix(in srgb, var(--tone, var(--accent)) 55%, var(--line));
  transform: translate3d(0, 0, 0) scale(1) rotateY(0deg);
  box-shadow: 0 28px 64px rgba(0, 0, 0, 0.28);
}

.cf-card.is-prev {
  opacity: 0.72;
  z-index: 6;
  pointer-events: auto;
  cursor: pointer;
  filter: brightness(0.86) saturate(0.85);
  transform: translate3d(-66%, 12px, -170px) scale(0.82) rotateY(18deg);
}

.cf-card.is-prev:hover {
  opacity: 0.92;
  filter: brightness(0.95);
}

.cf-card.is-next {
  opacity: 0.72;
  z-index: 6;
  pointer-events: auto;
  cursor: pointer;
  filter: brightness(0.86) saturate(0.85);
  transform: translate3d(66%, 12px, -170px) scale(0.82) rotateY(-18deg);
}

.cf-card.is-next:hover {
  opacity: 0.92;
  filter: brightness(0.95);
}

.cf-card.is-hidden-left {
  opacity: 0;
  z-index: 1;
  transform: translate3d(-115%, 24px, -320px) scale(0.66) rotateY(28deg);
}

.cf-card.is-hidden-right {
  opacity: 0;
  z-index: 1;
  transform: translate3d(115%, 24px, -320px) scale(0.66) rotateY(-28deg);
}

.slide-img {
  aspect-ratio: 16 / 9;
  background: var(--panel);
  position: relative;
  overflow: hidden;
}

.slide-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.slide-tier {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  background: color-mix(in srgb, var(--card) 92%, transparent);
  color: var(--tone, var(--accent));
  border: 1px solid var(--line);
}

.slide-index {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.72rem;
  font-weight: 700;
  background: color-mix(in srgb, var(--card) 92%, transparent);
  color: var(--muted);
  border: 1px solid var(--line);
}

.slide-body {
  padding: 16px 20px 18px;
}

.slide-body small {
  display: block;
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--tone, var(--accent));
}

.slide-body h3 {
  margin: 3px 0 6px;
  font-size: 1.24rem;
}

.slide-body p {
  margin: 0;
  font-size: 0.88rem;
  color: var(--muted);
}

.carousel-footer-bar {
  max-width: 1120px;
  margin: 14px auto 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.cf-dots {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  justify-content: center;
}

.cf-dot {
  width: 8px;
  height: 8px;
  border-radius: 99px;
  border: 0;
  background: var(--line);
  cursor: pointer;
  padding: 0;
  transition: width 0.25s ease, background 0.25s ease;
}

.cf-dot.active {
  width: 24px;
  background: var(--accent);
}

.carousel-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.c-btn {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  border: 1px solid var(--line);
  background: var(--card);
  color: var(--ink);
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: border-color 0.15s, background 0.15s;
}

.c-btn:hover {
  border-color: var(--accent);
  background: var(--panel);
}

.scroll-hint {
  font-size: 0.78rem;
  color: var(--muted);
}

/* ================= APRESENTAÇÃO, PROPÓSITO E FUNCIONALIDADES ================= */
.hub-section {
  max-width: 1120px;
  margin: 0 auto;
  padding: 56px clamp(20px, 5vw, 40px);
}

.hub-intro {
  text-align: center;
  max-width: 760px;
  margin: 0 auto 44px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border-radius: 99px;
  background: var(--panel);
  border: 1px solid var(--line);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 14px;
}

.hero-badge span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
}

.hub-intro h1 {
  margin: 0 0 14px;
  font-size: clamp(1.9rem, 3.6vw, 2.75rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.hub-intro h1 em {
  font-style: normal;
  color: var(--accent);
}

.hub-intro p {
  margin: 0 0 24px;
  color: var(--muted);
  font-size: 1.04rem;
}

.hero-cta {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.purpose-box {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: clamp(22px, 4vw, 34px);
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 24px;
  align-items: center;
  margin-bottom: 52px;
}

.purpose-box h2 {
  margin: 0 0 8px;
  font-size: 1.35rem;
}

.purpose-box p {
  margin: 0;
  color: var(--muted);
  max-width: 68ch;
  font-size: 0.95rem;
}

.section-head {
  margin-bottom: 24px;
}

.section-head h2 {
  margin: 0 0 6px;
  font-size: 1.55rem;
}

.section-head p {
  margin: 0;
  color: var(--muted);
  font-size: 0.95rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 18px;
}

.feat-card {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
}

.feat-card.active {
  border-color: color-mix(in srgb, var(--accent) 45%, var(--line));
  cursor: pointer;
  text-decoration: none;
  color: inherit;
}

.feat-card.active:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.08);
}

.feat-status {
  align-self: flex-start;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 3px 9px;
  border-radius: 6px;
}

.feat-status.live {
  background: color-mix(in srgb, var(--accent) 15%, transparent);
  color: var(--accent);
}

.feat-card h3 {
  margin: 0;
  font-size: 1.15rem;
}

.feat-card p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--muted);
  flex: 1;
}

.feat-cta {
  margin-top: 6px;
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--accent);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

footer {
  border-top: 1px solid var(--line);
  background: var(--panel);
  padding: 36px clamp(20px, 5vw, 56px);
  margin-top: 24px;
}

.footer-inner {
  max-width: 1120px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 16px;
}

.footer-brand svg {
  width: 140px;
  height: auto;
}

.footer-copy {
  font-size: 0.85rem;
  color: var(--muted);
}

.reveal {
  opacity: 0;
  transform: translateY(16px);
  transition: opacity 0.55s ease, transform 0.55s ease;
}

.reveal.visible {
  opacity: 1;
  transform: none;
}

/* ================= GARAGEM DE CARTAS COLECIONÁVEIS ================= */
.app {
  display: grid;
  grid-template-columns: 260px 1fr;
  grid-template-rows: auto 1fr;
  min-height: 100vh;
}

.side {
  grid-row: 1/-1;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
  background: var(--panel);
  border-right: 1px solid var(--line);
  padding: 22px 14px;
}

.brand {
  font-size: 1.05rem;
  font-weight: 700;
  padding: 0 10px 16px;
  border-bottom: 1px solid var(--line);
  margin-bottom: 14px;
}

.brand small {
  display: block;
  font-weight: 400;
  font-size: 0.78rem;
  color: var(--muted);
}

.row {
  display: flex;
  align-items: center;
  gap: 2px;
}

.chev {
  all: unset;
  cursor: pointer;
  width: 24px;
  height: 28px;
  display: grid;
  place-items: center;
  border-radius: 6px;
  color: var(--muted);
  font-size: 0.78rem;
  flex: none;
  transition: transform 0.15s, background 0.15s;
}

.chev:hover {
  background: var(--bg);
  color: var(--ink);
}

.chev[aria-expanded=false] {
  transform: rotate(-90deg);
}

.flt {
  all: unset;
  box-sizing: border-box;
  cursor: pointer;
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 7px 10px;
  border-radius: 8px;
  font-size: 0.87rem;
  color: var(--muted);
  transition: background 0.15s, color 0.15s;
}

.flt:hover {
  background: var(--bg);
  color: var(--ink);
}

.flt[aria-pressed=true] {
  background: var(--card);
  color: var(--ink);
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}

.flt .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex: none;
}

.flt .count {
  margin-left: auto;
  font-size: 0.74rem;
  color: var(--muted);
}

.kids {
  padding-left: 16px;
  margin: 2px 0 6px;
  border-left: 1px solid var(--line);
  margin-left: 11px;
}

.kids[hidden] {
  display: none;
}

.flt.sub {
  padding: 6px 10px;
  font-size: 0.84rem;
}

header.top {
  padding: 16px clamp(20px, 4vw, 44px);
  border-bottom: 1px solid var(--line);
  display: flex;
  flex-wrap: wrap;
  gap: 10px 14px;
  align-items: center;
}

.logo-home-link {
  text-decoration: none;
  color: inherit;
  display: inline-flex;
  align-items: center;
}

header.top h1 {
  margin: 0;
  line-height: 0;
  display: flex;
  align-items: center;
}

header.top h1 svg {
  width: 168px;
  height: auto;
  display: block;
}

header.top .tagline {
  margin: 0;
  font-size: 0.86rem;
  color: var(--muted);
  flex: 1 1 240px;
}

header.top .tagline b {
  color: var(--ink);
  font-weight: 700;
}

#q {
  flex: 0 1 250px;
  min-width: 190px;
  padding: 9px 12px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: var(--card);
  color: var(--ink);
  font: inherit;
  font-size: 0.9rem;
}

#q:focus, .theme:focus-visible, .card:focus-visible, .close:focus-visible, .flt:focus-visible, .chev:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.theme {
  border: 1px solid var(--line);
  background: var(--card);
  color: var(--ink);
  padding: 8px 12px;
  border-radius: 9px;
  font: inherit;
  font-size: 0.86rem;
  cursor: pointer;
}

main {
  padding: 26px clamp(20px, 4vw, 44px) 72px;
  max-width: 1200px;
}

.sec {
  margin-bottom: 44px;
}

.sec > .st {
  margin: 0 0 2px;
  font-size: 1.35rem;
}

.sec > .sd {
  margin: 0 0 20px;
  color: var(--muted);
  font-size: 0.92rem;
}

.grp {
  margin-bottom: 28px;
}

.ch {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 10px;
  margin: 0 0 12px;
  padding-left: 10px;
  border-left: 3px solid var(--tone);
}

.ch b {
  font-size: 1rem;
}

.ch span {
  font-size: 0.78rem;
  color: var(--tone);
  font-weight: 600;
}

.ch small {
  flex-basis: 100%;
  color: var(--muted);
  font-size: 0.84rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(225px, 1fr));
  gap: 14px;
}

.card {
  background: var(--card);
  border: 1px solid var(--line);
  border-top: 3px solid var(--tone);
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  transition: transform 0.16s, box-shadow 0.16s;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
}

.art {
  aspect-ratio: 16/10;
  background: var(--panel);
  position: relative;
  overflow: hidden;
}

.art img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.art span, .m-art span {
  position: absolute;
  top: 8px;
  padding: 2px 7px;
  border-radius: 5px;
  font-size: 0.72rem;
  background: color-mix(in srgb, var(--card) 92%, transparent);
}

.art .year, .m-art .year {
  left: 8px;
  color: var(--muted);
}

.art .rar, .m-art .rar {
  right: 8px;
  color: var(--tone);
  font-weight: 600;
}

.art .fuel, .m-art .fuel {
  top: auto;
  bottom: 8px;
  left: 8px;
  color: var(--muted);
}

.up {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  color: var(--muted);
  font-size: 0.78rem;
  cursor: pointer;
  border: 1.5px dashed var(--line);
  margin: 28px 10px;
  border-radius: 8px;
  transition: background 0.15s, color 0.15s, border-color 0.15s;
}

.up:hover {
  background: var(--card);
  color: var(--ink);
  border-color: var(--tone);
}

.up svg {
  width: 20px;
  height: 20px;
  stroke: currentColor;
  fill: none;
  stroke-width: 1.8;
}

.up input {
  display: none;
}

.body {
  padding: 13px 15px 15px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  flex: 1;
}

.tag {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--tone);
  font-weight: 700;
}

.body h3 {
  margin: 0;
  font-size: 1rem;
  line-height: 1.25;
  color: var(--muted);
  font-weight: 600;
}

.meta {
  font-size: 0.79rem;
  color: var(--muted);
}

.hist {
  margin: 3px 0 0;
  font-size: 0.85rem;
  color: var(--muted);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.spec {
  margin-top: auto;
  padding-top: 9px;
  border-top: 1px dashed var(--line);
  font-size: 0.78rem;
  color: var(--muted);
}

.empty {
  padding: 48px 16px;
  text-align: center;
  color: var(--muted);
}

.ov {
  position: fixed;
  inset: 0;
  background: rgba(20, 19, 17, 0.62);
  display: grid;
  place-items: center;
  padding: 16px;
  z-index: 45;
}

.ov[hidden] {
  display: none;
}

.modal {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 14px;
  max-width: 760px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  display: grid;
  grid-template-columns: minmax(220px, 42%) 1fr;
}

.close {
  position: absolute;
  top: 10px;
  right: 10px;
  border: 1px solid var(--line);
  background: var(--card);
  color: var(--ink);
  border-radius: 8px;
  padding: 5px 10px;
  font: inherit;
  font-size: 0.82rem;
  cursor: pointer;
  z-index: 2;
}

.m-art {
  background: var(--panel);
  position: relative;
  min-height: 220px;
}

.m-art img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.m-info {
  padding: 22px 24px 26px;
}

.m-info h2 {
  margin: 2px 0;
  font-size: 1.35rem;
  color: var(--muted);
}

.m-info h4 {
  margin: 16px 0 6px;
  font-size: 0.74rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--muted);
}

.m-info p {
  margin: 0 0 8px;
  font-size: 0.91rem;
  max-width: 60ch;
  color: var(--muted);
}

.fs {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 7px 14px;
  margin: 0;
}

.fs div {
  border-bottom: 1px dashed var(--line);
  padding-bottom: 4px;
}

.fs dt {
  font-size: 0.73rem;
  color: var(--muted);
}

.fs dd {
  margin: 0;
  font-size: 0.87rem;
  color: var(--muted);
}

.m-info ul {
  margin: 0;
  padding-left: 18px;
  font-size: 0.89rem;
  color: var(--muted);
}

.m-info li {
  margin-bottom: 4px;
}

/* ================= EDIÇÃO DE CARTAS & BOTÕES DE RESET ================= */
.card.is-edited .body h3,
.m-info.is-edited h2,
.m-info.is-edited p,
.m-info.is-edited .fs dd,
.m-info.is-edited li {
  color: var(--ink);
}

.card-edited-badge {
  position: absolute;
  bottom: 8px;
  right: 8px;
  padding: 2px 7px;
  border-radius: 5px;
  font-size: 0.68rem;
  font-weight: 700;
  background: var(--accent);
  color: #fffdf9;
}

.change-photo-btn {
  position: absolute;
  bottom: 8px;
  right: 8px;
  padding: 4px 9px;
  border-radius: 6px;
  font-size: 0.72rem;
  font-weight: 700;
  background: color-mix(in srgb, var(--card) 92%, transparent);
  color: var(--ink);
  border: 1px solid var(--line);
  cursor: pointer;
}

.change-photo-btn:hover {
  border-color: var(--accent);
}

.change-photo-btn input {
  display: none;
}

.ch-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  flex-wrap: wrap;
}

.ch-title-group {
  display: flex;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
}

.btn-reset-mini {
  border: 1px solid var(--line);
  background: var(--card);
  color: var(--muted);
  padding: 4px 10px;
  border-radius: 7px;
  font: inherit;
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s, background 0.15s;
}

.btn-reset-mini:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.btn-reset-mini.is-armed {
  background: var(--accent);
  border-color: var(--accent);
  color: #fffdf9;
}

.modal-actions-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin: 12px 0 4px;
}

.edit-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 10px;
}

.edit-row-3 {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 8px;
}

.edit-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.edit-field label {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--muted);
}

.edit-input, .edit-textarea {
  width: 100%;
  border: 1px solid var(--line);
  background: var(--panel);
  color: var(--ink);
  border-radius: 8px;
  padding: 7px 10px;
  font: inherit;
  font-size: 0.85rem;
}

.edit-input:focus, .edit-textarea:focus {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}

.edit-textarea {
  min-height: 62px;
  resize: vertical;
}

.edit-specs-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}

/* ================= COMPARADOR DE PERFORMANCE ================= */
.comp-wrap {
  max-width: 1120px;
  margin: 0 auto;
  padding: 36px clamp(20px, 5vw, 40px) 72px;
}

.comp-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 32px;
}

.comp-header h1 {
  margin: 0 0 10px;
  font-size: clamp(1.8rem, 3.2vw, 2.4rem);
}

.comp-header p {
  margin: 0;
  color: var(--muted);
  font-size: 0.96rem;
}

.comp-selectors {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 16px;
  align-items: center;
  margin-bottom: 28px;
}

.car-picker {
  position: relative;
  background: var(--card);
  border: 1.5px solid var(--line);
  border-radius: 14px;
  padding: 14px 16px;
}

.car-picker:focus-within {
  border-color: var(--accent);
}

.picker-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--muted);
  margin-bottom: 6px;
}

.picker-status {
  color: var(--accent);
  font-weight: 700;
}

.picker-status.warn {
  color: var(--muted);
}

.picker-input {
  width: 100%;
  border: 1px solid var(--line);
  background: var(--panel);
  color: var(--ink);
  border-radius: 9px;
  padding: 10px 12px;
  font: inherit;
  font-size: 0.96rem;
  font-weight: 600;
}

.picker-input:focus {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}

.picker-suggestions {
  position: absolute;
  left: 14px;
  right: 14px;
  top: calc(100% - 4px);
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 10px;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.22);
  z-index: 25;
  max-height: 220px;
  overflow-y: auto;
}

.sug-item {
  width: 100%;
  text-align: left;
  border: 0;
  border-bottom: 1px solid var(--line);
  background: transparent;
  color: var(--ink);
  padding: 9px 12px;
  font: inherit;
  font-size: 0.88rem;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.sug-item:last-child {
  border-bottom: 0;
}

.sug-item:hover {
  background: var(--panel);
}

.sug-item small {
  color: var(--muted);
  font-size: 0.76rem;
}

.vs-badge {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--accent);
  color: #fffdf9;
  font-weight: 800;
  font-size: 0.88rem;
  display: grid;
  place-items: center;
  margin: 0 auto;
}

.comp-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.comp-car-card {
  background: var(--card);
  border: 1px solid var(--line);
  border-top: 4px solid var(--tone, var(--accent));
  border-radius: 16px;
  overflow: hidden;
}

.comp-car-media {
  aspect-ratio: 16 / 9;
  background: var(--panel);
  position: relative;
  overflow: hidden;
}

.comp-car-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.comp-car-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.72rem;
  font-weight: 700;
  background: color-mix(in srgb, var(--card) 92%, transparent);
  color: var(--tone, var(--accent));
  border: 1px solid var(--line);
}

.comp-car-body {
  padding: 16px 18px;
}

.comp-car-body small {
  color: var(--muted);
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.comp-car-body h2 {
  margin: 3px 0 6px;
  font-size: 1.25rem;
}

.comp-car-body p {
  margin: 0 0 10px;
  font-size: 0.86rem;
  color: var(--muted);
}

.comp-quick-specs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.comp-pill {
  font-size: 0.76rem;
  padding: 4px 9px;
  border-radius: 7px;
  background: var(--panel);
  border: 1px solid var(--line);
  color: var(--ink);
}

.comp-metrics {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 22px 24px;
}

.comp-metrics h3 {
  margin: 0 0 16px;
  font-size: 1.05rem;
}

.metric-row {
  margin-bottom: 16px;
}

.metric-row:last-child {
  margin-bottom: 0;
}

.metric-head {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  font-size: 0.88rem;
  margin-bottom: 6px;
}

.metric-val-a {
  text-align: left;
  font-weight: 700;
}

.metric-title {
  text-align: center;
  color: var(--muted);
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.metric-val-b {
  text-align: right;
  font-weight: 700;
}

.win-tag {
  display: inline-block;
  font-size: 0.68rem;
  padding: 1px 6px;
  border-radius: 5px;
  background: color-mix(in srgb, var(--accent) 18%, transparent);
  color: var(--accent);
  margin: 0 5px;
  vertical-align: middle;
}

.metric-bars {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.bar-track {
  height: 9px;
  background: var(--panel);
  border-radius: 99px;
  overflow: hidden;
  display: flex;
}

.bar-track.left {
  justify-content: flex-end;
}

.bar-fill {
  height: 100%;
  border-radius: 99px;
  transition: width 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.bar-fill.a {
  background: var(--accent);
}

.bar-fill.b {
  background: var(--t1);
}

/* ================= LINHA DO TEMPO AUTOMOTIVA (HORIZONTE CRONOLÓGICO) ================= */
.tl-wrap {
  max-width: 1380px;
  margin: 0 auto;
  padding: 36px clamp(20px, 5vw, 40px) 72px;
}

.tl-header {
  text-align: center;
  max-width: 780px;
  margin: 0 auto 28px;
}

.tl-header h1 {
  margin: 0 0 10px;
  font-size: clamp(1.85rem, 3.2vw, 2.45rem);
}

.tl-header p {
  margin: 0;
  color: var(--muted);
  font-size: 0.96rem;
}

.tl-controls-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.tl-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tl-filter-btn {
  border: 1px solid var(--line);
  background: var(--card);
  color: var(--muted);
  padding: 7px 14px;
  border-radius: 99px;
  font: inherit;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
}

.tl-filter-btn:hover {
  border-color: var(--accent);
  color: var(--ink);
}

.tl-filter-btn[aria-pressed=true] {
  background: var(--accent);
  border-color: var(--accent);
  color: #fffdf9;
}

.tl-nav-btns {
  display: flex;
  align-items: center;
  gap: 8px;
}

.timeline-scroller {
  position: relative;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 20px 12px 26px;
  scroll-behavior: smooth;
  scrollbar-width: thin;
  scrollbar-color: var(--accent) var(--panel);
  cursor: grab;
  background: radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--accent) 5%, transparent), transparent 75%);
  border-radius: 18px;
  border: 1px solid var(--line);
}

.timeline-scroller:active {
  cursor: grabbing;
}

.timeline-scroller::-webkit-scrollbar {
  height: 8px;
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
  align-items: stretch;
  gap: 28px;
  width: max-content;
  min-height: 780px;
  padding: 12px 48px;
}

.timeline-track::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 4px;
  transform: translateY(-50%);
  background: linear-gradient(90deg, var(--accent), var(--t1), var(--t2), var(--t3));
  border-radius: 99px;
  z-index: 1;
}

.timeline-track::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 16px;
  transform: translateY(-50%);
  background-image: repeating-linear-gradient(
    90deg,
    var(--line) 0,
    var(--line) 2px,
    transparent 2px,
    transparent 36px
  );
  opacity: 0.7;
  z-index: 0;
}

.tl-item {
  position: relative;
  width: 340px;
  flex: none;
  display: flex;
  flex-direction: column;
  background: var(--card);
  border: 1px solid var(--line);
  border-top: 4px solid var(--tone, var(--accent));
  border-radius: 16px;
  overflow: visible;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.09);
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
  z-index: 2;
  cursor: pointer;
}

.tl-item:nth-child(odd) {
  align-self: flex-start;
  margin-bottom: 430px;
}

.tl-item:nth-child(even) {
  align-self: flex-end;
  margin-top: 430px;
}

.tl-item:hover {
  transform: translateY(-4px);
  border-color: var(--tone, var(--accent));
  box-shadow: 0 16px 34px rgba(0, 0, 0, 0.14);
}

.tl-item:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.tl-open-hint {
  margin-top: 8px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--tone, var(--accent));
}

.tl-stem {
  position: absolute;
  left: 50%;
  width: 3px;
  height: 40px;
  background: var(--tone, var(--accent));
  transform: translateX(-50%);
  z-index: 2;
}

.tl-item:nth-child(odd) .tl-stem {
  top: 100%;
}

.tl-item:nth-child(even) .tl-stem {
  bottom: 100%;
}

.tl-node {
  position: absolute;
  left: 50%;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--card);
  border: 4px solid var(--tone, var(--accent));
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--tone, var(--accent)) 22%, transparent);
  transform: translateX(-50%);
  z-index: 4;
}

.tl-item:nth-child(odd) .tl-node {
  top: calc(100% + 31px);
}

.tl-item:nth-child(even) .tl-node {
  bottom: calc(100% + 31px);
}

.tl-media {
  position: relative;
  aspect-ratio: 16 / 9;
  background: var(--panel);
  overflow: hidden;
  border-radius: 12px 12px 0 0;
}

.tl-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.tl-year-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 4px 10px;
  border-radius: 7px;
  font-size: 0.78rem;
  font-weight: 800;
  background: var(--tone, var(--accent));
  color: #fffdf9;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

.tl-era-tag {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 3px 9px;
  border-radius: 6px;
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background: color-mix(in srgb, var(--card) 92%, transparent);
  color: var(--tone, var(--accent));
  border: 1px solid var(--line);
}

.tl-content {
  padding: 15px 18px 18px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.tl-content h3 {
  margin: 0 0 6px;
  font-size: 1.05rem;
  line-height: 1.25;
}

.tl-content p {
  margin: 0 0 12px;
  font-size: 0.85rem;
  color: var(--muted);
}

.tl-tech-box {
  margin-top: auto;
  padding: 9px 11px;
  border-radius: 9px;
  background: var(--panel);
  border: 1px dashed var(--line);
  font-size: 0.77rem;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.tl-tech-box strong {
  color: var(--ink);
}

.tl-tech-box span {
  color: var(--muted);
}

/* ================= BARRA LATERAL RETRÁTIL E ARRASTÁVEL DE ACESSIBILIDADE ================= */
:root[data-cb="protanopia"] [data-view] { filter: url(#cb-protanopia); }
:root[data-cb="deuteranopia"] [data-view] { filter: url(#cb-deuteranopia); }
:root[data-cb="tritanopia"] [data-view] { filter: url(#cb-tritanopia); }
:root[data-cb="achromatopsia"] [data-view] { filter: url(#cb-achromatopsia); }

mark.a11y-highlight {
  background: #ffdf38;
  color: #1a1815;
  padding: 1px 4px;
  border-radius: 4px;
  font-weight: 700;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.2);
}

.a11y-dock {
  position: fixed;
  right: 18px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 60;
  width: 268px;
  background: color-mix(in srgb, var(--card) 96%, transparent);
  backdrop-filter: blur(12px);
  border: 1.5px solid var(--accent);
  border-radius: 16px;
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.24);
  font-family: var(--sans);
  color: var(--ink);
  transition: width 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.2s ease;
  user-select: none;
}

.a11y-dock.is-dragging {
  transition: none;
  box-shadow: 0 24px 52px rgba(0, 0, 0, 0.34);
}

.a11y-dock.is-collapsed {
  width: auto;
  border-radius: 99px;
}

.a11y-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  background: color-mix(in srgb, var(--accent) 14%, var(--panel));
  border-radius: 14px 14px 0 0;
  border-bottom: 1px solid var(--line);
  cursor: grab;
}

.a11y-header:active {
  cursor: grabbing;
}

.a11y-dock.is-collapsed .a11y-header {
  border-radius: 99px;
  border-bottom: 0;
  padding: 9px 14px;
}

.a11y-toggle-btn {
  all: unset;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--ink);
}

.a11y-toggle-btn svg {
  color: var(--accent);
  flex: none;
}

.a11y-dock.is-collapsed .a11y-title-text {
  display: none;
}

.a11y-drag-grip {
  font-size: 0.9rem;
  color: var(--muted);
  letter-spacing: -1px;
  padding-left: 4px;
}

.a11y-panel {
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.a11y-panel[hidden] {
  display: none;
}

.a11y-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.a11y-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--muted);
}

.a11y-label strong, .a11y-label small {
  color: var(--accent);
  font-size: 0.78rem;
  font-weight: 700;
}

.a11y-btn-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}

.a11y-btn {
  all: unset;
  cursor: pointer;
  text-align: center;
  padding: 7px 6px;
  border-radius: 8px;
  background: var(--panel);
  border: 1px solid var(--line);
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--ink);
  transition: border-color 0.15s, background 0.15s;
}

.a11y-btn:hover {
  border-color: var(--accent);
  background: var(--bg);
}

.a11y-select, .a11y-input {
  width: 100%;
  font-family: var(--sans);
  font-size: 0.82rem;
  padding: 7px 10px;
  border-radius: 8px;
  border: 1px solid var(--line);
  background: var(--panel);
  color: var(--ink);
}

.a11y-search-box {
  display: flex;
  align-items: center;
  gap: 6px;
}

.a11y-clear-btn {
  all: unset;
  cursor: pointer;
  width: 28px;
  height: 28px;
  flex: none;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: var(--panel);
  border: 1px solid var(--line);
  font-size: 0.78rem;
  color: var(--muted);
}

.a11y-clear-btn:hover {
  border-color: var(--accent);
  color: var(--ink);
}

.a11y-reset-all {
  all: unset;
  cursor: pointer;
  text-align: center;
  padding: 8px;
  border-radius: 9px;
  background: color-mix(in srgb, var(--accent) 16%, transparent);
  color: var(--accent);
  font-size: 0.8rem;
  font-weight: 700;
  border: 1px solid color-mix(in srgb, var(--accent) 30%, transparent);
  transition: background 0.15s;
}

.a11y-reset-all:hover {
  background: color-mix(in srgb, var(--accent) 24%, transparent);
}

/* ================= RESPONSIVIDADE ================= */
@media (max-width: 860px) {
  .login-main {
    grid-template-columns: 1fr;
  }

  .nav-links {
    display: none;
  }

  .purpose-box {
    grid-template-columns: 1fr;
  }

  .coverflow-stage {
    height: 410px;
  }

  .cf-card.is-prev {
    transform: translate3d(-48%, 10px, -170px) scale(0.78) rotateY(16deg);
  }

  .cf-card.is-next {
    transform: translate3d(48%, 10px, -170px) scale(0.78) rotateY(-16deg);
  }

  .comp-selectors {
    grid-template-columns: 1fr;
  }

  .comp-cards {
    grid-template-columns: 1fr;
  }

  .timeline-track {
    min-height: 0;
    padding: 12px 16px;
    align-items: stretch;
  }

  .timeline-track::before, .timeline-track::after {
    display: none;
  }

  .tl-item:nth-child(odd), .tl-item:nth-child(even) {
    align-self: stretch;
    margin: 0;
  }

  .tl-stem, .tl-node {
    display: none;
  }

  .tl-item {
    width: 295px;
  }

  .app {
    grid-template-columns: 1fr;
  }

  .side {
    position: static;
    height: auto;
    border-right: 0;
    border-bottom: 1px solid var(--line);
  }

  .modal {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }

  .cf-card {
    transition: none;
  }
}