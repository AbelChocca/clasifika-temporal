import '../compartido/arranque.js';
import { $, $$, esc } from '../compartido/dom.js';
import { PUNTOS, TIPOS } from '../datos/puntos.js';

function pantallaPuntos() {
  let filtro = 'todos', texto = '', abierto = null;
  $('#p-filtros').innerHTML = ['todos'].concat(Object.keys(TIPOS)).map((k) => `<button type="button" class="chip" data-f="${k}" aria-pressed="${k === 'todos'}">${k === 'todos' ? 'Todos' : TIPOS[k]}</button>`).join('');
  function pintar() {
    const lista = PUNTOS.filter((p) => (filtro === 'todos' || p.tipos.includes(filtro)) && (p.nombre + ' ' + p.zona).toLowerCase().includes(texto));
    $('#p-lista').innerHTML = lista.map((p) => `<article class="punto${p.id === abierto ? ' activo' : ''}" data-id="${p.id}">
      <h3>${esc(p.nombre)}</h3><p>${p.dist} · ${esc(p.horario)}</p>
      <div class="etiquetas">${p.tipos.map((t) => `<span>${TIPOS[t]}</span>`).join('')}</div>
      <button class="boton boton-borde boton-chico" type="button" data-ver="${p.id}" aria-expanded="${p.id === abierto}">Ver detalle</button>
      ${p.id === abierto ? `<div class="detalle"><p>Recibe: ${p.tipos.map((t) => TIPOS[t].toLowerCase()).join(', ')}.</p><p>Horario: ${esc(p.horario)}. Lleva tus residuos limpios y secos.</p></div>` : ''}</article>`).join('');
    $('#p-vacio').hidden = lista.length > 0;
    $$('.pin').forEach((n) => n.remove());
    const mapa = $('#mapa');
    lista.forEach((p) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'pin' + (p.id === abierto ? ' activo' : '');
      b.style.left = p.x + '%'; b.style.top = p.y + '%'; b.dataset.id = p.id; b.setAttribute('aria-label', p.nombre);
      mapa.appendChild(b);
    });
  }
  $('#p-filtros').addEventListener('click', (ev) => {
    const b = ev.target.closest('.chip'); if (!b) return;
    filtro = b.dataset.f; $$('#p-filtros .chip').forEach((c) => c.setAttribute('aria-pressed', c === b)); pintar();
  });
  $('#p-buscar').addEventListener('input', (ev) => { texto = ev.target.value.trim().toLowerCase(); pintar(); });
  $('#p-lista').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-ver]'); if (!b) return;
    const id = Number(b.dataset.ver); abierto = abierto === id ? null : id; pintar();
  });
  $('#mapa').addEventListener('click', (ev) => {
    const b = ev.target.closest('.pin'); if (!b) return;
    abierto = Number(b.dataset.id); pintar();
    const t = $(`.punto[data-id="${abierto}"]`); if (t) t.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  pintar();
}

pantallaPuntos();
