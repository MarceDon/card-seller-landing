// Tema, lingua, colore del gioco e animazioni. Va caricato nella testata, prima della pagina, così il tema è subito quello giusto.
// Senza questo script il sito resta leggibile: tema scuro e lingue come normali collegamenti.
const root = document.documentElement;
const light = matchMedia('(prefers-color-scheme: light)');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

let theme = 'dark';
try { theme = localStorage.getItem('tema') || theme; } catch { /* Memoria del browser bloccata: vale solo per questa pagina. */ }

function applyTheme() {
  root.dataset.theme = theme === 'system' ? (light.matches ? 'light' : 'dark') : theme;
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', root.dataset.theme === 'light' ? '#f3f4f6' : '#16181d');
  document.querySelectorAll('[data-tema]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.tema === theme));
}
applyTheme();
light.addEventListener('change', applyTheme);

let busy = false;
/** Come nell'app: la pagina nuova si allarga in un cerchio dal punto toccato. */
async function changeSmoothly(event, change) {
  if (busy) return;
  if (!document.startViewTransition || calm.matches) return change();
  busy = true;
  // Da tastiera il clic non ha un punto: si parte dal centro del pulsante.
  const box = event.currentTarget.getBoundingClientRect();
  const x = event.detail ? event.clientX : box.x + box.width / 2, y = event.detail ? event.clientY : box.y + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.classList.add('fermo');
  try {
    const transition = document.startViewTransition(change);
    await transition.ready;
    root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 480, easing: 'cubic-bezier(.65, 0, .35, 1)', fill: 'both', pseudoElement: '::view-transition-new(root)' });
    await transition.finished;
  } catch { /* Transizione saltata dal browser: il cambio è avvenuto lo stesso. */ } finally {
    root.classList.remove('fermo');
    busy = false;
  }
}

function chooseGame(game) {
  root.dataset.game = game;
  document.querySelectorAll('.giochi button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.game === game));
}

/** Prende la pagina nell'altra lingua e la mette al posto di questa, restando nello stesso punto. */
async function changeLanguage(event) {
  const link = event.currentTarget;
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  if (link.getAttribute('aria-current') || busy) return;
  // `currentTarget` si perde durante l'attesa.
  const from = { currentTarget: link, detail: event.detail, clientX: event.clientX, clientY: event.clientY };
  let page;
  try {
    const answer = await fetch(link.href);
    if (!answer.ok) throw new Error(answer.status);
    page = new DOMParser().parseFromString(await answer.text(), 'text/html');
  } catch { location.href = link.href; return; }
  changeSmoothly(from, () => {
    const open = [...document.querySelectorAll('details')].map((d) => d.open);
    root.lang = page.documentElement.lang;
    document.title = page.title;
    history.replaceState(null, '', link.href);
    document.body.replaceWith(page.body);
    document.querySelectorAll('details').forEach((d, i) => { d.open = !!open[i]; });
    // Il video arriva da un documento non visibile, dove il browser rifiuta di caricarlo.
    document.getElementById('demo')?.load();
    start();
    document.querySelector('.lingua [aria-current]').focus({ preventScroll: true });
  });
}

function startVideo() {
  const video = document.getElementById('demo'), button = document.getElementById('pausa');
  if (!video) return;
  const update = () => {
    button.querySelector('use').setAttribute('href', 'icone.svg#' + (video.paused ? 'play' : 'pausa'));
    button.setAttribute('aria-label', video.paused ? button.dataset.avvia : button.dataset.ferma);
  };
  const play = () => video.play().catch(() => {});
  button.hidden = false;
  button.addEventListener('click', () => (video.paused ? play() : video.pause()));
  video.addEventListener('play', update);
  video.addEventListener('pause', update);
  if (!calm.matches) play();
}

/** Collega i comandi. Si ripete dopo il cambio di lingua, perché la pagina è nuova. */
function start() {
  applyTheme();
  document.querySelectorAll('[data-tema]').forEach((b) => b.addEventListener('click', (e) => {
    if (b.dataset.tema === theme) return;
    changeSmoothly(e, () => {
      theme = b.dataset.tema;
      try { localStorage.setItem('tema', theme); } catch { /* Vedi sopra. */ }
      applyTheme();
    });
  }));
  document.querySelectorAll('.lingua a').forEach((a) => a.addEventListener('click', changeLanguage));
  document.querySelectorAll('.giochi button').forEach((b) => b.addEventListener('click', (e) => {
    if (b.dataset.game !== root.dataset.game) changeSmoothly(e, () => chooseGame(b.dataset.game));
  }));
  chooseGame(root.dataset.game);
  startVideo();
}

/** Gli elementi sotto lo schermo compaiono quando ci si arriva, uno dopo l'altro se sono affiancati. */
function revealOnScroll() {
  if (calm.matches || !('IntersectionObserver' in window)) return;
  const seen = new IntersectionObserver((entries) => entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
    target.style.transitionDelay = `${Math.min(i, 5) * 60}ms`;
    target.classList.remove('attesa');
    seen.unobserve(target);
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('main h2, .nodo, .giochi li, .funzioni li, .avviso, .chi img').forEach((el) => {
    if (el.closest('.testo') || el.parentElement.closest('.avviso') || el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('compare', 'attesa');
    seen.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  start();
  revealOnScroll();
  // Chi arriva dall'app trova già aperto il testo del documento scelto.
  const id = location.hash.slice(1);
  if (id) document.getElementById(id)?.querySelector('details')?.setAttribute('open', '');
});
