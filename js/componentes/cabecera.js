// Menú hamburguesa (solo se ve en celular). Abre y cierra el menú.
const botonMenu = document.querySelector('.menu-hamburguesa');
const navegacion = document.querySelector('#navegacion');

if (botonMenu && navegacion) {
  botonMenu.addEventListener('click', () => {
    const abierto = navegacion.classList.toggle('activo');
    botonMenu.setAttribute('aria-expanded', abierto);
  });
  // Al elegir una opción, el menú se cierra
  navegacion.querySelectorAll('a').forEach((enlace) => {
    enlace.addEventListener('click', () => {
      navegacion.classList.remove('activo');
      botonMenu.setAttribute('aria-expanded', 'false');
    });
  });
}
