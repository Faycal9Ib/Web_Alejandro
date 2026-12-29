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
    { nombre: 'Tinta', valor: '#0e2240', uso: 'Color principal. Portada, contacto, botones y titulares.', tono: 'oscuro' },
    { nombre: 'Azul Oxford', valor: '#1f55a8', uso: 'Acento: cifras clave, enlaces, dt destacados.', tono: 'oscuro' },
    { nombre: 'Azul raya', valor: '#2a63ba', uso: 'La raya sobre el fondo tinta del isotipo.', tono: 'oscuro' },
    { nombre: 'Oxford claro', valor: '#c4d8f2', uso: 'Fondos suaves, cabeceras de artículos.', tono: 'claro' },
    { nombre: 'Blanco', valor: '#ffffff', uso: 'Fondo general y superficies limpias.', tono: 'claro' },
    { nombre: 'Gris', valor: '#4b5a72', uso: 'Metadatos, pies y texto de apoyo.', tono: 'oscuro' },
  ],
  empresas: [
    {
      id: 'votum',
      nombre: 'Votum Labs',
      logo: '/img/votum.svg',
      logoAlto: 72,
      cargo: 'CEO y cofundador',
      descripcion: 'Laboratorio biotecnológico. El isotipo es un diamante abstracto que se publica en blanco o negro sobre el gradiente iridiscente de la marca.',
      paleta: [
        { nombre: 'Negro', valor: '#000000', tono: 'oscuro' },
        { nombre: 'Blanco', valor: '#ffffff', tono: 'claro' },
        { nombre: 'Iris lavanda', valor: '#a9b8ee', tono: 'claro' },
        { nombre: 'Iris celeste', valor: '#bfe6ee', tono: 'claro' },
        { nombre: 'Iris lila', valor: '#cdbdf5', tono: 'claro' },
      ],
      url: 'https://votumlabs.com/',
    },
    {
      id: 'rumm',
      nombre: 'Rumm',
      logo: '/img/rumm.png',
      logoAlto: 40,
      cargo: 'Cofundador',
      descripcion: 'Ropa técnica de running y trail. El logo es puro texto bold, negro sobre blanco. Las fotos de producto y paisaje son el color.',
      paleta: [
        { nombre: 'Negro', valor: '#0b0b0b', tono: 'oscuro' },
        { nombre: 'Blanco', valor: '#ffffff', tono: 'claro' },
        { nombre: 'Coral', valor: '#d9403c', tono: 'oscuro' },
      ],
      url: 'https://rummclub.com/',
    },
    {
      id: 'marchigiano',
      nombre: 'Il Marchigiano',
      logo: '/img/marchigiano.svg',
      logoAlto: 64,
      cargo: 'Cofundador',
      descripcion: 'Focaccia artesanal italiana. El escudo serif y la paleta verde oliva-pergamino son su firma; la tipografía italiana da la cadencia.',
      paleta: [
        { nombre: 'Verde oliva', valor: '#42472e', tono: 'oscuro' },
        { nombre: 'Verde medio', valor: '#585e3d', tono: 'oscuro' },
        { nombre: 'Pergamino', valor: '#f1ecd9', tono: 'claro' },
      ],
      url: 'https://il-marchigiano.com/',
    },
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
      'El isotipo es un monograma serif de "AM" entrelazadas, en blanco sobre tela Oxford tinta. El mismo monograma se usa a cualquier escala: en la portada, en una tarjeta y en la pestaña del navegador. La marca horizontal añade la firma "Alejandro Martí" en Mona Sans a la derecha.',
    reglas: [
      'Respira: el isotipo lleva un margen libre de al menos media altura por cada lado.',
      'Nunca separes la "A" de la "M" ni cambies la proporción del monograma.',
      'El fondo tinta es parte del isotipo; no lo recortes ni lo pongas encima de otra imagen.',
      'Si necesitas usarlo sobre un fondo oscuro distinto, respeta el margen; si el fondo es claro, deja el bloque tinta como una pastilla autónoma.',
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
  firma: {
    lema: 'Lo difícil es hacerlo fácil.',
    sello: 'Murcia, 2026',
  },
};
