/**
 * Disney+ Clone — Catálogo de títulos, hubs de marca e perfis padrão.
 * Todas as obras, sinopses e artes são originais e criadas para fins de demonstração.
 */

export const BRANDS = [
  {
    id: 'disney',
    name: 'Disney',
    description: 'Clássicos atemporais, mundos encantados e grandes aventuras para toda a família.',
    backdrop: 'assets/images/crimson-horizon.jpg',
    svg: `<svg viewBox="0 0 180 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Disney">
      <path d="M24 32 C48 6, 126 4, 156 28" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.92"/>
      <text x="90" y="50" text-anchor="middle" fill="#ffffff" font-family="'Cinzel', Georgia, serif" font-weight="700" font-size="31" letter-spacing="1.5">Disney</text>
    </svg>`
  },
  {
    id: 'pixar',
    name: 'Pixar',
    description: 'Histórias emocionantes, imaginação sem limites e animações premiadas.',
    backdrop: 'assets/images/ember-city.jpg',
    svg: `<svg viewBox="0 0 180 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Pixar">
      <text x="90" y="42" text-anchor="middle" fill="#ffffff" font-family="'Plus Jakarta Sans', sans-serif" font-weight="600" font-size="22" letter-spacing="10">PIXAR</text>
    </svg>`
  },
  {
    id: 'marvel',
    name: 'Marvel',
    description: 'Heróis lendários, universos interconectados e batalhas épicas em 4K Ultra HD.',
    backdrop: 'assets/images/quantum-guardians.jpg',
    svg: `<svg viewBox="0 0 180 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Marvel">
      <rect x="28" y="14" width="124" height="40" rx="3" fill="#e62429"/>
      <text x="90" y="45" text-anchor="middle" fill="#ffffff" font-family="'Bebas Neue', Impact, sans-serif" font-size="34" letter-spacing="2.5">MARVEL</text>
    </svg>`
  },
  {
    id: 'star-wars',
    name: 'Star Wars',
    description: 'Sagas galácticas, fronteiras distantes e séries originais de uma galáxia muito distante.',
    backdrop: 'assets/images/galactic-odyssey.jpg',
    svg: `<svg viewBox="0 0 180 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Star Wars">
      <text x="90" y="31" text-anchor="middle" fill="#ffffff" font-family="'Orbitron', sans-serif" font-weight="800" font-size="20" letter-spacing="4">STAR</text>
      <text x="90" y="54" text-anchor="middle" fill="#ffffff" font-family="'Orbitron', sans-serif" font-weight="800" font-size="20" letter-spacing="4">WARS</text>
    </svg>`
  },
  {
    id: 'natgeo',
    name: 'National Geographic',
    description: 'Ciência, expedições extremas, vida selvagem e descobertas que ampliam nossa visão de mundo.',
    backdrop: 'assets/images/wild-patagonia.jpg',
    svg: `<svg viewBox="0 0 210 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="National Geographic">
      <rect x="20" y="15" width="24" height="36" stroke="#ffcc00" stroke-width="5" fill="none"/>
      <text x="56" y="31" fill="#ffffff" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="13.5" letter-spacing="1.4">NATIONAL</text>
      <text x="56" y="48" fill="#ffffff" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="13.5" letter-spacing="1.4">GEOGRAPHIC</text>
    </svg>`
  },
  {
    id: 'star',
    name: 'Star',
    description: 'Séries aclamadas, suspenses internacionais, dramas premiados e cinema contemporâneo.',
    backdrop: 'assets/images/shadow-protocol.jpg',
    svg: `<svg viewBox="0 0 180 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Star">
      <text x="64" y="45" text-anchor="middle" fill="#ffffff" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="29" letter-spacing="2">ST</text>
      <path d="M104 19 L108.5 31 L121 31 L111 38.5 L114.5 50 L104 42.8 L93.5 50 L97 38.5 L87 31 L99.5 31 Z" fill="#00d2ff"/>
      <text x="136" y="45" text-anchor="middle" fill="#ffffff" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="29" letter-spacing="2">R</text>
    </svg>`
  }
];

export const DEFAULT_PROFILES = [
  { id: 'voce', name: 'Você', initial: 'V', theme: 'blue', isKids: false },
  { id: 'kids', name: 'Kids', initial: 'K', theme: 'kids', isKids: true },
  { id: 'marina', name: 'Marina', initial: 'M', theme: 'emerald', isKids: false },
  { id: 'convidado', name: 'Convidado', initial: 'C', theme: 'crimson', isKids: false }
];

