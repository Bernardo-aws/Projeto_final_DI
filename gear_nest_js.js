/* ================= GERADOR DA LOGO SVG COM IDs ÚNICOS ================= */
let logoUid = 0;
function createLogoSVG() {
  logoUid += 1;
  const gradId = `metal-grad-${logoUid}`;
  const gearId = `metal-gear-${logoUid}`;
  return `<svg viewBox="0 0 320 132" fill="none" stroke="var(--ink)" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Gear Nest">
    <defs>
      <linearGradient id="${gradId}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#e3e6ea"/>
        <stop offset="48%" stop-color="#aeb4bc"/>
        <stop offset="54%" stop-color="#7c828b"/>
        <stop offset="100%" stop-color="#cdd2d9"/>
      </linearGradient>
      <linearGradient id="${gearId}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#d5d9df"/>
        <stop offset="50%" stop-color="#9ca2ab"/>
        <stop offset="100%" stop-color="#767c85"/>
      </linearGradient>
    </defs>
    <path d="M78 26 C112 8, 138 36, 174 20 C202 8, 224 24, 256 19 C232 34, 212 31, 188 43 C158 58, 128 38, 82 56 Z" fill="var(--accent)" fill-opacity=".22" stroke="var(--accent)" stroke-width="1.8"/>
    <path d="M84 36 C122 20, 150 48, 192 28 C218 16, 238 28, 266 24 C238 40, 214 39, 186 52 C152 67, 122 46, 84 60 Z" fill="var(--t3)" fill-opacity=".26" stroke="var(--t3)" stroke-width="1.6"/>
    <g transform="translate(56,38)" stroke-width="2">
      <path d="M-6,-28 L6,-28 L8,-21 L15,-18 L21,-22 L28,-14 L23,-8 L25,-1 L32,2 L30,13 L23,14 L19,20 L23,27 L14,33 L8,28 L1,30 L-2,37 L-13,35 L-14,28 L-20,24 L-27,28 L-33,19 L-28,13 L-30,6 L-37,3 L-35,-8 L-28,-9 L-24,-15 L-28,-22 L-19,-28 L-13,-23 L-6,-25 Z" fill="url(#${gearId})"/>
      <circle cx="-2" cy="4" r="13" fill="var(--panel)"/>
      <circle cx="-2" cy="4" r="9" stroke-width="1.3" opacity=".6"/>
    </g>
    <g transform="translate(36,84)" stroke-width="2">
      <path d="M-4,-20 L4,-20 L6,-15 L11,-13 L15,-16 L20,-10 L16,-5 L18,0 L23,2 L21,10 L16,11 L13,15 L16,20 L10,24 L5,20 L0,22 L-2,27 L-10,25 L-11,20 L-15,17 L-20,20 L-24,14 L-20,9 L-22,4 L-27,2 L-25,-6 L-20,-7 L-17,-11 L-20,-16 L-14,-20 L-9,-16 L-4,-18 Z" fill="url(#${gearId})"/>
      <circle cx="-2" cy="3" r="9" fill="var(--panel)"/>
      <circle cx="-2" cy="3" r="6" stroke-width="1.2" opacity=".6"/>
    </g>
    <g stroke-linecap="round">
      <path d="M114 31 L93 29 C100 32, 106 33, 114 33 Z" fill="#ff5a1f" stroke="#ff5a1f" stroke-width="1"/>
      <path d="M136 42 L112 41 C120 44, 128 45, 136 44 Z" fill="#ff3b1f" stroke="#ff3b1f" stroke-width="1"/>
      <path d="M168 33 L147 31 C154 34, 161 35, 168 35 Z" fill="#ff5a1f" stroke="#ff5a1f" stroke-width="1"/>
      <path d="M206 31 L184 29 C191 32, 199 33, 206 33 Z" fill="#ff3b1f" stroke="#ff3b1f" stroke-width="1"/>
      <path d="M238 44 L214 43 C222 46, 230 47, 238 46 Z" fill="#ff5a1f" stroke="#ff5a1f" stroke-width="1"/>
      <path d="M266 35 L245 33 C252 36, 259 37, 266 37 Z" fill="#ff3b1f" stroke="#ff3b1f" stroke-width="1"/>
    </g>
    <text x="102" y="48" font-family="'Freezer', 'Chakra Petch', var(--sans)" font-size="25" font-weight="800" letter-spacing="1.5" fill="url(#${gradId})" stroke="#232220" stroke-width="3.2" paint-order="stroke">GEAR <tspan fill="url(#${gradId})">NEST</tspan></text>
    <path d="M36 86 H112 C142 86 142 98 106 102 L44 109 C16 112 22 124 62 123 L272 114" stroke-width="1.7"/>
    <path d="M36 91 H106 C128 91 128 96 100 99 L52 105 C34 107 38 116 68 115 L272 106" stroke-width="1.3" opacity=".75"/>
    <g transform="translate(36,108)" stroke-width="1.5">
      <path d="M2 9 C8 4 17 3 25 5 L34 8 C37 9 38 11 36 12 L4 12 C1 12 0 10 2 9 Z" fill="url(#${gearId})"/>
      <path d="M11 5 C15 3 21 3 25 6" stroke-width="1.2"/>
      <circle cx="10" cy="12" r="2.6" fill="var(--panel)"/>
      <circle cx="29" cy="12" r="2.6" fill="var(--panel)"/>
      <line x1="-5" y1="9" x2="1" y2="9" stroke="var(--accent)" stroke-width="1.2"/>
      <line x1="-3" y1="11.5" x2="2" y2="11.5" stroke="var(--accent)" stroke-width="1.1"/>
    </g>
  </svg>`;
}

document.querySelectorAll("[data-logo]").forEach(el => {
  el.innerHTML = createLogoSVG();
});

/* ================= SISTEMA DE AUTENTICAÇÃO RIGOROSO E PERSISTENTE ================= */
const AUTH_SESSION_KEY = "gearnest_active_session_v1";
const AUTH_USERS_KEY = "gearnest_registered_users_v1";

const viewLogin = document.getElementById("view-login");
const viewHome = document.getElementById("view-home");
const viewCartas = document.getElementById("view-cartas");
const viewComparador = document.getElementById("view-comparador");
const viewTimeline = document.getElementById("view-timeline");

let authMode = "login"; // "login" ou "register"

/**
 * Validação estrita de e-mail:
 * - Sem espaços em branco
 * - Usuário local válido (letras, números, ponto, underline, hífen, sem pontos consecutivos ou nas pontas)
 * - Exatamente um "@"
 * - Domínio com pelo menos um ponto (ex: gmail.com, empresa.com.br)
 * - Subdomínios válidos sem hífen nas pontas
 * - TLD final exclusivamente alfabético com 2 a 12 letras
 */
function isStrictValidEmail(rawEmail) {
  if (typeof rawEmail !== "string") return false;
  const email = rawEmail.trim();
  if (email.length < 6 || email.length > 254) return false;
  if (/\s/.test(email)) return false;

  const parts = email.split("@");
  if (parts.length !== 2) return false;

  const [local, domain] = parts;
  if (!local || !domain || local.length > 64) return false;
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) return false;
  if (!/^[a-zA-Z0-9._%+-]+$/.test(local)) return false;

  if (domain.startsWith(".") || domain.endsWith(".") || domain.includes("..")) return false;
  const domainLabels = domain.split(".");
  if (domainLabels.length < 2) return false;

  const tld = domainLabels[domainLabels.length - 1];
  if (!/^[a-zA-Z]{2,12}$/.test(tld)) return false;

  for (let i = 0; i < domainLabels.length - 1; i++) {
    const lbl = domainLabels[i];
    if (!lbl || lbl.length > 63) return false;
    if (!/^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/.test(lbl)) return false;
  }

  return true;
}

function isValidPassword(pwd) {
  return typeof pwd === "string" && pwd.length >= 6;
}

