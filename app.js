// Agenda copiada de cluboutamsterdam.nl el 23-12-2026. En la web final saldría sola de Fourvenues.
const FV = 'https://site.fourvenues.com/en/club-out1/events/';
const D = {
  latin: { es: 'Noche latina entre semana, junto a Leidseplein.', nl: 'Een Latinavond midden in de week, vlak bij het Leidseplein.', en: 'A midweek Latin night near Leidseplein.' },
  sunday: { es: 'Cierra la semana con salsa, bachata y merengue.', nl: 'Zondag met salsa, bachata en merengue.', en: 'Sunday with salsa, bachata and merengue.' },
};
const EVENTS = [
  ['2026-12-23', 'French Afro Party', 'sabor-latino-23-12-2026-IAM8', { es: 'French Afro, afrobeats y amapiano con sonido de París.', nl: 'French Afro, afrobeats en amapiano uit Parijs.', en: 'French Afro, afrobeats and amapiano, Paris style.' }],
  ['2026-12-24', 'Fiesta de Navidad «Noche Buena»', 'fiesta-de-navidad-noche-buena-christmas-latin-night-24-12-2026-3NFL', { es: 'Fiesta latina en Nochebuena.', nl: 'Een Latinfeest op kerstavond.', en: 'A Latin party on Christmas Eve.' }, 'holiday'],
  ['2026-12-25', 'Christmas Latin & Reggaeton', 'safaera-noche-latina-25-12-2026-NQH0', { es: 'Después de la cena, reggaetón, dembow y hits latinos.', nl: 'Na het kerstdiner: reggaetón, dembow en Latinhits.', en: 'After dinner: reggaetón, dembow and Latin hits.' }, 'holiday'],
  ['2026-12-26', 'Latin Sensation', 'latin-sensation-26-12-2026-IUV6', { es: 'Reggaetón, salsa, merengue, bachata y dembow.', nl: 'Reggaetón, salsa, merengue, bachata en dembow.', en: 'Reggaetón, salsa, merengue, bachata and dembow.' }, 'holiday', 'ladies'],
  ['2026-12-27', 'DJ Haiser’s Birthday Bash', 'dj-haisers-birthday-bash-with-afterparty-till-8-am-27-12-2026-BLZC', { es: 'Cumpleaños de DJ Haiser con afterparty. Entrada normal €10.', nl: 'Verjaardag van DJ Haiser met afterparty. Regulier ticket €10.', en: 'DJ Haiser’s birthday with afterparty. Regular ticket €10.' }, '', 'late'],
  ['2026-12-29', 'Havana Players Club Edition', 'K7P6', { es: 'Goewiiee y Ryan Angelo con sonidos afro y caribeños.', nl: 'Goewiiee en Ryan Angelo met Afro- en Caribische sounds.', en: 'Goewiiee and Ryan Angelo with Afro and Caribbean sounds.' }],
  ['2026-12-30', 'Sabor Latino', 'sabor-latino-30-12-2026-EUBB', D.latin],
  ['2026-12-31', 'Fiesta de Fin de Año', 'fiesta-de-fin-de-ano-new-years-eve-31-12-2026-6L14', { es: 'Despide 2026 con reggaetón, dembow y hits latinos.', nl: 'Sluit 2026 af met reggaetón, dembow en Latinhits.', en: 'See out 2026 with reggaetón, dembow and Latin hits.' }, 'holiday'],
  ['2027-01-01', 'Fiesta de Año Nuevo', 'Q546', { es: 'Empieza 2027 bailando. Gratis antes de medianoche.', nl: 'Dans 2027 in. Gratis vóór middernacht.', en: 'Dance into 2027. Free before midnight.' }, 'holiday'],
  ['2027-01-03', 'Domingo Latino', 'ZO4X', D.sunday],
  ['2027-01-10', 'Domingo Latino', 'SBFC', D.sunday],
].map(([date, name, slug, desc, group = '', tag = '']) => ({ date, name, url: FV + slug, desc, group, tag, start: new Date(date + 'T22:00:00+01:00') }));

