// Todo el contenido editable de la portada está aquí.
export const sitio = {
  nombre: 'Alejandro Martí',
  titulo: 'Alejandro Martí — Asesoramiento, co-inversión y adquisición de pymes',
  descripcion:
    'CEO y cofundador de Votum Labs. Asesoro, invierto y adquiero pequeñas y medianas empresas. Formación financiera, experiencia en rondas de inversión y cartera propia de tres compañías.',
  email: 'info@votumlabs.com', // Buzón corporativo. Cambiar si prefiere uno personal.
  linkedin: 'https://es.linkedin.com/in/alejandrommarti',
};

export const menu = [
  ['colaborar', 'Colaboración'],
  ['atascos', 'Diagnóstico'],
  ['diccionario', 'Diccionario'],
  ['charlas', 'Ponencias'],
  ['empresas', 'Cartera'],
  ['trayectoria', 'Trayectoria'],
];

// Niveles de implicación, de menor a mayor. El ancho de cada franja crece con la implicación.
export const formas = [
  {
    id: 'charla',
    nombre: 'Ponencia',
    medida: 'Una sesión',
    texto: 'Intervenciones para equipos directivos, universidades, asociaciones empresariales y eventos sectoriales. Exposición de casos reales sobre emprendimiento, estructura financiera y rondas de inversión.',
    puntos: ['Conferencias y keynotes', 'Mesas redondas y entrevistas', 'Formación para equipos directivos y fundadores'],
    accion: 'Solicitar una ponencia',
    asunto: 'Solicitud de ponencia',
    guion: ['Organización y perfil del público', 'Fecha, formato y ciudad', 'Enfoque o temática que os interesa'],
  },
  {
    id: 'consultoria',
    nombre: 'Asesoramiento',
    medida: 'Varios meses',
    texto: 'Para pymes con el crecimiento estancado y para fundadores en fase inicial. Diagnosticamos la cuenta de resultados, priorizamos las palancas financieras y operativas, y las ejecutamos contigo.',
    puntos: ['Control de gestión y tesorería', 'Plan de crecimiento y rentabilización', 'Preparación de rondas y vehículos de financiación'],
    accion: 'Solicitar asesoramiento',
    asunto: 'Solicitud de asesoramiento',
    guion: ['Actividad, sector y tamaño del equipo', 'Facturación aproximada y margen', 'Obstáculo principal al crecimiento'],
  },
  {
    id: 'socio',
    nombre: 'Co-inversión',
    medida: 'Varios años',
    texto: 'Para proyectos con encaje estratégico, entro en el capital con una posición relevante y acompaño la gestión. Aporto capital, red de contactos y experiencia en operaciones y estructura societaria.',
    puntos: ['Entrada en el capital con posición significativa', 'Participación en consejo y gobernanza', 'Acompañamiento operativo y financiero'],
    accion: 'Proponer una operación',
    asunto: 'Propuesta de co-inversión',
    guion: ['Actividad, fase y tesis de inversión', 'Ronda prevista, tamaño y valoración objetivo', 'Enlace a dossier o deck, si disponible'],
  },
  {
    id: 'compra',
    nombre: 'Adquisición',
    medida: 'Transmisión completa',
    texto: 'Para empresas en relevo generacional, propietarios sin sucesión o negocios que requieren una nueva etapa. Analizamos la operación con confidencialidad, rigor técnico y respeto por el equipo y la marca.',
    puntos: ['Compra total o adquisición parcial', 'Relevo generacional ordenado', 'Transición acordada con el equipo y la dirección'],
    accion: 'Explorar una operación',
    asunto: 'Exploración de operación de M&A',
    guion: ['Sector, actividad y localización', 'Motivo de la transmisión y horizonte temporal', 'Canal de contacto preferido y nivel de confidencialidad'],
  },
];

export const atascos = [
  ['Vendemos más, pero no queda caja', 'Analizamos la cuenta de resultados: estructura de márgenes, ciclo de cobro, rotación de existencias y partidas de gasto que han escalado sin control.'],
  ['Todo pasa por mí', 'Redefinimos la delegación operativa y el cuadro de decisiones para que la compañía siga avanzando sin depender del fundador.'],
  ['Necesitamos financiación y no sabemos cuál', 'Dimensionamos la necesidad real de capital, elegimos el instrumento adecuado (deuda bancaria, pública, convertibles o equity) y preparamos la negociación.'],
  ['No sabemos si continuar, pivotar o vender', 'Modelamos cada escenario con sus cifras y riesgos para que la decisión se tome con datos financieros, no por agotamiento.'],
];

