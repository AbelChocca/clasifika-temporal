import { $ } from '../compartido/dom.js';

export function aviso(texto) {
  const a = $('#aviso'); if (!a) return;
  a.textContent = texto; a.classList.add('visible');
  setTimeout(() => a.classList.remove('visible'), 2200);
}
