// Revisa de forma sencilla si la foto sirve: tamaño mínimo y brillo (ni muy oscura ni muy clara)
function evaluarCalidad(img) {
  if (Math.min(img.width, img.height) < 200) return 'La foto es muy pequeña. Acércate al residuo y toma otra foto.';
  const l = document.createElement('canvas'); l.width = l.height = 32;
  const c = l.getContext('2d'); c.drawImage(img, 0, 0, 32, 32);
  const d = c.getImageData(0, 0, 32, 32).data; let suma = 0;
  for (let i = 0; i < d.length; i += 4) suma += (d[i] + d[i + 1] + d[i + 2]) / 3;
  const brillo = suma / (d.length / 4);
  if (brillo < 40) return 'La foto está muy oscura. Busca más luz y toma otra foto.';
  if (brillo > 225) return 'La foto tiene demasiado brillo o reflejos. Cambia el ángulo y toma otra foto.';
  return '';
}

// Reduce la foto a una miniatura para guardarla sin llenar el navegador
export function miniatura(archivo, devolver) {
  const lector = new FileReader();
  lector.onload = () => {
    const img = new Image();
    img.onload = () => {
      const max = 360, k = Math.min(1, max / Math.max(img.width, img.height));
      const calidad = evaluarCalidad(img);
      const lienzo = document.createElement('canvas');
      lienzo.width = Math.round(img.width * k); lienzo.height = Math.round(img.height * k);
      lienzo.getContext('2d').drawImage(img, 0, 0, lienzo.width, lienzo.height);
      devolver(lienzo.toDataURL('image/jpeg', 0.7), calidad);
    };
    img.onerror = () => devolver('');
    img.src = lector.result;
  };
  lector.onerror = () => devolver('');
  lector.readAsDataURL(archivo);
}
