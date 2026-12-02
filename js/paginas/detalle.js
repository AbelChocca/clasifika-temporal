import '../compartido/arranque.js';
import { $ } from '../compartido/dom.js';
import { LS_HIST, escribir, historial } from '../compartido/historial.js';
import { htmlResultado } from '../componentes/ficha-residuo.js';

function pantallaDetalle() {
  const id = new URLSearchParams(location.search).get('id');
  const e = historial().find((x) => x.id === id); const cont = $('#contenido-detalle');
  if (!e) { cont.innerHTML = '<p class="vacio">No encontramos ese escaneo. <a href="historial.html">Volver al historial</a></p>'; return; }
  cont.innerHTML = htmlResultado(e, 'detalle');
  $('#btn-eliminar').addEventListener('click', () => {
    if (!confirm('¿Eliminar este escaneo?')) return;
    escribir(localStorage, LS_HIST, historial().filter((x) => x.id !== id));
    location.href = 'historial.html';
  });
}

pantallaDetalle();
