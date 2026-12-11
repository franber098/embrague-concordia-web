// Página Automovilismo y Comunidad: las 54 fotos únicas de 01_fotos_originales/automovilismo
// (se descartaron 3 duplicados exactos y 3 copias más chicas de la misma foto: ver BITACORA.md).
// Las descripciones salen de catalogo_fotos.md. No se inventan nombres, fechas ni premios.

export interface FotoCarrera {
  archivo: string; // nombre en src/assets/automovilismo
  alt: string;
}

export interface GrupoCarrera {
  id: string;
  titulo: string;
  texto: string;
  formato: 'carrusel' | 'carrusel-doble' | 'mosaico' | 'collage';
  tema: 'oscuro' | 'claro';
  fotos: FotoCarrera[];
}

export const DESTACADA: FotoCarrera = {
  archivo: '1001969.jpg',
  alt: 'Fiat 600 número 1 de Tractopartes y Abel Viollaz con el calco de Embrague Concordia, con dedicatoria escrita a mano',
};

export const GRUPOS: GrupoCarrera[] = [
  {
    id: 'formulas',
    titulo: 'Fórmulas',
    texto: 'Fórmulas de pista y de tierra con «Embrague Concordia» en el pontón, en la trompa o en la remera del equipo.',
    formato: 'carrusel',
    tema: 'oscuro',
    fotos: [
      { archivo: '10263972.jpg', alt: 'Fórmula azul número 68 de Lotería de Entre Ríos y Embrague Concordia, con mecánicos y la tribuna llena' },
      { archivo: '12748146.jpg', alt: 'Joven sentado en una fórmula roja con «Embrague Concordia, Dist. en Nogoyá» y el casco al lado' },
      { archivo: '12804807.jpg', alt: 'Fórmula bordó número 14 con «Embrague Concordia» en el pontón, en una pista de tierra' },
      { archivo: '12800403.jpg', alt: 'Fórmula verde número 34 de Embrague Concordia y San Fernando en movimiento' },
      { archivo: '12791087.jpg', alt: 'Fórmula número 53 azul y roja con «Embrague Concordia» en una exhibición techada, con gente mirando' },
      { archivo: '12832439.jpg', alt: 'Fórmula amarilla número 2 con el equipo alrededor, foto con felicitaciones escritas a mano' },
      { archivo: '1474435.jpg', alt: 'Equipo con remeras iguales junto a una fórmula con «Embrague Concordia» bien grande' },
      { archivo: '10553605.jpg', alt: 'Tarjeta «Aceleremos juntos por un mejor 95» de Hugo Castelli Competición, con una fórmula número 10' },
    ],
  },
  {
    id: 'fiat-600',
    titulo: 'Los Fiat 600',
    texto: 'Muchos Fiat 600 de carrera llevaron nuestro calco en la ventanilla, en el parabrisas o en el techo.',
    formato: 'collage', // collage con profundidad (decisión de Franco)
    tema: 'claro',
    fotos: [
      { archivo: '12798969.jpg', alt: 'Fiat 600 plateado número 36 con «Embrague Concordia» en la ventanilla, frente a una casa' },
      { archivo: '12800410.jpg', alt: 'Fiat 600 rojo número 19 con el calco de Embrague Concordia, un hombre agachado charla con el piloto' },
      { archivo: '12814160.jpg', alt: 'Fiat 600 azul número 13 con «Embrague Concordia» en la ventanilla y el piloto parado al lado' },
      { archivo: '12801390.jpg', alt: 'Foto en blanco y negro de dos hombres junto a un Fiat 600 número 33 con el calco de Embrague Concordia' },
      { archivo: '12801252.jpg', alt: 'Dos Fiat 600 negros números 5 y 6 con calcos de Embrague Concordia en el parabrisas, en boxes de tierra' },
      { archivo: '12798960.jpg', alt: 'Fiat 600 blanco y verde número 4 con un calco chico de Embrague Concordia' },
      { archivo: '12794552.jpg', alt: 'Foto con lente ojo de pez de la luneta de un auto verde con «Embrague Concordia», en boxes' },
    ],
  },
  {
    id: 'rally',
    titulo: 'Rally y tierra',
    texto: 'Autos de rally derrapando en caminos de tierra. Muchas fotos llegaron dedicadas a mano, y algunas como tarjetas de fin de año.',
    formato: 'carrusel',
    tema: 'oscuro',
    fotos: [
      { archivo: '12832393.jpg', alt: 'Fiat 147 verde de rally número 27 saltando, con «Embragues Concordia» escrito a mano arriba' },
      { archivo: '12814491.jpg', alt: 'Renault 18 de rally número 29 derrapando, foto dedicada a mano' },
      { archivo: '12805666-5876679.jpg', alt: 'Volkswagen Gol de rally número 9 derrapando, foto dedicada «para la gente de Embrague Concordia»' },
      { archivo: '12803041.jpg', alt: 'Fiat Regatta de rally número 20 con el calco de Embrague Concordia en la ventanilla, junto a un campo sembrado' },
      { archivo: '12795414.jpg', alt: 'Volkswagen Gol de rally número 34 en la sexta fecha del Club Uruguayo de Rally, con «Embrague Concordia» atrás' },
      { archivo: '12801476.jpg', alt: 'Fiat 128 de rally número 12 levantando tierra, con público mirando' },
      { archivo: '12803219.jpg', alt: 'Tarjeta «Feliz 1995» con un auto de rally de Yuyo Gros y Cristian Delia' },
      { archivo: '12805697.jpg', alt: 'Tarjeta «Muchas felicidades» del rally Talacasto, de Oscar Cutro y Juan Lound' },
    ],
  },
  {
    id: 'pista',
    titulo: 'En la pista',
    texto: 'TC, cupés y autos de pista con «Embrague Concordia» en el capot, en la trompa o en la puerta.',
    formato: 'mosaico',
    tema: 'claro',
    fotos: [
      { archivo: '12805669.jpg', alt: 'Auto clásico verde en una pista con pianos, con el cartel de Embrague Concordia repetido en la parrilla' },
      { archivo: '12814702.jpg', alt: 'Foto sepia de un piloto parado junto a una cupé número 43, dedicada «a los amigos de Embrague Concordia»' },
      { archivo: '12809770.jpg', alt: 'Cupé roja y amarilla número 44 con «Embrague Concordia» y el piloto con casco' },
      { archivo: '12814008.jpg', alt: 'Cupé roja número 22 en pista con «Embrague Concordia» en la trompa' },
      { archivo: '12799014.jpg', alt: 'Cupé de TC roja número 49 con «Embrague Concordia», un hombre de remera verde y gente detrás del alambrado' },
      { archivo: '12512492.jpg', alt: 'Citroën 3CV número 91 con el calco de Embrague Concordia, con la tribuna detrás' },
      { archivo: '12806091.jpg', alt: 'Auto número 5 con «Embrague Concordia» gigante en la puerta' },
      { archivo: '12821605.jpg', alt: 'Box de un equipo de competición con un señor de camisa blanca junto al auto' },
      { archivo: '12799444.jpg', alt: 'Tarjeta «Felices Fiestas» de Oscar Coffy, campeón TC 850 2009/2010' },
    ],
  },
  {
    id: 'gente',
    titulo: 'Autos, boxes y gente',
    texto: 'Largadas, boxes, exposiciones y la gente que se acercaba a ver los autos con el calco.',
    formato: 'carrusel-doble',
    tema: 'oscuro',
    fotos: [
      { archivo: '12802914.jpg', alt: 'Ford Sierra verde y amarillo con «Embrague Concordia» gigante en el capot y dos chicas sonriendo' },
      { archivo: '12802924.jpg', alt: 'Largada del Gran Premio Shell bajo un arco, con promotoras, gente y un auto con el calco de Embrague Concordia' },
      { archivo: '12729215.jpg', alt: 'Ford Sierra verde en una exposición nocturna con «Embrague Concordia» en el frente y gente alrededor' },
      { archivo: '12814341.jpg', alt: 'Ford Sierra número 24 con «Embrague Concordia» en el parabrisas, con gente y chicos atrás' },
      { archivo: '12821531.jpg', alt: 'Seat Ibiza amarillo número 53 con «Embrague Concordia» en el paragolpes y dos hombres en un jardín' },
      { archivo: '12795515.jpg', alt: 'Chico joven junto a un escarabajo número 66 con «Embrague Concordia» y el logo circular' },
      { archivo: '12805666-5876665.jpg', alt: 'Escarabajo Volkswagen rojo número 122 con el calco de Embrague Concordia en el techo' },
      { archivo: '12806093.jpg', alt: 'Buggy número 33 con «Embrague Concordia», estacionado en una vereda arbolada' },
      { archivo: 'whatsapp-buggy-10.jpg', alt: 'Buggy número 10 de Embrague Concordia con el piloto de casco rojo, foto de época de tonos cálidos' },
      { archivo: 'whatsapp-dos-hermanos.jpg', alt: 'Foto con lente ojo de pez de un auto blanco de Arroz Dos Hermanos con «Embrague Concordia» en el parabrisas' },
      { archivo: '12813995.jpg', alt: 'Camioneta Ford F100 roja número 20 de Embrague Concordia, con un hombre de bigote al lado' },
      { archivo: '12311269.jpg', alt: 'Peugeot 405 gris con dos hombres de gorra, en una prueba de regularidad' },
      { archivo: '12321341.jpg', alt: 'Carteles de Embrague Concordia en el paredón de un autódromo, con un camarógrafo de televisión' },
    ],
  },
  {
    id: 'comunidad',
    titulo: 'Más que autos',
    texto: 'En las fotos también aparecen el atletismo, el boxeo, las copas y los apretones de manos. Desde 1971 junto al deporte de Concordia.',
    formato: 'mosaico',
    tema: 'claro',
    fotos: [
      { archivo: '12794516.jpg', alt: 'Cuatro corredores con musculosas de «Embrague Concordia Competición» y dorsales' },
      { archivo: '12799288.jpg', alt: 'Foto en blanco y negro de un apretón de manos; uno lleva un buzo con «Embrague Concordia» en la espalda' },
      { archivo: '12801391.jpg', alt: 'Foto en blanco y negro de un podio con coronas de laurel y el ganador sonriendo' },
      { archivo: '12805788.jpg', alt: 'Dos señores mayores con copas y trofeos en una galería de campo' },
      { archivo: '12814220.jpg', alt: 'Tres hombres junto a un auto del Team Diaguitas con el calco de Embrague Concordia, Campeonato Sudamericano de Regularidad, Chile, octubre de 1985' },
      { archivo: '12814639.jpg', alt: 'Boxeador en el ring' },
      { archivo: '12806195.jpg', alt: 'Pelea de boxeo en el ring' },
      { archivo: '12832413.jpg', alt: 'Volantes bimasa sobre un fondo con el logo «EC Competición»' },
    ],
  },
];
