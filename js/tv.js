function tvArea(){ return +(ses.get('dt-tv-area') || 0); }
function turnosTV(){
  const f = tvArea();
  return state.turnos.filter(t => t.llamadoEn && t.ventanilla && (!f || t.areaId === f)).sort((a,b) => b.llamadoEn - a.llamadoEn);
}
const sonidoOn = () => ses.get('dt-sonido') !== '0';
const necesitaGesto = () => sonidoOn() && navigator.userActivation && !navigator.userActivation.hasBeenActive;
const DESTELLO = 8000;
function vVoz(){
  if (!sonidoOn()) return `<span class="tv-voz no">${ic('mute')} Voz desactivada</span>`;
  if (necesitaGesto()) return `<span class="tv-voz clic">${ic('mute')} Voz pendiente de clic</span>`;
  return `<span class="tv-voz si">${ic('volume')} Voz activa</span>`;
}

function vTV(){
  const ls = turnosTV(), f = tvArea(), titulo = f ? area(f).nombre : 'Sala de espera';
  const top = ls.find(t => ACTIVOS.includes(t.estado)) || ls[0];
  const main = top
    ? `<div class="tv-turno ${Date.now() - top.llamadoEn < DESTELLO ? 'nuevo' : ''}" style="--c:${area(top.areaId).color}">
        <div class="rotulo">Turno</div>
        <div class="grande num">${top.numero}</div>
        <div class="destino">${ic('arrow')} Ventanilla ${top.ventanilla}</div>
        <div class="servicio">${area(top.areaId).nombre}${top.estado === 'atencion' ? ' · en atención' : ''}</div>
      </div>`
    : `<div class="tv-turno sin" style="--c:var(--azul)">${ic('monitor')}<div class="rotulo">Esperando llamados…</div></div>`;
  const resto = ls.filter(t => t !== top).slice(0, 6);
  return `
  <div class="tv">
    <div class="tv-cab">
      <div class="tv-marca"><img src="img/logo.svg" alt=""><div><strong>Clínica Tu Salud</strong><span>${titulo}</span></div></div>
      <div class="tv-botones">
        ${vVoz()}
        <select data-change="tvArea" aria-label="Área de la pantalla">
          <option value="0">Todas las áreas</option>
          ${AREAS.map(a => `<option value="${a.id}" ${a.id === f ? 'selected' : ''}>${a.nombre}</option>`).join('')}
        </select>
        <button class="${sonidoOn() ? 'activo' : ''}" data-act="sonido" title="Sonido y voz" aria-label="Sonido y voz">${ic(sonidoOn() ? 'volume' : 'mute')}</button>
        <button class="ocultar" data-act="pantallaCompleta" title="Pantalla completa" aria-label="Pantalla completa">${ic('expand')}</button>
      </div>
      <div class="tv-reloj" aria-hidden="true"><b class="js-hora num"></b><span class="js-fecha"></span></div>
    </div>
    ${necesitaGesto() ? `<button class="activar" data-act="desbloquear">${ic('volume')} Toque aquí para activar el sonido y la voz</button>` : ''}
    <div class="tv-cuerpo">
      ${main}
      <div class="tv-lado">
        <h3>Últimos llamados</h3>
        ${resto.length ? resto.map(t => `<div class="tv-fila" style="--c:${area(t.areaId).color}">
            <b>${t.numero}</b><span>${area(t.areaId).nombre}</span><em>Vent. ${t.ventanilla}</em></div>`).join('')
          : '<span class="tv-nota">Aún no hay más llamados.</span>'}
        <div class="tv-avisos">
          <h3>Recuerde</h3>
          <ul>
            <li>Por favor esté atento al llamado de su turno.</li>
            <li>Tenga a mano su documento de identidad.</li>
            <li>Los turnos preferenciales (adultos mayores, gestantes y personas con discapacidad) se atienden primero.</li>
            <li>Gracias por su paciencia.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>`;
}

function reloj(){
  const d = new Date();
  document.querySelectorAll('.js-hora').forEach(el => el.textContent = d.toLocaleTimeString('es-CO', {hour:'2-digit', minute:'2-digit', second:'2-digit'}));
  document.querySelectorAll('.js-fecha').forEach(el => el.textContent = d.toLocaleDateString('es-CO', {weekday:'long', day:'numeric', month:'long'}));
}

let voz = null, actx = null;
function elegirVoz(){
  if (!('speechSynthesis' in window)) return;
  const vs = speechSynthesis.getVoices();
  voz = ['es-CO','es-MX','es-US','es-419','es-ES'].map(l => vs.find(v => v.lang.replace('_','-') === l)).find(Boolean)
     || vs.find(v => v.lang.toLowerCase().startsWith('es')) || null;
}
if ('speechSynthesis' in window){ elegirVoz(); speechSynthesis.onvoiceschanged = elegirVoz; }

function campana(){
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
    const t0 = actx.currentTime;
    [[880,0],[659,.3]].forEach(([f,d]) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t0+d);
      g.gain.exponentialRampToValueAtTime(.28, t0+d+.02);
      g.gain.exponentialRampToValueAtTime(.0001, t0+d+.7);
      o.connect(g).connect(actx.destination); o.start(t0+d); o.stop(t0+d+.75);
    });
  } catch(e){}
}
function textoAnuncio(t){
  const [p, n] = t.numero.split('-');
  return `Turno ${p.split('').join(' ')}, ${n.split('').join(' ')}. Diríjase a ${area(t.areaId).nombre}, ventanilla ${t.ventanilla}`;
}
function hablar(texto){
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(texto);
  u.lang = voz ? voz.lang : 'es-CO'; if (voz) u.voice = voz; u.rate = .92;
  speechSynthesis.speak(u);
}
function anunciar(t){
  if (!sonidoOn()) return;
  campana();
  setTimeout(() => hablar(textoAnuncio(t)), 900);
}
const vistos = new Map();
function revisarAnuncios(){
  const f = tvArea(), now = Date.now();
  state.turnos.filter(t => t.llamados).sort((a,b) => a.llamadoEn - b.llamadoEn).forEach(t => {
    const k = t.id + ':' + t.creado;
    if (t.llamados > (vistos.get(k) || 0)){
      vistos.set(k, t.llamados);
      if ((!f || t.areaId === f) && now - t.llamadoEn < 15000) anunciar(t);
    }
  });
}

let finDestello;
VISTAS.push(() => {
  pintar('tv', vTV());
  reloj();
  revisarAnuncios();
  clearTimeout(finDestello);
  const t = turnosTV()[0];
  const resta = t ? DESTELLO - (Date.now() - t.llamadoEn) : 0;
  if (resta > 0) finDestello = setTimeout(render, resta + 50);
});
setInterval(reloj, 1000);

Object.assign(ACT, {
  sonido(){
    ses.set('dt-sonido', sonidoOn() ? '0' : '1'); render();
    if (sonidoOn()){ campana(); setTimeout(() => hablar('Sonido activado'), 700); }
  },
  desbloquear(){ campana(); setTimeout(() => hablar('Sonido activado'), 700); render(); },
  pantallaCompleta(){
    const el = document.getElementById('v-tv');
    if (document.fullscreenElement) document.exitFullscreen();
    else if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
  }
});
document.addEventListener('change', e => {
  if (e.target.dataset.change === 'tvArea'){ ses.set('dt-tv-area', e.target.value === '0' ? null : e.target.value); render(); }
});
document.addEventListener('pointerdown', function primero(){
  document.removeEventListener('pointerdown', primero);
  if (document.querySelector('.activar')) setTimeout(render, 0);
});
