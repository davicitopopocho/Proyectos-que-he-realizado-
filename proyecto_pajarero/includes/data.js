// ============================================================================
// PAJARERO 🐦🌿 - BASE DE DATOS MODULAR DE BIODIVERSIDAD (CALI, COLOMBIA)
// ============================================================================
// Este archivo desacopla la información biológica, geográfica y ecológica del juego,
// permitiendo añadir fácilmente nuevas especies, escenarios y alimentos.
// ============================================================================

export const BIRDS_DATA = [
  {
    id: "tangara_multicolor",
    commonName: "Tangara multicolor",
    scientificName: "Chlorochrysa nitidissima",
    image: "img/pajaro1_chlorochrysa_nitidissima.png",
    silhouette: "img/pajaro1_chlorochrysa_nitidissima.png",
    habitat: "Bosques subandinos y nublados de las Cordilleras Occidental y Central (1.300 a 2.200 msnm). En el Valle del Cauca se observa en zonas como el Km 18, San Antonio y cuenca del río Cali.",
    foodId: "frutas",
    foodName: "Frutas silvestres maduras (Niguito / Miconia)",
    foodHint: "Le encantan los frutos jugosos y maduros de árboles y arbustos nativos.",
    difficulty: "Intermedia",
    rarity: "Especie Endémica / Especial",
    probability: 0.35, // 35% probabilidad de aparición
    conservationStatus: {
      code: "NT",
      name: "Casi Amenazada",
      color: "#f59e0b",
      description: "Especie endémica de Colombia con rango restringido. Presenta presión por fragmentación y pérdida de hábitat boscoso en la cordillera."
    },
    ecosystemRole: "Dispersora activa de semillas pequeñas de arbustos andinos (como el Niguito), contribuyendo a la regeneración natural de la vegetación del bosque de niebla.",
    specialSkill: "Agilidad en dosel y vuelo acrobático entre comederos y bayas silvestres.",
    threats: "Deforestación, fragmentación del bosque andino y cambio en el uso del suelo para agricultura y expansión urbana.",
    curiosidades: [
      "Es una de las aves más coloridas del mundo y es exclusiva (endémica) de Colombia.",
      "Los machos lucen un plumaje verde esmeralda brillante, garganta amarilla y un parche azul zafiro en el pecho.",
      "Suele viajar en parejas o en bandadas mixtas con otras tangaras buscando frutos maduros al amanecer."
    ],
    audioPreset: {
      baseFreq: 2400,
      modFreq: 18,
      trillCount: 4,
      pitchDrop: false
    }
  },
  {
    id: "gallito_de_roca",
    commonName: "Gallito de roca andino",
    scientificName: "Rupicola peruvianus",
    image: "img/pajaro_2_rupicola_peruvianus.png",
    silhouette: "img/pajaro_2_rupicola_peruvianus.png",
    habitat: "Bosques de niebla muy húmedos, cañones rocosos, quebradas y cascadas de la vertiente occidental y oriental de los Andes (500 a 2.400 msnm). En la región de Cali se encuentra en cañones del río San Calixto y Farallones de Cali.",
    foodId: "higos_ficus",
    foodName: "Frutos silvestres de higuerón (Ficus) y sotobosque",
    foodHint: "Busca frutos carnosos de grandes árboles nativos que crecen cerca a cañones y quebradas rocosas.",
    difficulty: "Alta (Rara y esquiva)",
    rarity: "Especie Emblemática / Rara",
    probability: 0.20, // 20% probabilidad de aparición (más especial y difícil)
    conservationStatus: {
      code: "LC",
      name: "Preocupación Menor",
      color: "#10b981",
      description: "Aunque su población global es estable, a nivel regional enfrenta alta vulnerabilidad por captura ilegal para tráfico de fauna silvestre y degradación de leks de cortejo."
    },
    ecosystemRole: "Dispersor primario de semillas grandes en el bosque nublado. Al tragar los frutos enteros y expulsar las semillas intactas, reforesta cañones y laderas empinadas.",
    specialSkill: "Danza visual de cortejo en 'lek' comunitario al amanecer con despliegue de su cresta semicircular naranja.",
    threats: "Tráfico ilegal de fauna por sus llamativos colores, alteración de sitios de anidación bajo cascadas y pérdida de cobertura boscosa.",
    curiosidades: [
      "El macho tiene una impresionante cresta en forma de abanico que cubre casi todo su pico.",
      "Las hembras construyen sus nidos de barro adheridos a las paredes de roca húmeda o cavernas detrás de cascadas.",
      "Se congregan en sitios comunales llamados 'leks' donde los machos bailan, inclinan la cabeza y emiten peculiares gruñidos para atraer a las hembras."
    ],
    audioPreset: {
      baseFreq: 850,
      modFreq: 8,
      trillCount: 2,
      pitchDrop: true
    }
  },
  {
    id: "barranquero_andino",
    commonName: "Barranquero andino coronado",
    scientificName: "Momotus aequatorialis",
    image: "img/pajro_3_momotus_aequatorialis.png",
    silhouette: "img/pajro_3_momotus_aequatorialis.png",
    habitat: "Bosques húmedos andinos, bordes de bosque, claros con árboles dispersos y márgenes de ríos entre 1.500 y 3.100 msnm. Frecuente en zonas suburbanas, reservas del río Pance, San Antonio y Peñón de Cali.",
    foodId: "insectos_orugas",
    foodName: "Insectos grandes, orugas, larvas y pequeños invertebrados",
    foodHint: "Acecha pacientemente desde ramas bajas insectos, orugas y pequeños vertebrados entre la vegetación.",
    difficulty: "Baja (Confiado y observable)",
    rarity: "Especie Frecuente / Residente",
    probability: 0.45, // 45% probabilidad de aparición
    conservationStatus: {
      code: "LC",
      name: "Preocupación Menor",
      color: "#10b981",
      description: "Especie común en las tres cordilleras de Colombia, tolerante a hábitats secundarios y bordes de bosque protegidos."
    },
    ecosystemRole: "Controlador biológico de poblaciones de insectos grandes, orugas, escarabajos y pequeños vertebrados. También consume y dispersa algunas semillas de Yarumo.",
    specialSkill: "Le gusta quedarse 'parchado' en un lugar durante mucho tiempo, observando con calma y moviendo su cola como un péndulo.",
    threats: "Uso indiscriminado de pesticidas que reducen sus presas invertebradas y colisiones con ventanales en zonas semiurbanas.",
    curiosidades: [
      "Posee una cola larga terminada en dos raquetas desnudas que mueve de lado a lado como un reloj de péndulo cuando está alerta.",
      "Nidifica excavando largos túneles de hasta 2 metros en barrancos de tierra o taludes de caminos.",
      "Es un ave muy tranquila ('parchada') que permite que los observadores de aves se acerquen a buena distancia sin asustarse."
    ],
    audioPreset: {
      baseFreq: 450,
      modFreq: 3,
      trillCount: 2,
      pitchDrop: false
    }
  }
];

