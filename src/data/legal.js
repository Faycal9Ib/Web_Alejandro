// Datos del titular de la web. Lo que esté vacío se muestra marcado como pendiente,
// y la compilación con SITE_URL falla hasta completar los campos obligatorios.
export const titular = {
  nombre: '', // Nombre completo o razón social
  nif: '', // Si es persona física, confirmar con la asesoría cómo mostrarlo
  domicilio: '',
  registro: '', // Solo sociedades: datos del Registro Mercantil. Opcional.
  alojamiento: '', // Proveedor de hosting, p. ej. nombre y país
};
export const obligatorios = ['nombre', 'nif', 'domicilio', 'alojamiento'];
export const actualizado = '29 de diciembre de 2026';