const T = {
  nl: { proposal: 'DEMO · Ontwerpvoorstel voor Club OUT · niet de officiële website', nAgenda: 'Agenda', nTables: 'Tafels', nPhotos: 'Foto’s', nVisit: 'Bezoek', tickets: 'Tickets', soundOn: 'Geluid aan', soundOff: 'Geluid uit', h1: 'De Latin nacht<br>van Leidseplein', lead: 'Reggaetón, dembow, salsa, bachata en vallenato. Woensdag t/m zondag vanaf 22.00 uur.', buy: 'Koop tickets', bookTable: 'Tafel reserveren', agendaH: 'Volgende feesten', fAll: 'Alles', fWeekend: 'Weekend', fHoliday: 'Kerst en Oud & Nieuw', tablesH: 'Jouw tafel in drie tikken', tablesP: 'Kies tafel, datum en aantal personen. Het WhatsApp-bericht staat meteen klaar.', tableType: 'Soort tafel', high: 'Statafel', sofa: 'Tafel met sofa', incl: '4 personen · 1 fles en frisdrank', party: 'Feest', people: 'Personen', prepare: 'Bericht maken', demoMsg: 'Demo: er wordt niets verzonden. Op de echte site opent WhatsApp van de club met deze tekst.', terms: '€100 aanbetaling · tafel tot 01.00 uur vastgehouden · entree niet inbegrepen · prijs kan per feest verschillen.', filmH: 'Zo voelt het binnen', photosH: 'De dansvloer', visitH: 'Route', near: 'Vlak bij het Leidseplein: tram en nachtbus.', route: 'Route', kHours: 'Open', vHours: 'Woensdag t/m zondag, meestal vanaf 22.00 uur. Maandag en dinsdag alleen bij speciale evenementen.', kAge: 'Leeftijd', vAge: '18+. Origineel identiteitsbewijs met foto, geen kopie of foto op je telefoon.', kDress: 'Dresscode', vDress: 'Geen sportkleding of slippers.', kPay: 'Binnen', vPay: 'Pin of contant. Garderobe aanwezig. Met stempel of bandje mag je naar buiten en terug.', kPark: 'Parkeren', vPark: 'Q-Park Byzantium op loopafstand. Fietsenstalling Leidseplein 24 uur open.', foot: 'Niet-officieel voorstel. Teksten, foto’s, video en logo zijn van Club OUT Amsterdam en worden alleen gebruikt om dit idee te tonen.', ladies: 'Dames gratis tot 00.00', late: 'Tot 08.00', next: 'Volgende feest', live: 'Vanavond open', doors: 'deuren 22.00', msg: (t, p, e) => `Hoi Club OUT, ik wil graag een ${t} reserveren voor ${p} personen bij ${e}.` },
  en: { proposal: 'DEMO · Design proposal for Club OUT · not the official website', nAgenda: 'Events', nTables: 'Tables', nPhotos: 'Photos', nVisit: 'Visit', tickets: 'Tickets', soundOn: 'Sound on', soundOff: 'Sound off', h1: 'The Latin night<br>of Leidseplein', lead: 'Reggaetón, dembow, salsa, bachata and vallenato. Wednesday to Sunday from 22:00.', buy: 'Buy tickets', bookTable: 'Book a table', agendaH: 'Next parties', fAll: 'All', fWeekend: 'Weekend', fHoliday: 'Christmas & New Year', tablesH: 'Your table in three taps', tablesP: 'Pick a table, date and group size. The WhatsApp message is written for you.', tableType: 'Table type', high: 'High table', sofa: 'Sofa table', incl: '4 guests · 1 bottle and mixers', party: 'Party', people: 'Guests', prepare: 'Prepare message', demoMsg: 'Demo: nothing is sent. On the live site this opens the club’s WhatsApp with this text.', terms: '€100 deposit · table held until 01:00 · entry tickets not included · price may vary by event.', filmH: 'Inside the night', photosH: 'The dance floor', visitH: 'Getting here', near: 'Steps from Leidseplein: tram and night bus.', route: 'Directions', kHours: 'Hours', vHours: 'Wednesday to Sunday, usually from 22:00. Monday and Tuesday special events only.', kAge: 'Age', vAge: '18+. Original photo ID, no copies or phone pictures.', kDress: 'Dress code', vDress: 'No sportswear or flip-flops.', kPay: 'Inside', vPay: 'Card or cash. Cloakroom available. Re-entry with stamp or wristband.', kPark: 'Parking', vPark: 'Q-Park Byzantium within walking distance. Leidseplein bike parking open 24 h.', foot: 'Unofficial proposal. Copy, photos, video and logo belong to Club OUT Amsterdam and are used only to present this idea.', ladies: 'Ladies free until 00:00', late: 'Until 08:00', next: 'Next party', live: 'Open tonight', doors: 'doors 22:00', msg: (t, p, e) => `Hi Club OUT, I’d like to book a ${t} for ${p} people at ${e}.` },
  es: { soundOff: 'Quitar sonido', ladies: 'Damas gratis hasta las 00:00', late: 'Hasta las 08:00', next: 'Próxima fiesta', live: 'Abierto esta noche', doors: 'puertas 22:00', msg: (t, p, e) => `Hola Club OUT, quiero reservar una ${t} para ${p} personas en ${e}.` },
};
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
// el español vive en el HTML: se guarda al cargar
$$('[data-t]').forEach((el) => { T.es[el.dataset.t] ??= el.innerHTML; });

