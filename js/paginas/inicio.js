import '../compartido/arranque.js';
import { $ } from '../compartido/dom.js';
import { CATEGORIAS, ORDEN } from '../datos/residuos.js';
import { historial } from '../compartido/historial.js';

function pantallaInicio() {
  const lista = historial(); const total = lista.length;
  const aprov = lista.filter((e) => e.categoria === 'organico' || e.categoria === 'reciclable').length;
  const esp = lista.filter((e) => e.especial).length;
  $('#r-total').textContent = total;
  $('#r-aprov').textContent = total ? Math.round((aprov / total) * 100) + '%' : '0%';
  $('#r-esp').textContent = esp;
  const color = { organico: '', reciclable: '', noreciclable: 'gris', peligroso: 'rojo', mixto: 'ambar' };
  $('#r-barras').innerHTML = ORDEN.map((k) => {
    const n = lista.filter((e) => e.categoria === k).length;
    const pct = total ? (n / total) * 100 : 0;
    return `<div class="barra-fila"><span>${CATEGORIAS[k].icono} ${CATEGORIAS[k].nombre}</span><div class="pista"><i class="${color[k]}" style="width:${pct}%"></i></div><b>${n}</b></div>`;
  }).join('');
}

pantallaInicio();
