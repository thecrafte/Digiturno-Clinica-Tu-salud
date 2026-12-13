const ICONS = {
  ambulance:'<path d="M10 10H6"/><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14"/><path d="M8 8v4"/><path d="M9 18h6"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  scan:'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M12 7v10"/><path d="M8 9h8"/><path d="M8 12h8"/><path d="M9 15h6"/>',
  user:'<circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  stethoscope:'<path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
  flask:'<path d="M9 3h6"/><path d="M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>',
  accessibility:'<circle cx="16" cy="4" r="1"/><path d="m18 19 1-7-6 1"/><path d="m5 8 3-3 5.5 3-2.36 3.5"/><path d="M4.24 14.5a5 5 0 0 0 6.88 6"/><path d="M13.76 17.5a5 5 0 0 0-6.88-6"/>',
  ticket:'<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',
  headset:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
  megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  play:'<path d="m6 3 14 9-14 9V3z"/>',
  x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  swap:'<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
  printer:'<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  volume:'<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
  mute:'<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m23 9-6 6"/><path d="m17 9 6 6"/>',
  expand:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  star:'<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
document.querySelectorAll('[data-ic]').forEach(el => { el.outerHTML = ic(el.dataset.ic); });

const AREAS = [
  {id:1, nombre:'Urgencias',              prefijo:'URG', color:'#e74c3c', icono:'ambulance',     ventanillas:3},
  {id:2, nombre:'Radiología',             prefijo:'RAD', color:'#8e44ad', icono:'scan',          ventanillas:3},
  {id:3, nombre:'Consulta Externa',       prefijo:'CEX', color:'#2e86de', icono:'user',          ventanillas:2},
  {id:4, nombre:'Consulta Especialistas', prefijo:'ESP', color:'#16a085', icono:'stethoscope',   ventanillas:2},
  {id:5, nombre:'Laboratorio',            prefijo:'LAB', color:'#e67e22', icono:'flask',         ventanillas:2},
  {id:6, nombre:'Rehabilitación',         prefijo:'REH', color:'#27ae60', icono:'accessibility', ventanillas:1}
];
const area = id => AREAS.find(a => a.id === +id);

const KEY = 'digiturno-web-v1';
const hoy = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
const nuevoEstado = () => ({fecha:hoy(), seq:0, contadores:{}, turnos:[]});
function cargar(){
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.fecha === hoy()) return s; } catch(e){}
  return nuevoEstado();
}
function guardar(){
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch(e){}
  render();
}
const ses = {
  get(k){ try { return sessionStorage.getItem(k); } catch(e){ return null; } },
  set(k,v){ try { v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k,v); } catch(e){} }
};
let state = cargar();
window.addEventListener('storage', e => { if (e.key === KEY) { state = cargar(); render(); } });

const ACTIVOS = ['llamado','atencion'];
const numeroDe = (a, n) => `${a.prefijo}-${String(n).padStart(3,'0')}`;
function numeroLibre(areaId, n){
  const a = area(areaId);
  while (state.turnos.some(t => t.numero === numeroDe(a, n))) n++;
  return n;
}
function crearTurno(areaId, tipo, creado = Date.now()){
  const a = area(areaId);
  const n = numeroLibre(areaId, (state.contadores[areaId] || 0) + 1);
  state.contadores[areaId] = n;
  const t = {id:++state.seq, numero:numeroDe(a, n), areaId:a.id, tipo,
             estado:'espera', ventanilla:null, llamados:0, creado};
  state.turnos.push(t);
  return t;
}
const cola = areaId => state.turnos.filter(t => t.areaId === +areaId && t.estado === 'espera')
  .sort((a,b) => (a.tipo === b.tipo ? 0 : a.tipo === 'preferencial' ? -1 : 1) || a.creado - b.creado);
const actualDe = (areaId, num) => state.turnos.find(t => t.areaId === +areaId && t.ventanilla === +num && ACTIVOS.includes(t.estado));
const turno = id => state.turnos.find(t => t.id === +id);
function stats(areaId){
  const ts = state.turnos.filter(t => !areaId || t.areaId === +areaId);
  const llamados = ts.filter(t => t.primerLlamado);
  const prom = llamados.length ? llamados.reduce((s,t) => s + (t.primerLlamado - t.creado), 0) / llamados.length : 0;
  return {
    espera: ts.filter(t => t.estado === 'espera').length,
    atendidos: ts.filter(t => t.estado === 'finalizado').length,
    total: ts.length,
    prom: Math.round(prom / 60000)
  };
}
function marcarLlamado(t, num){
  const now = Date.now();
  t.estado = 'llamado'; t.ventanilla = +num; t.llamados++; t.llamadoEn = now;
  if (!t.primerLlamado) t.primerLlamado = now;
}

