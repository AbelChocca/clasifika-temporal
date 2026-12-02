import '../compartido/arranque.js';
import { $, $$, esc } from '../compartido/dom.js';
import { CATEGORIAS } from '../datos/residuos.js';
import { LS_HIST, SS_ACTUAL, escribir, historial, leer } from '../compartido/historial.js';
import { insignia } from '../componentes/categoria.js';
import { htmlFoto } from '../componentes/foto-residuo.js';
import { aviso } from '../componentes/aviso.js';

function pantallaCorregir() {
  const e = leer(sessionStorage, SS_ACTUAL);
  if (!e) { $('#zona-corregir').innerHTML = '<p class="vacio">No hay ningún escaneo para corregir. <a href="escanear.html">Escanear un residuo</a></p>'; return; }
  $('#corregir-foto').innerHTML = `<div class="foto-caja">${htmlFoto(e)}<div class="pie-foto">Resultado actual<strong>${esc(e.nombre)} · ${CATEGORIAS[e.categoria].nombre}</strong></div></div>`;
  const cats = ['organico', 'reciclable', 'noreciclable', 'peligroso'];
  $('#opciones').innerHTML = cats.map((k) => `<label class="opcion${k === e.categoria ? ' seleccionada' : ''}"><input type="radio" name="cat" value="${k}"${k === e.categoria ? ' checked' : ''}><span>${insignia(k)}<small>${CATEGORIAS[k].desc}</small></span></label>`).join('');
  $$('.opcion input').forEach((r) => r.addEventListener('change', () => {
    $$('.opcion').forEach((o) => o.classList.toggle('seleccionada', o.querySelector('input').checked));
  }));
  $('#btn-guardar-corr').addEventListener('click', () => {
    const k = ($('.opcion input:checked') || {}).value || e.categoria; const c = CATEGORIAS[k];
    const nombre = $('#nombre-corr').value.trim();
    Object.assign(e, { categoria: k, tacho: c.tacho, pasos: c.pasos, especial: k === 'peligroso', corregido: true, confianza: 100 });
    if (nombre) e.nombre = nombre;
    escribir(sessionStorage, SS_ACTUAL, e);
    if (e.guardado) { const l = historial(); const i = l.findIndex((x) => x.id === e.id); if (i >= 0) { l[i] = e; escribir(localStorage, LS_HIST, l); } }
    aviso('Corrección guardada'); setTimeout(() => { location.href = 'resultado.html'; }, 700);
  });
}

pantallaCorregir();
