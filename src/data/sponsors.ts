// Sponsors y eventos (página Automovilismo). Fotos de 04_instagram/ (nombre sin el prefijo EC__instagram__).
// `fotos`: candidatas en orden; se usa la primera que exista. Si no hay ninguna, se ve "Foto pendiente".
// `enlace`: vacío a propósito. Por ahora las tarjetas NO linkean a ningún lado (decisión de Franco).

export interface Sponsor {
  id: string;
  titulo: string;
  texto: string;
  fotos: string[];
  alt: string;
  enlace: string;
  pendiente?: boolean;
}

export const SPONSORS: Sponsor[] = [
  {
    id: 'autodromo',
    titulo: 'Autódromo de Concordia y Peña Automovilística Río Uruguay',
    texto: 'Acompañamos al automovilismo de Concordia en su autódromo, junto a la Peña Automovilística Río Uruguay.',
    fotos: ['sponsor_formula_autodromo'],
    alt: 'Autos de carrera en el podio del Autódromo de Concordia, en un cuadro del video que publicamos en Instagram',
    enlace: '',
  },
  {
    id: 'triatlon',
    titulo: 'Triatlón: Eduardo Pellichero',
    texto: 'Felicitamos a Eduardo Pellichero, concordiense, por su tercer puesto en el Triatlón Olímpico de Baradero.',
    fotos: ['sponsor_triatlon_pellichero'],
    alt: 'Eduardo Pellichero con su medalla y el dorsal 419, en la placa de felicitaciones de Embrague Concordia por el tercer puesto en el Triatlón Olímpico de Baradero',
    enlace: '',
  },
  {
    id: 'autos-clasicos',
    titulo: 'Encuentro de Autos Clásicos de Concordia',
    texto: 'Acompañamos el Encuentro Internacional de Autos Antiguos de Concordia, y estuvimos con la camioneta en la conferencia de lanzamiento junto a la Municipalidad.',
    fotos: ['auto_clasico_encuentro', 'encuentro_autos_antiguos', 'camioneta_conferencia_autos_clasicos'],
    alt: 'Ford T negro en el afiche del encuentro de autos antiguos del 29 y 30 de abril de 2023, con el logo de Embrague Concordia',
    enlace: '',
  },
  {
    id: 'expo-rural',
    titulo: 'Expo Rural Gualeguaychú',
    texto: 'Tuvimos nuestro stand en la Expo Rural de Gualeguaychú.',
    fotos: ['expo_rural_stand', 'expo_rural_gualeguaychu'],
    alt: 'Stand de Embrague Concordia con carpa azul y banners en el predio de la Expo Rural de Gualeguaychú',
    enlace: '',
  },
  {
    id: 'trofeos',
    titulo: 'Trofeos',
    texto: 'Copas de competencias que acompañamos junto a otros sponsors.',
    fotos: ['trofeos_sponsors'],
    alt: 'Copas y trofeos con los logos de los sponsors, entre ellos Embrague Concordia',
    enlace: '',
  },
  {
    id: 'tc2000',
    titulo: 'TC2000 en Concordia',
    texto: '',
    fotos: [],
    alt: '',
    enlace: '',
    pendiente: true,
  },
  {
    id: 'futbol',
    titulo: 'Equipo de fútbol',
    texto: '',
    fotos: [],
    alt: '',
    enlace: '',
    pendiente: true,
  },
];
