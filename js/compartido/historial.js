import { CATALOGO, CATEGORIAS } from '../datos/residuos.js';

export const LS_HIST = 'clasifika_historial';
export const SS_ACTUAL = 'clasifika_actual';

export function leer(almacen, clave) {
  try { return JSON.parse(almacen.getItem(clave)); } catch (e) { return null; }
}
export function escribir(almacen, clave, valor) {
  try { almacen.setItem(clave, JSON.stringify(valor)); return true; } catch (e) { return false; }
}
export function historial() { return leer(localStorage, LS_HIST) || []; }

export function crearEntrada(item, foto, ts, confianza) {
  const c = CATEGORIAS[item.categoria];
  return {
    id: 'e' + (ts || Date.now()) + Math.floor(Math.random() * 100),
    ts: ts || Date.now(), nombre: item.nombre, material: item.material, icono: item.icono,
    categoria: item.categoria, tacho: item.tacho || c.tacho, pasos: item.pasos || c.pasos,
    especial: !!item.especial, confianza: confianza || 86 + Math.floor(Math.random() * 13),
    foto: foto || '', corregido: false, guardado: false
  };
}

// Si es la primera visita, se cargan ejemplos (como en las pantallas de Figma)
export function iniciarHistorial() {
  if (localStorage.getItem(LS_HIST) !== null) return;
  const dia = 864e5, ahora = Date.now();
  const semilla = [['botella', 0, 96], ['platano', 0, 93], ['pila', 1, 91], ['pizza', 3, 88], ['snack', 4, 94]];
  const lista = semilla.map(([id, dias, conf], i) => {
    const e = crearEntrada(CATALOGO.find((x) => x.id === id), '', ahora - dias * dia - i * 6e5, conf);
    e.guardado = true; return e;
  });
  escribir(localStorage, LS_HIST, lista);
}