function getSavedUsers() {
  try {
    const raw = localStorage.getItem(AUTH_USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveUserRecord(email, name, password) {
  try {
    const users = getSavedUsers();
    users[email.toLowerCase()] = { email: email.toLowerCase(), name, password };
    localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
  } catch (err) {
    console.warn("Não foi possível salvar usuário:", err);
  }
}

function getCurrentSession() {
  try {
    const raw = localStorage.getItem(AUTH_SESSION_KEY) || sessionStorage.getItem(AUTH_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function persistSession(sessionObj, keepConnected) {
  const serialized = JSON.stringify(sessionObj);
  localStorage.removeItem(AUTH_SESSION_KEY);
  sessionStorage.removeItem(AUTH_SESSION_KEY);
  if (keepConnected) {
    localStorage.setItem(AUTH_SESSION_KEY, serialized);
  } else {
    sessionStorage.setItem(AUTH_SESSION_KEY, serialized);
  }
}

function updateUserBadges(session) {
  const displayName = (session && session.name) ? session.name : "Piloto";
  document.querySelectorAll("[data-user-badge]").forEach(el => {
    el.textContent = displayName;
  });
}

function logoutUser() {
  localStorage.removeItem(AUTH_SESSION_KEY);
  sessionStorage.removeItem(AUTH_SESSION_KEY);
  switchView("login");
}

/* ================= NAVEGAÇÃO ENTRE TELAS ================= */
function switchView(target) {
  const session = getCurrentSession();
  if (!session && target !== "login") {
    target = "login";
  }
  if (session) {
    updateUserBadges(session);
  }
  viewLogin.hidden = target !== "login";
  viewHome.hidden = target !== "home";
  viewCartas.hidden = target !== "cartas";
  viewComparador.hidden = target !== "comparador";
  viewTimeline.hidden = target !== "timeline";
  window.scrollTo({ top: 0, behavior: "instant" });
}

function goCartas(e) {
  if (e) e.preventDefault();
  switchView("cartas");
}

function goHome(e) {
  if (e) e.preventDefault();
  switchView("home");
}

function goComparador(e) {
  if (e) e.preventDefault();
  switchView("comparador");
}

function goTimeline(e) {
  if (e) e.preventDefault();
  switchView("timeline");
}

/* Eventos e Validação em Tempo Real do Formulário de Login */
(function initAuthUI() {
  const tabLogin = document.getElementById("tab-login");
  const tabRegister = document.getElementById("tab-register");
  const heading = document.getElementById("auth-heading");
  const subtitle = document.getElementById("auth-subtitle");
  const nameWrap = document.getElementById("field-name-wrap");
  const nameInput = document.getElementById("auth-name");
  const emailInput = document.getElementById("auth-email");
  const pwdInput = document.getElementById("auth-password");
  const keepInput = document.getElementById("auth-keep");
  const submitBtn = document.getElementById("auth-submit-btn");
  const errorBox = document.getElementById("auth-error-box");

  const hintName = document.getElementById("hint-name");
  const hintEmail = document.getElementById("hint-email");
  const hintPwd = document.getElementById("hint-password");
  const pwdCounter = document.getElementById("pwd-counter");
  const togglePwdBtn = document.getElementById("toggle-pwd-btn");

  function setMode(mode) {
    authMode = mode;
    errorBox.hidden = true;
    const isReg = mode === "register";
    tabLogin.classList.toggle("active", !isReg);
    tabLogin.setAttribute("aria-selected", String(!isReg));
    tabRegister.classList.toggle("active", isReg);
    tabRegister.setAttribute("aria-selected", String(isReg));
    nameWrap.hidden = !isReg;
    heading.textContent = isReg ? "Criar conta de Piloto" : "Bem-vindo de volta";
    subtitle.textContent = isReg
      ? "Cadastre seu nome, e-mail rigorosamente válido e senha com no mínimo 6 dígitos."
      : "Informe seu e-mail válido e senha (mínimo 6 dígitos) para entrar.";
    submitBtn.textContent = isReg ? "Criar Conta e Entrar →" : "Entrar no Gear Nest →";
    pwdInput.setAttribute("autocomplete", isReg ? "new-password" : "current-password");
  }

  tabLogin.onclick = () => setMode("login");
  tabRegister.onclick = () => setMode("register");

  togglePwdBtn.onclick = () => {
    const isPwd = pwdInput.type === "password";
    pwdInput.type = isPwd ? "text" : "password";
    togglePwdBtn.textContent = isPwd ? "Ocultar" : "Mostrar";
  };

  function validateEmailField() {
    const val = emailInput.value.trim();
    if (!val) {
      emailInput.classList.remove("is-valid", "is-invalid");
      hintEmail.className = "auth-hint";
      hintEmail.textContent = "Exige formato completo (ex: nome@dominio.com)";
      return false;
    }
    if (isStrictValidEmail(val)) {
      emailInput.classList.remove("is-invalid");
      emailInput.classList.add("is-valid");
      hintEmail.className = "auth-hint ok";
      hintEmail.textContent = "Formato de e-mail válido ✓";
      return true;
    } else {
      emailInput.classList.remove("is-valid");
      emailInput.classList.add("is-invalid");
      hintEmail.className = "auth-hint error";
      hintEmail.textContent = "E-mail inválido. Use um endereço real completo (ex: piloto@dominio.com).";
      return false;
    }
  }

  function validatePasswordField() {
    const val = pwdInput.value;
    pwdCounter.textContent = `${val.length} / 6 dígitos`;
    if (!val) {
      pwdInput.classList.remove("is-valid", "is-invalid");
      hintPwd.className = "auth-hint";
      hintPwd.textContent = "A senha deve conter pelo menos 6 dígitos.";
      return false;
    }
    if (isValidPassword(val)) {
      pwdInput.classList.remove("is-invalid");
      pwdInput.classList.add("is-valid");
      hintPwd.className = "auth-hint ok";
      hintPwd.textContent = "Tamanho de senha válido ✓";
      return true;
    } else {
      pwdInput.classList.remove("is-valid");
      pwdInput.classList.add("is-invalid");
      hintPwd.className = "auth-hint error";
      hintPwd.textContent = `Faltam ${6 - val.length} dígito(s) para o mínimo de 6 caracteres.`;
      return false;
    }
  }

  emailInput.addEventListener("input", validateEmailField);
  pwdInput.addEventListener("input", validatePasswordField);

  document.getElementById("auth-form").addEventListener("submit", (e) => {
    e.preventDefault();
    errorBox.hidden = true;

    const emailOk = validateEmailField();
    const pwdOk = validatePasswordField();
    const emailClean = emailInput.value.trim().toLowerCase();
    const pwdVal = pwdInput.value;
    const users = getSavedUsers();

    if (!emailOk || !pwdOk) {
      errorBox.textContent = "Corrija os campos destacados antes de continuar.";
      errorBox.hidden = false;
      return;
    }

    if (authMode === "register") {
      const pilotName = nameInput.value.trim();
      if (pilotName.length < 2) {
        nameInput.classList.add("is-invalid");
        hintName.className = "auth-hint error";
        hintName.textContent = "Informe um nome com pelo menos 2 letras.";
        errorBox.textContent = "Preencha seu nome de piloto para criar a conta.";
        errorBox.hidden = false;
        return;
      }
      nameInput.classList.remove("is-invalid");
      hintName.textContent = "";

      saveUserRecord(emailClean, pilotName, pwdVal);
      persistSession({ email: emailClean, name: pilotName, loggedAt: Date.now() }, keepInput.checked);
      switchView("home");
      return;
    }

    const existingUser = users[emailClean];
    if (existingUser && existingUser.password !== pwdVal) {
      pwdInput.classList.remove("is-valid");
      pwdInput.classList.add("is-invalid");
      errorBox.textContent = "Senha incorreta para este e-mail cadastrado.";
      errorBox.hidden = false;
      return;
    }

    const derivedName = existingUser
      ? existingUser.name
      : emailClean.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, l => l.toUpperCase());

    if (!existingUser) {
      saveUserRecord(emailClean, derivedName, pwdVal);
    }

    persistSession({ email: emailClean, name: derivedName, loggedAt: Date.now() }, keepInput.checked);
    switchView("home");
  });
})();

/* ================= CARROSSEL 3D COVERFLOW DE 12 CARROS (LISTA PERSONALIZADA) ================= */
const SHOWCASE_CARS = [
  {
    name: "Nissan GT-R R35",
    meta: "Japão • Esportivo",
    tier: "Raro ●●○○",
    tone: "var(--t1)",
    desc: "Cupê japonês de alta performance com motor V6 3.8 biturbo montado à mão, aerodinâmica funcional e tração integral ATTESA E-TS.",
    img: "https://images.unsplash.com/photo-1611859266238-4b98091d9d9b?auto=format&fit=crop&w=1000&q=80"
  },
  {
    name: "Porsche Carrera GT",
    meta: "Alemanha • Hipercarro",
    tier: "Lendário ●●●●",
    tone: "var(--t3)",
    desc: "Roadster analógico icônico com chassi monocoque em fibra de carbono e motor V10 5.7 aspirado derivado das pistas de Le Mans.",
    img: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1000&q=80"
  },
  {
    name: "Ferrari LaFerrari",
    meta: "Itália • Hipercarro",
    tier: "Lendário ●●●●",
    tone: "var(--t3)",
    desc: "Hipercarro híbrido de Maranello em vermelho Rosso Corsa combinando um V12 6.3 aspirado ao sistema HY-KERS de 963 cv.",
    img: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1000&q=80"
  },
  {
    name: "Lamborghini Aventador SVJ",
    meta: "Itália • Supercarro",
    tier: "Épico ●●●○",
    tone: "var(--t2)",
    desc: "Superesportivo italiano de linhas agressivas com aerodinâmica ativa ALA 2.0, asa traseira em carbono e V12 aspirado de 770 cv.",
    img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1000&q=80"
  },
  {
    name: "Aston Martin Valkyrie",
    meta: "Reino Unido • Hipercarro",
    tier: "Lendário ●●●●",
    tone: "var(--t3)",
    desc: "Hipercarro britânico com túnel Venturi extremo projetado com a Red Bull Racing e motor Cosworth V12 6.5 girando a 11.100 rpm.",
    img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80"
  },
  {
    name: "BMW M4 Competition",
    meta: "Alemanha • Esportivo",
    tier: "Raro ●●○○",
    tone: "var(--t1)",
    desc: "Cupê alemão de perfil musculoso com grade duplo rim vertical e motor seis-cilindros em linha 3.0 M TwinPower Turbo.",
    img: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1000&q=80"
  },
  {
    name: "Mercedes-AMG ONE",
    meta: "Alemanha • Hipercarro",
    tier: "Lendário ●●●●",
    tone: "var(--t3)",
    desc: "Hipercarro híbrido com tomada de ar no teto e trem de força derivado diretamente da Fórmula 1 com motor V6 1.6 turbo.",
    img: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1000&q=80"
  },
  {
    name: "Koenigsegg Jesko",
    meta: "Suécia • Megacarro",
    tier: "Lendário ●●●●",
    tone: "var(--t3)",
    desc: "Megacarro sueco de pista com aerodinâmica extrema, portas diedrais e motor V8 5.0 biturbo de até 1.600 cv.",
    img: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80"
  },
  {
    name: "Pagani Utopia",
    meta: "Itália • Hipercarro",
    tier: "Lendário ●●●●",
    tone: "var(--t3)",
    desc: "Escultura automotiva italiana em Carbo-Titânio com faróis duplos clássicos, motor V12 biturbo e foco na leveza pura.",
    img: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1000&q=80"
  },
  {
    name: "Bugatti Chiron",
    meta: "França • Hipercarro",
    tier: "Lendário ●●●●",
    tone: "var(--t3)",
    desc: "Hipercarro francês com a assinatura lateral em C e grade ferradura, movido pelo monumental motor W16 8.0 quadriturbo de 1.500 cv.",
    img: "https://images.unsplash.com/photo-1600712242805-5f78671b24da?auto=format&fit=crop&w=1000&q=80"
  },
  {
    name: "Chevrolet Corvette ZR1X",
    meta: "Estados Unidos • Supercarro",
    tier: "Épico ●●●○",
    tone: "var(--t2)",
    desc: "Superesportivo norte-americano de motor central-traseiro com entradas de ar laterais esculpidas e desempenho de pista.",
    img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80"
  },
  {
    name: "Toyota GR Supra MK5",
    meta: "Japão • Esportivo",
    tier: "Raro ●●○○",
    tone: "var(--t1)",
    desc: "Cupê esportivo japonês com teto de dupla bolha, capô longo, tração traseira e motor turbo seis-cilindros em linha.",
    img: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1000&q=80"
  }
];

const stage = document.getElementById("stage");
const dotsWrap = document.getElementById("cf-dots");
const totalCars = SHOWCASE_CARS.length;
let currentIdx = 0;
let autoTimer = null;

function buildCarFallbackSVG(name, pending = false) {
  const label = pending ? "AGUARDANDO FOTO DO MODELO" : "GEAR NEST • SHOWCASE";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#2b2a27"/>
        <stop offset="100%" stop-color="#3c3a35"/>
      </linearGradient>
    </defs>
    <rect width="800" height="420" fill="url(#bg)"/>
    <path d="M130 275 L175 235 L275 190 L465 186 L585 225 L675 245 L685 278 L120 278 Z" fill="none" stroke="#d9805c" stroke-width="5" stroke-linejoin="round" stroke-dasharray="${pending ? '10 6' : 'none'}"/>
    <circle cx="235" cy="280" r="34" fill="#2b2a27" stroke="#efebe3" stroke-width="6"/>
    <circle cx="570" cy="280" r="34" fill="#2b2a27" stroke="#efebe3" stroke-width="6"/>
    <text x="400" y="115" text-anchor="middle" fill="#efebe3" font-family="Arial, sans-serif" font-size="28" font-weight="bold">${name}</text>
    <text x="400" y="365" text-anchor="middle" fill="#a8a296" font-family="Arial, sans-serif" font-size="16">${label}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

stage.innerHTML = SHOWCASE_CARS.map((c, i) => `
  <article class="cf-card" data-idx="${i}" style="--tone:${c.tone}">
    <div class="slide-img">
      <span class="slide-index">${String(i + 1).padStart(2, "0")} / ${totalCars}</span>
      <span class="slide-tier">${c.tier}</span>
      <img src="${c.img || buildCarFallbackSVG(c.name, true)}" alt="${c.name}" loading="lazy" onerror="this.onerror=null;this.src=buildCarFallbackSVG('${c.name.replace(/'/g, "\\'")}', false);">
    </div>
    <div class="slide-body">
      <small>${c.meta}</small>
      <h3>${c.name}</h3>
      <p>${c.desc}</p>
    </div>
  </article>
`).join("");

dotsWrap.innerHTML = SHOWCASE_CARS.map((_, i) =>
  `<button type="button" class="cf-dot" data-dot="${i}" aria-label="Ir para carro ${i + 1}"></button>`
).join("");

const cfCards = Array.from(stage.querySelectorAll(".cf-card"));
const cfDots = Array.from(dotsWrap.querySelectorAll(".cf-dot"));

function mod(n, m) {
  return ((n % m) + m) % m;
}

function updateCoverflow() {
  const prevIdx = mod(currentIdx - 1, totalCars);
  const nextIdx = mod(currentIdx + 1, totalCars);

  cfCards.forEach((card, i) => {
    card.classList.remove("is-center", "is-prev", "is-next", "is-hidden-left", "is-hidden-right");
    if (i === currentIdx) {
      card.classList.add("is-center");
    } else if (i === prevIdx) {
      card.classList.add("is-prev");
    } else if (i === nextIdx) {
      card.classList.add("is-next");
    } else {
      const diff = mod(i - currentIdx, totalCars);
      if (diff > totalCars / 2) {
        card.classList.add("is-hidden-left");
      } else {
        card.classList.add("is-hidden-right");
      }
    }
  });

  cfDots.forEach((dot, i) => dot.classList.toggle("active", i === currentIdx));
}

function goToSlide(newIdx) {
  currentIdx = mod(newIdx, totalCars);
  updateCoverflow();
  resetAutoTimer();
}

function stepSlide(delta) {
  goToSlide(currentIdx + delta);
}

function resetAutoTimer() {
  clearInterval(autoTimer);
  autoTimer = setInterval(() => {
    currentIdx = mod(currentIdx + 1, totalCars);
    updateCoverflow();
  }, 2500);
}

cfCards.forEach((card, i) => {
  card.addEventListener("click", () => {
    if (i !== currentIdx) {
      goToSlide(i);
    }
  });
});

cfDots.forEach((dot, i) => {
  dot.addEventListener("click", () => goToSlide(i));
});

document.getElementById("prevBtn").onclick = () => stepSlide(-1);
document.getElementById("nextBtn").onclick = () => stepSlide(1);

let wheelCooldown = 0;
let wheelAccum = 0;

stage.addEventListener("wheel", (e) => {
  const centerCard = cfCards[currentIdx];
  if (!centerCard || !centerCard.contains(e.target)) return;

  e.preventDefault();

  const rawDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
  wheelAccum += rawDelta;

  const now = performance.now();
  const absDelta = Math.abs(rawDelta);
  const speedSteps = absDelta > 260 ? 3 : (absDelta > 130 ? 2 : 1);

  if (Math.abs(wheelAccum) >= 35 && now - wheelCooldown > 140) {
    const direction = wheelAccum > 0 ? 1 : -1;
    stepSlide(direction * speedSteps);
    wheelAccum = 0;
    wheelCooldown = now;
  }
}, { passive: false });

updateCoverflow();
resetAutoTimer();

/* ================= ANIMAÇÕES DE REVELAÇÃO ================= */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

/* ================= LÓGICA DA GARAGEM DE CARTAS (VISÃO 2) ================= */
const TIERS = ["Comum", "Raro", "Épico", "Lendário"];
const FUELS = {
  comb: {
    n: "Combustão",
    d: "Do popular ao hipercarro, do mais comum ao mais raro.",
    cls: [
      ["Popular", "Carros do dia a dia, produzidos em grande escala."],
      ["Esportivo", "Foco em desempenho e prazer ao dirigir."],
      ["Supercarro", "Alto desempenho, design exótico e tiragem limitada."],
      ["Hipercarro", "O topo da engenharia, com tiragem mínima e desempenho extremo."]
    ]
  },
  ele: {
    n: "Elétricos",
    d: "Do elétrico popular ao hiperelétrico, do mais comum ao mais raro.",
    cls: [
      ["Elétrico popular", "Acessível, pensado para o uso diário e urbano."],
      ["Elétrico esportivo", "Aceleração forte e foco em dirigir."],
      ["Superesportivo elétrico", "Desempenho de supercarro com tração elétrica."],
      ["Hiperelétrico", "O topo da categoria, com potência extrema e tiragem limitada."]
    ]
  }
};
const BLANK = {
  n: "Nome do carro",
  a: "Ano",
  p: "País",
  h: ["A história do carro será contada aqui.", "Origem, projeto, lançamento e o que o torna especial."],
  specs: [["Motor", "—"], ["Potência", "—"], ["Torque", "—"], ["Câmbio", "—"], ["Velocidade máxima", "—"], ["Unidades produzidas", "—"]],
  k: ["Primeira curiosidade", "Segunda curiosidade", "Terceira curiosidade"]
};

const GARAGE_STORAGE_KEY = "gearnest_garage_cards_v1";

function cloneBlankCard(f, t, id) {
  return {
    n: BLANK.n,
    a: BLANK.a,
    p: BLANK.p,
    h: [...BLANK.h],
    specs: BLANK.specs.map(([k, v]) => [k, v]),
    k: [...BLANK.k],
    f,
    t,
    id,
    img: "",
    edited: false
  };
}

const CARS = [];
for (const f of ["comb", "ele"]) {
  for (let t = 0; t < 4; t++) {
    for (let r = 0; r < 8; r++) {
      CARS.push(cloneBlankCard(f, t, CARS.length));
    }
  }
}

function saveGarageToStorage() {
  try {
    const editedMap = {};
    CARS.forEach(c => {
      if (c.edited || c.img) {
        editedMap[c.id] = {
          n: c.n,
          a: c.a,
          p: c.p,
          h: c.h,
          specs: c.specs,
          k: c.k,
          img: c.img,
          edited: true
        };
      }
    });
    localStorage.setItem(GARAGE_STORAGE_KEY, JSON.stringify(editedMap));
  } catch (err) {
    console.warn("Não foi possível salvar no armazenamento local:", err);
  }
}

function loadGarageFromStorage() {
  try {
    const raw = localStorage.getItem(GARAGE_STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== "object") return;
    Object.entries(saved).forEach(([idStr, data]) => {
      const id = +idStr;
      if (!CARS[id] || !data) return;
      CARS[id].n = data.n || BLANK.n;
      CARS[id].a = data.a || BLANK.a;
      CARS[id].p = data.p || BLANK.p;
      CARS[id].h = Array.isArray(data.h) && data.h.length ? data.h : [...BLANK.h];
      const savedSpecs = Array.isArray(data.specs) ? data.specs : (Array.isArray(data.f) ? data.f : null);
      CARS[id].specs = savedSpecs && savedSpecs.length ? savedSpecs : BLANK.specs.map(([k, v]) => [k, v]);
      CARS[id].k = Array.isArray(data.k) && data.k.length ? data.k : [...BLANK.k];
      CARS[id].img = data.img || "";
      CARS[id].edited = true;
    });
  } catch (err) {
    console.warn("Erro ao carregar cartas salvas:", err);
  }
}

function compressImageToDataURL(file, maxW = 900, quality = 0.82) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => resolve(reader.result);
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function resetSingleCard(id) {
  const prev = CARS[id];
  if (!prev) return;
  CARS[id] = cloneBlankCard(prev.f, prev.t, id);
  saveGarageToStorage();
  draw();
}

function resetCategory(fuelKey, tierIdx) {
  CARS.forEach((c, idx) => {
    if (c.f === fuelKey && c.t === tierIdx) {
      CARS[idx] = cloneBlankCard(c.f, c.t, idx);
    }
  });
  saveGarageToStorage();
  draw();
}

function resetAllCategories() {
  CARS.forEach((c, idx) => {
    CARS[idx] = cloneBlankCard(c.f, c.t, idx);
  });
  localStorage.removeItem(GARAGE_STORAGE_KEY);
  draw();
}

loadGarageFromStorage();

let sel = { f: "all", t: -1 }, term = "";
const open = { all: true, comb: true, ele: true };
const $ = s => document.querySelector(s);

function side() {
  const cnt = (f, t) => CARS.filter(c => (f === "all" || c.f === f) && (t < 0 || c.t === t)).length;
  const flt = (f, t, label, dot, cls = "") => `<button type="button" class="flt ${cls}" data-f="${f}" data-t="${t}" aria-pressed="${sel.f === f && sel.t === t}"><span class="dot" style="background:${dot}"></span>${label}<span class="count">${cnt(f, t)}</span></button>`;
  const chev = (k, label) => `<button type="button" class="chev" data-k="${k}" aria-expanded="${open[k]}" aria-label="Recolher ou expandir ${label}">▾</button>`;
  let h = `<div class="brand">Garagem<small>Coleção de cartas de carros</small></div>` +
    `<div class="row">${chev("all", "Cartas colecionáveis")}${flt("all", -1, "Cartas colecionáveis", "var(--muted)")}</div><div class="kids" ${open.all ? "" : "hidden"}>`;
  for (const [k, F] of Object.entries(FUELS)) {
    h += `<div class="row">${chev(k, F.n)}${flt(k, -1, F.n, "var(--ink)")}</div><div class="kids" ${open[k] ? "" : "hidden"}>` +
      F.cls.map(([c], i) => flt(k, i, c, `var(--t${i})`, "sub")).join("") + "</div>";
  }
  h += "</div>";
  $("#side").innerHTML = h;
  document.querySelectorAll("#side .flt").forEach(b => b.onclick = () => {
    const f = b.dataset.f, t = +b.dataset.t;
    if (t < 0) open[f] = !open[f];
    sel = { f, t };
    side(); draw();
    requestAnimationFrame(() => {
      const target = f === "all" ? $("#main") : (t >= 0 ? $(`#grp-${f}-${t}`) : $(`#sec-${f}`));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  document.querySelectorAll("#side .chev").forEach(b => b.onclick = () => { open[b.dataset.k] = !open[b.dataset.k]; side(); });
}

function artInner(c, inModal = false) {
  const uploadOverlay = c.img
    ? `<img src="${c.img}" alt="${c.n}">` + (inModal
        ? `<label class="change-photo-btn" data-up="${c.id}">Trocar foto<input type="file" accept="image/*" data-file="${c.id}"></label>`
        : (c.edited ? `<span class="card-edited-badge">Salvo</span>` : ""))
    : `<label class="up" data-up="${c.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>Upload imagem<input type="file" accept="image/*" data-file="${c.id}"></label>`;

  return `<span class="year">${c.a}</span><span class="rar">${TIERS[c.t]} <i>${"●".repeat(c.t + 1)}${"○".repeat(3 - c.t)}</i></span>
    ${uploadOverlay}
    <span class="fuel">${FUELS[c.f].n}</span>`;
}

function bindUploads(root = document) {
  root.querySelectorAll(".up, .change-photo-btn").forEach(el => el.onclick = e => e.stopPropagation());
  root.querySelectorAll("input[data-file]").forEach(inp => {
    inp.onclick = e => e.stopPropagation();
    inp.onchange = async e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const id = +inp.dataset.file;
      const compressedDataUrl = await compressImageToDataURL(file);
      CARS[id].img = compressedDataUrl;
      CARS[id].edited = true;
      saveGarageToStorage();
      draw();
      openCard(id, opener, true);
    };
  });
}

function cardHTML(c) {
  const [cls] = FUELS[c.f].cls[c.t];
  const motorVal = (c.specs[0] && c.specs[0][1]) ? c.specs[0][1] : "—";
  const potVal = (c.specs[1] && c.specs[1][1] && c.specs[1][1] !== "—") ? ` • ${c.specs[1][1]}` : "";
  return `<article class="card ${c.edited ? "is-edited" : ""}" tabindex="0" role="button" aria-label="Abrir carta: ${c.n}" style="--tone:var(--t${c.t})" data-i="${c.id}">
    <div class="art">${artInner(c, false)}</div>
    <div class="body"><span class="tag">${cls}</span><h3>${c.n}</h3><div class="meta">${c.p}, ${c.a}</div>
      <p class="hist">${c.h[0]}</p><div class="spec">Motor: ${motorVal}${potVal}</div></div></article>`;
}

function draw() {
  const t = term.trim().toLowerCase();
  let out = "";
  for (const [k, F] of Object.entries(FUELS)) {
    const list = CARS.filter(c => c.f === k && (!t || [c.n, c.p, c.a, F.n, F.cls[c.t][0], TIERS[c.t]].join(" ").toLowerCase().includes(t)));
    if (!list.length) continue;
    let body = "";
    F.cls.forEach(([c, d], i) => {
      const g = list.filter(x => x.t === i);
      if (!g.length) return;
      const hasCatEdits = CARS.some(x => x.f === k && x.t === i && (x.edited || x.img));
      body += `<div class="grp" id="grp-${k}-${i}" style="--tone:var(--t${i})">
        <div class="ch">
          <div class="ch-top-row">
            <div class="ch-title-group">
              <b>${c}</b><span>${TIERS[i]} <i>${"●".repeat(i + 1)}${"○".repeat(3 - i)}</i></span>
            </div>
            <button type="button" class="btn-reset-mini" data-reset-cat="${k}:${i}" title="Resetar todas as cartas desta categoria">
              ${hasCatEdits ? "Resetar categoria" : "Categoria padrão"}
            </button>
          </div>
          <small>${d}</small>
        </div>
        <div class="grid">${g.map(cardHTML).join("")}</div>
      </div>`;
    });
    out += `<section class="sec" id="sec-${k}"><h2 class="st">${F.n}</h2><p class="sd">${F.d}</p>${body}</section>`;
  }
  $("#main").innerHTML = out || '<div class="empty">Nenhuma carta encontrada. Tente outro termo ou classe.</div>';
  bindUploads($("#main"));

  document.querySelectorAll("[data-reset-cat]").forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      if (btn.dataset.armed !== "1") {
        btn.dataset.armed = "1";
        btn.classList.add("is-armed");
        btn.textContent = "Confirmar reset da categoria?";
        setTimeout(() => {
          if (btn && btn.dataset.armed === "1") {
            btn.dataset.armed = "0";
            btn.classList.remove("is-armed");
            btn.textContent = "Resetar categoria";
          }
        }, 3500);
        return;
      }
      const [fuelKey, tierStr] = btn.dataset.resetCat.split(":");
      resetCategory(fuelKey, +tierStr);
    };
  });

  document.querySelectorAll(".card").forEach(el => {
    el.onclick = () => openCard(+el.dataset.i, el, false);
    el.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCard(+el.dataset.i, el, false); } };
  });
}

function escapeAttr(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

let opener = null;
function openCard(i, from, startEditing = false) {
  const c = CARS[i];
  const [cls, desc] = FUELS[c.f].cls[c.t];
  opener = from;

  const viewHTML = `
    <div class="m-art" style="--tone:var(--t${c.t})">${artInner(c, true)}</div>
    <div class="m-info ${c.edited ? "is-edited" : ""}" style="--tone:var(--t${c.t})">
      <span class="tag">${cls}</span>
      <h2 id="mt">${c.n}</h2><div class="meta">${c.p}, ${c.a}</div>
      <div class="modal-actions-bar">
        <button type="button" class="btn-primary" id="btn-edit-card">✎ Editar informações</button>
        <button type="button" class="btn-reset-mini" id="btn-reset-card">Resetar esta carta</button>
      </div>
      <h4>Sobre a classe</h4><p>${desc}</p>
      <h4>História</h4>${c.h.map(x => `<p>${x}</p>`).join("")}
      <h4>Ficha técnica</h4><dl class="fs">${c.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
      <h4>Curiosidades</h4><ul>${c.k.map(x => `<li>${x}</li>`).join("")}</ul>
    </div>`;

  const editHTML = `
    <div class="m-art" style="--tone:var(--t${c.t})">${artInner(c, true)}</div>
    <div class="m-info is-edited" style="--tone:var(--t${c.t})">
      <span class="tag">Editando • ${cls}</span>
      <h2 id="mt">Personalizar Carta</h2>
      <form class="edit-form" id="card-edit-form">
        <div class="edit-row-3">
          <div class="edit-field">
            <label for="ed-name">Nome do carro</label>
            <input class="edit-input" id="ed-name" type="text" value="${escapeAttr(c.n === BLANK.n ? "" : c.n)}" placeholder="Ex: Nissan GT-R R35">
          </div>
          <div class="edit-field">
            <label for="ed-country">País</label>
            <input class="edit-input" id="ed-country" type="text" value="${escapeAttr(c.p === BLANK.p ? "" : c.p)}" placeholder="Ex: Japão">
          </div>
          <div class="edit-field">
            <label for="ed-year">Ano</label>
            <input class="edit-input" id="ed-year" type="text" value="${escapeAttr(c.a === BLANK.a ? "" : c.a)}" placeholder="Ex: 2024">
          </div>
        </div>

        <div class="edit-field">
          <label for="ed-h0">História (Parágrafo 1)</label>
          <textarea class="edit-textarea" id="ed-h0" placeholder="Conte a história principal do carro...">${escapeAttr(c.h[0] === BLANK.h[0] ? "" : c.h[0])}</textarea>
        </div>

        <div class="edit-field">
          <label for="ed-h1">História (Parágrafo 2)</label>
          <textarea class="edit-textarea" id="ed-h1" placeholder="Origem, projeto, lançamento e o que o torna especial...">${escapeAttr(c.h[1] === BLANK.h[1] ? "" : c.h[1])}</textarea>
        </div>

        <div class="edit-specs-grid">
          ${c.specs.map(([label, val], idx) => `
            <div class="edit-field">
              <label for="ed-spec-${idx}">${label}</label>
              <input class="edit-input" id="ed-spec-${idx}" type="text" value="${escapeAttr(val === "—" ? "" : val)}" placeholder="Informe ${label.toLowerCase()}">
            </div>
          `).join("")}
        </div>

        <div class="edit-field">
          <label>Curiosidades</label>
          ${c.k.map((cur, idx) => `
            <input class="edit-input" id="ed-cur-${idx}" type="text" value="${escapeAttr(cur === BLANK.k[idx] ? "" : cur)}" placeholder="Curiosidade ${idx + 1}">
          `).join("")}
        </div>

        <div class="modal-actions-bar">
          <button type="submit" class="btn-primary">Salvar alterações</button>
          <button type="button" class="btn-secondary" id="btn-cancel-edit">Cancelar</button>
          <button type="button" class="btn-reset-mini" id="btn-reset-card">Resetar esta carta</button>
        </div>
      </form>
    </div>`;

  $("#mc").innerHTML = startEditing ? editHTML : viewHTML;
  bindUploads($("#mc"));

  const resetCardBtn = document.getElementById("btn-reset-card");
  if (resetCardBtn) {
    resetCardBtn.onclick = () => {
      if (resetCardBtn.dataset.armed !== "1") {
        resetCardBtn.dataset.armed = "1";
        resetCardBtn.classList.add("is-armed");
        resetCardBtn.textContent = "Confirmar reset da carta?";
        return;
      }
      resetSingleCard(i);
      openCard(i, opener, false);
    };
  }

  if (!startEditing) {
    const editBtn = document.getElementById("btn-edit-card");
    if (editBtn) editBtn.onclick = () => openCard(i, opener, true);
  } else {
    const cancelBtn = document.getElementById("btn-cancel-edit");
    if (cancelBtn) cancelBtn.onclick = () => openCard(i, opener, false);

    const form = document.getElementById("card-edit-form");
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        const nameVal = document.getElementById("ed-name").value.trim();
        const countryVal = document.getElementById("ed-country").value.trim();
        const yearVal = document.getElementById("ed-year").value.trim();
        const h0Val = document.getElementById("ed-h0").value.trim();
        const h1Val = document.getElementById("ed-h1").value.trim();

        CARS[i].n = nameVal || BLANK.n;
        CARS[i].p = countryVal || BLANK.p;
        CARS[i].a = yearVal || BLANK.a;
        CARS[i].h = [h0Val || BLANK.h[0], h1Val || BLANK.h[1]];
        CARS[i].specs = c.specs.map(([label], idx) => {
          const v = document.getElementById(`ed-spec-${idx}`).value.trim();
          return [label, v || "—"];
        });
        CARS[i].k = c.k.map((_, idx) => {
          const v = document.getElementById(`ed-cur-${idx}`).value.trim();
          return v || BLANK.k[idx];
        });
        CARS[i].edited = true;

        saveGarageToStorage();
        draw();
        openCard(i, opener, false);
      };
    }
  }

  $("#ov").hidden = false;
  document.body.classList.add("lock");
  if (startEditing) {
    const firstInp = document.getElementById("ed-name");
    if (firstInp) firstInp.focus();
  } else {
    $("#close").focus();
  }
}

function closeCard() { $("#ov").hidden = true; document.body.classList.remove("lock"); if (opener) opener.focus(); }
$("#close").onclick = closeCard;
$("#ov").onclick = e => { if (e.target.id === "ov") closeCard(); };
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("#ov").hidden) closeCard(); });
$("#q").oninput = e => { term = e.target.value; draw(); };

