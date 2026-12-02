import { esc } from '../compartido/dom.js';

export function htmlFoto(e) {
  return e.foto
    ? `<img src="${e.foto}" alt="Foto del residuo: ${esc(e.nombre)}">`
    : `<div class="foto-vacia" role="img" aria-label="Sin foto, ícono de ${esc(e.nombre)}">${e.icono || '📦'}</div>`;
}
