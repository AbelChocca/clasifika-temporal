export function etiquetaFecha(ts) {
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const d = new Date(ts); d.setHours(0, 0, 0, 0);
  const dif = Math.round((hoy - d) / 864e5);
  if (dif <= 0) return 'Hoy';
  if (dif === 1) return 'Ayer';
  return d.toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit' });
}