const resetAllBtn = document.getElementById("reset-all-cards-btn");
if (resetAllBtn) {
  resetAllBtn.onclick = () => {
    if (resetAllBtn.dataset.armed !== "1") {
      resetAllBtn.dataset.armed = "1";
      resetAllBtn.style.background = "var(--accent)";
      resetAllBtn.style.color = "#fffdf9";
      resetAllBtn.style.borderColor = "var(--accent)";
      resetAllBtn.textContent = "Confirmar Reset Total?";
      setTimeout(() => {
        if (resetAllBtn.dataset.armed === "1") {
          resetAllBtn.dataset.armed = "0";
          resetAllBtn.style.background = "";
          resetAllBtn.style.color = "";
          resetAllBtn.style.borderColor = "";
          resetAllBtn.textContent = "Resetar Todas Categorias";
        }
      }, 3500);
      return;
    }
    resetAllBtn.dataset.armed = "0";
    resetAllBtn.style.background = "";
    resetAllBtn.style.color = "";
    resetAllBtn.style.borderColor = "";
    resetAllBtn.textContent = "Resetar Todas Categorias";
    resetAllCategories();
  };
}

document.querySelectorAll(".theme-toggle").forEach(btn => {
  btn.onclick = () => {
    const r = document.documentElement;
    const dark = r.dataset.theme ? r.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    r.dataset.theme = dark ? "light" : "dark";
  };
});

