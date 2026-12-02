import '../compartido/arranque.js';
import { $, esc } from '../compartido/dom.js';
import { CATALOGO } from '../datos/residuos.js';
import { SS_ACTUAL, crearEntrada, escribir } from '../compartido/historial.js';
import { miniatura } from '../componentes/foto-escaneo.js';

function pantallaEscanear() {
  let foto = '', tieneFoto = false, temporizador = null;
  const previa = $('#previa'), vacia = $('#previa-vacia'), msg = $('#mensaje'), zona = $('#zona');
  const demo = $('#demo');
  demo.innerHTML = '<option value="">Automático (aleatorio)</option>' + CATALOGO.map((x) => `<option value="${x.id}">${x.icono} ${esc(x.nombre)}</option>`).join('');

  function mostrar(archivo) {
    if (!archivo || !archivo.type.startsWith('image/')) { msg.textContent = 'El archivo debe ser una imagen.'; return; }
    msg.textContent = '';
    miniatura(archivo, (url, problema) => {
      if (problema) { quitar(); msg.textContent = problema; return; }
      foto = url; tieneFoto = true;
      if (url) { previa.src = url; previa.hidden = false; vacia.hidden = true; }
      $('#btn-cancelar').hidden = false;
    });
  }
  function quitar() {
    foto = ''; tieneFoto = false; previa.hidden = true; previa.removeAttribute('src');
    vacia.hidden = false; $('#btn-cancelar').hidden = true;
    $('#foto-camara').value = ''; $('#foto-archivo').value = ''; msg.textContent = '';
  }
  $('#btn-camara').addEventListener('click', () => $('#foto-camara').click());
  $('#btn-subir').addEventListener('click', () => $('#foto-archivo').click());
  $('#foto-camara').addEventListener('change', (ev) => mostrar(ev.target.files[0]));
  $('#foto-archivo').addEventListener('change', (ev) => mostrar(ev.target.files[0]));
  $('#btn-cancelar').addEventListener('click', quitar);
  ['dragenter', 'dragover'].forEach((n) => zona.addEventListener(n, (ev) => { ev.preventDefault(); zona.classList.add('arrastrando'); }));
  ['dragleave', 'drop'].forEach((n) => zona.addEventListener(n, (ev) => { ev.preventDefault(); zona.classList.remove('arrastrando'); }));
  zona.addEventListener('drop', (ev) => mostrar(ev.dataTransfer.files[0]));

  $('#btn-analizar').addEventListener('click', () => {
    if (!tieneFoto && !demo.value) { msg.textContent = 'Toma o sube una foto, o elige un residuo de demostración.'; return; }
    msg.textContent = '';
    $('#vista-captura').hidden = true; $('#vista-proceso').hidden = false;
    const barra = $('#barra'), caja = $('.progreso'); let p = 0;
    temporizador = setInterval(() => {
      p += 8; barra.style.width = Math.min(p, 100) + '%'; caja.setAttribute('aria-valuenow', Math.min(p, 100));
      if (p >= 100) {
        clearInterval(temporizador);
        const item = demo.value ? CATALOGO.find((x) => x.id === demo.value) : CATALOGO[Math.floor(Math.random() * CATALOGO.length)];
        escribir(sessionStorage, SS_ACTUAL, crearEntrada(item, foto));
        location.href = 'resultado.html';
      }
    }, 200);
  });
  $('#btn-cancelar-proceso').addEventListener('click', () => {
    clearInterval(temporizador); $('#barra').style.width = '0';
    $('#vista-proceso').hidden = true; $('#vista-captura').hidden = false;
  });
}

pantallaEscanear();
