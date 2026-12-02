import '../compartido/arranque.js';
import { $ } from '../compartido/dom.js';
import { LS_HIST, SS_ACTUAL, escribir, historial, leer } from '../compartido/historial.js';
import { htmlResultado } from '../componentes/ficha-residuo.js';
import { aviso } from '../componentes/aviso.js';

function pantallaResultado() {
  const cont = $('#contenido-resultado'); const e = leer(sessionStorage, SS_ACTUAL);
  if (!e) { cont.innerHTML = '<p class="vacio">No hay ningún escaneo reciente. <a href="escanear.html">Escanear un residuo</a></p>'; return; }
  cont.innerHTML = htmlResultado(e, 'resultado');
  const c = $('#btn-confirmar');
  c.addEventListener('click', () => {
    e.confirmado = true; escribir(sessionStorage, SS_ACTUAL, e);
    if (e.guardado) { const l = historial(); const i = l.findIndex((x) => x.id === e.id); if (i >= 0) { l[i] = e; escribir(localStorage, LS_HIST, l); } }
    c.disabled = true; c.textContent = '✓ Confirmado'; aviso('Gracias, registramos que el resultado es correcto');
  });
  const g = $('#btn-guardar');
  g.addEventListener('click', () => {
    const lista = historial(); const i = lista.findIndex((x) => x.id === e.id);
    e.guardado = true;
    if (i >= 0) lista[i] = e; else lista.unshift(e);
    if (!escribir(localStorage, LS_HIST, lista)) { e.foto = ''; if (i >= 0) lista[i] = e; else lista[0] = e; escribir(localStorage, LS_HIST, lista); }
    escribir(sessionStorage, SS_ACTUAL, e);
    g.disabled = true; g.textContent = 'Guardado'; aviso('Guardado en tu historial');
    setTimeout(() => { location.href = 'historial.html'; }, 900);
  });
}

pantallaResultado();
