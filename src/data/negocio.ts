// Datos del negocio: el ÚNICO lugar donde se cambian dirección, teléfonos, WhatsApp, horarios y redes.
// Fuente: ../datos_del_negocio.md. Lo que dice "PENDIENTE" o "A confirmar" hay que confirmarlo con la familia.

export const NOMBRE = 'Embrague Concordia';
export const FUNDACION = 1971;
export const ANIOS = 2026 - FUNDACION; // 55
export const SLOGAN = 'Eficiencia y garantía';

// ⚠️ Usar siempre 975. El "967" de la web vieja y de algunos flyers está mal.
export const DIRECCION = {
  calle: 'Alvear 975',
  ciudad: 'Concordia',
  provincia: 'Entre Ríos',
  pais: 'Argentina',
  codigoPais: 'AR',
};
export const DIRECCION_TEXTO = `${DIRECCION.calle}, ${DIRECCION.ciudad}, ${DIRECCION.provincia}`;
const consultaMapa = encodeURIComponent(`${DIRECCION.calle}, ${DIRECCION.ciudad}, ${DIRECCION.provincia}, ${DIRECCION.pais}`);
export const MAPA_EMBED = `https://www.google.com/maps?q=${consultaMapa}&output=embed`;
export const MAPA_COMO_LLEGAR = `https://www.google.com/maps/dir/?api=1&destination=${consultaMapa}`;

export const TELEFONO_FIJO = { texto: '(0345) 421-7298', tel: '+543454217298' };
// ⚠️ A confirmar si sigue: (0345) 422-2213 (aparece en flyers). No se muestra hasta confirmarlo.

// ⚠️⚠️ WHATSAPP PENDIENTE ⚠️⚠️
// El número viejo (+54 9 345 428-4472) fue HACKEADO. Hay que pedirle a la familia el número actual.
export const WHATSAPP = 'PENDIENTE';
// TODO: provisorio, apunta al número VIEJO (hackeado) solo para la maqueta. Reemplazar antes de publicar.
const WHATSAPP_PROVISORIO = '5493454284472';
const WHATSAPP_NUMERO = WHATSAPP === 'PENDIENTE' ? WHATSAPP_PROVISORIO : WHATSAPP;
export const WHATSAPP_TEXTO = WHATSAPP === 'PENDIENTE' ? 'Número a confirmar' : WHATSAPP;

/** Link de WhatsApp con un mensaje opcional ya armado. */
export function linkWhatsApp(mensaje?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMERO}`;
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base;
}

export const EMAIL = 'embragueconcordia71@gmail.com';
export const INSTAGRAM = { usuario: '@embrague.concordia', url: 'https://www.instagram.com/embrague.concordia/' };

export const HORARIOS = [
  { dias: 'Lunes a viernes', horas: ['8:00 a 12:00', '15:30 a 19:30'] },
  { dias: 'Sábados', horas: ['8:00 a 12:00'] },
];
// Para los datos estructurados (schema.org).
export const HORARIOS_SCHEMA = [
  { dias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], abre: '08:00', cierra: '12:00' },
  { dias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], abre: '15:30', cierra: '19:30' },
  { dias: ['Saturday'], abre: '08:00', cierra: '12:00' },
];

export const RUBROS = ['Livianos', 'Pesados', 'Agrícolas', 'Viales'];

export const MENU = [
  { texto: 'Inicio', href: '/' },
  { texto: 'Nosotros', href: '/nosotros' },
  { texto: 'Productos', href: '/productos' },
  { texto: 'Automovilismo', href: '/automovilismo' },
  { texto: 'Contacto', href: '/contacto' },
];
