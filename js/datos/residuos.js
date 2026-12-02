export const CATEGORIAS = {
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
export const ORDEN = ['organico', 'reciclable', 'noreciclable', 'peligroso', 'mixto'];

export const CATALOGO = [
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
