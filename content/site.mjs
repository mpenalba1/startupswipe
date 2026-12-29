// Everything the site says, in both languages, plus the few settings the build needs.
// The copy comes from the approved store texts (StartUpSwipeReload/marketing/steam/textos and
// marketing/appstore/textos.md). Change it there first, then here. Run `node tools/build.mjs` after any edit.

// The phone stores open on January 13, 2027: turn this on that day and build. Until then their buttons say «Coming soon».
const PHONES_OPEN = false;

export const config = {
  // The public address of the site, with a trailing slash. Change it if the site moves to its own domain.
  siteUrl: 'https://startupswipegame.com/',
  // Store pages. Leave them null until the page is live: the button then says «Coming soon» and links nowhere.
  stores: {
    appstore: PHONES_OPEN ? 'https://apps.apple.com/app/id6826651523' : null,
    googleplay: PHONES_OPEN ? 'https://play.google.com/store/apps/details?id=com.startupswipe.game' : null,
    steam: null,
    // itch.io is live before Steam: people follow it there to hear when the demo comes out.
    itch: 'https://mpenalba.itch.io/startupswipe?utm_source=site',
  },
  // The waitlist: Kit forms (app.kit.com, account StartupSwipe), one per language so the confirmation email
  // matches. The page posts straight to Kit; Kit sends the person to routes.waitlist, then to routes.confirmed.
  waitlist: {
    en: 'https://app.kit.com/forms/10118637/subscriptions',
    es: 'https://app.kit.com/forms/10118646/subscriptions',
  },
  contact: 'hello@startupswipegame.com',
  copyright: '© 2026 Maurizzio Peñalba',
};

// Paths of each page in each language (relative to the site root). privacy.html, support.html and
// encuesta.html keep their old addresses because App Store Connect points at them.
export const routes = {
  home: { en: '', es: 'es/' },
  news: { en: 'news/', es: 'es/noticias/' },
  press: { en: 'press/', es: 'es/prensa/' },
  privacy: { en: 'privacy.html', es: 'privacy.html#es' },
  support: { en: 'support.html', es: 'support.html#es' },
  terms: { en: 'terms.html', es: 'terms.html#es' },
  // Where Kit sends people after they sign up, and after they confirm. Set in each Kit form's settings.
  waitlist: { en: 'waitlist/', es: 'es/lista/' },
  confirmed: { en: 'waitlist/confirmed/', es: 'es/lista/confirmado/' },
};

// Screenshots: file (in assets/shots/<lang>/) and its alt text. The bell and the ending are left out: no spoilers.
// `phone` is the part of the 1920×1080 picture shown on phones in the text ([x, y, width, height]);
// `crop` is shown at every size. Without them the whole picture shows.
export const shots = {
  tower: { file: '01-tower.png', phone: [520, 0, 1200, 940], en: 'The tower in chapter V, with floors full of people at work, a café next door and the vault in the basement.', es: 'La torre en el capítulo V, con pisos llenos de gente trabajando, un café al lado y la bóveda en el sótano.' },
  garage: { file: '02-garage.png', phone: [280, 80, 1160, 870], en: 'Day 1 in the garage. Three people code under the company sign, and the empty floor upstairs is for sale.', es: 'El día 1 en el garaje. Tres personas programan bajo el letrero de la empresa, y el piso de arriba está en venta.' },
  board: { file: '03-board-meeting.png', en: 'The board asks how many active users you have. You can answer with a fact, with smoke or with a dodge.', es: 'La junta pregunta cuántos usuarios activos tienes. Puedes contestar con un dato, con humo o con un desvío.' },
  demoday: { file: '04-demo-day.png', phone: [376, 170, 1168, 740], crop: [304, 164, 1312, 738], en: 'Demo Day. You answered “Thousands” instead of “0 customers”, and a judge says “That doesn’t add up.”', es: 'El Demo Day. Contestaste «Miles» en vez de «0 clientes», y una jueza dice «Eso no cuadra.»' },
  heart: { file: '05-talk-heart.png', en: 'A talk with someone on your team. A heart pops up over her after your answer.', es: 'Una charla con alguien de tu equipo. Después de tu respuesta, le sale un corazón.' },
  vault: { file: '06-smoke-vault.png', en: 'The basement: the server racks and the vault, full of boxes of smoke.', es: 'El sótano: los servidores y la bóveda, llena de cajas de humo.' },
  stealth: { file: '07-stealth-minigame.png', en: 'A minigame seen from above: guards with cones of sight, and a crate that got through unseen.', es: 'Un minijuego visto desde arriba: guardias con su cono de vista y una caja que pasó sin que la vieran.' },
  street: { file: '08-street-cafe-clon.png', phone: [420, 30, 1440, 900], en: 'The street at lunch. The café downstairs, and the copycat’s glass office next door.', es: 'La calle a la hora del almuerzo. El café de abajo y, al lado, la oficina de vidrio de la competencia.' },
  night: { file: '10-night-tower.png', en: 'The whole tower at night, from the lit sign on the roof down to the basements.', es: 'La torre entera de noche, del letrero encendido en la azotea a los sótanos.' },
  auction: { file: '11-auction-minigame.png', en: 'An ad campaign: the street full of thoughts, and you pay for each one you catch.', es: 'Una campaña de anuncios: la calle llena de pensamientos, y pagas por cada uno que atrapas.' },
  night1: { file: '13-first-night.png', en: 'The first night in the garage, under string lights. “Someone always stays here.”', es: 'La primera noche en el garaje, bajo una guirnalda de luces. «Aquí siempre se queda alguien.»' },
};

