import { CATALOGO, CATEGORIAS } from '../datos/residuos.js';
import { esc } from '../compartido/dom.js';
import { etiquetaFecha } from '../compartido/fecha.js';
import { insignia } from './categoria.js';
import { htmlFoto } from './foto-residuo.js';

export function htmlResultado(e, modo) {
  // Los escaneos anteriores conservan el nombre y la categoría de la muestra.
  const muestra = e.corregido ? null : CATALOGO.find((item) =>
    item.avisoPreparacion && item.nombre === e.nombre && item.categoria === e.categoria
  );
  const avisoPreparacion = muestra
    ? `<div class="alerta ambar"><p>${esc(muestra.avisoPreparacion)}</p></div>` : '';
  const alerta = e.especial
    ? `<div class="alerta ${e.categoria === 'mixto' ? 'ambar' : ''}" role="alert"><span class="icono" aria-hidden="true">⚠</span><div><strong>Residuo ${e.categoria === 'mixto' ? 'mixto' : 'peligroso'}</strong><p>Requiere tratamiento especial. Sigue los pasos con cuidado.</p></div></div>` : '';
  const pasos = (muestra?.pasos || e.pasos).map((p, i) => `<li><span class="numero">${i + 1}</span><div><strong>${esc(p[0])}</strong><span class="txt">${esc(p[1])}</span></div></li>`).join('');
  const botones = modo === 'detalle'
    ? `<button class="boton boton-peligro" id="btn-eliminar" type="button">Eliminar</button><a class="boton" href="escanear.html">Volver a escanear</a>`
    : `<a class="boton boton-borde" id="btn-corregir" href="corregir.html">Resultado incorrecto</a><button class="boton boton-borde" id="btn-confirmar" type="button"${e.confirmado ? ' disabled' : ''}>${e.confirmado ? '✓ Confirmado' : 'Resultado correcto'}</button><button class="boton" id="btn-guardar" type="button"${e.guardado ? ' disabled' : ''}>${e.guardado ? 'Guardado' : 'Guardar'}</button>`;
  return `<div class="resultado">
    <div class="foto-caja">${htmlFoto(e)}<div class="pie-foto">Residuo detectado<strong>${esc(e.nombre)}</strong></div></div>
    <div>
      ${alerta}
      <div class="panel">
        <div class="panel-titulo"><h1>${modo === 'detalle' ? 'Detalle del escaneo' : 'Resultado'}</h1>${insignia(e.categoria)}</div>
        ${e.corregido ? '<p class="aviso-corregido">✎ Categoría corregida por ti</p>' : ''}
        <dl class="datos">
          <div><dt>Material</dt><dd>${esc(e.material)}</dd></div>
          <div><dt>Contenedor</dt><dd>${esc(e.tacho)}</dd></div>
          <div><dt>Confianza</dt><dd>${e.confianza}%</dd></div>
          ${modo === 'detalle' ? `<div><dt>Fecha</dt><dd>${etiquetaFecha(e.ts)}</dd></div>` : ''}
        </dl>
      </div>
      <div class="panel"><h2>${muestra ? 'Antes de desecharlo' : '¿Cómo desecharlo?'}</h2>${avisoPreparacion}<ol class="pasos">${pasos}</ol></div>
      <div class="panel dato-ambiental"><span class="icono" aria-hidden="true">🌎</span><div><h2>Dato ambiental</h2><p>${esc(CATEGORIAS[e.categoria].dato)}</p></div></div>
      <div class="acciones">${botones}</div>
    </div>
  </div>`;
}