export const LOCATIONS_DATA = [
  {
    id: "cali_1",
    name: "Barrio San Antonio y Colina Histórica",
    tagline: "Calles coloniales, árboles floridos y jardines urbanos",
    image: "locations/pirmeracalle.png",
    altitude: "1.050 msnm",
    zoneType: "Urbano / Histórico",
    description: "Uno de los barrios más tradicionales de Cali, con arquitectura colonial, patios interiores llenos de heliconias y vistas hacia los cerros tutelares. Ideal para observar aves que se adaptan a la vegetación urbana.",
    birdIds: ["barranquero_andino", "tangara_multicolor"]
  },
  {
    id: "cali_2",
    name: "Ribera del Río Cali y Bulevar",
    tagline: "Corredor verde ribereño con guayacanes y ceibas",
    image: "locations/segundacalle.png",
    altitude: "1.000 msnm",
    zoneType: "Corredor Ribereño Urbano",
    description: "El río Cali cruza la ciudad flanqueado por árboles centenarios, guayacanes y guaduales. Su frescura atrae una gran diversidad de aves que bajan de la cordillera en busca de alimento y agua.",
    birdIds: ["barranquero_andino", "gallito_de_roca", "tangara_multicolor"]
  },
  {
    id: "cali_3",
    name: "Bosque de Niebla y Km 18 (Cerros de Cali)",
    tagline: "Bosque subandino, bromelias, niebla y alta biodiversidad",
    image: "locations/terceracalle.png",
    altitude: "1.800 - 2.100 msnm",
    zoneType: "Reserva de Bosque Nublado",
    description: "Ubicado en la cumbre de la Cordillera Occidental que abraza a Cali. Es uno de los destinos de avistamiento de aves más reconocidos a nivel mundial, hogar de especies endémicas y bosque nuboso prístino.",
    birdIds: ["tangara_multicolor", "gallito_de_roca", "barranquero_andino"]
  }
];