side(); draw();

/* ================= BASE DE DADOS E IDENTIFICADOR DO COMPARADOR DE PERFORMANCE ================= */
const PERF_DB = [
  {
    name: "Nissan GT-R R35",
    aliases: ["gtr", "gt-r", "r35", "godzilla", "nissan gtr", "nissan r35"],
    meta: "Japão • Esportivo • 2024",
    tier: "Raro ●●○○",
    tone: "var(--t1)",
    engine: "3.8L V6 Biturbo",
    drivetrain: "Integral (AWD)",
    hp: 570,
    torque: 637,
    zeroTo100: 2.8,
    topSpeed: 315,
    weight: 1752,
    img: "https://images.unsplash.com/photo-1611859266238-4b98091d9d9b?auto=format&fit=crop&w=1000&q=80",
    desc: "Cupê japonês de alta performance com motor V6 3.8 biturbo montado à mão e tração integral ATTESA E-TS."
  },
  {
    name: "Porsche Carrera GT",
    aliases: ["carrera gt", "porsche carrera", "cgt", "porsche v10"],
    meta: "Alemanha • Hipercarro • 2004",
    tier: "Lendário ●●●●",
    tone: "var(--t3)",
    engine: "5.7L V10 Aspirado",
    drivetrain: "Traseira (RWD)",
    hp: 612,
    torque: 590,
    zeroTo100: 3.5,
    topSpeed: 330,
    weight: 1380,
    img: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1000&q=80",
    desc: "Roadster analógico icônico com chassi monocoque em fibra de carbono e motor V10 5.7 derivado das pistas."
  },
  {
    name: "Ferrari LaFerrari",
    aliases: ["laferrari", "la ferrari", "ferrari", "f150"],
    meta: "Itália • Hipercarro • 2013",
    tier: "Lendário ●●●●",
    tone: "var(--t3)",
    engine: "6.3L V12 + HY-KERS",
    drivetrain: "Traseira (RWD)",
    hp: 963,
    torque: 900,
    zeroTo100: 2.6,
    topSpeed: 352,
    weight: 1345,
    img: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1000&q=80",
    desc: "Hipercarro híbrido de Maranello combinando um V12 6.3 aspirado ao sistema elétrico HY-KERS."
  },
  {
    name: "Lamborghini Aventador SVJ",
    aliases: ["aventador", "svj", "aventador svj", "lamborghini", "lambo"],
    meta: "Itália • Supercarro • 2019",
    tier: "Épico ●●●○",
    tone: "var(--t2)",
    engine: "6.5L V12 Aspirado",
    drivetrain: "Integral (AWD)",
    hp: 770,
    torque: 720,
    zeroTo100: 2.8,
    topSpeed: 350,
    weight: 1525,
    img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1000&q=80",
    desc: "Superesportivo italiano com aerodinâmica ativa ALA 2.0 e motor V12 naturalmente aspirado."
  },
  {
    name: "Aston Martin Valkyrie",
    aliases: ["valkyrie", "aston martin", "aston valkyrie", "red bull"],
    meta: "Reino Unido • Hipercarro • 2022",
    tier: "Lendário ●●●●",
    tone: "var(--t3)",
    engine: "6.5L Cosworth V12 Híbrido",
    drivetrain: "Traseira (RWD)",
    hp: 1155,
    torque: 924,
    zeroTo100: 2.5,
    topSpeed: 355,
    weight: 1130,
    img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80",
    desc: "Hipercarro britânico com túnel Venturi extremo e motor Cosworth V12 girando a 11.100 rpm."
  },
  {
    name: "BMW M4 Competition",
    aliases: ["m4", "m4 competition", "bmw m4", "g82", "bmw"],
    meta: "Alemanha • Esportivo • 2024",
    tier: "Raro ●●○○",
    tone: "var(--t1)",
    engine: "3.0L 6-Cil. Biturbo",
    drivetrain: "Integral (M xDrive)",
    hp: 530,
    torque: 650,
    zeroTo100: 3.5,
    topSpeed: 290,
    weight: 1775,
    img: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1000&q=80",
    desc: "Cupê alemão de perfil musculoso com motor seis-cilindros em linha 3.0 M TwinPower Turbo."
  },
  {
    name: "Mercedes-AMG ONE",
    aliases: ["amg one", "mercedes one", "mercedes amg one", "project one", "mercedes"],
    meta: "Alemanha • Hipercarro • 2023",
    tier: "Lendário ●●●●",
    tone: "var(--t3)",
    engine: "1.6L V6 Turbo F1 + 4 Motores Elétricos",
    drivetrain: "Integral (4MATIC+)",
    hp: 1063,
    torque: 950,
    zeroTo100: 2.9,
    topSpeed: 352,
    weight: 1695,
    img: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1000&q=80",
    desc: "Hipercarro híbrido com trem de força derivado diretamente da Fórmula 1."
  },
  {
    name: "Koenigsegg Jesko",
    aliases: ["jesko", "koenigsegg", "koenigsegg jesko", "jesko attack", "jesko absolut"],
    meta: "Suécia • Megacarro • 2023",
    tier: "Lendário ●●●●",
    tone: "var(--t3)",
    engine: "5.0L V8 Biturbo (E85)",
    drivetrain: "Traseira (RWD)",
    hp: 1600,
    torque: 1500,
    zeroTo100: 2.5,
    topSpeed: 480,
    weight: 1420,
    img: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80",
    desc: "Megacarro sueco com câmbio Light Speed de 9 marchas e motor V8 biturbo de até 1.600 cv."
  },
  {
    name: "Pagani Utopia",
    aliases: ["utopia", "pagani", "pagani utopia"],
    meta: "Itália • Hipercarro • 2023",
    tier: "Lendário ●●●●",
    tone: "var(--t3)",
    engine: "6.0L AMG V12 Biturbo",
    drivetrain: "Traseira (RWD)",
    hp: 864,
    torque: 1100,
    zeroTo100: 2.8,
    topSpeed: 355,
    weight: 1280,
    img: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1000&q=80",
    desc: "Escultura automotiva italiana em Carbo-Titânio com motor V12 biturbo e foco na leveza extrema."
  },
  {
    name: "Bugatti Chiron",
    aliases: ["chiron", "bugatti", "bugatti chiron", "chgiron", "w16"],
    meta: "França • Hipercarro • 2018",
    tier: "Lendário ●●●●",
    tone: "var(--t3)",
    engine: "8.0L W16 Quadriturbo",
    drivetrain: "Integral (AWD)",
    hp: 1500,
    torque: 1600,
    zeroTo100: 2.4,
    topSpeed: 420,
    weight: 1995,
    img: "https://images.unsplash.com/photo-1600712242805-5f78671b24da?auto=format&fit=crop&w=1000&q=80",
    desc: "Hipercarro francês movido pelo monumental motor W16 8.0 quadriturbo de 1.500 cv."
  },
  {
    name: "Chevrolet Corvette ZR1X",
    aliases: ["corvette", "zr1", "zr1x", "corvette zr1", "corvette zr1x", "chevrolet corvette"],
    meta: "Estados Unidos • Supercarro • 2025",
    tier: "Épico ●●●○",
    tone: "var(--t2)",
    engine: "5.5L V8 Biturbo + E-AWD",
    drivetrain: "Integral (eAWD)",
    hp: 1250,
    torque: 1310,
    zeroTo100: 2.3,
    topSpeed: 375,
    weight: 1690,
    img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80",
    desc: "Superesportivo norte-americano de motor central-traseiro com desempenho extremo de pista."
  },
  {
    name: "Toyota GR Supra MK5",
    aliases: ["supra", "mk5", "supra mk5", "gr supra", "toyota supra", "a90"],
    meta: "Japão • Esportivo • 2023",
    tier: "Raro ●●○○",
    tone: "var(--t1)",
    engine: "3.0L 6-Cil. Turbo (B58)",
    drivetrain: "Traseira (RWD)",
    hp: 387,
    torque: 500,
    zeroTo100: 4.1,
    topSpeed: 250,
    weight: 1520,
    img: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1000&q=80",
    desc: "Cupê esportivo japonês com tração traseira, chassi equilibrado e motor turbo seis-cilindros em linha."
  }
];

