VISTAS.push(() => {
  const s = stats();
  document.querySelectorAll('[data-stat]').forEach(el => { const k = el.dataset.stat; el.textContent = k === 'prom' ? s.prom + ' min' : s[k]; });
});

const ESTADOS = {espera:'En espera', llamado:'Llamado', atencion:'En atención', finalizado:'Finalizado', no_presento:'No se presentó'};
function reporteCsv(){
  const h = ts => ts ? new Date(ts).toLocaleTimeString('es-CO', {hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false}) : '';
  const min = (a, b) => a && b ? Math.round((b - a) / 60000) : '';
  const filas = [['Turno', 'Área', 'Tipo', 'Estado', 'Ventanilla', 'Hora de llegada', 'Primer llamado', 'Espera (min)', 'Inicio de atención', 'Fin', 'Atención (min)', 'Veces llamado']];
  state.turnos.forEach(t => filas.push([
    t.numero, area(t.areaId).nombre, t.tipo === 'preferencial' ? 'Preferencial' : 'General', ESTADOS[t.estado] || t.estado,
    t.ventanilla || '', h(t.creado), h(t.primerLlamado), min(t.creado, t.primerLlamado), h(t.atendidoEn), h(t.finEn), min(t.atendidoEn, t.finEn), t.llamados
  ]));
  return filas.map(f => f.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(';')).join('\r\n');
}

Object.assign(ACT, {
  descargarCsv(){
    if (!state.turnos.length) return toast('Todavía no hay turnos hoy para el reporte');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + reporteCsv()], {type:'text/csv;charset=utf-8'}));
    a.download = `digiturno-${state.fecha}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('Reporte descargado');
  }
});
