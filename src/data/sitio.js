// Todo el contenido editable de la portada está aquí.
export const sitio = {
  nombre: 'Alejandro Martí',
  titulo: 'Alejandro Martí, consultor y conferenciante de emprendimiento y finanzas',
  descripcion:
    'Consultoría para empresas y emprendedores, y conferencias sobre emprendimiento, finanzas e inversión. Alejandro Martí es CEO y cofundador de Votum Labs.',
  email: 'info@votumlabs.com', // Buzón corporativo. Cambiar si prefiere uno personal.
  linkedin: 'https://es.linkedin.com/in/alejandrommarti',
};

export const menu = [
  ['consultoria', 'Consultoría'],
  ['charlas', 'Charlas'],
  ['empresas', 'Empresas'],
  ['trayectoria', 'Trayectoria'],
  ['sobre-mi', 'Sobre mí'],
  ['prensa', 'Prensa'],
];

// Propuesta de servicios y temas: pendiente de validar por Alejandro.
export const consultoria = [
  {
    para: 'Si diriges una empresa',
    texto: 'Revisamos juntos los números y las decisiones que dependen de ellos: qué da dinero, qué lo consume y qué conviene hacer primero.',
    temas: ['Control de gestión y tesorería', 'Plan financiero y de crecimiento', 'Búsqueda de financiación'],
    asunto: 'Consultoría para mi empresa',
    accion: 'Consultar por mi empresa',
  },
  {
    para: 'Si estás emprendiendo',
    texto: 'Te ayudo a pasar de la idea a un negocio que se sostenga, y a llegar preparado a la reunión con quien puede invertir en él.',
    temas: ['Modelo de negocio y primeros números', 'Preparación de una ronda de inversión', 'Decisiones difíciles, como cambiar de rumbo'],
    asunto: 'Orientación para mi proyecto',
    accion: 'Consultar por mi proyecto',
  },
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

export const motivos = ['Consultoría para mi empresa', 'Orientación para mi proyecto', 'Una charla o conferencia', 'Prensa u otro asunto'];