function normalizeText(str) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function identifyCarByName(query) {
  const q = normalizeText(query);
  if (!q) return null;

  let bestCar = null;
  let bestScore = 0;

  for (const car of PERF_DB) {
    const nameNorm = normalizeText(car.name);
    const aliasList = car.aliases.map(normalizeText);
    let score = 0;

    if (nameNorm === q || aliasList.includes(q)) {
      score = 100;
    } else if (nameNorm.startsWith(q) || aliasList.some(a => a.startsWith(q))) {
      score = 80;
    } else if (nameNorm.includes(q) || aliasList.some(a => a.includes(q))) {
      score = 65;
    } else {
      const tokens = q.split(" ").filter(Boolean);
      const matchedTokens = tokens.filter(tok => nameNorm.includes(tok) || aliasList.some(a => a.includes(tok)));
      if (matchedTokens.length > 0) {
        score = (matchedTokens.length / tokens.length) * 55;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestCar = car;
    }
  }

  return bestScore >= 25 ? bestCar : null;
}

function findSuggestions(query) {
  const q = normalizeText(query);
  if (!q) return PERF_DB.slice(0, 6);
  return PERF_DB.filter(car => {
    const pool = [car.name, ...car.aliases, car.meta].map(normalizeText).join(" ");
    return q.split(" ").every(tok => pool.includes(tok));
  }).slice(0, 6);
}

let selectedCarA = PERF_DB[0];
let selectedCarB = PERF_DB[2];

function renderComparison() {
  const cardsEl = document.getElementById("comp-cards");
  const metricsEl = document.getElementById("comp-metrics");
  const a = selectedCarA;
  const b = selectedCarB;

  cardsEl.innerHTML = [a, b].map((car, idx) => `
    <article class="comp-car-card" style="--tone:${idx === 0 ? 'var(--accent)' : 'var(--t1)'}">
      <div class="comp-car-media">
        <span class="comp-car-badge">${idx === 0 ? 'CARRO A' : 'CARRO B'} • ${car.tier}</span>
        <img src="${car.img}" alt="${car.name}" onerror="this.onerror=null;this.src=buildCarFallbackSVG('${car.name.replace(/'/g, "\\'")}', false);">
      </div>
      <div class="comp-car-body">
        <small>${car.meta}</small>
        <h2>${car.name}</h2>
        <p>${car.desc}</p>
        <div class="comp-quick-specs">
          <span class="comp-pill"><b>Motor:</b> ${car.engine}</span>
          <span class="comp-pill"><b>Tração:</b> ${car.drivetrain}</span>
        </div>
      </div>
    </article>
  `).join("");

  const metrics = [
    { label: "Potência Máxima", valA: a.hp, valB: b.hp, unit: "cv", higherIsBetter: true },
    { label: "Torque Máximo", valA: a.torque, valB: b.torque, unit: "Nm", higherIsBetter: true },
    { label: "Aceleração 0–100 km/h", valA: a.zeroTo100, valB: b.zeroTo100, unit: "s", higherIsBetter: false },
    { label: "Velocidade Máxima", valA: a.topSpeed, valB: b.topSpeed, unit: "km/h", higherIsBetter: true },
    { label: "Peso em Ordem de Marcha", valA: a.weight, valB: b.weight, unit: "kg", higherIsBetter: false },
    {
      label: "Relação Peso / Potência",
      valA: +(a.weight / a.hp).toFixed(2),
      valB: +(b.weight / b.hp).toFixed(2),
      unit: "kg/cv",
      higherIsBetter: false
    }
  ];

  metricsEl.innerHTML = `<h3>Comparativo Técnico Direto</h3>` + metrics.map(m => {
    const aWins = m.higherIsBetter ? m.valA > m.valB : m.valA < m.valB;
    const bWins = m.higherIsBetter ? m.valB > m.valA : m.valB < m.valA;

    let pctA = 50, pctB = 50;
    if (m.higherIsBetter) {
      const max = Math.max(m.valA, m.valB) || 1;
      pctA = Math.max(12, Math.round((m.valA / max) * 100));
      pctB = Math.max(12, Math.round((m.valB / max) * 100));
    } else {
      const min = Math.min(m.valA, m.valB) || 1;
      pctA = Math.max(12, Math.round((min / m.valA) * 100));
      pctB = Math.max(12, Math.round((min / m.valB) * 100));
    }

    return `
      <div class="metric-row">
        <div class="metric-head">
          <div class="metric-val-a">
            ${m.valA} ${m.unit}
            ${aWins ? '<span class="win-tag">Melhor</span>' : ''}
          </div>
          <div class="metric-title">${m.label}</div>
          <div class="metric-val-b">
            ${bWins ? '<span class="win-tag">Melhor</span>' : ''}
            ${m.valB} ${m.unit}
          </div>
        </div>
        <div class="metric-bars">
          <div class="bar-track left"><div class="bar-fill a" style="width:${pctA}%"></div></div>
          <div class="bar-track"><div class="bar-fill b" style="width:${pctB}%"></div></div>
        </div>
      </div>
    `;
  }).join("");
}

function setupCarPicker(sideKey) {
  const input = document.getElementById(`input-car-${sideKey}`);
  const sugBox = document.getElementById(`sug-${sideKey}`);
  const statusEl = document.getElementById(`status-${sideKey}`);

  input.value = sideKey === "a" ? selectedCarA.name : selectedCarB.name;

  function updateSuggestions() {
    const list = findSuggestions(input.value);
    if (!list.length) {
      sugBox.hidden = true;
      return;
    }
    sugBox.innerHTML = list.map(car => `
      <button type="button" class="sug-item" data-name="${car.name}">
        <strong>${car.name}</strong>
        <small>${car.hp} cv • ${car.zeroTo100}s</small>
      </button>
    `).join("");
    sugBox.hidden = false;

    sugBox.querySelectorAll(".sug-item").forEach(btn => {
      btn.onmousedown = (e) => {
        e.preventDefault();
        const chosen = PERF_DB.find(c => c.name === btn.dataset.name);
        if (chosen) {
          input.value = chosen.name;
          if (sideKey === "a") selectedCarA = chosen;
          else selectedCarB = chosen;
          statusEl.textContent = "Identificado";
          statusEl.classList.remove("warn");
          sugBox.hidden = true;
          renderComparison();
        }
      };
    });
  }

  input.addEventListener("input", () => {
    updateSuggestions();
    const matched = identifyCarByName(input.value);
    if (matched) {
      if (sideKey === "a") selectedCarA = matched;
      else selectedCarB = matched;
      statusEl.textContent = `Reconhecido: ${matched.name}`;
      statusEl.classList.remove("warn");
      renderComparison();
    } else {
      statusEl.textContent = "Buscando modelo...";
      statusEl.classList.add("warn");
    }
  });

  input.addEventListener("focus", updateSuggestions);
  input.addEventListener("blur", () => {
    setTimeout(() => { sugBox.hidden = true; }, 150);
  });
}

setupCarPicker("a");
setupCarPicker("b");
renderComparison();

/* ================= LINHA DO TEMPO AUTOMOTIVA: REVOLUÇÕES DE MOTORIZAÇÃO ================= */
const POWERTRAIN_MILESTONES = [
  {
    year: "1886",
    era: "combustao",
    eraLabel: "Motor & Transmissão",
    tone: "var(--t0)",
    title: "Monocilíndrico 4 Tempos & Correia Plana",
    img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80",
    desc: "Motor monocilíndrico horizontal com volante de inércia exposto, carburador de superfície e transmissão primária por correia de couro e engrenagens abertas.",
    tech: "Monocilíndrico 954 cm³ • 0,75 cv • Correia + Diferencial aberto",
    impact: "Estabeleceu o ciclo Otto de 4 tempos e o conjunto motor-transmissão automotivo.",
    deepDive: [
      "Projetado por Karl Benz no Patent-Motorwagen, o motor utilizava um único cilindro horizontal de 954 cm³ refrigerado por evaporação de água, com um grande volante de inércia posicionado horizontalmente para estabilizar a rotação em torno de 400 rpm.",
      "A transmissão dispensava caixa de marchas convencional: utilizava uma correia de couro que deslizava entre uma polia fixa e uma polia livre para atuar como embreagem, transferindo torque ao eixo traseiro por correntes e diferencial."
    ],
    specs: [
      ["Cilindrada", "954 cm³ (1 cilindro)"],
      ["Potência / Rotação", "0,75 cv a 400 rpm"],
      ["Alimentação", "Carburador de evaporação"],
      ["Transmissão", "Correia plana + correntes"],
      ["Refrigeração", "Evaporação aberta de água"],
      ["Marco Histórico", "Benz Patent-Motorwagen (1886)"]
    ],
    highlights: [
      "O volante de inércia horizontal também servia para dar partida manual no motor.",
      "Não havia tanque de combustível: o carburador armazenava cerca de 1,5 litro de ligroína.",
      "Já contava com diferencial mecânico integrado ao eixo traseiro."
    ]
  },
  {
    year: "1908",
    era: "combustao",
    eraLabel: "Bloco & Câmbio Planetário",
    tone: "var(--t0)",
    title: "Bloco Único & Transmissão Planetária de 2 Marchas",
    img: "https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=900&q=80",
    desc: "O conjunto motopropulsor do Modelo T uniu 4 cilindros em um único bloco fundido com cabeçote removível e câmbio epicíclico (planetário) acionado por pedais.",
    tech: "2.9L 4-Cil. em linha • Câmbio planetário em banho de óleo",
    impact: "Precursor direto do conceito de engrenagens planetárias usado nos câmbios automáticos.",
    deepDive: [
      "Até então, motores multicilíndricos eram fundidos em pares separados. A fundição em monobloco de ferro com cabeçote destacável facilitou usinagem, vedação e manutenção em escala industrial.",
      "Sua transmissão epicíclica (planetária) de 2 marchas à frente e ré mantinha as engrenagens sempre engrenadas, sendo selecionadas por cintas de fricção acionadas pelos pedais do assoalho."
    ],
    specs: [
      ["Arquitetura", "4 cilindros em linha (monobloco)"],
      ["Cilindrada / Potência", "2.896 cm³ • 20 cv a 1.600 rpm"],
      ["Transmissão", "Epicíclica planetária (2M + Ré)"],
      ["Lubrificação", "Banho de óleo compartilhado"],
      ["Ignição", "Magneto integrado ao volante"],
      ["Marco Histórico", "Ford Model T (1908–1927)"]
    ],
    highlights: [
      "O mesmo óleo lubrificava simultaneamente o motor, a embreagem multidisco e o câmbio planetário.",
      "Podia operar com gasolina, querosene ou etanol ajustando a mistura no painel.",
      "A arquitetura epicíclica é a base mecânica dos câmbios automáticos modernos."
    ]
  },
  {
    year: "1932",
    era: "combustao",
    eraLabel: "Arquitetura V8",
    tone: "var(--t1)",
    title: "V8 Flathead Fundido & Câmbio Sincronizado",
    img: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80",
    desc: "A fundição em peça única de um bloco V8 a 90° com válvulas laterais (L-Head) e caixa manual de 3 marchas sincronizadas democratizou o alto torque em baixas rotações.",
    tech: "3.6L V8 Flathead • 65 cv • Caixa manual sincronizada",
    impact: "Popularizou a geometria V8 compacta e robusta na indústria automotiva.",
    deepDive: [
      "Antes de 1932, motores V8 eram exclusivos de marcas de luxo como Cadillac e Lincoln, com blocos complexos montados em múltiplas peças. A fundição em peça única reduziu drasticamente custo e peso.",
      "Acoplado a uma caixa manual de 3 marchas com sincronizadores na 2ª e na 3ª marchas, permitia trocas suaves sem dupla debreagem e entregava elasticidade inédita para carros de rua."
    ],
    specs: [
      ["Arquitetura", "V8 a 90° com válvulas laterais"],
      ["Cilindrada / Potência", "3.622 cm³ • 65 a 100 cv"],
      ["Transmissão", "Manual 3 marchas sincronizadas"],
      ["Virabrequim", "Cross-plane de 3 mancais"],
      ["Torque", "176 Nm a 1.250 rpm"],
      ["Marco Histórico", "Ford Flathead V8 (1932)"]
    ],
    highlights: [
      "Seu virabrequim cross-plane criou o ronco grave característico dos motores V8 americanos.",
      "Tornou-se a base da cultura Hot Rod e das primeiras competições de arrancada e NASCAR.",
      "O circuito de arrefecimento passava por dentro do próprio bloco fundido em V."
    ]
  },
  {
    year: "1967",
    era: "rotativo",
    eraLabel: "Motor Rotativo",
    tone: "var(--t2)",
    title: "Câmara Epitrocoide & Rotores Triangulares Wankel",
    img: "https://images.unsplash.com/photo-1504222490345-c075b6008014?auto=format&fit=crop&w=900&q=80",
    desc: "Sem pistões, bielas ou comando de válvulas: rotores triangulares giram em torno de um eixo excêntrico realizando admissão, compressão, explosão e escape simultaneamente.",
    tech: "Duplo Rotor Wankel • Altíssima densidade de potência",
    impact: "Operação livre de vibrações alternadas e giro acima de 9.000 rpm.",
    deepDive: [
      "Criado por Felix Wankel e aperfeiçoado pela NSU e pela Mazda, o motor rotativo elimina o movimento alternativo de subida e descida dos pistões.",
          "Cada face do rotor triangular executa uma fase do ciclo Otto ao mesmo tempo dentro da carcaça epitrocoide, gerando três pulsos de potência por rotação completa do rotor."
    ],
    specs: [
      ["Arquitetura", "Carcaça epitrocoide + Rotor triangular"],
      ["Motores Icônicos", "Mazda 10A, 13B-REW Biturbo e 26B 4-Rotor"],
      ["Potência (787B)", "700 cv a 9.000 rpm (aspirado)"],
      ["Peças Móveis", "Apenas 3 principais (2 rotores + eixo)"],
      ["Peculiaridade", "Sem válvulas, bielas ou virabrequim"],
      ["Marco Histórico", "NSU Ro 80 & Mazda Cosmo (1967)"]
    ],
    highlights: [
      "O Mazda 787B com motor 26B de 4 rotores foi o primeiro carro japonês a vencer as 24h de Le Mans (1991).",
      "Extremamente compacto e leve, permite montagem central-dianteira muito recuada.",
      "Exige vedação de precisão nos ápices dos rotores sob altas temperaturas."
    ]
  },
  {
    year: "1973–1978",
    era: "sobrealimentacao",
    eraLabel: "Turbocompressor",
    tone: "var(--accent)",
    title: "Turbina de Gases de Escape & Válvula Wastegate",
    img: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80",
    desc: "O aproveitamento da energia térmica e cinética do escapamento para girar um rotor compressor acoplado a intercoolers multiplicou o torque de motores compactos.",
    tech: "Turbocompressor KKK + Wastegate + Intercooler ar-ar",
    impact: "Base de quase toda a engenharia de motores modernos de rua e competição.",
    deepDive: [
      "Na década de 1970 (com BMW 2002 Turbo, Porsche 911 Turbo 930 e Saab 99 Turbo), a válvula wastegate e o intercooler tornaram a sobrealimentação controlável e confiável.",
      "O controle preciso da pressão de admissão permitiu extrair potências de motores V8 a partir de blocos de 4 e 6 cilindros."
    ],
    specs: [
      ["Componente Chave", "Turbina + Compressor centrífugo + Wastegate"],
      ["Resfriamento", "Intercooler ar-ar de admissão"],
      ["Pressão Típica", "0,7 a 1,1 bar em carros de série"],
      ["Motores Icônicos", "Porsche 930 3.0/3.3, Saab B20, Renault F1 V6"],
      ["Ganho de Torque", "+40% a +65% frente ao aspirado"],
      ["Marco Histórico", "Era Turbo (1973–1978)"]
    ],
    highlights: [
      "A válvula wastegate desvia o excesso de gases do escape para evitar sobrepressão destrutiva.",
      "O intercooler reduz a temperatura do ar comprimido, aumentando sua densidade de oxigênio.",
      "Hoje está presente na maioria dos motores de passeio visando eficiência e downsizing."
    ]
  },
  {
    year: "1989",
    era: "injecao",
    eraLabel: "Comando Variável",
    tone: "var(--t2)",
    title: "Comando de Válvulas Variável VTEC & DOHC",
    img: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?auto=format&fit=crop&w=900&q=80",
    desc: "Pinos hidráulicos travam balancins de perfis distintos no comando duplo no cabeçote (DOHC), alterando o levante e o tempo de abertura das válvulas conforme a rotação.",
    tech: "DOHC 16V VTEC • 100+ cv/litro sem sobrealimentação",
    impact: "Inspirou sistemas de variação contínua de fase (VVT) em todas as montadoras.",
    deepDive: [
      "O sistema VTEC (Variable Valve Timing and Lift Electronic Control), estreado no Honda Integra XSi (B16A) e no NSX (C30A), usa pressão de óleo controlada pela ECU para acionar um terceiro came central de alto levante acima de ~5.500 rpm."
    ],
    specs: [
      ["Arquitetura", "DOHC 16V / 24V com 3 cames por par de válvulas"],
      ["Atuação", "Pino sincronizador hidráulico via ECU"],
      ["Potência Específica", "100 a 120 cv/litro (aspirado)"],
      ["Rotação Máxima", "8.000 a 9.000 rpm (S2000 F20C)"],
      ["Motores Icônicos", "Honda B16A, C30A (NSX), F20C (S2000)"],
      ["Marco Histórico", "Honda VTEC (1989)"]
    ],
    highlights: [
      "O motor F20C 2.0 do Honda S2000 atingiu 120 cv/litro aspirado.",
      "A transição de perfil de came gera a famosa mudança acústica na admissão e escape.",
      "Abriu caminho para sistemas variáveis modernos como Valvetronic, VarioCam e MultiAir."
    ]
  },
  {
    year: "2013",
    era: "hibridos",
    eraLabel: "MGU-K & HY-KERS",
    tone: "var(--t3)",
    title: "Motores Elétricos MGU-K Acoplados ao Virabrequim",
    img: "https://images.unsplash.com/photo-1597766353939-ebafc773bde7?auto=format&fit=crop&w=900&q=80",
    desc: "Derivados dos sistemas KERS da Fórmula 1, motores elétricos de alta densidade preenchem instantaneamente a curva de torque entre trocas de marcha dos V8 e V12 aspirados.",
    tech: "V8/V12 + Unidade MGU-K + Bateria de alta descarga",
    impact: "Eliminou qualquer lacuna de resposta entre o pedal e as rodas.",
    deepDive: [
      "Em 2013, Ferrari LaFerrari, McLaren P1 e Porsche 918 Spyder inauguraram a era dos hipercarros híbridos de altíssima performance, integrando motores elétricos diretamente ao câmbio ou ao eixo dianteiro."
    ],
    specs: [
      ["Arquitetura", "V8/V12 térmico + Motor elétrico MGU-K"],
      ["Potência Combinada", "887 cv a 963 cv"],
      ["Bateria", "Íons de lítio de alta taxa de descarga"],
      ["Função Torque Fill", "Preenchimento instantâneo em trocas"],
      ["Modelos Ícones", "LaFerrari, McLaren P1 e Porsche 918"],
      ["Marco Histórico", "Santíssima Trindade Híbrida (2013)"]
    ],
    highlights: [
      "Na LaFerrari, o motor elétrico de 163 cv é acoplado diretamente à caixa F1 de dupla embreagem.",
      "No Porsche 918 Spyder, um motor elétrico independente traciona o eixo dianteiro (eAWD).",
      "Provou que a eletrificação poderia ampliar a emoção e a resposta de motores aspirados."
    ]
  },
  {
    year: "2020–Hoje",
    era: "eletricos",
    eraLabel: "Fluxo Axial & 800V",
    tone: "var(--t3)",
    title: "Motores de Fluxo Axial, Inversores SiC & MGU-H",
    img: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=80",
    desc: "Motores elétricos compactos de fluxo axial com inversores de carbeto de silício (800V+) e turbos assistidos eletricamente (MGU-H) atingem eficiência térmica e densidade recordes.",
    tech: "Fluxo Axial • Arquitetura 800V+ • Câmbio Light Speed 9M",
    impact: "Vetorização ativa de torque por roda e eficiência energética sem precedentes.",
    deepDive: [
      "Diferente dos motores elétricos convencionais de fluxo radial, os motores de fluxo axial têm formato de disco fino com fluxo magnético paralelo ao eixo, entregando até 3x mais densidade de torque por quilo."
    ],
    specs: [
      ["Motor Elétrico", "Fluxo Axial (formato disco ultracompacto)"],
      ["Tensão / Inversor", "800V a 925V com semicondutores SiC"],
      ["Transmissão Extrema", "Koenigsegg LST 9 marchas multi-embreagem"],
      ["Sobrealimentação", "Turbo elétrico MGU-H (AMG ONE / 911 GTS)"],
      ["Potência da Era", "1.000 cv a 1.900+ cv"],
      ["Marco Histórico", "Propulsão Contemporânea (2020–Hoje)"]
    ],
    highlights: [
      "Um motor de fluxo axial pesa cerca de 24 kg e pode entregar mais de 470 cv e 800 Nm.",
      "A transmissão Light Speed do Koenigsegg Jesko troca entre qualquer marcha sem sincronizadores.",
      "O controle eletrônico ajusta o torque de cada roda centenas de vezes por segundo."
    ]
  }
];

const TL_ERAS = [
  { id: "all", label: "Todas as Revoluções" },
  { id: "combustao", label: "Pioneiros & V8" },
  { id: "injecao", label: "Comando Variável" },
  { id: "sobrealimentacao", label: "Era do Turbo" },
  { id: "rotativo", label: "Motor Rotativo" },
  { id: "hibridos", label: "Revolução Híbrida" },
  { id: "eletricos", label: "Elétricos & F1 de Rua" }
];

let activeEra = "all";
let tlOpener = null;

function renderTimelineFilters() {
  const wrap = document.getElementById("tl-filters");
  wrap.innerHTML = TL_ERAS.map(era => `
    <button type="button" class="tl-filter-btn" data-era="${era.id}" aria-pressed="${activeEra === era.id}">
      ${era.label}
    </button>
  `).join("");

  wrap.querySelectorAll(".tl-filter-btn").forEach(btn => {
    btn.onclick = () => {
      activeEra = btn.dataset.era;
      renderTimelineFilters();
      renderTimeline();
      const scroller = document.getElementById("timeline-scroller");
      if (scroller) scroller.scrollLeft = 0;
    };
  });
}

function renderTimeline() {
  const track = document.getElementById("timeline-track");
  const list = POWERTRAIN_MILESTONES
    .map((m, idx) => ({ ...m, origIdx: idx }))
    .filter(m => activeEra === "all" || m.era === activeEra);

  track.innerHTML = list.map(m => `
    <article class="tl-item" tabindex="0" role="button" aria-label="Ver detalhes de ${m.year}: ${m.title}" data-tl-idx="${m.origIdx}" style="--tone:${m.tone}">
      <span class="tl-stem" aria-hidden="true"></span>
      <span class="tl-node" aria-hidden="true"></span>
      <div class="tl-media">
        <span class="tl-year-badge">${m.year}</span>
        <span class="tl-era-tag">${m.eraLabel}</span>
        <img src="${m.img}" alt="${m.title}" loading="lazy" onerror="this.onerror=null;this.src=buildCarFallbackSVG('${m.year} • ${m.eraLabel.replace(/'/g, "\\'")}', false);">
      </div>
      <div class="tl-content">
        <h3>${m.title}</h3>
        <p>${m.desc}</p>
        <div class="tl-tech-box">
          <strong>Conjunto Técnico: ${m.tech}</strong>
          <span>Impacto: ${m.impact}</span>
        </div>
        <span class="tl-open-hint">Clique para ver engenharia completa →</span>
      </div>
    </article>
  `).join("");

  track.querySelectorAll(".tl-item").forEach(el => {
    el.onclick = () => openTimelineModal(+el.dataset.tlIdx, el);
    el.onkeydown = e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openTimelineModal(+el.dataset.tlIdx, el);
      }
    };
  });
}

