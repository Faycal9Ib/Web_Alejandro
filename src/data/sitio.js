// Todo el contenido editable de la portada está aquí.
export const sitio = {
  nombre: 'Alejandro Martí',
  titulo: 'Alejandro Martí, consultor, inversor y conferenciante',
  descripcion:
    'Ayuda a crecer a pequeñas empresas y emprendedores como consultor, socio o inversor. También da charlas sobre emprendimiento y finanzas. Alejandro Martí es CEO y cofundador de Votum Labs.',
  email: 'info@votumlabs.com', // Buzón corporativo. Cambiar si prefiere uno personal.
  linkedin: 'https://es.linkedin.com/in/alejandrommarti',
};

export const menu = [
  ['colaborar', 'Colaborar'],
  ['atascos', 'Pequeñas empresas'],
  ['charlas', 'Charlas'],
  ['empresas', 'Empresas'],
  ['trayectoria', 'Trayectoria'],
  ['sobre-mi', 'Sobre mí'],
];

// Propuesta de servicios y temas: pendiente de validar por Alejandro.
// Van de menor a mayor implicación, y el ancho de cada franja crece con ella.
export const formas = [
  {
    id: 'charla',
    nombre: 'Doy una charla',
    medida: 'Una hora',
    texto: 'Para equipos, universidades, asociaciones y eventos. Hablo de emprender, de finanzas y de inversión con ejemplos de mis propias empresas.',
    puntos: ['Conferencias', 'Mesas redondas y entrevistas', 'Sesiones para equipos y emprendedores'],
    accion: 'Pedir una charla',
    asunto: 'Una charla o conferencia',
    guion: ['Evento y público', 'Fecha y ciudad', 'Tema que os interesa'],
  },
  {
    id: 'consultoria',
    nombre: 'Te asesoro',
    medida: 'Unos meses',
    texto: 'Para pequeñas empresas que han dejado de crecer y para emprendedores que empiezan. Miramos los números, elegimos qué hacer primero y lo ponemos en marcha.',
    puntos: ['Control de gestión y tesorería', 'Plan de crecimiento', 'Preparación de rondas y financiación'],
    accion: 'Pedir asesoramiento',
    asunto: 'Consultoría para mi empresa',
    guion: ['A qué se dedica la empresa', 'Cuántas personas sois', 'Qué os impide crecer'],
  },
  {
    id: 'socio',
    nombre: 'Entro como socio',
    medida: 'Varios años',
    texto: 'Si el proyecto encaja, puedo invertir en él o formar parte de la empresa. Aporto capital, experiencia financiera y trabajo.',
    puntos: ['Inversión en empresas y proyectos', 'Entrada como socio', 'Participación en las decisiones'],
    accion: 'Presentar mi proyecto',
    asunto: 'Busco un socio o inversor',
    guion: ['Qué hace la empresa y en qué momento está', 'Qué buscas en un socio', 'Web o enlace, si tienes'],
  },
  {
    id: 'compra',
    nombre: 'Compro tu empresa',
    medida: 'La empresa entera',
    texto: 'Si quieres vender, no tienes relevo o crees que tu negocio necesita otra etapa, hablemos con calma y discreción.',
    puntos: ['Compra total o de una parte', 'Relevo cuando el dueño se retira', 'Transición acordada contigo'],
    accion: 'Hablar de una venta',
    asunto: 'Quiero hablar de la venta de mi empresa',
    guion: ['Sector y zona', 'Por qué te planteas vender', 'Cómo prefieres que te contacte'],
  },
];

export const atascos = [
  ['Vendo más, pero no queda dinero', 'Buscamos dónde se va: márgenes, cobros, existencias o gastos que crecieron sin que nadie los mirara.'],
  ['Todo pasa por mí', 'Ordenamos quién decide qué, para que la empresa avance también cuando tú no estás.'],
  ['Necesito financiación y no sé cuál', 'Calculamos cuánto hace falta y para qué, y preparamos la conversación con el banco o los inversores.'],
  ['No sé si seguir, cambiar o vender', 'Ponemos cada opción en números para que decidas con datos, no por cansancio.'],
];

export const charlas = [
  ['Lo que nadie te cuenta de una ronda de inversión', 'Cómo se prepara, qué te preguntan y qué cambia después de cerrarla.'],
  ['Finanzas para quien no quiere ser financiero', 'Los pocos números que todo emprendedor debería mirar cada semana.'],
  ['De auxiliar administrativo a CEO', 'Diez años dentro de una empresa antes de fundar la mía, y lo que aprendí en cada puesto.'],
  ['Cambiar de rumbo sin perder la empresa', 'Cómo Votum pasó de startup de cannabinoides a laboratorio biotecnológico.'],
];

