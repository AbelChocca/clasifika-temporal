import { CATEGORIAS } from '../datos/residuos.js';

export const insignia = (cat) => { const c = CATEGORIAS[cat]; return `<span class="categoria ${c.clase}">${c.icono} ${c.nombre}</span>`; };