// GIFs from the Steam description (assets/gifs/<lang>/), with their size and alt text.
export const gifs = {
  board: { file: 'e-board-smoke.gif', w: 616, h: 350, en: 'The board asks for active users. You pick Smoke, “A hundred thousand and climbing,” and the answer is “That scales.”', es: 'La junta pregunta por los usuarios activos. Eliges Humo, «Cien mil, y subiendo», y la respuesta es «Eso escala.»' },
  vault: { file: 'd-smoke-box-vault.gif', w: 616, h: 390, en: 'A bug on the support floor becomes “It’s not a bug, it’s a feature,” and one more box of smoke shows up in the vault.', es: 'Un bug en Soporte se vuelve «No es un bug, es una función», y aparece una caja de humo más en la bóveda.' },
  heart: { file: 'c-heart-talk.gif', w: 616, h: 540, en: 'A talk with someone on your team. You pick an answer, and a heart pops up over her.', es: 'Una charla con alguien de tu equipo. Eliges una respuesta y le sale un corazón.' },
  stealth: { file: 'b-stealth-minigame.gif', w: 616, h: 540, en: 'A minigame: slip between the guards’ cones of sight and hide in the crate.', es: 'Un minijuego: pasa entre los conos de vista de los guardias y escóndete en la caja.' },
  building: { file: 'a-building-grows.gif', w: 616, h: 540, en: 'One run sped up, from the garage to a tower full of people.', es: 'Una partida acelerada, del garaje a una torre llena de gente.' },
};

// The App Store screenshots (assets/shots-phone/<lang>/, 1320×2868), in store order, for the press kit's ZIP.
export const phoneShots = ['01_tower_city', '02_tower', '03_tower_street', '04_demo_day', '05_desk_puzzle', '06_after_office', '07_stealth', '08_vault'];

