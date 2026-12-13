let loginArea = 1;
function sesion(){
  const v = ses.get('dt-ventanilla'); if (!v) return null;
  const [a,n] = v.split(':').map(Number);
  return area(a) && n <= area(a).ventanillas ? {areaId:a, num:n} : null;
}
function vRecepcion(){
  const s = sesion();
  if (!s){
    const a = area(loginArea);
    return `
    <div class="card ingreso">
      <h2 class="h4 mb-1">Ingreso de recepción</h2>
      <p class="text-secondary">En una instalación real cada usuario entra con su clave y su ventanilla ya viene asignada. En esta demostración, elija una.</p>
      <div class="d-flex flex-wrap gap-2 mb-3">${AREAS.map(x => `<button class="btn btn-sm rounded-pill ${x.id === a.id ? 'btn-dark' : 'btn-outline-secondary'}" data-act="recArea" data-id="${x.id}">${x.nombre}</button>`).join('')}</div>
      <div class="ventanillas">
        ${Array.from({length:a.ventanillas}, (_,i) => i+1).map(n => {
          const cur = actualDe(a.id, n);
          return `<button class="vent" data-act="recEntrar" data-a="${a.id}" data-n="${n}">
            <b>Ventanilla ${n}</b><small>${cur ? 'Atendiendo ' + cur.numero : 'Disponible'}</small></button>`;
        }).join('')}
      </div>
    </div>`;
  }
  const a = area(s.areaId), cur = actualDe(s.areaId, s.num), q = cola(s.areaId), st = stats(s.areaId);
  let actual;
  if (!cur){
    actual = `<div class="vacio">${ic('users')}<div>Sin turno en curso</div></div>
      <button class="btn btn-primary btn-lg w-100" data-act="llamar" ${q.length ? '' : 'disabled'}>${ic('megaphone')} ${q.length ? 'Llamar siguiente · ' + q[0].numero + ' <span class="tecla">L</span>' : 'No hay turnos en espera'}</button>`;
  } else {
    const chips = `<span class="badge rounded-pill ${cur.estado === 'atencion' ? 'text-bg-success' : 'azul'}">${cur.estado === 'atencion' ? 'En atención desde ' + hora(cur.atendidoEn) : 'Llamado' + (cur.llamados > 1 ? ' · ' + cur.llamados + ' veces' : '')}</span>
      ${cur.tipo === 'preferencial' ? `<span class="badge rounded-pill pref">${ic('star')} Preferencial</span>` : ''}
      <span class="badge rounded-pill suave">${ic('clock')} Llegó ${hora(cur.creado)}</span>`;
    const acts = cur.estado === 'llamado'
      ? `<button class="btn btn-success btn-lg ancho" data-act="atender">${ic('play')} Iniciar atención <span class="tecla">A</span></button>
         <button class="btn btn-outline-secondary" data-act="rellamar">${ic('repeat')} Volver a llamar <span class="tecla">R</span></button>
         <button class="btn btn-outline-secondary" data-act="transferir">${ic('swap')} Transferir</button>
         <button class="btn btn-outline-danger ancho" data-act="noPresento">${ic('x')} No se presentó</button>`
      : `<button class="btn btn-primary btn-lg ancho" data-act="finalizar">${ic('check')} Finalizar atención <span class="tecla">F</span></button>
         <button class="btn btn-outline-secondary ancho" data-act="transferir">${ic('swap')} Transferir</button>`;
    actual = `<div class="rotulo">Turno actual</div><div class="grande num">${cur.numero}</div><div class="datos">${chips}</div><div class="acciones">${acts}</div>`;
  }
  return `
  <div class="cab">
    <div class="quien" style="--c:${a.color}">
      <div class="ico">${ic(a.icono)}</div>
      <div><b>${a.nombre} · Ventanilla ${s.num}</b><span class="text-secondary small">Usuario de demostración</span></div>
    </div>
    <button class="btn btn-outline-secondary" data-act="recSalir">${ic('logout')} Cambiar ventanilla</button>
  </div>
  <div class="panel">
    <div>
      <div class="card actual" style="--c:${a.color}">${actual}</div>
      <p class="atajos">Atajos de teclado: <span class="tecla">L</span> llamar siguiente · <span class="tecla">A</span> iniciar atención · <span class="tecla">R</span> volver a llamar · <span class="tecla">F</span> finalizar</p>
      <div class="resumen">
        <div class="card dato"><b>${st.espera}</b><span>En espera</span></div>
        <div class="card dato"><b>${st.atendidos}</b><span>Atendidos</span></div>
        <div class="card dato"><b>${st.prom}′</b><span>Espera prom.</span></div>
      </div>
    </div>
    <div class="card cola">
      <h3>Cola de ${a.nombre} <span class="badge rounded-pill suave">${q.length}</span></h3>
      ${q.length ? `<ol>${q.map((t,i) => `<li class="${i === 0 ? 'sig' : ''}">
          <span class="n num">${t.numero}</span>
          ${t.tipo === 'preferencial' ? `<span class="badge rounded-pill pref">${ic('star')} Pref.</span>` : i === 0 ? '<span class="badge rounded-pill azul">Siguiente</span>' : ''}
          ${t.transferidoDe ? `<span class="badge rounded-pill suave" title="Transferido desde ${area(t.transferidoDe).nombre}">${ic('swap')} ${area(t.transferidoDe).prefijo}</span>` : ''}
          <span class="hace">${ic('clock')} ${hace(t.creado)}</span></li>`).join('')}</ol>`
        : `<div class="vacio">${ic('check')}<div>Nadie en espera</div><div class="small mt-1">Saque turnos desde el <a href="totem.html">Tótem</a>.</div></div>`}
    </div>
  </div>`;
}

