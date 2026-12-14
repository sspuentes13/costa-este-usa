/* Planes por día. Costos estimados por persona en US$ (adulto). Confirmar en la página oficial antes de ir.
   act: actividades · c = costo (0 = gratis) · t = nota
   comer: restaurantes · p = rango por persona · top = imperdible */
var CIUDADES = [
  { id: 'arl', n: 'Arlington y Alexandria', centro: [38.86, -77.07], zoom: 12, color: '#7c3aed' },
  { id: 'dc',  n: 'Washington DC',          centro: [38.895, -77.03], zoom: 13, color: '#2563eb' },
  { id: 'bal', n: 'Baltimore',              centro: [39.288, -76.605], zoom: 14, color: '#0891b2' },
  { id: 'phi', n: 'Filadelfia',             centro: [39.955, -75.162], zoom: 14, color: '#c2410c' },
  { id: 'ny',  n: 'Nueva York',             centro: [40.735, -73.99], zoom: 12, color: '#be123c' }
];

var DIAS = [
  {
    id: 1, ciudad: 'arl', titulo: 'Memoriales de Arlington',
    idea: 'Un día al aire libre al otro lado del río, con las mejores vistas de Washington.',
    act: [
      { n: 'Cementerio Nacional de Arlington', ll: [38.8783, -77.0687], c: 0, t: 'Tumba de JFK y cambio de guardia en la Tumba del Soldado Desconocido.' },
      { n: 'Memorial de Iwo Jima', ll: [38.8904, -77.0699], c: 0, t: 'La estatua más famosa de Arlington.' },
      { n: 'Netherlands Carillon', ll: [38.888, -77.0663], c: 0, t: 'Lincoln, el obelisco y el Capitolio alineados en una sola foto.' },
      { n: 'Air Force Memorial', ll: [38.8681, -77.0656], c: 0, t: 'Tres agujas de acero sobre una colina. Ideal al atardecer.' },
      { n: 'Memorial del Pentágono', ll: [38.8706, -77.0593], c: 0, t: '184 bancas, una por cada víctima del 11-S en el Pentágono.' },
      { n: 'Gravelly Point', ll: [38.865, -77.039], c: 0, t: 'Los aviones aterrizan a pocos metros sobre tu cabeza.' },
    ],
    comer: [
      { n: 'El Pollo Rico', ll: [38.8808, -77.1105], p: 'US$10–15', pide: 'Medio pollo a la brasa con yuca y sus dos salsas', top: true },
      { n: 'Bob & Edith\'s Diner', ll: [38.8622, -77.0857], p: 'US$10–16', pide: 'Desayuno americano a cualquier hora' },
      { n: 'Lebanese Taverna', ll: [38.8625, -77.0632], p: 'US$16–25', pide: 'Mezze para compartir y shawarma' },
      { n: 'Hot Lola\'s', ll: [38.8812, -77.1116], p: 'US$12–16', pide: 'Sándwich de pollo picante' }
    ]
  },
  {
    id: 2, ciudad: 'arl', titulo: 'Old Town Alexandria y Mount Vernon',
    idea: 'Calles coloniales junto al Potomac y la casa de George Washington.',
    act: [
      { n: 'Mount Vernon', ll: [38.7293, -77.1073], c: 32, t: 'Casa, jardines y tumba de George Washington. Se llega en bus desde Old Town.' },
      { n: 'Old Town Alexandria (King Street)', ll: [38.8048, -77.0469], c: 0, t: 'Casas de ladrillo, tiendas y el muelle. El trolley de King Street es gratis.' },
      { n: 'Torpedo Factory Art Center', ll: [38.8051, -77.04], c: 0, t: 'Antigua fábrica de torpedos convertida en talleres de artistas.' },
      { n: 'Mount Vernon Trail en bicicleta', ll: [38.87, -77.045], c: '~US$10–25', t: 'Ciclovía junto al río. Se alquila bici compartida (Capital Bikeshare).' },
      { n: 'Theodore Roosevelt Island', ll: [38.8968, -77.064], c: 0, t: 'Isla-bosque con senderos frente a Georgetown.' }
    ],
    comer: [
      { n: 'Virtue Feed & Grain', ll: [38.8037, -77.0400], p: 'US$25–40', pide: 'Fish & chips o hamburguesa en un granero restaurado', top: true },
      { n: 'Royal Restaurant', ll: [38.813, -77.0453], p: 'US$14–22', pide: 'Desayuno o hamburguesa, clásico desde 1904' },
      { n: 'The Pita House', ll: [38.805, -77.0475], p: 'US$12–18', pide: 'Shawarma o plato de falafel' },
      { n: 'Pop\'s Old Fashioned Ice Cream', ll: [38.8046, -77.0412], p: 'US$6–10', pide: 'Un cono con dos sabores' }
    ]
  },
  {
    id: 3, ciudad: 'dc', titulo: 'National Mall: los monumentos',
    idea: 'La caminata clásica de oeste a este. Todo gratis y al aire libre.',
    act: [
      { n: 'Lincoln Memorial', ll: [38.8893, -77.0502], c: 0, t: 'La estatua de Lincoln y la vista del Reflecting Pool.' },
      { n: 'Memoriales de Vietnam y de Corea', ll: [38.8902, -77.0478], c: 0, t: 'Dos memoriales a pocos pasos del Lincoln.' },
      { n: 'Memorial de la Segunda Guerra Mundial', ll: [38.8894, -77.0405], c: 0, t: 'Fuente y columnas de todos los estados.' },
      { n: 'Memorial de Martin Luther King Jr.', ll: [38.8862, -77.0442], c: 0, t: 'La "Piedra de la Esperanza" frente al Tidal Basin.' },
      { n: 'Jefferson Memorial', ll: [38.8814, -77.0365], c: 0, t: 'Rotonda sobre el agua; muy fotogénico.' },
      { n: 'Washington Monument (subir)', ll: [38.8895, -77.0353], c: 1, t: 'Mirador a 150 m. Los tiquetes son gratis, con cargo de reserva en línea.' },
      { n: 'Casa Blanca (exterior)', ll: [38.8977, -77.0365], c: 0, t: 'Vista desde Lafayette Square y desde el Ellipse.' }
    ],
    comer: [
      { n: 'Old Ebbitt Grill', ll: [38.8980, -77.0334], p: 'US$30–50', pide: 'Ostras y crab cake, el bar más antiguo de DC', top: true },
      { n: 'Food trucks del Mall', ll: [38.885, -77.022], p: 'US$10–15', pide: 'Tacos, arepas, gyros o BBQ en el césped' },
      { n: 'Western Market', ll: [38.9005, -77.045], p: 'US$8–18', pide: 'Food hall: ramen, tacos, bowls y postres' }
    ]
  },
  {
    id: 4, ciudad: 'dc', titulo: 'Capitol Hill',
    idea: 'El Capitolio, la biblioteca más grande del mundo y un mercado de barrio.',
    act: [
      { n: 'Capitolio (tour guiado)', ll: [38.8899, -77.0091], c: 0, t: 'Tour gratis desde el Centro de Visitantes. Reserva en línea.' },
      { n: 'Library of Congress', ll: [38.8887, -77.0047], c: 0, t: 'El Gran Salón del edificio Jefferson es impresionante.' },
      { n: 'Corte Suprema', ll: [38.8906, -77.0049], c: 0, t: 'Se puede entrar al edificio y ver exposiciones.' },
      { n: 'Jardín Botánico (invernadero)', ll: [38.8881, -77.0128], c: 0, t: 'Selva tropical, orquídeas y plantas del desierto.' },
      { n: 'Biblioteca Folger (Shakespeare)', ll: [38.8892, -77.0027], c: 0, t: 'La mayor colección de Shakespeare del mundo.' },
      { n: 'Union Station', ll: [38.8973, -77.0063], c: 0, t: 'Estación de 1907 con un vestíbulo monumental.' },
      { n: 'Museo Postal Nacional', ll: [38.8981, -77.0083], c: 0, t: 'Pequeño y curioso, junto a Union Station.' },
      { n: 'Eastern Market', ll: [38.8865, -76.9963], c: 0, t: 'Mercado cubierto de 1873; artesanías los fines de semana.' }
    ],
    comer: [
      { n: 'Market Lunch (Eastern Market)', ll: [38.8865, -76.9965], p: 'US$10–22', pide: 'Crab cake o pancakes "blue bucks"', top: true },
      { n: 'We, The Pizza', ll: [38.8869, -77.0017], p: 'US$8–14', pide: 'Dos tajadas grandes y una soda artesanal' },
      { n: 'Ted\'s Bulletin', ll: [38.8823, -76.9951], p: 'US$15–22', pide: 'Pop-tart casero y desayuno todo el día' },
      { n: 'Union Market', ll: [38.9087, -76.9975], p: 'US$12–20', pide: 'Food hall: arepas, dumplings, tacos y helado' }
    ]
  },
  {
    id: 5, ciudad: 'dc', titulo: 'Museos Smithsonian',
    idea: 'Los museos gratis más famosos, uno junto al otro en el Mall.',
    act: [
      { n: 'Museo Nacional del Aire y el Espacio', ll: [38.8882, -77.0199], c: 0, t: 'El avión de los Wright y el módulo lunar. Pase gratis con hora.' },
      { n: 'Museo de Historia Natural', ll: [38.8913, -77.0261], c: 0, t: 'El diamante Hope, dinosaurios y la ballena.' },
      { n: 'Museo de Historia Americana', ll: [38.8907, -77.03], c: 0, t: 'La bandera original del himno y los zapatos rojos de Dorothy.' },
      { n: 'National Gallery of Art', ll: [38.8913, -77.02], c: 0, t: 'El único Da Vinci del continente americano y Van Gogh, Monet, Rembrandt.' },
      { n: 'Hirshhorn y Jardín de Esculturas', ll: [38.888, -77.0228], c: 0, t: 'Arte moderno en un edificio circular.' },
      { n: 'Archivos Nacionales', ll: [38.8919, -77.023], c: 0, t: 'La Declaración de Independencia y la Constitución originales.' },
      { n: 'Museo del Indígena Americano', ll: [38.8881, -77.016], c: 0, t: 'Arquitectura curva y culturas de todo el continente.' }
    ],
    comer: [
      { n: 'Mitsitam Café', ll: [38.8882, -77.0164], p: 'US$15–25', pide: 'Fry bread y un plato de la estación', top: true },
      { n: 'Jaleo', ll: [38.8951, -77.0219], p: 'US$35–55', pide: 'Tapas de José Andrés: croquetas y jamón', top: true },
      { n: 'Pavilion Café', ll: [38.8913, -77.0231], p: 'US$10–18', pide: 'Sándwich o sopa entre las esculturas' }
    ]
  },
  {
    id: 6, ciudad: 'dc', titulo: 'Penn Quarter: espías, retratos y teatro',
    idea: 'El centro de DC: museos de pago que valen la pena y gratis de sobra.',
    act: [
      { n: 'International Spy Museum', ll: [38.8838, -77.0256], c: '~US$30–35', t: 'Recibes una identidad de espía y la usas en todo el museo.' },
      { n: 'Museo Afroamericano', ll: [38.8911, -77.0326], c: 0, t: 'De los más visitados del país. Pase gratis con hora.' },
      { n: 'National Portrait Gallery', ll: [38.8977, -77.023], c: 0, t: 'Retratos de los presidentes y patio cubierto de vidrio.' },
      { n: 'Teatro Ford', ll: [38.8967, -77.0257], c: '~US$3', t: 'Donde asesinaron a Lincoln. Entrada gratis; cargo si reservas en línea.' },
      { n: 'Planet Word', ll: [38.9023, -77.0298], c: 0, t: 'Museo interactivo del idioma. Donación sugerida.' },
      { n: 'Torre del Reloj del Old Post Office', ll: [38.8939, -77.027], c: 0, t: 'Mirador gratis sobre Pennsylvania Avenue.' },
      { n: 'Partido NBA o NHL en el Capital One Arena', ll: [38.8981, -77.0209], c: 'US$15–80', t: 'Wizards o Capitals; boletos de reventa en apps oficiales.' }
    ],
    comer: [
      { n: 'Rasika', ll: [38.8949, -77.0215], p: 'US$45–70', pide: 'Palak chaat (espinaca crocante)', top: true },
      { n: 'Ben\'s Chili Bowl', ll: [38.917, -77.0287], p: 'US$12–18', pide: 'Half-smoke "all the way"', top: true },
      { n: 'Sweet Home Café', ll: [38.8911, -77.0326], p: 'US$15–25', pide: 'Pollo frito con mac & cheese' }
    ]
  },
  {
    id: 7, ciudad: 'dc', titulo: 'Georgetown, Kennedy Center y The Wharf',
    idea: 'El barrio más bonito de DC y una tarde junto al agua.',
    act: [
      { n: 'Georgetown (M Street y Wisconsin Ave)', ll: [38.9076, -77.0723], c: 0, t: 'Casas de colores, tiendas y el canal C&O.' },
      { n: 'Escaleras de El Exorcista', ll: [38.9055, -77.07], c: 0, t: 'Las 75 escaleras de la película.' },
      { n: 'Jardines de Dumbarton Oaks', ll: [38.9148, -77.0625], c: '~US$0–15', t: 'Jardines en terrazas; gratis parte del año.' },
      { n: 'Kennedy Center (Millennium Stage)', ll: [38.8957, -77.0558], c: 0, t: 'Función gratis casi todos los días y terraza con vista al río.' },
      { n: 'The Wharf', ll: [38.8789, -77.0237], c: 0, t: 'Muelle con restaurantes, música y fogatas.' },
      { n: 'Kayak en el Potomac', ll: [38.9030, -77.0665], c: '~US$25–35', t: 'Alquiler por hora en el muelle de Georgetown (temporada cálida).' }
    ],
    comer: [
      { n: 'Martin\'s Tavern', ll: [38.9065, -77.0628], p: 'US$30–45', pide: 'Hot brown; aquí JFK le propuso matrimonio a Jackie', top: true },
      { n: 'Call Your Mother Deli', ll: [38.9076, -77.069], p: 'US$10–16', pide: 'Bagel de huevo y queso' },
      { n: 'Chaia Tacos', ll: [38.904, -77.0618], p: 'US$12–18', pide: 'Tacos vegetarianos de temporada' },
      { n: 'Municipal Fish Market', ll: [38.8807, -77.0247], p: 'US$12–25', pide: 'Cangrejos al vapor con Old Bay', top: true }
    ]
  },
  {
    id: 8, ciudad: 'dc', titulo: 'Zoológico, catedrales y U Street',
    idea: 'El norte de DC: pandas, arquitectura gótica y música en la noche.',
    act: [
      { n: 'National Zoo', ll: [38.9296, -77.0498], c: 0, t: 'Zoológico Smithsonian gratis. Pase con hora en línea.' },
      { n: 'National Cathedral', ll: [38.9306, -77.0707], c: '~US$15', t: 'Catedral gótica con una gárgola de Darth Vader.' },
      { n: 'Basílica del Santuario Nacional', ll: [38.9334, -77.0006], c: 0, t: 'La iglesia católica más grande de Norteamérica, con mosaicos enormes.' },
      { n: 'Dupont Circle', ll: [38.9096, -77.0434], c: 0, t: 'Plaza con fuente y Embassy Row alrededor.' },
      { n: 'Museo de Arte de las Américas (OEA)', ll: [38.8929, -77.0415], c: 0, t: 'Arte latinoamericano en un edificio colonial.' },
      { n: 'GALA Hispanic Theatre', ll: [38.9306, -77.0326], c: '~US$25–50', t: 'Teatro y flamenco en español.' }
    ],
    comer: [
      { n: 'Le Diplomate', ll: [38.9113, -77.0319], p: 'US$45–70', pide: 'Brasserie francesa: steak frites o brunch', top: true },
      { n: 'Dukem', ll: [38.9168, -77.0277], p: 'US$16–25', pide: 'Combo etíope con injera para compartir' },
      { n: 'Pizza Mart (jumbo slice)', ll: [38.9216, -77.0425], p: 'US$7–10', pide: 'Una jumbo slice para compartir' },
      { n: 'Kramers', ll: [38.9104, -77.0438], p: 'US$18–28', pide: 'Brunch o postre dentro de una librería' }
    ]
  },
  {
    id: 9, ciudad: 'arl', titulo: 'Aviones y National Harbor',
    idea: 'El hangar con el transbordador espacial y una noche junto al río.',
    act: [
      { n: 'Udvar-Hazy Center', ll: [38.9111, -77.4441], c: 0, t: 'El transbordador Discovery, el Concorde y el SR-71. Parqueo ~US$15.' },
      { n: 'Simulador de vuelo en Udvar-Hazy', ll: [38.9113, -77.4447], c: '~US$10–15', t: 'Opcional, dentro del museo.' },
      { n: 'National Harbor', ll: [38.7832, -77.0168], c: 0, t: 'Paseo junto al río con la escultura "The Awakening".' },
      { n: 'Capital Wheel', ll: [38.7838, -77.0176], c: '~US$20', t: 'Noria de 55 m con vista al Potomac.' },
      { n: 'Clarendon', ll: [38.8869, -77.0953], c: 0, t: 'Barrio de bares y restaurantes de Arlington para cerrar el día.' }
    ],
    comer: [
      { n: 'The Italian Store', ll: [38.8964, -77.0988], p: 'US$10–16', pide: 'Sándwich "Milano" o pizza para llevar', top: true },
      { n: 'El Pollo Rico', ll: [38.8808, -77.1105], p: 'US$10–15', pide: 'Medio pollo con yuca frita' }
    ]
  },
  {
    id: 10, ciudad: 'bal', titulo: 'Baltimore',
    idea: 'Puerto, cangrejos y calles empedradas. Se llega en tren MARC desde Union Station.',
    act: [
      { n: 'Inner Harbor', ll: [39.2854, -76.6081], c: 0, t: 'El puerto con barcos históricos.' },
      { n: 'National Aquarium', ll: [39.2853, -76.6077], c: '~US$50', t: 'Selva tropical en la azotea y túnel de tiburones.' },
      { n: 'Fort McHenry', ll: [39.2633, -76.58], c: 15, t: 'El fuerte donde nació el himno de EE. UU. Llega en water taxi.' },
      { n: 'Fells Point', ll: [39.2826, -76.5926], c: 0, t: 'Barrio marinero con calles empedradas.' },
      { n: 'Federal Hill Park', ll: [39.2795, -76.6083], c: 0, t: 'La mejor vista del puerto.' },
      { n: 'Monumento a Washington y Walters Art Museum', ll: [39.2966, -76.6164], c: '0–6', t: 'El primer monumento a Washington (subir ~US$6) y un museo gratis al lado.' },
      { n: 'Tumba de Edgar Allan Poe', ll: [39.2899, -76.6235], c: 0, t: 'En el cementerio de Westminster.' },
      { n: 'Lexington Market', ll: [39.2915, -76.6213], c: 0, t: 'Uno de los mercados más antiguos del país.' }
    ],
    comer: [
      { n: 'Faidley\'s (Lexington Market)', ll: [39.2917, -76.6205], p: 'US$16–26', pide: 'Crab cake "jumbo lump"', top: true },
      { n: 'Thames Street Oyster House', ll: [39.2822, -76.5918], p: 'US$40–60', pide: 'Ostras y lobster roll', top: true },
      { n: 'The Golden Pretzel', ll: [39.2837, -76.5933], p: 'US$5–12', pide: 'Pretzel relleno' },
      { n: 'Market Bakery (Berger cookies)', ll: [39.2916, -76.6203], p: 'US$3–8', pide: 'Berger cookie' }
    ]
  },
  {
    id: 11, ciudad: 'phi', titulo: 'Filadelfia',
    idea: 'Donde nació el país, las escaleras de Rocky y el mejor cheesesteak.',
    act: [
      { n: 'Liberty Bell', ll: [39.9496, -75.1503], c: 0, t: 'La Campana de la Libertad, con fila corta temprano.' },
      { n: 'Independence Hall', ll: [39.9489, -75.15], c: 1, t: 'Donde se firmó la Declaración. Reserva con cargo de US$1.' },
      { n: 'Franklin Court e imprenta', ll: [39.9504, -75.1466], c: 0, t: 'Imprenta en funcionamiento y museo de Benjamin Franklin.' },
      { n: 'Elfreth\'s Alley', ll: [39.9527, -75.1425], c: 0, t: 'La calle residencial más antigua del país.' },
      { n: 'City Hall y LOVE Park', ll: [39.9524, -75.1636], c: 0, t: 'La escultura LOVE y el ayuntamiento más grande de EE. UU.' },
      { n: 'Escaleras de Rocky', ll: [39.9656, -75.181], c: 0, t: 'Sube corriendo y foto con la estatua.' },
      { n: 'Museo de Arte de Filadelfia', ll: [39.9660, -75.1803], c: '~US$30', t: 'Uno de los grandes museos del país, arriba de las escaleras.' },
      { n: 'Eastern State Penitentiary', ll: [39.9683, -75.1727], c: '~US$25', t: 'Prisión abandonada donde estuvo Al Capone.' },
      { n: 'Philadelphia\'s Magic Gardens', ll: [39.9427, -75.1593], c: '~US$15', t: 'Laberinto de mosaicos.' }
    ],
    comer: [
      { n: 'Reading Terminal Market', ll: [39.9533, -75.159], p: 'US$14–20', pide: 'Roast pork de DiNic\'s y donas de Beiler\'s', top: true },
      { n: 'Pat\'s King of Steaks', ll: [39.9332, -75.1592], p: 'US$15–20', pide: 'Cheesesteak "wit" en el lugar que lo inventó' },
      { n: 'Zahav', ll: [39.9463, -75.1455], p: 'US$70+', pide: 'Menú israelí con hummus y cordero; reserva con tiempo', top: true },
      { n: 'Campo\'s', ll: [39.95, -75.1442], p: 'US$14–18', pide: 'Cheesesteak clásico en Old City' }
    ]
  },
  {
    id: 12, ciudad: 'ny', titulo: 'Nueva York: Midtown y Central Park',
    idea: 'Los íconos de Manhattan a pie, de Times Square al parque.',
    act: [
      { n: 'Times Square', ll: [40.758, -73.9855], c: 0, t: 'Mejor de noche, con todas las pantallas encendidas.' },
      { n: 'Bryant Park y Biblioteca Pública', ll: [40.7532, -73.9822], c: 0, t: 'Sala de lectura Rose y los leones de la entrada.' },
      { n: 'Grand Central Terminal', ll: [40.7527, -73.9772], c: 0, t: 'Techo de constelaciones y la galería de los susurros.' },
      { n: 'Rockefeller Center y San Patricio', ll: [40.7587, -73.9787], c: 0, t: 'La plaza y la catedral gótica en la Quinta Avenida.' },
      { n: 'Top of the Rock', ll: [40.7592, -73.9794], c: '~US$40', t: 'La mejor vista del Empire State y de Central Park.' },
      { n: 'Central Park: Bethesda Fountain y Bow Bridge', ll: [40.774, -73.9708], c: 0, t: 'El corazón del parque.' },
      { n: 'Strawberry Fields', ll: [40.7757, -73.975], c: 0, t: 'El mosaico "Imagine" en honor a John Lennon.' },
      { n: 'MoMA', ll: [40.7614, -73.9776], c: '~US$30', t: 'La noche estrellada de Van Gogh y Warhol.' },
      { n: 'Teleférico de Roosevelt Island', ll: [40.7612, -73.9644], c: '~US$3', t: 'Vista aérea del East River por el precio de un metro.' },
      { n: 'Broadway con descuento (TKTS)', ll: [40.759, -73.9845], c: '~US$60–150', t: 'Boletos del mismo día con descuento en Times Square.' }
    ],
    comer: [
      { n: 'The Halal Guys', ll: [40.7616, -73.9792], p: 'US$10–13', pide: 'Chicken over rice con salsa blanca', top: true },
      { n: 'Joe\'s Pizza (Broadway)', ll: [40.7547, -73.987], p: 'US$4–10', pide: 'Plain slice, doblada y de pie' },
      { n: 'Levain Bakery', ll: [40.7799, -73.9805], p: 'US$5–10', pide: 'Galleta de chocolate con nueces, recién horneada' },
      { n: 'Liberty Bagels Midtown', ll: [40.7524, -73.9926], p: 'US$5–10', pide: 'Bagel con queso crema' }
    ]
  },
  {
    id: 13, ciudad: 'ny', titulo: 'Nueva York: Lower Manhattan y Brooklyn',
    idea: 'Wall Street, la Estatua de la Libertad y cruzar el puente a pie.',
    act: [
      { n: 'Memorial del 11-S', ll: [40.7115, -74.0134], c: 0, t: 'Las dos fuentes donde estaban las torres.' },
      { n: 'Museo del 11-S', ll: [40.7114, -74.0128], c: '~US$33', t: 'Muy emotivo; reserva hora en línea.' },
      { n: 'Oculus', ll: [40.7116, -74.011], c: 0, t: 'Estación de Calatrava con forma de ave.' },
      { n: 'Wall Street, Toro y Federal Hall', ll: [40.7066, -74.0115], c: 0, t: 'La Bolsa, el toro de bronce y donde juró Washington.' },
      { n: 'Estatua de la Libertad y Ellis Island', ll: [40.7033, -74.017], c: '~US$25', t: 'Ferry oficial desde Battery Park; incluye las dos islas.' },
      { n: 'Ferry de Staten Island', ll: [40.7014, -74.013], c: 0, t: 'Alternativa gratis: pasa frente a la Estatua.' },
      { n: 'Puente de Brooklyn a pie', ll: [40.7061, -73.9969], c: 0, t: 'Crúzalo de Manhattan hacia Brooklyn para tener el skyline de frente.' },
      { n: 'DUMBO y Brooklyn Bridge Park', ll: [40.7033, -73.9881], c: 0, t: 'La foto de Washington Street con el puente al fondo.' }
    ],
    comer: [
      { n: 'Katz\'s Delicatessen', ll: [40.7223, -73.9874], p: 'US$30–40', pide: 'Sándwich de pastrami para compartir', top: true },
      { n: 'Juliana\'s', ll: [40.7027, -73.9934], p: 'US$12–20', pide: 'Pizza margherita entera para compartir', top: true },
      { n: 'Los Tacos No. 1', ll: [40.7148, -74.0093], p: 'US$6–15', pide: 'Adobada en tortilla de harina' },
      { n: 'Time Out Market', ll: [40.7034, -73.9906], p: 'US$8–20', pide: 'Lo que quieras, y sube a la terraza' }
    ]
  },
  {
    id: 14, ciudad: 'ny', titulo: 'Nueva York: West Side y el Village',
    idea: 'Un parque sobre vías de tren, miradores modernos y el barrio bohemio.',
    act: [
      { n: 'The High Line', ll: [40.748, -74.0048], c: 0, t: 'Parque elevado sobre una antigua vía de tren.' },
      { n: 'Hudson Yards y The Vessel', ll: [40.7538, -74.0021], c: 0, t: 'Plaza pública con la escultura de escaleras.' },
      { n: 'Edge', ll: [40.7539, -74.0006], c: '~US$40', t: 'Terraza con piso de vidrio a 335 m.' },
      { n: 'Summit One Vanderbilt', ll: [40.7527, -73.9787], c: '~US$45', t: 'Salas de espejos sobre Manhattan.' },
      { n: 'Chelsea Market', ll: [40.7424, -74.0061], c: 0, t: 'Antigua fábrica de galletas convertida en mercado.' },
      { n: 'Little Island', ll: [40.742, -74.0102], c: 0, t: 'Parque flotante sobre el Hudson.' },
      { n: 'Washington Square Park', ll: [40.7308, -73.9973], c: 0, t: 'El arco, músicos callejeros y ajedrez.' },
      { n: 'Museo Metropolitano (The Met)', ll: [40.7794, -73.9632], c: '~US$30', t: 'Si queda energía: uno de los museos más grandes del mundo.' }
    ],
    comer: [
      { n: 'Chelsea Market', ll: [40.7426, -74.0058], p: 'US$10–25', pide: 'Tacos de Los Tacos No. 1 o langosta', top: true },
      { n: 'Joe\'s Pizza (Carmine St)', ll: [40.7305, -74.0021], p: 'US$4–10', pide: 'El local original desde 1975' },
      { n: 'Mamoun\'s Falafel', ll: [40.7300, -74.0003], p: 'US$6–12', pide: 'Sándwich de falafel, abierto desde 1971' }
    ]
  }
];
