function vTotem(){
  return `
  <div class="saludo">
    <h2>Bienvenido</h2>
    <p>Toque el servicio al que desea ingresar</p>
  </div>
  <div class="areas">
    ${AREAS.map(a => {
      const n = cola(a.id).length;
      return `<button class="area" style="--c:${a.color}" data-act="totemArea" data-id="${a.id}">
        <div class="ico">${ic(a.icono)}</div>
        <b>${a.nombre}</b>
        <small>${n === 0 ? 'Sin espera' : personas(n) + ' en espera'}</small>
      </button>`;
    }).join('')}
  </div>`;
}

VISTAS.push(() => pintar('totem', vTotem()));

function mostrarTicket(t){
  const a = area(t.areaId), antes = Math.max(0, cola(a.id).findIndex(x => x.id === t.id));
  modal(`
    <div class="ticket" style="--c:${a.color}">
      <img src="img/logo.svg" alt="">
      <div class="rotulo mt-2">Su turno</div>
      <div class="grande num">${t.numero}</div>
      <div><b>${a.nombre}</b>${t.tipo === 'preferencial' ? ' · <span class="badge rounded-pill pref">Preferencial</span>' : ''}</div>
      <div class="fecha">${new Date(t.creado).toLocaleDateString('es-CO', {day:'numeric', month:'long', year:'numeric'})} · ${hora(t.creado)}</div>
      <div class="antes">${antes === 0 ? 'Usted es el siguiente' : personas(antes) + ' antes de usted'}</div>
      <div class="espera">${ic('clock')} Espera estimada: ${antes === 0 ? 'menos de ' + MIN_POR_TURNO : 'unos ' + esperaEstimada(antes)} minutos</div>
    </div>
    <div class="d-flex gap-2">
      <button class="btn btn-outline-secondary flex-fill" data-act="imprimir" data-id="${t.id}">${ic('printer')} Imprimir</button>
      <button class="btn btn-primary flex-fill" data-act="cerrarModal">${ic('check')} Listo</button>
    </div>
    <button class="btn btn-outline-secondary w-100 mt-2" data-act="pausarCierre">${ic('clock')} Pausar cierre</button>
    <div class="barra"><i></i></div>`);
  modalT = setTimeout(cerrarModal, 25000);
}

Object.assign(ACT, {
  totemArea(d){
    const a = area(d.id);
    modal(`
      <h3 class="h5 mb-1">${a.nombre}</h3>
      <p class="text-secondary mb-0">¿Qué tipo de atención necesita?</p>
      <div class="opciones">
        <button class="opcion" data-act="totemTipo" data-id="${a.id}" data-tipo="normal">
          <span class="ico" style="color:${a.color}">${ic('user')}</span>
          <span><b>General</b><small>Atención por orden de llegada</small></span></button>
        <button class="opcion" data-act="totemTipo" data-id="${a.id}" data-tipo="preferencial">
          <span class="ico" style="color:#b45309">${ic('star')}</span>
          <span><b>Preferencial</b><small>Adulto mayor, gestante, persona con discapacidad o con niños en brazos</small></span></button>
      </div>
      <button class="btn btn-outline-secondary w-100" data-act="cerrarModal">Cancelar</button>`);
  },
  pausarCierre(d, b){
    clearTimeout(modalT);
    document.querySelector('#modal .barra').classList.add('pausa');
    b.disabled = true;
    b.textContent = 'Cierre pausado. Toque “Listo” cuando termine';
  },
  totemTipo(d){ const t = crearTurno(d.id, d.tipo); guardar(); mostrarTicket(t); },
  imprimir(d){
    const t = turno(d.id); if (!t) return; const a = area(t.areaId);
    document.getElementById('ticket-print').innerHTML = `<img src="img/logo.svg" alt=""><p><b>Clínica Tu Salud</b></p><p>Su turno</p>
      <div class="grande">${t.numero}</div><p><b>${a.nombre}</b>${t.tipo === 'preferencial' ? ' · Preferencial' : ''}</p>
      <p>${new Date(t.creado).toLocaleString('es-CO')}</p><p>Esté atento a la pantalla</p>`;
    const b = document.querySelector('#modal [data-act="pausarCierre"]');
    if (b && !b.disabled) ACT.pausarCierre(null, b);
    window.print();
  }
});