export const votum = {
  url: 'https://votumlabs.com/',
  cargo: 'CEO y cofundador',
  texto:
    'Laboratorio biotecnológico que formula productos de salud y bienestar para personas y animales, y los lleva hasta la farmacia y la clínica veterinaria. Lo fundé en 2021 con Borja Vera.',
  // Fuentes: El Referente (13/11/2026) y votumlabs.com (19/06/2025).
  datos: [
    ['+2.000', 'farmacias españolas venden Cronidol'],
    ['1,2 M€', 'en la ronda Pre-Serie A de 2026'],
    ['B Corp', 'empresa certificada desde 2025'],
  ],
  marcas: ['Cronidol', 'Sportidol', 'Vezelay Lab', 'SOS by Happy Pets', 'Cronipets'],
};

export const otras = [
  {
    id: 'rumm',
    nombre: 'RUMM',
    logo: '/img/rumm.png',
    ancho: 600,
    alto: 94,
    cargo: 'Cofundador',
    texto:
      'Ropa técnica de running y trail. Las siglas son una declaración: Running Under Major Meaning. Correr es algo más que sumar kilómetros.',
    url: 'https://rummclub.com/',
  },
  {
    id: 'marchigiano',
    nombre: 'Il Marchigiano',
    logo: '/img/marchigiano.svg',
    ancho: 348,
    alto: 69,
    cargo: 'Cofundador',
    texto:
      'Focaccia artesanal en el centro de Murcia, con el oficio y la hospitalidad de la región italiana de Le Marche. Si lo hacemos, lo hacemos bien.',
    url: 'https://il-marchigiano.com/',
  },
];

// Fuentes: su perfil de LinkedIn (2011 a 2021), Cesgar y Madrid Actual (premio de 2026), votumlabs.com/we-are-votum, Contxto, El Referente, MuyPymes, Murcia.com.
export const trayectoria = [
  ['2011', 'Empiezo desde abajo', 'Entro como auxiliar administrativo en Malofe, fabricante de envases metálicos, mientras estudio ADE en la Universidad de Murcia.'],
  ['2019', 'Director financiero', 'Tras pasar por contabilidad y control financiero, asumo la dirección financiera de Malofe. La completo con un curso superior en el Colegio de Economistas de la Región de Murcia.'],
  ['2021', 'Nace Votum', 'Borja Vera y yo fundamos la compañía en Murcia, entonces con el nombre de Votum World.'],
  ['2023', 'Primer paso en América', 'Abrimos filial en México y colaboramos con la Universidad de Murcia, la UCAM y el IMIB.'],
  ['2025', 'Dos premios y el sello B Corp', 'Recibo el Premio Jóvenes Empresarios de AJE y CaixaBank, y Votum Labs es elegida Mejor Startup de la Región de Murcia en los premios de Banco Sabadell. Superamos los 550.000 € de financiación privada.'],
  ['2026', 'De startup a laboratorio', 'Votum Labs cierra una ronda Pre-Serie A de 1,2 millones, con family offices de la Región de Murcia, para crecer en Europa y México. En diciembre recibo el premio al Mejor Emprendedor en los XIX Premios Pyme de Expansión e IFEMA Madrid.'],
];

export const prensa = [
  ['Cesgar', 'diciembre de 2026', 'La XIX edición de los Premios Pyme de Expansión e Ifema elige a sus ganadores', 'https://cesgar.es/la-xix-edicion-de-los-premios-pyme-de-expansion-e-ifema-elige-a-sus-ganadores/'],
  ['El Referente', 'noviembre de 2026', 'Votum Labs cierra una ronda de 1,2 millones de euros', 'https://elreferente.es/inversiones/votum-labs-cierra-una-ronda-12-millones-de-euros/'],
  ['Murcia.com', 'octubre de 2025', 'Votum Labs, reconocida como mejor startup de la Región de Murcia', 'https://www.murcia.com/empresas/noticias/2025/10/17-votum-labs-reconocida-como-mejor-startup-de-la-region-de-murcia-en-los-premios-empresa-del-ano-banco-sabadell.asp'],
  ['MuyPymes', 'julio de 2025', 'Quién es Alejandro Martí, ganador del Premio AJE 2025 Murcia al Mejor Joven Empresario', 'https://www.muypymes.com/2025/07/24/alejandro-marti-ganador-premio-aje-murcia-joven-empresario'],
  ['El Referente', 'mayo de 2025', 'Votum.World capta 550.000 euros en una ronda de financiación privada', 'https://elreferente.es/inversiones/votum-world-capta-550-000-euros-en-una-ronda-de-financiacion-privada/'],
  ['Contxto', 'noviembre de 2023', 'Votum World lleva su tecnología a Latinoamérica (en inglés)', 'https://www.contxto.com/en/startups/votum-world-brings-its-cbd-technology-to-latin-america/'],
  ['Emprendedores', 'entrevista', 'Conversación con los fundadores de Votum World', 'https://emprendedores.es/startups/votum-world-entrevista/'],
];