let lang = 'es', filter = 'all';
try { lang = localStorage.getItem('outLang') || 'es'; } catch {}

const locale = () => ({ es: 'es-ES', nl: 'nl-NL', en: 'en-GB' })[lang];
const fmt = (d, o) => new Intl.DateTimeFormat(locale(), { timeZone: 'Europe/Amsterdam', ...o }).format(d);
// una fiesta sigue en agenda hasta las 8:00 del día siguiente
const upcoming = () => EVENTS.filter((e) => e.start.getTime() + 10 * 36e5 > Date.now());

function renderEvents() {
  const list = upcoming().filter((e) => filter === 'all' || (filter === 'holiday' ? e.group === 'holiday' : [0, 5, 6].includes(new Date(e.date + 'T12:00:00Z').getUTCDay())));
  $('#events').innerHTML = list.map((e) => `<li>
    <div class="date"><span>${fmt(e.start, { weekday: 'short' }).replace('.', '')}</span><b>${fmt(e.start, { day: 'numeric' })}</b><span>${fmt(e.start, { month: 'short' }).replace('.', '')}</span></div>
    <div><h3>${e.name}</h3><p>${e.desc[lang]}</p>${e.tag ? `<span class="tag">${T[lang][e.tag]}</span>` : ''}</div>
    <a class="btn" href="${e.url}" target="_blank" rel="noopener">${T[lang].tickets}</a></li>`).join('');
  $('#selEvent').innerHTML = upcoming().map((e) => `<option>${fmt(e.start, { day: 'numeric', month: 'short' })} · ${e.name}</option>`).join('');
}

