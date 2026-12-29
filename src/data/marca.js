// Guía de identidad visual personal de Alejandro Martí.
// Pensada para que él la revise y deje feedback: cada apartado es editable aquí.

export const marca = {
  titulo: 'Identidad de marca personal',
  descripcion:
    'La raya Oxford: un hilo que recorre tres empresas, la ciencia, el deporte y la cocina, y que ordena cómo se ve Alejandro Martí fuera del despacho.',
  concepto: {
    titular: 'Una camisa Oxford',
    cuerpo:
      'El sistema parte de la raya vertical de una camisa Oxford. Es tejido, no adorno: una tela honesta que viaja de una farmacia a un pódium, de una reunión con inversores a un amanecer en la sierra. Cada empresa de Alejandro (Votum Labs, Rumm, Il Marchigiano) tiene su propia tela, con rayas de distinto ancho y color, pero todas comparten el mismo hilo.',
    principios: [
      ['Claridad primero', 'Decir lo justo, con palabras simples y una tipografía que se entienda al primer vistazo.'],
      ['Oficio', 'Nada queda a medias: cada franja mide, cada cifra está contrastada, cada foto está donde tiene que estar.'],
      ['Alma mediterránea', 'Azul Oxford, luz blanca y el toque cálido del papel. Nada estridente, nada despersonalizado.'],
    ],
  },
  paleta: [
    { nombre: 'Tinta', valor: '#0e2240', uso: 'Titulares y texto largo. Da peso y seriedad.', tono: 'oscuro' },
    { nombre: 'Azul Oxford', valor: '#1f55a8', uso: 'Color principal. Portadas, botones y cifras clave.', tono: 'oscuro' },
    { nombre: 'Azul raya', valor: '#2a63ba', uso: 'La raya del tejido en portada y en el isotipo.', tono: 'oscuro' },
    { nombre: 'Oxford claro', valor: '#c4d8f2', uso: 'Fondos suaves, atascos y artículos.', tono: 'claro' },
    { nombre: 'Blanco', valor: '#ffffff', uso: 'Fondo general y superficies limpias.', tono: 'claro' },
    { nombre: 'Gris', valor: '#4b5a72', uso: 'Metadatos, pies y texto de apoyo.', tono: 'oscuro' },
  ],
  tipografia: {
    nombre: 'Mona Sans Variable',
    descripcion:
      'Una sans serif variable con eje de ancho (wdth). Permite usar la misma familia en textos largos y en titulares ensanchados al 112%, con peso 680–700. Así la web mantiene coherencia sin cargar múltiples fuentes.',
    usos: [
      ['Titular', '112% ancho · peso 680 · interletraje −0.03em', 'display'],
      ['Subtítulo', '100% ancho · peso 650 · interletraje −0.01em', 'subtitle'],
      ['Cuerpo', '100% ancho · peso 400 · interlínea 1.6', 'body'],
      ['Firma', '112% ancho · peso 700 · interletraje −0.02em', 'firma'],
    ],
  },
  logo: {
    titular: 'Isotipo y marca verbal',
    cuerpo:
      'El isotipo es un monograma serif de "AM" entrelazadas, en blanco sobre tela Oxford tinta. Para tamaños pequeños (favicon, pestaña del navegador) se usa la versión simplificada: solo las patas y la "A" central. La marca horizontal añade la firma "Alejandro Martí" a la derecha.',
    reglas: [
      'Respira: el isotipo lleva un margen libre de al menos media altura por cada lado.',
      'Por debajo de 32 px, usa la versión simplificada (favicon); el monograma entrelazado se pierde en detalle.',
      'No lo gires, no lo deformes, no cambies la relación entre la "A" y las patas de la "M".',
      'En fondos claros, usa el bloque tinta completo como está; nunca pongas el monograma blanco directamente sobre blanco.',
    ],
  },
  iconos: [
    ['charla', 'Charla', 'Micrófono sobre pie, tres rayas finas detrás como la señal de un escenario.'],
    ['consultoria', 'Consultoría', 'Dos franjas verticales con un cursor horizontal: lo que separa mide.'],
    ['socio', 'Socio o inversor', 'Dos triángulos que se encuentran en el centro: dos capitales, una dirección.'],
    ['compra', 'Compra de empresa', 'Un trazo que entra en una caja y la convierte en otra: transición acordada.'],
    ['ciencia', 'Ciencia aplicada', 'Una gota con tres rayas: lo que viene del laboratorio y se puede tocar.'],
    ['deporte', 'Correr temprano', 'Sol bajo el horizonte con dos rayas: el amanecer como oficina.'],
  ],
  empresas: [
    { nombre: 'Votum Labs', textura: 'tela-votum', descripcion: 'Rayas de hilo azul, violeta y celeste: color sanitario, respirado.' },
    { nombre: 'Rumm', textura: 'tela-rumm', descripcion: 'Negro mate con dos acentos: la pista y el pulso.' },
    { nombre: 'Il Marchigiano', textura: 'tela-marchigiano', descripcion: 'Verde oliva y pergamino: el oficio italiano, sin estridencia.' },
  ],
  firma: {
    lema: 'Lo difícil es hacerlo fácil.',
    sello: 'Murcia, 2026',
  },
};
