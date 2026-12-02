import '../compartido/arranque.js';
import { $, $$, esc } from '../compartido/dom.js';
import { CATEGORIAS, ORDEN } from '../datos/residuos.js';
import { LS_HIST, escribir, historial } from '../compartido/historial.js';
import { etiquetaFecha } from '../compartido/fecha.js';
import { insignia } from '../componentes/categoria.js';
import { aviso } from '../componentes/aviso.js';

function pantallaHistorial() {
  let filtro = 'todos', texto = '';
  const cuerpo = $('#h-cuerpo');
  $('#h-filtros').innerHTML = ['todos'].concat(ORDEN).map((k) => `<button type="button" class="chip" data-f="${k}" aria-pressed="${k === 'todos'}">${k === 'todos' ? 'Todos' : CATEGORIAS[k].nombre}</button>`).join('');
  function pintar() {
    const todos = historial();
    const lista = todos.filter((e) => (filtro === 'todos' || e.categoria === filtro) && e.nombre.toLowerCase().includes(texto));
    $('#h-conteo').textContent = todos.length + (todos.length === 1 ? ' escaneo guardado' : ' escaneos guardados');
    cuerpo.innerHTML = lista.map((e) => `<tr>
      <td>${etiquetaFecha(e.ts)}</td>
      <td>${e.foto ? `<img class="mini" src="${e.foto}" alt="">` : `<span class="mini" aria-hidden="true">${e.icono || '📦'}</span>`}</td>
      <td>${esc(e.nombre)}</td><td>${insignia(e.categoria)}</td><td>${esc(e.tacho)}</td>
      <td><a class="boton boton-borde boton-chico" href="detalle.html?id=${encodeURIComponent(e.id)}">Ver<span class="solo-lector"> ${esc(e.nombre)}</span></a></td></tr>`).join('');
    $('#h-vacio').hidden = lista.length > 0;
  }
  $('#h-filtros').addEventListener('click', (ev) => {
    const b = ev.target.closest('.chip'); if (!b) return;
    filtro = b.dataset.f; $$('.chip').forEach((c) => c.setAttribute('aria-pressed', c === b)); pintar();
  });
  $('#h-buscar').addEventListener('input', (ev) => { texto = ev.target.value.trim().toLowerCase(); pintar(); });
  $('#h-borrar').addEventListener('click', () => {
    if (confirm('¿Borrar todo el historial de escaneos?')) { escribir(localStorage, LS_HIST, []); pintar(); aviso('Historial borrado'); }
  });
  pintar();
}

pantallaHistorial();