function tick() {
  const e = upcoming()[0], box = $('#next');
  if (!e) { box.hidden = true; return; }
  const s = Math.floor((e.start - Date.now()) / 1000);
  const pad = (n) => String(n).padStart(2, '0');
  const clock = `${Math.floor(s / 86400) ? Math.floor(s / 86400) + 'd ' : ''}${pad(Math.floor(s / 3600) % 24)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
  box.href = e.url;
  box.innerHTML = `<span>${s > 0 ? T[lang].next : T[lang].live}</span><strong>${e.name}</strong>${s > 0 ? `<time>${clock}</time>` : ''}<em>${fmt(e.start, { weekday: 'long', day: 'numeric', month: 'long' })} · ${T[lang].doors}</em>`;
}

function setLang(l) {
  lang = l;
  try { localStorage.setItem('outLang', l); } catch {}
  document.documentElement.lang = l;
  $$('[data-t]').forEach((el) => { el.innerHTML = T[l][el.dataset.t]; });
  if (!video.muted) $('#soundBtn').textContent = T[l].soundOff;
  $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === l));
  $('#bubble').hidden = true;
  renderEvents();
  tick();
}

const video = $('#heroVideo');
$('#soundBtn').onclick = () => {
  video.muted = !video.muted;
  if (!video.muted) video.play();
  $('#soundBtn').textContent = T[lang][video.muted ? 'soundOn' : 'soundOff'];
};
$('#playBtn').onclick = () => { video.paused ? video.play() : video.pause(); };
video.onplay = () => { $('#playBtn').textContent = '❚❚'; $('#playBtn').ariaLabel = 'Pausar vídeo'; };
video.onpause = () => { $('#playBtn').textContent = '▶'; $('#playBtn').ariaLabel = 'Reproducir vídeo'; };
if (matchMedia('(prefers-reduced-motion: reduce)').matches) { video.autoplay = false; video.pause(); }

const after = $('#after');
$('#afterPlay').onclick = () => {
  video.muted = true;
  $('#soundBtn').textContent = T[lang].soundOn;
  after.controls = true;
  after.play();
  $('#afterPlay').hidden = true;
};

$$('.lang button').forEach((b) => (b.onclick = () => setLang(b.dataset.lang)));
$$('.filters button').forEach((b) => (b.onclick = () => {
  filter = b.dataset.f;
  $$('.filters button').forEach((x) => x.classList.toggle('on', x === b));
  renderEvents();
}));

$('#msgBtn').onclick = () => {
  const type = T[lang][$('input[name=mesa]:checked').value].toLowerCase();
  $('#bubbleText').textContent = T[lang].msg(type, $('#people').value || 4, $('#selEvent').value);
  $('#bubble').hidden = false;
};

const box = $('#lightbox');
const big = box.appendChild(new Image());
$$('#gallery button').forEach((b) => (b.onclick = () => {
  const img = b.querySelector('img');
  big.src = img.src;
  big.alt = img.alt;
  box.showModal();
}));
box.onclick = (ev) => { if (ev.target.tagName !== 'IMG') box.close(); };

const nav = $('.nav');
const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach((el) => io.observe(el));
}

setLang(lang);
setInterval(tick, 1000);

// datos estructurados para que Google muestre las fiestas con fecha
const place = { '@type': 'NightClub', name: 'Club OUT Amsterdam', address: { '@type': 'PostalAddress', streetAddress: 'Lange Leidsedwarsstraat 45-1', postalCode: '1017 NG', addressLocality: 'Amsterdam', addressCountry: 'NL' } };
const ld = document.createElement('script');
ld.type = 'application/ld+json';
ld.textContent = JSON.stringify(upcoming().map((e) => ({ '@context': 'https://schema.org', '@type': 'Event', name: e.name, startDate: e.date + 'T22:00:00+01:00', location: place, url: e.url })));
document.head.append(ld);

// La agenda en vivo es el iframe de Fourvenues (ver index.html). Se pone en el idioma
// elegido y la lista copiada solo se oculta cuando ha pintado; si no carga, se queda.
function fvLang() {
  const frame = $('#fvLive iframe');
  // en neerlandés Fourvenues no sale traducido: se usa el inglés
  const src = `https://site.fourvenues.com/${lang === 'es' ? 'es' : 'en'}/iframe/club-out1?autoscroll=false`;
  if (frame && frame.src !== src) frame.src = src;
  return frame;
}
$$('.lang button').forEach((b) => b.addEventListener('click', fvLang));
const fvCheck = setInterval(() => {
  const frame = fvLang();
  if (frame && frame.offsetHeight > 600) { $('#fallback').hidden = true; clearInterval(fvCheck); }
}, 500);
setTimeout(() => clearInterval(fvCheck), 30000);