export const FOOD_DATA = [
  {
    id: "frutas",
    name: "Frutas silvestres (Niguito y bayas)",
    image: "comida/comida_pajro_1.png",
    category: "Frutos maduros",
    description: "Bayas carnosas y dulces de arbustos andinos (como *Miconia multiflora*). Muy atractivas para tangaras y aves frugívoras.",
    attractsBirdId: "tangara_multicolor",
    wrongHint: "Esta fruta dulce suele atraer aves pequeñas y muy coloridas que comen bayas maduras."
  },
  {
    id: "higos_ficus",
    name: "Higos silvestres de Higuerón (Ficus)",
    image: "comida/comida_pajaro_2.png",
    category: "Frutos de bosque húmedo",
    description: "Grandes frutos silvestres de árboles de higuerón que crecen junto a cañones rocosos y cascadas andinas.",
    attractsBirdId: "gallito_de_roca",
    wrongHint: "Este tipo de fruto grande de higuerón es el manjar predilecto de aves grandes de cañones y bosques nublados."
  },
  {
    id: "insectos_orugas",
    name: "Insectos grandes y orugas de monte",
    image: "comida/comida_pajaro_3.png",
    category: "Invertebrados y orugas",
    description: "Grillos, escarabajos, orugas suculentas y semillas que habitan entre la hojarasca y ramas bajas.",
    attractsBirdId: "barranquero_andino",
    wrongHint: "A las aves cazadoras pacientes con pico fuerte les fascinan los insectos y orugas que se mueven entre las ramas."
  }
];

export const ECOLOGICAL_NETWORK_DATA = [
  {
    birdId: "tangara_multicolor",
    birdName: "Tangara multicolor",
    plantHost: "Niguito (Miconia multiflora)",
    resourceType: "Bayas y frutos jugosos maduros",
    ecosystemType: "Bosque Subandino y de Niebla",
    narrative: "La Tangara multicolor consume las bayas del Niguito. Al alimentarse, transporta las semillas a otras zonas del bosque a través de su tracto digestivo, asegurando la germinación de nuevos árboles y manteniendo la estructura vegetal del bosque de niebla.",
    nodes: [
      { step: 1, title: "Tangara multicolor", subtitle: "Chlorochrysa nitidissima", icon: "🐦" },
      { step: 2, title: "Niguito", subtitle: "Miconia multiflora", icon: "🌿" },
      { step: 3, title: "Frutos silvestres", subtitle: "Bayas ricas en nutrientes", icon: "🍓" },
      { step: 4, title: "Bosque de Niebla", subtitle: "Regeneración vegetal y cuencas", icon: "☁️" }
    ]
  },
  {
    birdId: "gallito_de_roca",
    birdName: "Gallito de roca andino",
    plantHost: "Higuerón silvestre (Ficus sp.)",
    resourceType: "Higos carnosos de sotobosque",
    ecosystemType: "Cañones rocosos y cascadas de Farallones",
    narrative: "El Gallito de roca es un dispersor clave de semillas de gran tamaño como las del Higuerón. Al volar entre las quebradas y cascadas de los Farallones de Cali, siembra nuevos árboles en pendientes donde pocos animales logran llegar.",
    nodes: [
      { step: 1, title: "Gallito de roca", subtitle: "Rupicola peruvianus", icon: "🦚" },
      { step: 2, title: "Higuerón", subtitle: "Ficus / Árbol nativo", icon: "🌳" },
      { step: 3, title: "Higos de cañón", subtitle: "Frutos ricos en energía", icon: "🫐" },
      { step: 4, title: "Cañones y Cascadas", subtitle: "Farallones de Cali", icon: "🌊" }
    ]
  },
  {
    birdId: "barranquero_andino",
    birdName: "Barranquero andino coronado",
    plantHost: "Yarumo blanco (Cecropia peltata)",
    resourceType: "Orugas, insectos y amentos",
    ecosystemType: "Bosques protectores del río Cali y Pance",
    narrative: "El Barranquero patrulla pacientemente las ramas de los Yarumos. Controla plagas de orugas e insectos perforadores que podrían dañar el follaje, a la vez que dispersa semillas pioneras que protegen los barrancos y cuencas hídricas de Cali.",
    nodes: [
      { step: 1, title: "Barranquero andino", subtitle: "Momotus aequatorialis", icon: "🦜" },
      { step: 2, title: "Yarumo", subtitle: "Cecropia peltata", icon: "🌱" },
      { step: 3, title: "Insectos y frutos", subtitle: "Control de orugas y semillas", icon: "🐛" },
      { step: 4, title: "Ríos y Cuencas", subtitle: "Protección de laderas en Cali", icon: "🏞️" }
    ]
  }
];