document.body.insertAdjacentHTML('beforeend', `
<div class="modal" id="modal" tabindex="-1" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content"><div class="modal-body p-4" id="modal-body" role="status" aria-live="polite" aria-atomic="false"></div></div>
  </div>
</div>
<div class="toast-container position-fixed bottom-0 start-50 translate-middle-x p-3">
  <div id="toast" class="toast text-bg-dark border-0" role="status" aria-live="polite"><div class="toast-body"></div></div>
</div>
<div id="ticket-print"></div>`);

const hace = ts => { const m = Math.floor((Date.now() - ts) / 60000); if (m < 1) return 'ahora'; if (m < 60) return `${m} min`; return `${Math.floor(m/60)} h ${m%60} min`; };
const hora = ts => new Date(ts).toLocaleTimeString('es-CO', {hour:'2-digit', minute:'2-digit'});
const personas = n => n === 1 ? '1 persona' : n + ' personas';
const MIN_POR_TURNO = 5;
const esperaEstimada = antes => antes * MIN_POR_TURNO;

const toastEl = document.getElementById('toast');
const bsToast = new bootstrap.Toast(toastEl, {delay:2600});
function toast(msg){ toastEl.querySelector('.toast-body').textContent = msg; bsToast.show(); }

const modalEl = document.getElementById('modal');
const bsModal = new bootstrap.Modal(modalEl);
let modalT;
function modal(html){ clearTimeout(modalT); document.getElementById('modal-body').innerHTML = html; bsModal.show(); }
function cerrarModal(){ clearTimeout(modalT); bsModal.hide(); }
modalEl.addEventListener('hidden.bs.modal', () => clearTimeout(modalT));

const VISTAS = [];
function render(){ VISTAS.forEach(vista => vista()); }
const pintado = {};
function pintar(id, html){
  if (pintado[id] === html) return;
  pintado[id] = html;
  document.getElementById(id).innerHTML = html;
}
['totem', 'recepcion', 'tv'].forEach(id => {
  const el = document.getElementById(id);
  if (el){ el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite'); el.setAttribute('aria-atomic', 'false'); }
});

const ACT = { cerrarModal };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (b && ACT[b.dataset.act]) { e.preventDefault(); ACT[b.dataset.act](b.dataset, b); }
});

const ACC = 'dt-acc', ESCALAS = [100, 110, 120, 125];
function leerAcc(){
  let a = null;
  try { a = JSON.parse(localStorage.getItem(ACC)); } catch(e){}
  a = Object.assign({fuente:100, contraste:false}, a);
  if (!ESCALAS.includes(a.fuente)) a.fuente = 100;
  return a;
}
let acc = leerAcc();
document.querySelector('header').insertAdjacentHTML('beforeend', `
<div class="acc" role="group" aria-label="Opciones de accesibilidad">
  <span>Accesibilidad</span>
  <button type="button" id="acc-menos" data-act="fuenteMenos" aria-label="Reducir el tamaño de la letra">A−</button>
  <span id="acc-fuente" aria-live="polite"></span>
  <button type="button" id="acc-mas" data-act="fuenteMas" aria-label="Aumentar el tamaño de la letra">A+</button>
  <button type="button" id="acc-contraste" data-act="contraste" aria-pressed="false">Alto contraste</button>
</div>`);
function aplicarAcc(){
  const raiz = document.documentElement;
  raiz.style.setProperty('--escala', acc.fuente / 100);
  raiz.classList.toggle('contraste', acc.contraste);
  document.getElementById('acc-fuente').textContent = acc.fuente + ' %';
  document.getElementById('acc-menos').disabled = acc.fuente === ESCALAS[0];
  document.getElementById('acc-mas').disabled = acc.fuente === ESCALAS[ESCALAS.length - 1];
  document.getElementById('acc-contraste').setAttribute('aria-pressed', acc.contraste);
}
function guardarAcc(){
  try { localStorage.setItem(ACC, JSON.stringify(acc)); } catch(e){}
  aplicarAcc();
}
function cambiarFuente(paso){
  const i = ESCALAS.indexOf(acc.fuente) + paso;
  if (i < 0 || i >= ESCALAS.length) return;
  acc.fuente = ESCALAS[i]; guardarAcc();
}
Object.assign(ACT, {
  fuenteMenos(){ cambiarFuente(-1); },
  fuenteMas(){ cambiarFuente(1); },
  contraste(){ acc.contraste = !acc.contraste; guardarAcc(); }
});
window.addEventListener('storage', e => { if (e.key === ACC) { acc = leerAcc(); aplicarAcc(); } });
aplicarAcc();

document.addEventListener('DOMContentLoaded', () => { render(); setInterval(render, 20000); });
