// main.js - Clasifika (menú + lógica de las pantallas)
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

// ==========================================================================
// app.js - Lógica de Clasifika (prototipo sin servidor)
// PASO 1: datos (categorías y catálogo)   PASO 2: historial en localStorage
// PASO 3: funciones comunes               PASO 4: una función por pantalla
// ==========================================================================
(function () {
  'use strict';

  /* ---------- PASO 1. Datos ---------- */
  const CATEGORIAS = {
    organico:     { nombre: 'Orgánico',      icono: '🍃', clase: 'cat-organico',     tacho: 'Tacho verde (orgánicos)',
                    desc: 'Restos de comida y cáscaras.', dato: 'Separados, los orgánicos se pueden convertir en compost y no generan malos olores ni lixiviados en el relleno.', ejemplos: ['Cáscaras de fruta', 'Restos de verduras', 'Borra de café'],
                    pasos: [['Retira envases', 'Separa bolsas o empaques de los restos.'], ['Escurre', 'Quita el exceso de líquido.'], ['Deposita', 'Colócalo en el tacho de orgánicos.']] },
    reciclable:   { nombre: 'Reciclable',    icono: '✓',  clase: 'cat-reciclable',   tacho: 'Tacho de reciclaje',
                    desc: 'Plástico, vidrio, papel y cartón limpios.', dato: 'Reciclar un material limpio evita extraer materia prima nueva y reduce los residuos que llegan al relleno.', ejemplos: ['Botellas PET', 'Cartón limpio', 'Latas y frascos'],
                    pasos: [['Límpialo', 'Enjuaga los restos de comida o líquido.'], ['Sepáralo', 'Retira tapas o etiquetas si puedes.'], ['Deposítalo', 'Colócalo en el tacho de reciclaje.']] },
    noreciclable: { nombre: 'No reciclable', icono: '✕',  clase: 'cat-noreciclable', tacho: 'Tacho negro (no aprovechables)',
                    desc: 'Envolturas y residuos sin reciclaje posible.', dato: 'Mezclarlos con reciclables los contamina; depositarlos solos en el tacho negro protege el material aprovechable.', ejemplos: ['Envolturas de snacks', 'Tecnopor', 'Papel higiénico'],
                    pasos: [['Revisa', 'Confirma que no tenga material reciclable pegado.'], ['Agrúpalo', 'Mételo en una bolsa cerrada.'], ['Deposítalo', 'Colócalo en el tacho negro.']] },
    peligroso:    { nombre: 'Peligroso',     icono: '⚠',  clase: 'cat-peligroso',    tacho: 'Punto de acopio especial',
                    desc: 'Pilas, medicinas y residuos contaminados.', dato: 'Contienen sustancias que pueden contaminar el suelo y el agua si se botan con la basura común.', ejemplos: ['Pilas y baterías', 'Medicinas vencidas', 'Focos fluorescentes'],
                    pasos: [['No lo mezcles', 'Nunca lo botes con la basura común.'], ['Guárdalo aparte', 'Usa un recipiente cerrado y seco.'], ['Llévalo a un punto de acopio', 'Busca el más cercano en Puntos de reciclaje.']] },
    mixto:        { nombre: 'Mixto',         icono: '🔀',  clase: 'cat-mixto',        tacho: 'Separar antes de desechar',
                    desc: 'Varios materiales o restos de comida.', dato: 'Un envase con restos de comida contamina el material reciclable; separar las partes evita perderlo todo.', ejemplos: ['Caja de pizza con grasa', 'Envases multicapa'],
                    pasos: [['Separa los materiales', 'Divide la parte limpia de la sucia.'], ['Clasifica cada parte', 'Cada material va a su tacho.'], ['Deposita', 'Lo que no se pueda separar va al tacho negro.']] }
  };
  const ORDEN = ['organico', 'reciclable', 'noreciclable', 'peligroso', 'mixto'];

  const CATALOGO = [
    { id: 'botella', nombre: 'Botella de plástico', material: 'Plástico PET', categoria: 'reciclable', icono: '🍶', tacho: 'Tacho de plásticos',
      pasos: [['Límpiala', 'Enjuaga los restos de líquido.'], ['Aplástala', 'Reduce su volumen y ponle la tapa.'], ['Deposítala', 'Colócala en el tacho de plásticos.']] },
    { id: 'envase-con-restos', nombre: 'Envase de plástico con restos de comida', material: 'Plástico rígido', categoria: 'reciclable', icono: '🥣',
      tacho: 'Tacho de plásticos, solo limpio y seco',
      avisoPreparacion: 'Mantén el envase separado de los reciclables mientras tenga restos de comida.',
      pasos: [
        ['Retira los restos de comida', 'Sepáralos del envase. Colócalos con los orgánicos si tu municipio los recoge.'],
        ['Enjuaga y deja secar', 'Quita los restos adheridos y deja escurrir el envase hasta que esté seco.'],
        ['Revisa antes de depositarlo', 'Si quedó limpio y seco y tu programa acepta ese plástico, ponlo con los plásticos reciclables. Si sigue sucio o tu programa no lo acepta, deséchalo con los residuos no aprovechables.']
      ] },
    { id: 'carton', nombre: 'Caja de cartón', material: 'Cartón', categoria: 'reciclable', icono: '📦', tacho: 'Tacho de papel y cartón',
      pasos: [['Quita cintas y grapas', 'Deja solo el cartón.'], ['Aplánala', 'Desármala para ahorrar espacio.'], ['Deposítala', 'Colócala en el tacho de papel y cartón.']] },
    { id: 'lata', nombre: 'Lata de conserva', material: 'Metal', categoria: 'reciclable', icono: '🥫', tacho: 'Tacho de metales',
      pasos: [['Vacíala', 'Retira todo el contenido.'], ['Enjuágala', 'Que no queden restos de comida.'], ['Deposítala', 'Colócala en el tacho de metales.']] },
    { id: 'platano', nombre: 'Cáscara de plátano', material: 'Resto de fruta', categoria: 'organico', icono: '🍌', tacho: 'Tacho verde (orgánicos)' },
    { id: 'snack', nombre: 'Envoltura de snack', material: 'Plástico multicapa', categoria: 'noreciclable', icono: '🍟', tacho: 'Tacho negro (no aprovechables)' },
    { id: 'tecnopor', nombre: 'Bandeja de tecnopor', material: 'Poliestireno expandido', categoria: 'noreciclable', icono: '🥡', tacho: 'Tacho negro (no aprovechables)' },
    { id: 'pila', nombre: 'Pila usada', material: 'Metales pesados', categoria: 'peligroso', icono: '🔋', tacho: 'Punto de acopio de pilas', especial: true },
    { id: 'medicina', nombre: 'Medicina vencida', material: 'Residuo farmacéutico', categoria: 'peligroso', icono: '💊', tacho: 'Punto de acopio especial', especial: true },
    { id: 'pizza', nombre: 'Caja de pizza con grasa', material: 'Cartón + restos de comida', categoria: 'mixto', icono: '🍕', tacho: 'Separar antes de desechar', especial: true,
      avisoPreparacion: 'Separa el cartón con grasa para evitar que ensucie el cartón limpio.',
      pasos: [
        ['Retira los restos de pizza', 'Sepáralos del cartón. Colócalos con los orgánicos si tu municipio los recoge.'],
        ['Separa el cartón limpio y seco', 'Coloca las partes sin grasa con el papel y cartón reciclables.'],
        ['Desecha aparte el cartón con grasa', 'Colócalo con los residuos no aprovechables, salvo que tu programa de orgánicos acepte cartón grasoso.']
      ] },
    { id: 'tetrapak', nombre: 'Envase multicapa', material: 'Cartón, plástico y aluminio', categoria: 'mixto', icono: '🧃', tacho: 'Separar antes de desechar', especial: true }
  ];

  const PUNTOS = [
    { id: 1, nombre: 'Punto 1 · Parque Central', zona: 'Parque Central', dist: '0.4 km', horario: 'Lun-Sáb · 8:00-18:00', tipos: ['plastico', 'vidrio', 'papel'], x: 30, y: 36 },
    { id: 2, nombre: 'Punto 2 · Mercado Municipal', zona: 'Mercado', dist: '0.9 km', horario: 'Todos los días · 6:00-14:00', tipos: ['organico', 'plastico'], x: 64, y: 62 },
    { id: 3, nombre: 'Punto 3 · Centro Comunal', zona: 'Centro Comunal', dist: '1.2 km', horario: 'Lun-Vie · 9:00-17:00', tipos: ['pilas', 'papel'], x: 76, y: 26 },
    { id: 4, nombre: 'Punto 4 · Colegio (sede norte)', zona: 'Colegio', dist: '1.6 km', horario: 'Lun-Vie · 7:30-15:00', tipos: ['papel', 'plastico'], x: 20, y: 72 },
    { id: 5, nombre: 'Punto 5 · Biohuerto Vecinal', zona: 'Biohuerto', dist: '2.1 km', horario: 'Sáb-Dom · 8:00-12:00', tipos: ['organico'], x: 50, y: 14 }
  ];
  const TIPOS = { plastico: 'Plástico', vidrio: 'Vidrio', papel: 'Papel y cartón', organico: 'Orgánico', pilas: 'Pilas' };

  /* ---------- PASO 2. Historial (localStorage) ---------- */
  const LS_HIST = 'clasifika_historial';
  const SS_ACTUAL = 'clasifika_actual';

  function leer(almacen, clave) {
    try { return JSON.parse(almacen.getItem(clave)); } catch (e) { return null; }
  }
  function escribir(almacen, clave, valor) {
    try { almacen.setItem(clave, JSON.stringify(valor)); return true; } catch (e) { return false; }
  }
  function historial() { return leer(localStorage, LS_HIST) || []; }

  function crearEntrada(item, foto, ts, confianza) {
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
  function iniciarHistorial() {
    if (localStorage.getItem(LS_HIST) !== null) return;
    const dia = 864e5, ahora = Date.now();
    const semilla = [['botella', 0, 96], ['platano', 0, 93], ['pila', 1, 91], ['pizza', 3, 88], ['snack', 4, 94]];
    const lista = semilla.map(([id, dias, conf], i) => {
      const e = crearEntrada(CATALOGO.find((x) => x.id === id), '', ahora - dias * dia - i * 6e5, conf);
      e.guardado = true; return e;
    });
    escribir(localStorage, LS_HIST, lista);
  }

  /* ---------- PASO 3. Funciones comunes ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const insignia = (cat) => { const c = CATEGORIAS[cat]; return `<span class="categoria ${c.clase}">${c.icono} ${c.nombre}</span>`; };

  function aviso(texto) {
    const a = $('#aviso'); if (!a) return;
    a.textContent = texto; a.classList.add('visible');
    setTimeout(() => a.classList.remove('visible'), 2200);
  }

  function etiquetaFecha(ts) {
    const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    const d = new Date(ts); d.setHours(0, 0, 0, 0);
    const dif = Math.round((hoy - d) / 864e5);
    if (dif <= 0) return 'Hoy';
    if (dif === 1) return 'Ayer';
    return d.toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit' });
  }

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
  function miniatura(archivo, devolver) {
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

  function htmlFoto(e) {
    return e.foto
      ? `<img src="${e.foto}" alt="Foto del residuo: ${esc(e.nombre)}">`
      : `<div class="foto-vacia" role="img" aria-label="Sin foto, ícono de ${esc(e.nombre)}">${e.icono || '📦'}</div>`;
  }

  // Pantalla de resultado, usada por Resultado (04/05) y Detalle (08)
  function htmlResultado(e, modo) {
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

  /* ---------- PASO 4. Pantallas ---------- */

  // 01 Inicio: resumen del historial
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

  // 02 Escanear + 03 Procesando
  function pantallaEscanear() {
    let foto = '', tieneFoto = false, temporizador = null;
    const previa = $('#previa'), vacia = $('#previa-vacia'), msg = $('#mensaje'), zona = $('#zona');
    const demo = $('#demo');
    demo.innerHTML = '<option value="">Automático (aleatorio)</option>' + CATALOGO.map((x) => `<option value="${x.id}">${x.icono} ${esc(x.nombre)}</option>`).join('');

    function mostrar(archivo) {
      if (!archivo || !archivo.type.startsWith('image/')) { msg.textContent = 'El archivo debe ser una imagen.'; return; }
      msg.textContent = '';
      miniatura(archivo, (url, problema) => {
        if (problema) { quitar(); msg.textContent = problema; return; }
        foto = url; tieneFoto = true;
        if (url) { previa.src = url; previa.hidden = false; vacia.hidden = true; }
        $('#btn-cancelar').hidden = false;
      });
    }
    function quitar() {
      foto = ''; tieneFoto = false; previa.hidden = true; previa.removeAttribute('src');
      vacia.hidden = false; $('#btn-cancelar').hidden = true;
      $('#foto-camara').value = ''; $('#foto-archivo').value = ''; msg.textContent = '';
    }
    $('#btn-camara').addEventListener('click', () => $('#foto-camara').click());
    $('#btn-subir').addEventListener('click', () => $('#foto-archivo').click());
    $('#foto-camara').addEventListener('change', (ev) => mostrar(ev.target.files[0]));
    $('#foto-archivo').addEventListener('change', (ev) => mostrar(ev.target.files[0]));
    $('#btn-cancelar').addEventListener('click', quitar);
    ['dragenter', 'dragover'].forEach((n) => zona.addEventListener(n, (ev) => { ev.preventDefault(); zona.classList.add('arrastrando'); }));
    ['dragleave', 'drop'].forEach((n) => zona.addEventListener(n, (ev) => { ev.preventDefault(); zona.classList.remove('arrastrando'); }));
    zona.addEventListener('drop', (ev) => mostrar(ev.dataTransfer.files[0]));

    $('#btn-analizar').addEventListener('click', () => {
      if (!tieneFoto && !demo.value) { msg.textContent = 'Toma o sube una foto, o elige un residuo de demostración.'; return; }
      msg.textContent = '';
      $('#vista-captura').hidden = true; $('#vista-proceso').hidden = false;
      const barra = $('#barra'), caja = $('.progreso'); let p = 0;
      temporizador = setInterval(() => {
        p += 8; barra.style.width = Math.min(p, 100) + '%'; caja.setAttribute('aria-valuenow', Math.min(p, 100));
        if (p >= 100) {
          clearInterval(temporizador);
          const item = demo.value ? CATALOGO.find((x) => x.id === demo.value) : CATALOGO[Math.floor(Math.random() * CATALOGO.length)];
          escribir(sessionStorage, SS_ACTUAL, crearEntrada(item, foto));
          location.href = 'resultado.html';
        }
      }, 200);
    });
    $('#btn-cancelar-proceso').addEventListener('click', () => {
      clearInterval(temporizador); $('#barra').style.width = '0';
      $('#vista-proceso').hidden = true; $('#vista-captura').hidden = false;
    });
  }

  // 04 Resultado / 05 Resultado especial
  function pantallaResultado() {
    const cont = $('#contenido-resultado'); const e = leer(sessionStorage, SS_ACTUAL);
    if (!e) { cont.innerHTML = '<p class="vacio">No hay ningún escaneo reciente. <a href="escanear.html">Escanear un residuo</a></p>'; return; }
    cont.innerHTML = htmlResultado(e, 'resultado');
    const c = $('#btn-confirmar');
    c.addEventListener('click', () => {
      e.confirmado = true; escribir(sessionStorage, SS_ACTUAL, e);
      if (e.guardado) { const l = historial(); const i = l.findIndex((x) => x.id === e.id); if (i >= 0) { l[i] = e; escribir(localStorage, LS_HIST, l); } }
      c.disabled = true; c.textContent = '✓ Confirmado'; aviso('Gracias, registramos que el resultado es correcto');
    });
    const g = $('#btn-guardar');
    g.addEventListener('click', () => {
      const lista = historial(); const i = lista.findIndex((x) => x.id === e.id);
      e.guardado = true;
      if (i >= 0) lista[i] = e; else lista.unshift(e);
      if (!escribir(localStorage, LS_HIST, lista)) { e.foto = ''; if (i >= 0) lista[i] = e; else lista[0] = e; escribir(localStorage, LS_HIST, lista); }
      escribir(sessionStorage, SS_ACTUAL, e);
      g.disabled = true; g.textContent = 'Guardado'; aviso('Guardado en tu historial');
      setTimeout(() => { location.href = 'historial.html'; }, 900);
    });
  }

  // 06 Corregir
  function pantallaCorregir() {
    const e = leer(sessionStorage, SS_ACTUAL);
    if (!e) { $('#zona-corregir').innerHTML = '<p class="vacio">No hay ningún escaneo para corregir. <a href="escanear.html">Escanear un residuo</a></p>'; return; }
    $('#corregir-foto').innerHTML = `<div class="foto-caja">${htmlFoto(e)}<div class="pie-foto">Resultado actual<strong>${esc(e.nombre)} · ${CATEGORIAS[e.categoria].nombre}</strong></div></div>`;
    const cats = ['organico', 'reciclable', 'noreciclable', 'peligroso'];
    $('#opciones').innerHTML = cats.map((k) => `<label class="opcion${k === e.categoria ? ' seleccionada' : ''}"><input type="radio" name="cat" value="${k}"${k === e.categoria ? ' checked' : ''}><span>${insignia(k)}<small>${CATEGORIAS[k].desc}</small></span></label>`).join('');
    $$('.opcion input').forEach((r) => r.addEventListener('change', () => {
      $$('.opcion').forEach((o) => o.classList.toggle('seleccionada', o.querySelector('input').checked));
    }));
    $('#btn-guardar-corr').addEventListener('click', () => {
      const k = ($('.opcion input:checked') || {}).value || e.categoria; const c = CATEGORIAS[k];
      const nombre = $('#nombre-corr').value.trim();
      Object.assign(e, { categoria: k, tacho: c.tacho, pasos: c.pasos, especial: k === 'peligroso', corregido: true, confianza: 100 });
      if (nombre) e.nombre = nombre;
      escribir(sessionStorage, SS_ACTUAL, e);
      if (e.guardado) { const l = historial(); const i = l.findIndex((x) => x.id === e.id); if (i >= 0) { l[i] = e; escribir(localStorage, LS_HIST, l); } }
      aviso('Corrección guardada'); setTimeout(() => { location.href = 'resultado.html'; }, 700);
    });
  }

  // 07 Historial
  function pantallaHistorial() {
    let filtro = 'todos', texto = '';
    const cuerpo = $('#h-cuerpo');
    $('#h-filtros').innerHTML = ['todos'].concat(ORDEN).map((k) => `<button type="button" class="chip" data-f="${k}" aria-pressed="${k === 'todos'}">${k === 'todos' ? 'Todos' : CATEGORIAS[k].nombre}</button>`).join('');
    function pintar() {
      const todos = historial();
      const lista = todos.filter((e) => (filtro === 'todos' || e.categoria === filtro) && e.nombre.toLowerCase().includes(texto));
      $('#h-conteo').textContent = todos.length + (todos.length === 1 ? ' escaneo guardado' : ' escaneos guardados');
      cuerpo.innerHTML = lista.map((e) => `<tr>
        <td>${etiquetaFecha(e.ts)}</td>
        <td>${e.foto ? `<img class="mini" src="${e.foto}" alt="">` : `<span class="mini" aria-hidden="true">${e.icono || '📦'}</span>`}</td>
        <td>${esc(e.nombre)}</td><td>${insignia(e.categoria)}</td><td>${esc(e.tacho)}</td>
        <td><a class="boton boton-borde boton-chico" href="detalle.html?id=${encodeURIComponent(e.id)}">Ver<span class="solo-lector"> ${esc(e.nombre)}</span></a></td></tr>`).join('');
      $('#h-vacio').hidden = lista.length > 0;
    }
    $('#h-filtros').addEventListener('click', (ev) => {
      const b = ev.target.closest('.chip'); if (!b) return;
      filtro = b.dataset.f; $$('.chip').forEach((c) => c.setAttribute('aria-pressed', c === b)); pintar();
    });
    $('#h-buscar').addEventListener('input', (ev) => { texto = ev.target.value.trim().toLowerCase(); pintar(); });
    $('#h-borrar').addEventListener('click', () => {
      if (confirm('¿Borrar todo el historial de escaneos?')) { escribir(localStorage, LS_HIST, []); pintar(); aviso('Historial borrado'); }
    });
    pintar();
  }

  // 08 Detalle
  function pantallaDetalle() {
    const id = new URLSearchParams(location.search).get('id');
    const e = historial().find((x) => x.id === id); const cont = $('#contenido-detalle');
    if (!e) { cont.innerHTML = '<p class="vacio">No encontramos ese escaneo. <a href="historial.html">Volver al historial</a></p>'; return; }
    cont.innerHTML = htmlResultado(e, 'detalle');
    $('#btn-eliminar').addEventListener('click', () => {
      if (!confirm('¿Eliminar este escaneo?')) return;
      escribir(localStorage, LS_HIST, historial().filter((x) => x.id !== id));
      location.href = 'historial.html';
    });
  }

  // 09 Puntos de reciclaje
  function pantallaPuntos() {
    let filtro = 'todos', texto = '', abierto = null;
    $('#p-filtros').innerHTML = ['todos'].concat(Object.keys(TIPOS)).map((k) => `<button type="button" class="chip" data-f="${k}" aria-pressed="${k === 'todos'}">${k === 'todos' ? 'Todos' : TIPOS[k]}</button>`).join('');
    function pintar() {
      const lista = PUNTOS.filter((p) => (filtro === 'todos' || p.tipos.includes(filtro)) && (p.nombre + ' ' + p.zona).toLowerCase().includes(texto));
      $('#p-lista').innerHTML = lista.map((p) => `<article class="punto${p.id === abierto ? ' activo' : ''}" data-id="${p.id}">
        <h3>${esc(p.nombre)}</h3><p>${p.dist} · ${esc(p.horario)}</p>
        <div class="etiquetas">${p.tipos.map((t) => `<span>${TIPOS[t]}</span>`).join('')}</div>
        <button class="boton boton-borde boton-chico" type="button" data-ver="${p.id}" aria-expanded="${p.id === abierto}">Ver detalle</button>
        ${p.id === abierto ? `<div class="detalle"><p>Recibe: ${p.tipos.map((t) => TIPOS[t].toLowerCase()).join(', ')}.</p><p>Horario: ${esc(p.horario)}. Lleva tus residuos limpios y secos.</p></div>` : ''}</article>`).join('');
      $('#p-vacio').hidden = lista.length > 0;
      $$('.pin').forEach((n) => n.remove());
      const mapa = $('#mapa');
      lista.forEach((p) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'pin' + (p.id === abierto ? ' activo' : '');
        b.style.left = p.x + '%'; b.style.top = p.y + '%'; b.dataset.id = p.id; b.setAttribute('aria-label', p.nombre);
        mapa.appendChild(b);
      });
    }
    $('#p-filtros').addEventListener('click', (ev) => {
      const b = ev.target.closest('.chip'); if (!b) return;
      filtro = b.dataset.f; $$('#p-filtros .chip').forEach((c) => c.setAttribute('aria-pressed', c === b)); pintar();
    });
    $('#p-buscar').addEventListener('input', (ev) => { texto = ev.target.value.trim().toLowerCase(); pintar(); });
    $('#p-lista').addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-ver]'); if (!b) return;
      const id = Number(b.dataset.ver); abierto = abierto === id ? null : id; pintar();
    });
    $('#mapa').addEventListener('click', (ev) => {
      const b = ev.target.closest('.pin'); if (!b) return;
      abierto = Number(b.dataset.id); pintar();
      const t = $(`.punto[data-id="${abierto}"]`); if (t) t.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
    pintar();
  }

  // 10 Ayuda
  function pantallaAyuda() {
    $('#guia').innerHTML = ['organico', 'reciclable', 'noreciclable', 'peligroso'].map((k) => `<article class="tarjeta">${insignia(k)}<p style="margin-top:.7rem">${CATEGORIAS[k].desc}</p><strong style="font-size:.85rem">${esc(CATEGORIAS[k].tacho)}</strong><ul class="guia-ej">${CATEGORIAS[k].ejemplos.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></article>`).join('');
  }

  /* ---------- Arranque ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    iniciarHistorial();
    const pantallas = { inicio: pantallaInicio, escanear: pantallaEscanear, resultado: pantallaResultado, corregir: pantallaCorregir, historial: pantallaHistorial, detalle: pantallaDetalle, puntos: pantallaPuntos, ayuda: pantallaAyuda };
    const f = pantallas[document.body.dataset.pagina]; if (f) f();
  });
})();