function openTimelineModal(idx, fromEl) {
  const m = POWERTRAIN_MILESTONES[idx];
  if (!m) return;
  tlOpener = fromEl;

  const mc = document.getElementById("tl-mc");
  mc.innerHTML = `
    <div class="m-art" style="--tone:${m.tone}">
      <span class="year">${m.year}</span>
      <span class="rar">${m.eraLabel}</span>
      <img src="${m.img}" alt="${m.title}" onerror="this.onerror=null;this.src=buildCarFallbackSVG('${m.year} • ${m.eraLabel.replace(/'/g, "\\'")}', false);">
      <span class="fuel">Engenharia & Motorização</span>
    </div>
    <div class="m-info" style="--tone:${m.tone}">
      <span class="tag">${m.eraLabel} • ${m.year}</span>
      <h2 id="tl-mt">${m.title}</h2>
      <div class="meta">${m.tech}</div>
      <h4>Como funciona essa revolução</h4>
      ${m.deepDive.map(par => `<p>${par}</p>`).join("")}
      <h4>Especificações do Marco Técnico</h4>
      <dl class="fs">
        ${m.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}
      </dl>
      <h4>Destaques e Curiosidades Mecânicas</h4>
      <ul>
        ${m.highlights.map(item => `<li>${item}</li>`).join("")}
      </ul>
    </div>
  `;

  const tlOv = document.getElementById("tl-ov");
  tlOv.hidden = false;
  document.body.classList.add("lock");
  document.getElementById("tl-close").focus();
}