// The press kit's phone screenshots (assets/shots-kit/<lang>/, 1320×2868, straight from the game), by section, with the
// caption under each. The store's own (assets/shots-phone/, with a phrase on them) go in the ZIP only, and so does Italian.
export const kitShots = {
  games: [
    { file: '01_bullet_hell', en: 'There’s a box for every little lie. Now someone is reading them.', es: 'Hay una caja por cada mentirita. Ahora alguien las está leyendo.' },
    { file: '02_tower_climb', en: 'The board is waiting at the top, and someone keeps rolling chairs down.', es: 'La junta espera arriba, y alguien no para de tirar sillas.' },
    { file: '03_press', en: 'Everyone wants a quote. Not every microphone deserves one.', es: 'Todos quieren una declaración. No todos los micrófonos la merecen.' },
    { file: '04_stealth', en: 'The guard looks away for a second. That’s all you get.', es: 'El guardia mira a otro lado un segundo. Es todo lo que tienes.' },
    { file: '05_bug_swarm', en: 'You launched anyway. Here come the bugs.', es: 'Lanzaste de todos modos. Ahí vienen los bugs.' },
    { file: '06_ad_street', en: 'You can see what people are thinking about. You can also buy it.', es: 'Puedes ver en qué piensa la gente. También puedes comprarlo.' },
    { file: '07_desk_puzzle', en: 'The code won’t write itself. Get one wrong and it’s a bug.', es: 'El código no se escribe solo. Si te equivocas, es un bug.' },
    { file: '08_demo_day', en: 'How many paying customers? Zero. Or thousands, if you’d rather.', es: '¿Cuántos clientes pagan? Cero. O miles, si prefieres.' },
  ],
  people: [
    { file: '09_date', en: 'Get along too well with someone at work and it may end in a date. HR will want to know.', es: 'Si te llevas demasiado bien con alguien del trabajo, puede terminar en una cita. Recursos humanos va a querer saberlo.' },
    { file: '10_date_answer', en: 'The singing is awful. Now you have to say something.', es: 'Canta horrible. Ahora te toca decir algo.' },
    { file: '11_after_office', en: 'After work, the whole team is at the café. Who do you sit with?', es: 'Después del trabajo, todo el equipo está en el café. ¿Con quién te sientas?' },
  ],
  company: [
    { file: '12_tower', en: 'It started in a garage. Each new floor brought people, and their problems.', es: 'Empezó en un garaje. Cada piso nuevo trajo gente, y sus problemas.' },
    { file: '13_garage', en: 'Twenty-four thousand dollars. For a garage, it’s a fortune.', es: 'Veinticuatro mil dólares. Para un garaje, es una fortuna.' },
    { file: '14_board', en: 'The board asks for a number. You can give them the real one, or a nicer one.', es: 'La junta pide un número. Puedes darles el real, o uno más bonito.' },
    { file: '15_vault', en: 'What you dress up doesn’t go away. It piles up down here.', es: 'Lo que adornas no desaparece. Se va acumulando aquí abajo.' },
  ],
};
export const kitVideos = [
  { file: 'startupswipe-trailer.mp4', poster: 'poster-trailer.jpg', en: ['Trailer', '48 s'], es: ['Tráiler, en inglés', '48 s'] },
  { file: 'startupswipe-gameplay.mp4', poster: 'poster-gameplay.jpg', en: ['Gameplay, no voice', '25 s'], es: ['El juego, sin voz', '25 s'] },
];

// Order of the gallery at the bottom of the home page.
// The ones the text already shows come last.
export const gallery = ['board', 'night1', 'vault', 'heart', 'stealth', 'auction', 'night', 'garage', 'demoday', 'tower', 'street'];