export const CATALOG = [
  {
    id: 'odisseia-do-deserto',
    title: 'Odisseia do Deserto',
    kicker: 'Série Original Exclusiva · Nova Temporada',
    type: 'series',
    brand: 'star-wars',
    brandLabel: 'STAR WARS',
    isHero: true,
    isOriginal: true,
    badge: 'NOVO EPISÓDIO',
    year: 2026,
    rating: '12',
    duration: '2 Temporadas',
    durationSeconds: 3120,
    genres: ['Ficção Científica', 'Ação e Aventura'],
    tech: ['4K Ultra HD', 'Dolby Vision', '5.1'],
    fontClass: 'title-font-scifi',
    image: 'assets/images/galactic-odyssey.jpg',
    poster: 'assets/images/poster-galactic.jpg',
    director: 'Lucas Ferraz & Elena Vance',
    cast: 'Rafael Moura, Clara Thorne, Diego Kael, Maya Sato',
    synopsis: 'Nas fronteiras indomadas dos sóis gêmeos, um viajante solitário descobre uma relíquia capaz de reescrever o destino das rotas estelares e precisa proteger uma tripulação improvável.',
    subtitles: [
      'Os sóis gêmeos estão se pondo sobre o cânion de Korr.',
      'Detectamos uma assinatura energética vindo da nave abandonada.',
      'Se cruzarmos a fronteira agora, não haverá volta.'
    ],
    episodes: [
      {
        num: 1,
        title: 'Capítulo 1: Os Sóis de Korr',
        duration: '52 min',
        durationSeconds: 3120,
        image: 'assets/images/galactic-odyssey.jpg',
        synopsis: 'Um sinal criptografado leva o viajante até um entreposto isolado no cânion vermelho.'
      },
      {
        num: 2,
        title: 'Capítulo 2: A Nave Sem Bandeira',
        duration: '48 min',
        durationSeconds: 2880,
        image: 'assets/images/starship-frontier.jpg',
        synopsis: 'Preso em uma tempestade de areia eletromagnética, o grupo precisa reativar o hiperpropulsor.'
      },
      {
        num: 3,
        title: 'Capítulo 3: Órbita Proibida',
        duration: '54 min',
        durationSeconds: 3240,
        image: 'assets/images/starlight-academy.jpg',
        synopsis: 'Um esquadrão de interceptação fecha o cerco próximo aos anéis do gigante gasoso.'
      }
    ]
  },
  {
    id: 'guardioes-do-vortice',
    title: 'Guardiões do Vórtice',
    kicker: 'Estreia IMAX Enhanced · Filme Original',
    type: 'movie',
    brand: 'marvel',
    brandLabel: 'MARVEL',
    isHero: true,
    isOriginal: true,
    badge: 'IMAX ENHANCED',
    year: 2026,
    rating: '12',
    duration: '2 h 18 min',
    durationSeconds: 8280,
    genres: ['Ação e Aventura', 'Ficção Científica'],
    tech: ['IMAX', '4K Ultra HD', 'Dolby Atmos'],
    fontClass: 'title-font-action',
    image: 'assets/images/quantum-guardians.jpg',
    poster: 'assets/images/poster-quantum.jpg',
    director: 'Henrique Solano',
    cast: 'Bruno Cortez, Sophia Lin, Marcus Hale, Tessa Nova',
    synopsis: 'Quando um portal dimensional dourado rasga o céu de Neo-Metrópolis durante uma tempestade solar, três agentes de armadura quântica formam a última linha de defesa do planeta.',
    subtitles: [
      'A fenda dimensional está expandindo acima do setor central.',
      'Ativando trajes de contenção quântica em potência máxima.',
      'Temos apenas três minutos antes da convergência total.'
    ]
  },
  {
    id: 'cidade-das-lanternas',
    title: 'A Cidade das Lanternas',
    kicker: 'Animação Original · Para Toda a Família',
    type: 'movie',
    brand: 'pixar',
    brandLabel: 'PIXAR',
    isHero: true,
    isOriginal: true,
    badge: 'ORIGINAL',
    year: 2025,
    rating: 'L',
    duration: '1 h 44 min',
    durationSeconds: 6240,
    genres: ['Animação', 'Ação e Aventura'],
    tech: ['4K Ultra HD', 'HDR10', '5.1'],
    fontClass: 'title-font-epic',
    image: 'assets/images/ember-city.jpg',
    poster: 'assets/images/poster-ember.jpg',
    director: 'Camila Duarte',
    cast: 'Vozes de Pedro Lins, Beatriz Ramos, Otávio Neves',
    synopsis: 'Em uma cidade suspensa entre nuvens iluminadas por milhares de lanternas flutuantes, um pequeno robô de latão e uma raposa curiosa embarcam em uma jornada inesquecível para reacender o farol central.',
    subtitles: [
      'Olha só quantas lanternas estão subindo hoje, Faísca!',
      'Se chegarmos à torre antes do pôr do sol, a cidade volta a brilhar.',
      'Juntos conseguimos atravessar qualquer ponte nas nuvens.'
    ]
  },
  {
    id: 'patagonia-selvagem',
    title: 'Patagônia Selvagem',
    kicker: 'Série Documental National Geographic',
    type: 'series',
    brand: 'natgeo',
    brandLabel: 'NATIONAL GEOGRAPHIC',
    isHero: true,
    isOriginal: true,
    badge: '4K HDR',
    year: 2026,
    rating: 'L',
    duration: '1 Temporada',
    durationSeconds: 2940,
    genres: ['Documentário'],
    tech: ['4K Ultra HD', 'Dolby Vision', 'Dolby Atmos'],
    fontClass: 'title-font-modern',
    image: 'assets/images/wild-patagonia.jpg',
    poster: 'assets/images/poster-patagonia.jpg',
    director: 'Mateo Valdés',
    cast: 'Narração: Rodrigo Santoro (Versão BR)',
    synopsis: 'Filmada ao longo de três invernos austrais com lentes de altíssima definição, esta expedição acompanha pumas, condores e geleiras monumentais nos confins mais dramáticos da América do Sul.',
    subtitles: [
      'Ao amanhecer, os ventos da Patagônia moldam o silêncio das montanhas.',
      'Do alto do penhasco, o puma observa o vale glaciar abaixo.',
      'Cada estação testa os limites da vida selvagem no extremo sul.'
    ],
    episodes: [
      {
        num: 1,
        title: 'Episódio 1: O Reino do Puma',
        duration: '49 min',
        durationSeconds: 2940,
        image: 'assets/images/wild-patagonia.jpg',
        synopsis: 'Uma fêmea de puma guia seus filhotes pelas encostas nevadas de Torres del Paine.'
      },
      {
        num: 2,
        title: 'Episódio 2: Gigantes de Gelo',
        duration: '46 min',
        durationSeconds: 2760,
        image: 'assets/images/andes-glaciers.jpg',
        synopsis: 'Cientistas mapeiam rios subterrâneos sob as geleiras turquesa dos Andes.'
      }
    ]
  },
  {
    id: 'protocolo-sombra',
    title: 'Protocolo Sombra',
    kicker: 'Série Original Star · Suspense Internacional',
    type: 'series',
    brand: 'star',
    brandLabel: 'STAR',
    isHero: false,
    isOriginal: true,
    badge: 'ORIGINAL',
    year: 2026,
    rating: '16',
    duration: '1 Temporada',
    durationSeconds: 3300,
    genres: ['Suspense', 'Ação e Aventura'],
    tech: ['4K Ultra HD', 'Dolby Vision', '5.1'],
    fontClass: 'title-font-action',
    image: 'assets/images/shadow-protocol.jpg',
    poster: 'assets/images/poster-shadow.jpg',
    director: 'Kenji Takahashi',
    cast: 'Daniel Mercer, Hana Sato, Viktor Klein, Sofia Alves',
    synopsis: 'Sob as luzes neon da chuva de Tóquio, um ex-analista de inteligência descobre uma conspiração global escondida em uma rede de satélites financeiros.',
    subtitles: [
      'A chuva em Shibuya sempre apaga os rastros de quem sabe demais.',
      'O dossiê foi transmitido há exatamente quatro minutos.',
      'Não confie em ninguém até o amanhecer.'
    ],
    episodes: [
      {
        num: 1,
        title: 'Episódio 1: Chuva em Shibuya',
        duration: '55 min',
        durationSeconds: 3300,
        image: 'assets/images/shadow-protocol.jpg',
        synopsis: 'Um encontro clandestino na passarela de Tóquio desencadeia uma caçada implacável.'
      },
      {
        num: 2,
        title: 'Episódio 2: Frequência Zero',
        duration: '51 min',
        durationSeconds: 3060,
        image: 'assets/images/tokyo-midnight.jpg',
        synopsis: 'Mercer decodifica o sinal de emergência enquanto a cidade inteira entra em alerta.'
      }
    ]
  },
  {
    id: 'horizonte-esmeralda',
    title: 'Horizonte Esmeralda',
    kicker: 'Aventura Cinematográfica Disney',
    type: 'movie',
    brand: 'disney',
    brandLabel: 'DISNEY',
    isHero: false,
    isOriginal: true,
    badge: 'NOVIDADE',
    year: 2025,
    rating: '10',
    duration: '2 h 06 min',
    durationSeconds: 7560,
    genres: ['Ação e Aventura'],
    tech: ['4K Ultra HD', 'HDR10', 'Dolby Atmos'],
    fontClass: 'title-font-epic',
    image: 'assets/images/crimson-horizon.jpg',
    poster: 'assets/images/poster-horizon.jpg',
    director: 'Isabela Montenegro',
    cast: 'Laura Mendes, Gabriel Rocha, Arthur Vance',
    synopsis: 'De posse de uma bússola solar centenária, a arqueóloga Clara desbrava templos submersos na floresta tropical para desvendar o segredo de uma civilização perdida.',
    subtitles: [
      'A luz do sol alinha perfeitamente com o disco dourado!',
      'Este templo permaneceu intacto por mais de oitocentos anos.',
      'Cuidado com a ponte — o mecanismo acabou de ser ativado.'
    ]
  },
  {
    id: 'esquadrao-nebulosa',
    title: 'Esquadrão Nebulosa',
    kicker: 'Filme Original Star Wars',
    type: 'movie',
    brand: 'star-wars',
    brandLabel: 'STAR WARS',
    isHero: false,
    isOriginal: false,
    badge: '4K ULTRA HD',
    year: 2025,
    rating: '12',
    duration: '2 h 11 min',
    durationSeconds: 7860,
    genres: ['Ficção Científica', 'Ação e Aventura'],
    tech: ['4K Ultra HD', 'Dolby Atmos'],
    fontClass: 'title-font-scifi',
    image: 'assets/images/starlight-academy.jpg',
    director: 'Owen Brooks',
    cast: 'Liam Mercer, Zoe Chen, André Silva',
    synopsis: 'Seis jovens pilotos de elite precisam atravessar os anéis instáveis de um gigante gasoso para impedir o bloqueio da rota comercial mais importante do setor.',
    subtitles: [
      'Formação delta confirmada. Entrando na nebulosa azul.',
      'Escudos defletores em 85%, mantenham distância dos anéis.',
      'Saltando para o hiperespaço em três, dois, um.'
    ]
  },
  {
    id: 'segredos-do-abismo',
    title: 'Segredos do Abismo',
    kicker: 'Documentário National Geographic',
    type: 'movie',
    brand: 'natgeo',
    brandLabel: 'NATIONAL GEOGRAPHIC',
    isHero: false,
    isOriginal: true,
    badge: 'ORIGINAL',
    year: 2026,
    rating: 'L',
    duration: '1 h 32 min',
    durationSeconds: 5520,
    genres: ['Documentário'],
    tech: ['4K Ultra HD', 'HDR10', '5.1'],
    fontClass: 'title-font-modern',
    image: 'assets/images/deep-ocean.jpg',
    director: 'Dra. Marina Costa',
    cast: 'Expedição Oceânica Profunda',
    synopsis: 'A bordo de um submersível de última geração, biólogos marinhos mergulham a 4.000 metros de profundidade para registrar ecossistemas bioluminescentes nunca antes filmados.',
    subtitles: [
      'A três mil metros, a luz do sol desaparece por completo.',
      'Mas a vida aqui cria sua própria constelação em azul neon.',
      'Acabamos de descobrir uma nova espécie no cânion abissal.'
    ]
  },
  {
    id: 'fronteira-estelar',
    title: 'Fronteira Estelar',
    kicker: 'Série de Ficção Científica',
    type: 'series',
    brand: 'star-wars',
    brandLabel: 'STAR WARS',
    isHero: false,
    isOriginal: false,
    badge: 'NOVIDADE',
    year: 2024,
    rating: '12',
    duration: '1 Temporada',
    durationSeconds: 2700,
    genres: ['Ficção Científica', 'Ação e Aventura'],
    tech: ['4K Ultra HD', '5.1'],
    fontClass: 'title-font-scifi',
    image: 'assets/images/starship-frontier.jpg',
    director: 'Nadia Voss',
    cast: 'Tarek Omar, Elena Rios, João Pedro',
    synopsis: 'Uma tripulação de cargueiro independente tenta sobreviver nas rotas esquecidas do quadrante externo enquanto carrega uma carga misteriosa.',
    episodes: [
      {
        num: 1,
        title: 'Episódio 1: Pouso Forçado',
        duration: '45 min',
        durationSeconds: 2700,
        image: 'assets/images/starship-frontier.jpg',
        synopsis: 'Um erro de navegação obriga a nave a pousar em um cânion inexplorado.'
      },
      {
        num: 2,
        title: 'Episódio 2: Sinal no Horizonte',
        duration: '47 min',
        durationSeconds: 2820,
        image: 'assets/images/galactic-odyssey.jpg',
        synopsis: 'Um transmissor antigo desperta o interesse de caçadores rivais.'
      }
    ]
  },
  {
    id: 'convergencia-omega',
    title: 'Convergência Ômega',
    kicker: 'Especial Marvel Studios',
    type: 'movie',
    brand: 'marvel',
    brandLabel: 'MARVEL',
    isHero: false,
    isOriginal: false,
    badge: 'IMAX',
    year: 2025,
    rating: '14',
    duration: '2 h 24 min',
    durationSeconds: 8640,
    genres: ['Ação e Aventura', 'Ficção Científica'],
    tech: ['IMAX', '4K Ultra HD', 'Dolby Atmos'],
    fontClass: 'title-font-action',
    image: 'assets/images/portal-nexus.jpg',
    director: 'Victor Alvarez',
    cast: 'Leo Grant, Maya Lin, Marcus Hale',
    synopsis: 'Quando múltiplos universos colidem em uma tempestade gravitacional, heróis de realidades distintas precisam unir forças antes que o tempo entre em colapso.',
    subtitles: [
      'O vórtice está puxando fragmentos de outras linhas temporais.',
      'Só temos uma chance de estabilizar o núcleo.'
    ]
  },
  {
    id: 'reino-das-nuvens',
    title: 'O Reino das Nuvens',
    kicker: 'Curta-Metragem Pixar',
    type: 'movie',
    brand: 'pixar',
    brandLabel: 'PIXAR',
    isHero: false,
    isOriginal: true,
    badge: 'CURTA',
    year: 2026,
    rating: 'L',
    duration: '38 min',
    durationSeconds: 2280,
    genres: ['Animação'],
    tech: ['4K Ultra HD', 'HDR10'],
    fontClass: 'title-font-epic',
    image: 'assets/images/lantern-kingdom.jpg',
    director: 'Tiago Barros',
    cast: 'Animação Estúdio',
    synopsis: 'Descubra os segredos arquitetônicos e a magia cotidiana das ilhas flutuantes acima das nuvens, onde cada lanterna guarda o desejo de uma criança.',
    subtitles: [
      'Cada lanterna carrega uma história pronta para voar.'
    ]
  },
  {
    id: 'cordilheira-azul',
    title: 'Cordilheira Azul',
    kicker: 'Especial National Geographic',
    type: 'movie',
    brand: 'natgeo',
    brandLabel: 'NATIONAL GEOGRAPHIC',
    isHero: false,
    isOriginal: false,
    badge: '4K HDR',
    year: 2024,
    rating: 'L',
    duration: '1 h 18 min',
    durationSeconds: 4680,
    genres: ['Documentário'],
    tech: ['4K Ultra HD', '5.1'],
    fontClass: 'title-font-modern',
    image: 'assets/images/andes-glaciers.jpg',
    director: 'Carla Mendoza',
    cast: 'Equipe Expedição Andes',
    synopsis: 'Uma travessia visual pelos lagos turquesa e cumes nevados que abastecem metade de um continente, revelando o equilíbrio frágil entre gelo e clima.',
    subtitles: [
      'A cor turquesa nasce da poeira milenar esculpida pelas geleiras.'
    ]
  },
  {
    id: 'luzes-do-fundo-do-mar',
    title: 'Luzes do Oceano Profundo',
    kicker: 'Série Documental',
    type: 'series',
    brand: 'natgeo',
    brandLabel: 'NATIONAL GEOGRAPHIC',
    isHero: false,
    isOriginal: false,
    badge: 'HD / 4K',
    year: 2025,
    rating: 'L',
    duration: '1 Temporada',
    durationSeconds: 2640,
    genres: ['Documentário'],
    tech: ['4K Ultra HD', 'Dolby Vision'],
    fontClass: 'title-font-modern',
    image: 'assets/images/abyssal-glow.jpg',
    director: 'Paulo Nogueira',
    cast: 'Narração: Letícia Sabatella',
    synopsis: 'Um mergulho hipnotizante no fenômeno da bioluminescência marinha e nas criaturas translúcidas que iluminam a zona abissal.',
    episodes: [
      {
        num: 1,
        title: 'Episódio 1: Medusas Neon',
        duration: '44 min',
        durationSeconds: 2640,
        image: 'assets/images/abyssal-glow.jpg',
        synopsis: 'Câmeras de ultrassensibilidade captam o balé luminoso nas profundezas do Pacífico.'
      }
    ]
  },
  {
    id: 'meia-noite-em-toquio',
    title: 'Meia-Noite em Tóquio',
    kicker: 'Minissérie Star',
    type: 'series',
    brand: 'star',
    brandLabel: 'STAR',
    isHero: false,
    isOriginal: false,
    badge: 'NOVIDADE',
    year: 2025,
    rating: '14',
    duration: '1 Temporada',
    durationSeconds: 3000,
    genres: ['Suspense'],
    tech: ['4K Ultra HD', '5.1'],
    fontClass: 'title-font-action',
    image: 'assets/images/tokyo-midnight.jpg',
    director: 'Renata Mori',
    cast: 'Ken Watanabe, Julia Costa, Ren Sato',
    synopsis: 'Uma jornalista investigativa percorre os becos iluminados de Tóquio para desvendar o desaparecimento de um lendário arquiteto de sistemas.',
    episodes: [
      {
        num: 1,
        title: 'Episódio 1: Reflexos na Chuva',
        duration: '50 min',
        durationSeconds: 3000,
        image: 'assets/images/tokyo-midnight.jpg',
        synopsis: 'Uma fotografia anônima reacende um caso arquivado há dez anos.'
      }
    ]
  },
  {
    id: 'cronicas-da-orbita',
    title: 'Crônicas da Órbita',
    kicker: 'Série Animada de Aventura',
    type: 'series',
    brand: 'disney',
    brandLabel: 'DISNEY',
    isHero: false,
    isOriginal: false,
    badge: 'FAMÍLIA',
    year: 2025,
    rating: '10',
    duration: '2 Temporadas',
    durationSeconds: 1800,
    genres: ['Ficção Científica', 'Animação'],
    tech: ['4K Ultra HD', '5.1'],
    fontClass: 'title-font-scifi',
    image: 'assets/images/nebula-fleet.jpg',
    director: 'André Magalhães',
    cast: 'Vozes de Lucas Andrade, Nina Prado',
    synopsis: 'Cadetes de uma academia espacial embarcam em missões de exploração pacífica pelos anéis dourados de sistemas planetários recém-descobertos.',
    episodes: [
      {
        num: 1,
        title: 'Episódio 1: Primeiro Voo',
        duration: '30 min',
        durationSeconds: 1800,
        image: 'assets/images/nebula-fleet.jpg',
        synopsis: 'A turma de novos cadetes testa os simuladores de navegação estelar.'
      }
    ]
  },
  {
    id: 'santuario-das-aguas',
    title: 'O Santuário das Águas',
    kicker: 'Clássico de Aventura Disney',
    type: 'movie',
    brand: 'disney',
    brandLabel: 'DISNEY',
    isHero: false,
    isOriginal: false,
    badge: 'FAMÍLIA',
    year: 2024,
    rating: 'L',
    duration: '1 h 52 min',
    durationSeconds: 6720,
    genres: ['Ação e Aventura'],
    tech: ['4K Ultra HD', 'HDR10'],
    fontClass: 'title-font-epic',
    image: 'assets/images/emerald-falls.jpg',
    director: 'Fernanda Lacerda',
    cast: 'Sofia Rocha, Mateus Lima, Helena Cruz',
    synopsis: 'Dois irmãos descobrem um vale oculto cercado por cachoeiras centenárias e precisam proteger o santuário natural antes que o mapa caia em mãos erradas.',
    subtitles: [
      'Olhe para cima — as cachoeiras cercam todo o vale!'
    ]
  }
];
