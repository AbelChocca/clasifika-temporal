import '../compartido/arranque.js';
import { $, esc } from '../compartido/dom.js';
import { CATEGORIAS } from '../datos/residuos.js';
import { insignia } from '../componentes/categoria.js';

function pantallaAyuda() {
  $('#guia').innerHTML = ['organico', 'reciclable', 'noreciclable', 'peligroso'].map((k) => `<article class="tarjeta">${insignia(k)}<p style="margin-top:.7rem">${CATEGORIAS[k].desc}</p><strong style="font-size:.85rem">${esc(CATEGORIAS[k].tacho)}</strong><ul class="guia-ej">${CATEGORIAS[k].ejemplos.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></article>`).join('');
}

pantallaAyuda();