export const t = {
  en: {
    lang: 'en',
    locale: 'en-US',
    otherName: 'Español',
    homeTitle: 'StartupSwipe, a pixel art management game',
    // The store's short description.
    description: 'StartupSwipe is a pixel art management game. Augusto puts you in charge of his startup with twenty-four thousand dollars and a garage. Every quarter, the board wants numbers. You can give them the ones you have, or the ones they’d like to see.',
    tagline: 'The board wants numbers',
    worldAlt: 'The company’s tower at dusk, cut open floor by floor: offices full of people, a café and a copycat next door, and basements dug deep into the ground.',
    quoteMarks: ['“', '”'],
    skip: 'Skip to content',
    nav: { news: 'News', press: 'Press kit', support: 'Support', privacy: 'Privacy', terms: 'Terms', home: 'StartupSwipe home', main: 'Main', footer: 'More' },
    soon: 'Coming soon',
    storesLabel: 'Where to play',
    stores: { appstore: 'App Store', googleplay: 'Google Play', steam: 'Steam', itch: 'itch.io' },
    storeHint: { appstore: 'iPhone', googleplay: 'Android', steam: 'Windows and macOS', itch: 'Follow it for the demo' },
    reelLabel: 'One whole run sped up, from the garage on day 1 to the tower on day 128.',
    aboutTitle: 'About the game',
    quote: 'Here’s twenty-four thousand dollars. For a garage, that’s a fortune.',
    // The «About this game» text. Each item is a paragraph; `media` puts a screenshot or a GIF after it.
    // `sign` names the place: on computers it heads the dialogue box the paragraph sits in. Phones don't show it.
    about: [
      { sign: 'GARAGE', p: 'With that, Augusto puts you in charge of his startup. StartupSwipe is a pixel art management game, and it starts in a garage with two people and an idea that doesn’t work yet.', media: { shot: 'garage' } },
      { sign: 'DEMO DAY', p: 'You could spend your nights coding so you have something to show. Or you could go out and sell it before it exists. Selling is faster, but sooner or later somebody’s going to want what you promised them.', media: { shot: 'demoday' } },
      { sign: 'NEW FLOORS', p: 'If things go well, you’ll outgrow the garage, and every new floor brings new people with problems you didn’t have before.', media: { shot: 'tower' } },
      { sign: 'THE BOARD', p: 'Every quarter, the board wants numbers. You can tell them the truth, but the truth hurts. You can also dress it up a little. Maybe they won’t notice.', media: { gif: 'board' } },
      { sign: 'THE VAULT', p: 'Just remember, whatever you dress up doesn’t go away. It piles up, and the higher you climb, the more people want a look.', media: { gif: 'vault' } },
      { sign: 'THE TEAM', p: 'Everyone on your team has a first and last name. Earn their trust, and they’ll help you get to the top. But be careful. Getting too close to someone can turn into a conflict of interest, and that’s a trip to HR. Or worse, it could cost you your job.', media: { gif: 'heart' } },
      { sign: 'THE STREET', p: 'And you’re not the only company on the block. The one across the street copies everything you do, and it’s offering your people a little more than you pay them.', media: { shot: 'street' } },
      { sign: 'INSPECTION', p: 'On inspection day, there’s a cable nobody should see. The sensible thing would be to unplug it. Then again, sneaking it past the inspector has its charm.', media: { gif: 'stealth' } },
    ],
    galleryTitle: 'Screenshots',
    galleryHint: 'Screenshots. Scroll sideways or use the buttons.',
    prev: 'Previous',
    next: 'Next',
    close: 'Close',
    of: 'of',
    endTitle: 'There are five chapters and twelve endings.',
    endSub: 'Which one you end up with depends on everything you said to get there.',
    phones: 'iPhone and Android',
    phonesText: 'Chapter I is free, start to finish. If you want to see how far your company goes, chapters II to V come together in one in-app purchase: the Full Game. You pay once. No subscription, no ads.',
    computer: 'Windows and macOS',
    computerText: 'On Steam, it’s the whole game in one purchase, with nothing to buy inside.',
    languages: 'In English, Spanish and Italian.',
    newsTitle: 'News',
    newsAll: 'All news',
    newsEmpty: 'No news yet.',
    newsFeed: 'Subscribe to the feed',
    newsBack: 'All news',
    newsListTitle: 'News',
    newsListDescription: 'Official news about StartupSwipe.',
    draft: 'Draft. Not published.',
    pressTitle: 'Press kit',
    notFoundTitle: 'This page isn’t here',
    notFoundText: 'The link may be old. The home page is still where it was.',
    notFoundBack: 'Go to the home page',
    list: {
      label: 'We’ll write when there’s something to play.',
      field: 'Your email',
      button: 'Let me know',
      note: 'One email for the demo, one for launch day. You can leave whenever you want.',
      checkTitle: 'Check your email',
      checkText: 'We sent you a link. Click it and you’re on the list.',
      checkSpam: 'If it’s not there, look in spam or promotions.',
      doneTitle: 'You’re on the list',
      doneText: 'We’ll write when there’s something to play.',
      back: 'Back to the home page',
    },
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    date: (y, m, d, months) => `${months[m - 1]} ${d}, ${y}`,
    press: {
      intro: 'Everything you need to write about StartupSwipe. All the art comes from the game itself.',
      factsTitle: 'Facts',
      facts: [
        ['Developer', 'Maurizzio Peñalba'],
        ['Genre', 'Management game with a story, in pixel art'],
        ['Platforms', 'iPhone and Android'],
        ['Release', 'iPhone and Android: January 13, 2027'],
        ['Price', 'Chapter I is free, start to finish. Chapters II to V are one in-app purchase, the Full Game: US$4.99 until January 20, 2027, then US$6.99. You pay once. No ads, no subscription.'],
        ['Length', 'Five chapters and twelve endings'],
        ['Languages', 'English, Spanish and Italian'],
        ['Review copies', 'Write to us and we’ll send you a code for the Full Game, on iPhone or Android.'],
      ],
      aboutTitle: 'Description',
      artTitle: 'Logo and art',
      videosTitle: 'Videos',
      gamesTitle: 'Minigames',
      peopleTitle: 'Relationships',
      companyTitle: 'The company',
      shotsNote: 'Screenshots from the phone, 1320×2868, PNG. Tap one to download it. The ZIP has them all, in English and Spanish, and some in Italian.',
      zip: 'Download everything (ZIP)',
      contactTitle: 'Contact',
      contactText: 'For a review code, interviews or anything else, write to',
      files: [
        ['startupswipe-logo.png', 'Logo, transparent background', '1280×147'],
        ['startupswipe-icon.png', 'App icon', '184×184'],
        ['startupswipe-app-icon-1024.png', 'App icon, the stores’ size', '1024×1024'],
        ['key-art-tower.png', 'Key art, the tower at dusk', '1232×706'],
        ['key-art-header.png', 'Key art, header', '920×430'],
        ['key-art-vertical.png', 'Key art, vertical', '748×896'],
        ['key-art-wide.png', 'Key art, wide, no text', '3840×1240'],
      ],
      download: 'Download',
    },
  },
  es: {
    lang: 'es',
    locale: 'es-MX',
    otherName: 'English',
    homeTitle: 'StartupSwipe, un juego de gestión en pixel art',
    description: 'StartupSwipe es un juego de gestión en pixel art. Augusto te pone al frente de su startup con veinticuatro mil dólares y un garaje. Cada trimestre, la junta pide números. Puedes darles los que tienes, o los que les gustaría ver.',
    tagline: 'La junta quiere números',
    worldAlt: 'La torre de la empresa al atardecer, abierta piso por piso: oficinas llenas de gente, un café y una copia al lado, y sótanos que bajan hondo en la tierra.',
    quoteMarks: ['«', '»'],
    skip: 'Saltar al contenido',
    nav: { news: 'Noticias', press: 'Prensa', support: 'Soporte', privacy: 'Privacidad', terms: 'Condiciones', home: 'Inicio de StartupSwipe', main: 'Principal', footer: 'Más' },
    soon: 'Próximamente',
    storesLabel: 'Dónde jugar',
    stores: { appstore: 'App Store', googleplay: 'Google Play', steam: 'Steam', itch: 'itch.io' },
    storeHint: { appstore: 'iPhone', googleplay: 'Android', steam: 'Windows y macOS', itch: 'Síguelo para la demo' },
    reelLabel: 'Una partida entera acelerada, del garaje el día 1 a la torre el día 128.',
    aboutTitle: 'Acerca del juego',
    quote: 'Aquí tienes veinticuatro mil dólares. Para un garaje, es una fortuna.',
    about: [
      { sign: 'GARAJE', p: 'Con eso, Augusto te deja a cargo de su startup. StartupSwipe es un juego de gestión en pixel art, y empieza en un garaje con dos personas y una idea que todavía no funciona.', media: { shot: 'garage' } },
      { sign: 'DEMO DAY', p: 'Podrías pasarte las noches programando para tener algo que mostrar. O podrías salir a venderlo antes de que exista. Vender es más rápido, pero tarde o temprano alguien te va a pedir lo que le prometiste.', media: { shot: 'demoday' } },
      { sign: 'PISOS NUEVOS', p: 'Si todo sale bien, el garaje te va a quedar chico, y cada piso nuevo trae gente nueva con problemas que antes no tenías.', media: { shot: 'tower' } },
      { sign: 'LA JUNTA', p: 'Cada trimestre, la junta pide números. Puedes contestarles con la verdad, pero la verdad duele. También puedes adornarla un poco. Tal vez no lo noten.', media: { gif: 'board' } },
      { sign: 'LA BÓVEDA', p: 'Eso sí, lo que adornas no desaparece. Se va acumulando, y cuanto más alto llegas, más gente quiere echarle un vistazo.', media: { gif: 'vault' } },
      { sign: 'EL EQUIPO', p: 'Cada persona de tu equipo tiene nombre y apellido. Si te ganas su confianza, te van a ayudar a llegar a la cima. Pero cuidado, llevarte demasiado bien con alguien puede terminar en un conflicto de intereses, y eso es una visita a recursos humanos. O peor, podría costarte el puesto.', media: { gif: 'heart' } },
      { sign: 'LA CALLE', p: 'Y no eres la única empresa de la calle. La de enfrente copia todo lo que haces, y a tu gente le ofrece un poco más de lo que le pagas.', media: { shot: 'street' } },
      { sign: 'INSPECCIÓN', p: 'El día de la inspección hay un cable que nadie debería ver. Lo sensato sería desenchufarlo. Aunque, pensándolo bien, esconderlo de la inspectora tiene su gracia.', media: { gif: 'stealth' } },
    ],
    galleryTitle: 'Capturas',
    galleryHint: 'Capturas. Desliza de lado o usa los botones.',
    prev: 'Anterior',
    next: 'Siguiente',
    close: 'Cerrar',
    of: 'de',
    endTitle: 'Son cinco capítulos y doce finales.',
    endSub: 'En cuál terminas depende de todo lo que dijiste para llegar ahí.',
    phones: 'iPhone y Android',
    phonesText: 'El capítulo I es gratis, completo. Si quieres ver hasta dónde llega tu empresa, los capítulos II a V vienen juntos en una sola compra dentro del juego: el Juego completo. Se paga una vez. Sin suscripción y sin anuncios.',
    computer: 'Windows y macOS',
    computerText: 'En Steam es el juego completo en una sola compra, sin nada que comprar adentro.',
    languages: 'En español, inglés e italiano.',
    newsTitle: 'Noticias',
    newsAll: 'Todas las noticias',
    newsEmpty: 'Aún no hay noticias.',
    newsFeed: 'Suscribirse al feed',
    newsBack: 'Todas las noticias',
    newsListTitle: 'Noticias',
    newsListDescription: 'Las noticias oficiales de StartupSwipe.',
    draft: 'Borrador. No está publicado.',
    pressTitle: 'Prensa',
    notFoundTitle: 'Esta página no existe',
    notFoundText: 'Puede que el enlace sea viejo. La página de inicio sigue donde estaba.',
    notFoundBack: 'Ir al inicio',
    list: {
      label: 'Te escribimos cuando haya algo para jugar.',
      field: 'Tu correo',
      button: 'Avísame',
      note: 'Un correo para la demo y otro para el lanzamiento. Te puedes salir cuando quieras.',
      checkTitle: 'Revisa tu correo',
      checkText: 'Te mandamos un enlace. Haz clic y quedas en la lista.',
      checkSpam: 'Si no llegó, busca en spam o en promociones.',
      doneTitle: 'Ya estás en la lista',
      doneText: 'Te escribimos cuando haya algo para jugar.',
      back: 'Volver al inicio',
    },
    months: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
    date: (y, m, d, months) => `${d} de ${months[m - 1]} de ${y}`,
    press: {
      intro: 'Todo lo que necesitas para escribir sobre StartupSwipe. Todo el arte sale del propio juego.',
      factsTitle: 'Datos',
      facts: [
        ['Desarrollo', 'Maurizzio Peñalba'],
        ['Género', 'Juego de gestión con historia, en pixel art'],
        ['Plataformas', 'iPhone y Android'],
        ['Lanzamiento', 'iPhone y Android: 13 de enero de 2027'],
        ['Precio', 'El capítulo I es gratis, completo. Los capítulos II a V son una sola compra dentro del juego, el Juego completo: US$4.99 hasta el 20 de enero de 2027, y después US$6.99. Se paga una vez. Sin anuncios y sin suscripción.'],
        ['Duración', 'Cinco capítulos y doce finales'],
        ['Idiomas', 'Español, inglés e italiano'],
        ['Copias para reseñas', 'Escríbenos y te mandamos un código del Juego completo, para iPhone o Android.'],
      ],
      aboutTitle: 'Descripción',
      artTitle: 'Logo y arte',
      videosTitle: 'Videos',
      gamesTitle: 'Minijuegos',
      peopleTitle: 'Relaciones',
      companyTitle: 'La empresa',
      shotsNote: 'Capturas del teléfono, 1320×2868, PNG. Toca una para descargarla. El ZIP las trae todas, en español y en inglés, y algunas en italiano.',
      zip: 'Descargar todo (ZIP)',
      contactTitle: 'Contacto',
      contactText: 'Para pedir un código, una entrevista o cualquier otra cosa, escribe a',
      files: [
        ['startupswipe-logo.png', 'Logo, fondo transparente', '1280×147'],
        ['startupswipe-icon.png', 'Ícono de la app', '184×184'],
        ['startupswipe-app-icon-1024.png', 'Ícono de la app, tamaño de tienda', '1024×1024'],
        ['key-art-tower.png', 'Arte principal, la torre al atardecer', '1232×706'],
        ['key-art-header.png', 'Arte de cabecera', '920×430'],
        ['key-art-vertical.png', 'Arte vertical', '748×896'],
        ['key-art-wide.png', 'Arte panorámico, sin texto', '3840×1240'],
      ],
      download: 'Descargar',
    },
  },
};