VISTAS.push(() => pintar('recepcion', vRecepcion()));

function conTurnoActual(fn){
  return () => {
    const s = sesion(); if (!s) return;
    const t = actualDe(s.areaId, s.num); if (!t) return toast('Ese turno ya no está en su ventanilla');
    fn(t, s); guardar();
  };
}

Object.assign(ACT, {
  recArea(d){ loginArea = +d.id; render(); },
  recEntrar(d){ ses.set('dt-ventanilla', `${d.a}:${d.n}`); render(); toast(`Ingresó a ${area(d.a).nombre} · Ventanilla ${d.n}`); },
  recSalir(){ const s = sesion(); if (s) loginArea = s.areaId; ses.set('dt-ventanilla', null); render(); },
  llamar(){
    const s = sesion(); if (!s) return;
    if (actualDe(s.areaId, s.num)) return toast('Termine el turno actual antes de llamar otro');
    const t = cola(s.areaId)[0]; if (!t) return toast('No hay turnos en espera');
    marcarLlamado(t, s.num); guardar(); toast(`Llamando ${t.numero}`);
  },
  rellamar: conTurnoActual(t => { t.llamados++; t.llamadoEn = Date.now(); toast(`Volviendo a llamar ${t.numero}`); }),
  atender: conTurnoActual(t => { t.estado = 'atencion'; t.atendidoEn = Date.now(); }),
  finalizar: conTurnoActual(t => { t.estado = 'finalizado'; t.finEn = Date.now(); toast(`${t.numero} finalizado`); }),
  noPresento(){
    const s = sesion(); const t = s && actualDe(s.areaId, s.num);
    if (!t) return toast('Ese turno ya no está en su ventanilla');
    modal(`
      <h3 class="h5 mb-1">¿Marcar ${t.numero} como “No se presentó”?</h3>
      <p class="text-secondary">El turno saldrá de su ventanilla y no se podrá volver a llamar.</p>
      <div class="d-flex gap-2">
        <button class="btn btn-outline-secondary flex-fill" data-act="cerrarModal">Cancelar</button>
        <button class="btn btn-danger flex-fill" data-act="noPresentoOk" data-id="${t.id}">${ic('x')} Sí, no se presentó</button>
      </div>`);
  },
  noPresentoOk(d){
    const s = sesion(); const t = s && actualDe(s.areaId, s.num);
    cerrarModal();
    if (!t || t.id !== +d.id) return toast('Ese turno ya no está en su ventanilla');
    t.estado = 'no_presento'; t.finEn = Date.now(); guardar(); toast(`${t.numero} marcado como no presentado`);
  },
  transferir(){
    const s = sesion(); if (!s) return;
    const t = actualDe(s.areaId, s.num), a = area(s.areaId);
    if (!t) return toast('Ese turno ya no está en su ventanilla');
    const otras = Array.from({length:a.ventanillas}, (_,i) => i+1).filter(n => n !== s.num);
    modal(`
      <h3 class="h5 mb-1">Transferir ${t.numero}</h3>
      <p class="text-secondary mb-0">Elija otra ventanilla de ${a.nombre} u otra área médica.</p>
      <div class="rotulo mt-3">Otra ventanilla de ${a.nombre}</div>
      <div class="opciones">
        ${otras.length ? otras.map(n => { const ocup = actualDe(a.id, n); return `
          <button class="opcion" data-act="transferirA" data-n="${n}" ${ocup ? 'disabled' : ''}>
            <span class="ico" style="color:${a.color}">${ic('headset')}</span>
            <span><b>Ventanilla ${n}</b><small>${ocup ? 'Ocupada con ' + ocup.numero : 'Disponible'}</small></span></button>`; }).join('')
          : '<p class="text-secondary mb-0">Esta área tiene una sola ventanilla.</p>'}
      </div>
      <div class="rotulo">Otra área (vuelve a la cola de espera)</div>
      <p class="text-secondary small mb-0 mt-1">El turno conserva su número y toma las letras de la nueva área. Si ese número ya existe allí, se le asigna el siguiente libre.</p>
      <div class="opciones dos">
        ${AREAS.filter(x => x.id !== a.id).map(x => { const n = cola(x.id).length; return `
          <button class="opcion" data-act="transferirArea" data-id="${x.id}">
            <span class="ico" style="color:${x.color}">${ic(x.icono)}</span>
            <span><b>${x.nombre}</b><small>${n === 0 ? 'Sin espera' : personas(n) + ' en espera'}</small></span></button>`; }).join('')}
      </div>
      <button class="btn btn-outline-secondary w-100" data-act="cerrarModal">Cancelar</button>`);
  },
  transferirA(d){
    const s = sesion(); const t = s && actualDe(s.areaId, s.num);
    if (!t) return cerrarModal();
    if (actualDe(s.areaId, d.n)) return toast('Esa ventanilla ya está ocupada');
    marcarLlamado(t, d.n); cerrarModal(); guardar(); toast(`${t.numero} transferido a la ventanilla ${d.n}`);
  },
  transferirArea(d){
    const s = sesion(); const t = s && actualDe(s.areaId, s.num); const destino = area(d.id);
    if (!t || !destino) return cerrarModal();
    const anterior = t.numero;
    t.transferidoDe = t.areaId;
    t.numero = numeroDe(destino, numeroLibre(destino.id, +anterior.split('-')[1]));
    t.areaId = destino.id; t.estado = 'espera'; t.ventanilla = null;
    delete t.llamadoEn; delete t.atendidoEn;
    cerrarModal(); guardar(); toast(`${anterior} transferido a ${destino.nombre} como ${t.numero}`);
  }
});

const TECLAS = {l:'llamar', a:'atender', r:'rellamar', f:'finalizar'};
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
  if (!sesion() || modalEl.classList.contains('show')) return;
  if (e.target.closest('input,select,textarea')) return;
  const act = TECLAS[e.key.toLowerCase()];
  if (!act || !document.querySelector(`#recepcion [data-act="${act}"]:not(:disabled)`)) return;
  e.preventDefault(); ACT[act]();
});