export const charlas = [
  ['Lo que no te cuentan antes de levantar una ronda', 'Preparación del deck, estructura de la mesa de inversores, due diligence y qué cambia en la gobernanza una vez cerrada.'],
  ['Finanzas esenciales para fundadores no financieros', 'Los indicadores mínimos que todo emprendedor debería monitorizar cada semana: tesorería, margen operativo, runway y burn rate.'],
  ['De auxiliar administrativo a CEO', 'Diez años de recorrido operativo dentro de una pyme industrial antes de fundar mi primera compañía, y lo que aprendí en cada rol.'],
  ['Pivotar sin perder la compañía', 'El caso Votum: de startup especializada en cannabinoides a laboratorio biotecnológico, manteniendo equipo, capital y confianza del accionariado.'],
];

export const votum = {
  url: 'https://votumlabs.com/',
  cargo: 'CEO y cofundador',
  texto:
    'Laboratorio biotecnológico especializado en formulación de productos de salud y bienestar para personas y animales, con distribución en farmacia y clínica veterinaria. Compañía fundada en 2021 junto a Borja Vera y participada por family offices tras la ronda Pre-Serie A de 2026.',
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
    sector: 'Ropa técnica deportiva',
    anio: 'Desde 2024',
    texto:
      'Marca de ropa técnica de running y trail. Las siglas responden a una declaración de intenciones: Running Under Major Meaning. Posicionamiento premium en el segmento deportivo.',
    url: 'https://rummclub.com/',
  },
  {
    id: 'marchigiano',
    nombre: 'Il Marchigiano',
    logo: '/img/marchigiano.svg',
    ancho: 348,
    alto: 69,
    cargo: 'Cofundador',
    sector: 'Focaccería artesana',
    anio: 'Desde 2023',
    texto:
      'Focaccería artesana en el centro de Murcia, con oficio y hospitalidad italianos trasladados de la región de Le Marche. Negocio con unidad única y planes de expansión regional.',
    url: 'https://il-marchigiano.com/',
  },
];

// Pequeño diccionario crítico: frases habituales en pymes estancadas, con su lectura financiera real.
export const diccionario = [
  ['«Vendemos más que nunca»', 'Variación de ingresos. No dice nada del margen bruto, del circulante ni del flujo de caja operativo. Son cifras independientes.'],
  ['«El año que viene lo arreglamos»', 'Mecanismo clásico de aplazamiento. Una decisión que se posterga doce meses suele convertirse en una decisión forzada por la caja.'],
  ['«Estamos cerca de cerrar la ronda»', 'Hasta que el dinero no está en la cuenta y el pacto firmado, la ronda sigue abierta. Planificar sobre esa expectativa compromete la tesorería.'],
  ['«Es que yo tengo que estar en todo»', 'Concentración de decisiones en el fundador. Diagnóstico habitual del cuello de botella que impide escalar la operación.'],
  ['«No podemos vender, es nuestra marca»', 'Posición legítima. También suele significar que no se ha realizado una valoración seria del negocio ni de su perímetro de transmisión.'],
];

// Fuentes: su perfil de LinkedIn (2011 a 2021), Cesgar y Madrid Actual (premio de 2026), votumlabs.com/we-are-votum, Contxto, El Referente, MuyPymes, Murcia.com.
export const trayectoria = [
  ['2011', 'Primer puesto operativo', 'Incorporación como auxiliar administrativo en Malofe, fabricante de envases metálicos, compatibilizándolo con los estudios de ADE en la Universidad de Murcia.'],
  ['2019', 'Dirección financiera', 'Tras recorrer contabilidad y control de gestión, asumo la dirección financiera de Malofe. Formación complementaria en el Colegio de Economistas de la Región de Murcia.'],
  ['2021', 'Constitución de Votum', 'Fundación de la compañía en Murcia junto a Borja Vera, bajo la denominación inicial Votum World.'],
  ['2023', 'Expansión en Latinoamérica', 'Apertura de filial en México e inicio de colaboraciones de I+D con la Universidad de Murcia, la UCAM y el IMIB.'],
  ['2025', 'Reconocimientos y certificación B Corp', 'Premio Jóvenes Empresarios de AJE y CaixaBank, Mejor Startup de la Región de Murcia en los Premios Empresa del Año de Banco Sabadell y superación de los 550.000 € de financiación privada acumulada.'],
  ['2026', 'Pre-Serie A y consolidación', 'Cierre de la ronda Pre-Serie A por 1,2 M€, con entrada de family offices de la Región de Murcia, para la expansión en Europa y México. Premio al Mejor Emprendedor en los XIX Premios Pyme de Expansión e IFEMA Madrid.'],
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