function closeTimelineModal() {
  const tlOv = document.getElementById("tl-ov");
  tlOv.hidden = true;
  document.body.classList.remove("lock");
  if (tlOpener) tlOpener.focus();
}

document.getElementById("tl-close").onclick = closeTimelineModal;
document.getElementById("tl-ov").onclick = e => {
  if (e.target.id === "tl-ov") closeTimelineModal();
};
document.addEventListener("keydown", e => {
  const tlOv = document.getElementById("tl-ov");
  if (e.key === "Escape" && tlOv && !tlOv.hidden) closeTimelineModal();
});

const tlScroller = document.getElementById("timeline-scroller");
if (tlScroller) {
  tlScroller.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      tlScroller.scrollLeft += e.deltaY * 1.4;
    }
  }, { passive: false });
}
document.getElementById("tl-prev").onclick = () => {
  if (tlScroller) tlScroller.scrollBy({ left: -390, behavior: "smooth" });
};
document.getElementById("tl-next").onclick = () => {
  if (tlScroller) tlScroller.scrollBy({ left: 390, behavior: "smooth" });
};

renderTimelineFilters();
renderTimeline();

/* ================= BARRA LATERAL DE ACESSIBILIDADE (RETRÁTIL E ARRASTÁVEL) ================= */
(function initAccessibilityDock() {
  const dock = document.getElementById("a11y-dock");
  const toggleBtn = document.getElementById("a11y-toggle");
  const panel = document.getElementById("a11y-panel");
  const dragHandle = document.getElementById("a11y-drag-handle");

  const zoomValEl = document.getElementById("a11y-zoom-val");
  const fontValEl = document.getElementById("a11y-font-val");
  const cbSelect = document.getElementById("a11y-colorblind");
  const searchInput = document.getElementById("a11y-search-input");
  const searchCountEl = document.getElementById("a11y-search-count");

  let zoomPct = 100;
  let fontPct = 100;

  toggleBtn.addEventListener("click", () => {
    if (dock.dataset.justDragged === "1") {
      dock.dataset.justDragged = "0";
      return;
    }
    const willOpen = panel.hidden;
    panel.hidden = !willOpen;
    dock.classList.toggle("is-collapsed", !willOpen);
    toggleBtn.setAttribute("aria-expanded", String(willOpen));
  });

  let isDragging = false;
  let startX = 0, startY = 0, origLeft = 0, origTop = 0, moved = false;

  function onPointerDown(e) {
    if (e.target.closest("input, select")) return;
    const pt = e.touches ? e.touches[0] : e;
    const rect = dock.getBoundingClientRect();
    isDragging = true;
    moved = false;
    startX = pt.clientX;
    startY = pt.clientY;
    origLeft = rect.left;
    origTop = rect.top;

    dock.style.left = `${origLeft}px`;
    dock.style.top = `${origTop}px`;
    dock.style.right = "auto";
    dock.style.transform = "none";
    dock.classList.add("is-dragging");
  }

  function onPointerMove(e) {
    if (!isDragging) return;
    const pt = e.touches ? e.touches[0] : e;
    const dx = pt.clientX - startX;
    const dy = pt.clientY - startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;

    const maxLeft = Math.max(8, window.innerWidth - dock.offsetWidth - 8);
    const maxTop = Math.max(8, window.innerHeight - dock.offsetHeight - 8);
    const nextLeft = Math.min(maxLeft, Math.max(8, origLeft + dx));
    const nextTop = Math.min(maxTop, Math.max(8, origTop + dy));

    dock.style.left = `${nextLeft}px`;
    dock.style.top = `${nextTop}px`;
  }

  function onPointerUp() {
    if (!isDragging) return;
    isDragging = false;
    dock.classList.remove("is-dragging");
    if (moved) {
      dock.dataset.justDragged = "1";
      setTimeout(() => { dock.dataset.justDragged = "0"; }, 80);
    }
  }

  dragHandle.addEventListener("mousedown", onPointerDown);
  window.addEventListener("mousemove", onPointerMove);
  window.addEventListener("mouseup", onPointerUp);

  dragHandle.addEventListener("touchstart", onPointerDown, { passive: true });
  window.addEventListener("touchmove", onPointerMove, { passive: true });
  window.addEventListener("touchend", onPointerUp);

  function applyZoom() {
    document.querySelectorAll("[data-view]").forEach(v => {
      v.style.zoom = `${zoomPct}%`;
    });
    zoomValEl.textContent = `${zoomPct}%`;
  }

  document.getElementById("a11y-zoom-in").onclick = () => {
    zoomPct = Math.min(140, zoomPct + 10);
    applyZoom();
  };
  document.getElementById("a11y-zoom-out").onclick = () => {
    zoomPct = Math.max(80, zoomPct - 10);
    applyZoom();
  };
  document.getElementById("a11y-zoom-reset").onclick = () => {
    zoomPct = 100;
    applyZoom();
  };

  function applyFontSize() {
    document.documentElement.style.fontSize = `${fontPct}%`;
    fontValEl.textContent = `${fontPct}%`;
  }

  document.getElementById("a11y-font-inc").onclick = () => {
    fontPct = Math.min(135, fontPct + 5);
    applyFontSize();
  };
  document.getElementById("a11y-font-dec").onclick = () => {
    fontPct = Math.max(85, fontPct - 5);
    applyFontSize();
  };
  document.getElementById("a11y-font-reset").onclick = () => {
    fontPct = 100;
    applyFontSize();
  };

  cbSelect.addEventListener("change", () => {
    const mode = cbSelect.value;
    if (mode === "none") {
      document.documentElement.removeAttribute("data-cb");
    } else {
      document.documentElement.setAttribute("data-cb", mode);
    }
  });

  function clearHighlights() {
    document.querySelectorAll("mark.a11y-highlight").forEach(mark => {
      const parent = mark.parentNode;
      if (!parent) return;
      parent.replaceChild(document.createTextNode(mark.textContent), mark);
      parent.normalize();
    });
    searchCountEl.textContent = "0";
  }

  function highlightKeyword(rawTerm) {
    clearHighlights();
    const term = rawTerm.trim();
    if (term.length < 2) return;

    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${escaped})`, "gi");
    const roots = Array.from(document.querySelectorAll("[data-view]:not([hidden])"));
    let matchesTotal = 0;
    let firstMark = null;

    roots.forEach(root => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          const tag = node.parentElement && node.parentElement.tagName;
          if (!tag || ["SCRIPT", "STYLE", "INPUT", "TEXTAREA", "SELECT", "MARK"].includes(tag)) {
            return NodeFilter.FILTER_REJECT;
          }
          return regex.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
      });

      const textNodes = [];
      let n;
      while ((n = walker.nextNode())) textNodes.push(n);

      textNodes.forEach(textNode => {
        const text = textNode.nodeValue;
        regex.lastIndex = 0;
        const frag = document.createDocumentFragment();
        let lastIdx = 0;
        let match;

        while ((match = regex.exec(text)) !== null) {
          if (match.index > lastIdx) {
            frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
          }
          const mark = document.createElement("mark");
          mark.className = "a11y-highlight";
          mark.textContent = match[0];
          frag.appendChild(mark);
          if (!firstMark) firstMark = mark;
          matchesTotal += 1;
          lastIdx = match.index + match[0].length;
        }

        if (lastIdx < text.length) {
          frag.appendChild(document.createTextNode(text.slice(lastIdx)));
        }
        textNode.parentNode.replaceChild(frag, textNode);
      });
    });

    searchCountEl.textContent = String(matchesTotal);
    if (firstMark) {
      firstMark.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  searchInput.addEventListener("input", () => {
    highlightKeyword(searchInput.value);
  });

  document.getElementById("a11y-search-clear").onclick = () => {
    searchInput.value = "";
    clearHighlights();
  };

  document.getElementById("a11y-reset-all").onclick = () => {
    zoomPct = 100;
    fontPct = 100;
    applyZoom();
    applyFontSize();
    cbSelect.value = "none";
    document.documentElement.removeAttribute("data-cb");
    searchInput.value = "";
    clearHighlights();
  };
})();

/* ================= INICIALIZAÇÃO DA SESSÃO AO ABRIR O SITE ================= */
const initialSession = getCurrentSession();
if (initialSession) {
  switchView("home");
} else {
  switchView("login");
}