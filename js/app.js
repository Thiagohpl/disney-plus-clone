import { BRANDS, CATALOG, DEFAULT_PROFILES } from './data.js';

/* ==========================================================================
   State & Persistence (localStorage)
   ========================================================================== */
const STORAGE_KEYS = {
  watchlist: 'disneyplus_clone_watchlist_v1',
  progress: 'disneyplus_clone_progress_v1',
  profile: 'disneyplus_clone_profile_v1',
  profiles: 'disneyplus_clone_profiles_v1'
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

const DEFAULT_PROGRESS = {
  'odisseia-do-deserto': { seconds: 1680, duration: 3120, subtitle: 'T1:E1 · Os Sóis de Korr' },
  'cidade-das-lanternas': { seconds: 2900, duration: 6240, subtitle: 'Restam 55 min' },
  'guardioes-do-vortice': { seconds: 5100, duration: 8280, subtitle: 'Restam 53 min' }
};

const state = {
  profiles: loadJSON(STORAGE_KEYS.profiles, DEFAULT_PROFILES),
  activeProfileId: loadJSON(STORAGE_KEYS.profile, 'voce'),
  watchlist: loadJSON(STORAGE_KEYS.watchlist, ['odisseia-do-deserto', 'cidade-das-lanternas']),
  progress: loadJSON(STORAGE_KEYS.progress, DEFAULT_PROGRESS),
  heroIndex: 0,
  heroTimer: null,
  searchQuery: '',
  searchFilter: 'all',
  catalogGenre: 'all',
  detailTab: 'default',
  player: {
    open: false,
    item: null,
    episode: null,
    playing: false,
    currentTime: 0,
    duration: 3000,
    volume: 80,
    muted: false,
    audioLang: 'pt',
    subLang: 'pt',
    intervalId: null
  }
};

/* ==========================================================================
   DOM References
   ========================================================================== */
const appRoot = document.getElementById('app-root');
const navbar = document.getElementById('navbar');
const profileMenuWrapper = document.getElementById('profile-menu-wrapper');
const profileTrigger = document.getElementById('profile-trigger');
const activeProfileNameEl = document.getElementById('active-profile-name');
const activeProfileAvatarEl = document.getElementById('active-profile-avatar');
const dropdownProfileList = document.getElementById('dropdown-profile-list');
const kidsActivePill = document.getElementById('kids-active-pill');
const dropdownKidsLabel = document.getElementById('dropdown-kids-label');
const profileOverlay = document.getElementById('profile-overlay');
const profileCardsGrid = document.getElementById('profile-cards-grid');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileDrawer = document.getElementById('mobile-drawer');
const toastEl = document.getElementById('toast');

/* Player Elements */
const playerModal = document.getElementById('player-modal');
const playerStage = document.getElementById('player-stage');
const playerBackdropImg = document.getElementById('player-backdrop-img');
const playerTitleMain = document.getElementById('player-title-main');
const playerTitleSub = document.getElementById('player-title-sub');
const playerSubtitleBox = document.getElementById('player-subtitle-box');
const playerSkipIntro = document.getElementById('player-skip-intro');
const playerTimeline = document.getElementById('player-timeline');
const playerTimelineFilled = document.getElementById('player-timeline-filled');
const playerTimelineThumb = document.getElementById('player-timeline-thumb');
const playerTimeDisplay = document.getElementById('player-time-display');
const playerPlayIcon = document.getElementById('player-play-icon');
const playerCenterIcon = document.getElementById('player-center-icon');
const playerVolumeSlider = document.getElementById('player-volume-slider');
const playerVolumeIcon = document.getElementById('player-volume-icon');
const playerCcPopover = document.getElementById('player-cc-popover');

/* ==========================================================================
   Helpers
   ========================================================================== */
function getActiveProfile() {
  return state.profiles.find((p) => p.id === state.activeProfileId) || state.profiles[0];
}

function getVisibleCatalog() {
  const profile = getActiveProfile();
  if (profile.isKids) {
    return CATALOG.filter((item) => item.rating === 'L' || item.rating === '10');
  }
  return CATALOG;
}

function isInWatchlist(id) {
  return state.watchlist.includes(id);
}

function toggleWatchlist(id) {
  const item = CATALOG.find((c) => c.id === id);
  if (!item) return;
  if (isInWatchlist(id)) {
    state.watchlist = state.watchlist.filter((x) => x !== id);
    showToast(`"${item.title}" removido de Minha Lista`);
  } else {
    state.watchlist = [id, ...state.watchlist];
    showToast(`"${item.title}" adicionado à Minha Lista`);
  }
  saveJSON(STORAGE_KEYS.watchlist, state.watchlist);
  updateWatchlistButtons(id);
  if (parseRoute().view === 'watchlist') {
    renderRoute();
  }
}

function updateWatchlistButtons(id) {
  document.querySelectorAll(`[data-watchlist-id="${id}"]`).forEach((btn) => {
    const active = isInWatchlist(id);
    btn.classList.toggle('in-list', active);
    btn.setAttribute('aria-label', active ? 'Remover de Minha Lista' : 'Adicionar à Minha Lista');
    btn.title = active ? 'Na Minha Lista' : 'Adicionar à Minha Lista';
    btn.innerHTML = active ? ICON_CHECK : ICON_PLUS;
  });
}

let toastTimer = null;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.add('hidden');
  }, 2600);
}

function formatTime(totalSec) {
  const sec = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

const ICON_PLAY = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5.2v13.6L19 12 7 5.2z"/></svg>`;
const ICON_PAUSE = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6V5zm8 0h4v14h-4V5z"/></svg>`;
const ICON_PLUS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;
const ICON_CHECK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>`;
const ICON_INFO = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>`;
const ICON_CHEVRON_LEFT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`;
const ICON_CHEVRON_RIGHT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>`;

/* ==========================================================================
   Reusable UI Builders
   ========================================================================== */
function createMediaCardHTML(item, options = {}) {
  const { poster = false, showProgress = false } = options;
  const imgSrc = poster && item.poster ? item.poster : item.image;
  const prog = state.progress[item.id];
  const pct = prog ? Math.min(98, Math.max(4, Math.round((prog.seconds / prog.duration) * 100))) : 0;

  return `
    <article class="media-card ${poster ? 'poster-card' : ''}" data-open-title="${item.id}" tabindex="0" role="button" aria-label="Abrir detalhes de ${item.title}">
      <img class="media-card-img" src="${imgSrc}" alt="${item.title}" loading="lazy" />
      ${!showProgress && item.badge ? `<span class="card-top-badge ${item.isOriginal ? 'original' : ''}">${item.badge}</span>` : ''}
      <div class="media-card-overlay">
        <span class="card-brand-mini">${item.brandLabel}</span>
        <h3 class="card-title-treatment ${item.fontClass}">${item.title}</h3>
        <div class="card-meta-hover">
          <span class="rating-badge rating-${item.rating}">${item.rating}</span>
          <span>${item.year}</span>
          <span>•</span>
          <span>${item.duration}</span>
        </div>
        ${
          showProgress && prog
            ? `<div class="card-progress-wrap">
                 <div class="card-progress-bar">
                   <div class="card-progress-fill" style="width:${pct}%"></div>
                 </div>
                 <span class="card-progress-label">${prog.subtitle || `${pct}% assistido`}</span>
               </div>`
            : ''
        }
      </div>
    </article>
  `;
}

function createRailHTML(id, title, items, options = {}) {
  if (!items.length) return '';
  return `
    <section class="rail-section" aria-label="${title}">
      <div class="rail-header">
        <h2 class="rail-title">${title}</h2>
        ${options.subtitle ? `<span class="rail-subtitle">${options.subtitle}</span>` : ''}
      </div>
      <div class="rail-viewport">
        <button type="button" class="rail-nav-btn prev" data-rail-scroll="${id}" data-dir="-1" aria-label="Rolar ${title} para a esquerda">
          ${ICON_CHEVRON_LEFT}
        </button>
        <div class="rail-track" id="rail-${id}">
          ${items.map((item) => createMediaCardHTML(item, options)).join('')}
        </div>
        <button type="button" class="rail-nav-btn next" data-rail-scroll="${id}" data-dir="1" aria-label="Rolar ${title} para a direita">
          ${ICON_CHEVRON_RIGHT}
        </button>
      </div>
    </section>
  `;
}

/* ==========================================================================
   Views
   ========================================================================== */
function renderHomeView() {
  const visible = getVisibleCatalog();
  const heroes = visible.filter((c) => c.isHero);
  const heroItems = heroes.length ? heroes : visible.slice(0, 3);
  if (state.heroIndex >= heroItems.length) state.heroIndex = 0;

  const continueWatchingItems = Object.keys(state.progress)
    .map((id) => visible.find((c) => c.id === id))
    .filter(Boolean);

  const recommended = visible.slice(0, 8);
  const newest = [...visible].sort((a, b) => b.year - a.year).slice(0, 8);
  const originals = visible.filter((c) => c.isOriginal && c.poster);
  const scifiAction = visible.filter((c) => c.genres.includes('Ficção Científica') || c.genres.includes('Ação e Aventura'));
  const familyAnim = visible.filter((c) => c.genres.includes('Animação') || c.rating === 'L' || c.rating === '10');
  const docs = visible.filter((c) => c.genres.includes('Documentário'));

  const heroHTML = `
    <section class="hero-section" aria-label="Destaques em cartaz">
      <div class="hero-carousel" id="hero-carousel">
        ${heroItems
          .map(
            (item, idx) => `
          <div class="hero-slide ${idx === state.heroIndex ? 'active' : ''}" data-slide-index="${idx}">
            <img class="hero-bg-img" src="${item.image}" alt="${item.title}" />
            <div class="hero-gradient-mask"></div>
            <div class="hero-content">
              <span class="hero-kicker">${item.kicker}</span>
              ${idx === 0 ? `<h1 class="hero-title-art ${item.fontClass}">${item.title}</h1>` : `<h2 class="hero-title-art ${item.fontClass}">${item.title}</h2>`}
              <div class="meta-row">
                <span class="rating-badge rating-${item.rating}">${item.rating}</span>
                <span>${item.year}</span>
                <span class="meta-dot">•</span>
                <span>${item.duration}</span>
                <span class="meta-dot">•</span>
                <span>${item.genres.join(', ')}</span>
                ${item.tech.map((t) => `<span class="tech-badge">${t}</span>`).join('')}
              </div>
              <p class="hero-synopsis">${item.synopsis}</p>
              <div class="hero-actions">
                <button type="button" class="btn-play-primary" data-play-id="${item.id}" id="hero-play-${item.id}">
                  ${ICON_PLAY}
                  <span>Assistir</span>
                </button>
                <button type="button" class="btn-circle-icon ${isInWatchlist(item.id) ? 'in-list' : ''}" data-watchlist-id="${item.id}" aria-label="${isInWatchlist(item.id) ? 'Remover de Minha Lista' : 'Adicionar à Minha Lista'}" title="${isInWatchlist(item.id) ? 'Na Minha Lista' : 'Adicionar à Minha Lista'}">
                  ${isInWatchlist(item.id) ? ICON_CHECK : ICON_PLUS}
                </button>
                <a href="#title/${item.id}" class="btn-secondary-glass">
                  ${ICON_INFO}
                  <span>Detalhes</span>
                </a>
              </div>
            </div>
          </div>`
          )
          .join('')}

        <button type="button" class="hero-arrow prev" id="hero-prev" aria-label="Destaque anterior">
          ${ICON_CHEVRON_LEFT}
        </button>
        <button type="button" class="hero-arrow next" id="hero-next" aria-label="Próximo destaque">
          ${ICON_CHEVRON_RIGHT}
        </button>

        <div class="hero-dots" role="tablist" aria-label="Selecionar destaque">
          ${heroItems
            .map(
              (item, idx) =>
                `<button type="button" class="hero-dot ${idx === state.heroIndex ? 'active' : ''}" data-hero-dot="${idx}" aria-label="Ir para ${item.title}"></button>`
            )
            .join('')}
        </div>
      </div>
    </section>
  `;

  const brandsHTML = `
    <section class="brands-section" aria-label="Hubs das marcas">
      <div class="brands-grid">
        ${BRANDS.map(
          (brand) => `
          <a href="#hub/${brand.id}" class="brand-tile" data-brand="${brand.id}" id="brand-tile-${brand.id}" aria-label="Explorar catálogo ${brand.name}">
            <div class="brand-wordmark">${brand.svg}</div>
          </a>`
        ).join('')}
      </div>
    </section>
  `;

  appRoot.innerHTML = `
    ${heroHTML}
    ${brandsHTML}
    ${createRailHTML('continue', 'Continuar Assistindo', continueWatchingItems, { showProgress: true, subtitle: 'Retome de onde parou' })}
    ${createRailHTML('recommended', 'Recomendados para Você', recommended)}
    ${createRailHTML('originals', 'Originais Exclusivos', originals, { poster: true, subtitle: 'Só no Disney+' })}
    ${createRailHTML('newest', 'Novidades no Disney+', newest)}
    ${createRailHTML('scifi', 'Ação e Ficção Científica', scifiAction)}
    ${createRailHTML('family', 'Animações e Aventuras em Família', familyAnim)}
    ${createRailHTML('docs', 'Documentários e Natureza', docs)}
  `;

  startHeroAutoplay(heroItems.length);
  bindHeroControls(heroItems.length);
}

function renderSearchView() {
  stopHeroAutoplay();
  const filters = [
    { key: 'all', label: 'Explorar Tudo' },
    { key: 'originals', label: 'Originais' },
    { key: 'movie', label: 'Filmes' },
    { key: 'series', label: 'Séries' },
    { key: 'Animação', label: 'Animação' },
    { key: 'Ficção Científica', label: 'Ficção Científica' },
    { key: 'Ação e Aventura', label: 'Ação e Aventura' },
    { key: 'Documentário', label: 'Documentário' },
    { key: 'Suspense', label: 'Suspense' }
  ];

  appRoot.innerHTML = `
    <div class="search-bar-wrap">
      <svg class="search-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
        <circle cx="11" cy="11" r="7"/>
        <path d="M20 20l-4.2-4.2"/>
      </svg>
      <input
        type="text"
        id="search-input"
        class="search-input"
        placeholder="Título, gênero ou universo..."
        value="${state.searchQuery.replace(/"/g, '&quot;')}"
        autocomplete="off"
        aria-label="Pesquisar no catálogo"
      />
      <button type="button" class="search-clear-btn ${state.searchQuery ? '' : 'hidden'}" id="search-clear-btn" aria-label="Limpar busca">×</button>
    </div>

    <div class="search-body">
      <div class="filter-pills" id="search-filter-pills" role="group" aria-label="Filtros rápidos">
        ${filters
          .map(
            (f) =>
              `<button type="button" class="filter-pill ${state.searchFilter === f.key ? 'active' : ''}" data-search-filter="${f.key}">${f.label}</button>`
          )
          .join('')}
      </div>

      <div id="search-results-container"></div>
    </div>
  `;

  const input = document.getElementById('search-input');
  const clearBtn = document.getElementById('search-clear-btn');

  function updateSearchResults() {
    const visible = getVisibleCatalog();
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = visible.filter((item) => {
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.synopsis.toLowerCase().includes(q) ||
        item.brandLabel.toLowerCase().includes(q) ||
        item.genres.some((g) => g.toLowerCase().includes(q));

      if (!matchesQuery) return false;
      if (state.searchFilter === 'all') return true;
      if (state.searchFilter === 'originals') return item.isOriginal;
      if (state.searchFilter === 'movie' || state.searchFilter === 'series') return item.type === state.searchFilter;
      return item.genres.includes(state.searchFilter);
    });

    clearBtn?.classList.toggle('hidden', !state.searchQuery);

    document.querySelectorAll('[data-search-filter]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.searchFilter === state.searchFilter);
    });

    const container = document.getElementById('search-results-container');
    if (!container) return;

    container.innerHTML = `
      <h1 class="rail-title" style="margin-bottom: 18px;">
        ${q ? `Resultados para "${state.searchQuery}" (${filtered.length})` : `Explorar (${filtered.length} títulos)`}
      </h1>
      ${
        filtered.length
          ? `<div class="catalog-grid">${filtered.map((item) => createMediaCardHTML(item)).join('')}</div>`
          : `<div class="empty-state">
               <div class="empty-state-icon">
                 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4.2-4.2"/></svg>
               </div>
               <h3>Nenhum resultado encontrado</h3>
               <p>Tente buscar por outro termo ou limpe os filtros selecionados.</p>
               <button type="button" class="btn-primary-blue" id="btn-reset-search">Ver todo o catálogo</button>
             </div>`
      }
    `;

    document.getElementById('btn-reset-search')?.addEventListener('click', () => {
      state.searchQuery = '';
      state.searchFilter = 'all';
      if (input) input.value = '';
      updateSearchResults();
      input?.focus();
    });
  }

  if (input) {
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
    input.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      updateSearchResults();
    });
  }

  clearBtn?.addEventListener('click', () => {
    state.searchQuery = '';
    if (input) {
      input.value = '';
      input.focus();
    }
    updateSearchResults();
  });

  document.querySelectorAll('[data-search-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.searchFilter = btn.dataset.searchFilter;
      updateSearchResults();
    });
  });

  updateSearchResults();
}

function renderWatchlistView() {
  stopHeroAutoplay();
  const visible = getVisibleCatalog();
  const items = state.watchlist.map((id) => visible.find((c) => c.id === id)).filter(Boolean);

  appRoot.innerHTML = `
    <div class="page-container">
      <div class="catalog-header">
        <h1 class="catalog-heading">Minha Lista</h1>
        <span class="rail-subtitle">${items.length} ${items.length === 1 ? 'título salvo' : 'títulos salvos'}</span>
      </div>

      ${
        items.length
          ? `<div class="catalog-grid">${items.map((item) => createMediaCardHTML(item)).join('')}</div>`
          : `<div class="empty-state">
               <div class="empty-state-icon">${ICON_PLUS}</div>
               <h3>Sua lista está vazia</h3>
               <p>Adicione filmes e séries que você quer assistir depois clicando no botão "+" em qualquer título.</p>
               <a href="#home" class="btn-primary-blue">Explorar destaques</a>
             </div>`
      }
    </div>
  `;
}

function renderCatalogView(viewType) {
  stopHeroAutoplay();
  const visible = getVisibleCatalog();
  const titlesMap = {
    originals: 'Originais',
    movies: 'Filmes',
    series: 'Séries'
  };

  let baseItems = visible;
  if (viewType === 'originals') baseItems = visible.filter((c) => c.isOriginal);
  if (viewType === 'movies') baseItems = visible.filter((c) => c.type === 'movie');
  if (viewType === 'series') baseItems = visible.filter((c) => c.type === 'series');

  const allGenres = Array.from(new Set(baseItems.flatMap((c) => c.genres))).sort();
  const filtered =
    state.catalogGenre === 'all'
      ? baseItems
      : baseItems.filter((c) => c.genres.includes(state.catalogGenre));

  appRoot.innerHTML = `
    <div class="page-container">
      <div class="catalog-header">
        <h1 class="catalog-heading">${titlesMap[viewType]}</h1>
        <select id="genre-select" class="genre-select" aria-label="Filtrar por gênero">
          <option value="all" ${state.catalogGenre === 'all' ? 'selected' : ''}>Todos os Gêneros</option>
          ${allGenres
            .map(
              (g) =>
                `<option value="${g}" ${state.catalogGenre === g ? 'selected' : ''}>${g}</option>`
            )
            .join('')}
        </select>
      </div>

      <div class="catalog-grid">
        ${filtered.map((item) => createMediaCardHTML(item, { poster: viewType === 'originals' })).join('')}
      </div>
    </div>
  `;

  document.getElementById('genre-select')?.addEventListener('change', (e) => {
    state.catalogGenre = e.target.value;
    renderCatalogView(viewType);
  });
}

function renderBrandHubView(brandId) {
  stopHeroAutoplay();
  const brand = BRANDS.find((b) => b.id === brandId) || BRANDS[0];
  const visible = getVisibleCatalog();
  const items = visible.filter((c) => c.brand === brand.id);

  appRoot.innerHTML = `
    <section class="hub-banner">
      <img class="hub-banner-bg" src="${brand.backdrop}" alt="${brand.name}" />
      <div class="hub-banner-fade"></div>
      <div class="hub-banner-content">
        <div class="hub-banner-logo">${brand.svg}</div>
        <h1 class="hidden">${brand.name}</h1>
        <p class="hub-banner-desc">${brand.description}</p>
      </div>
    </section>

    <div class="hub-content-wrap">
      <div class="catalog-header">
        <h2 class="rail-title">Destaques de ${brand.name}</h2>
        <a href="#home" class="back-link">← Voltar ao Início</a>
      </div>

      ${
        items.length
          ? `<div class="catalog-grid">${items.map((item) => createMediaCardHTML(item)).join('')}</div>`
          : `<div class="empty-state">
               <h3>Sem títulos disponíveis no Modo Kids</h3>
               <p>Alguns títulos deste universo têm classificação indicativa acima de 10 anos.</p>
               <a href="#home" class="btn-primary-blue">Voltar ao Início</a>
             </div>`
      }
    </div>
  `;
}

function renderTitleDetailView(titleId) {
  stopHeroAutoplay();
  const item = CATALOG.find((c) => c.id === titleId);
  if (!item) {
    window.location.hash = '#home';
    return;
  }

  const hasEpisodes = Array.isArray(item.episodes) && item.episodes.length > 0;
  const availableTabs = [
    ...(hasEpisodes ? [{ id: 'episodes', label: 'Episódios' }] : []),
    { id: 'suggested', label: 'Sugestões' },
    { id: 'extras', label: 'Extras' },
    { id: 'details', label: 'Detalhes' }
  ];

  if (!availableTabs.some((t) => t.id === state.detailTab)) {
    state.detailTab = availableTabs[0].id;
  }

  const visible = getVisibleCatalog();
  const related = visible
    .filter((c) => c.id !== item.id && (c.brand === item.brand || c.genres.some((g) => item.genres.includes(g))))
    .slice(0, 6);

  let tabContentHTML = '';
  if (state.detailTab === 'episodes' && hasEpisodes) {
    tabContentHTML = `
      <div class="season-toolbar">
        <h3 class="rail-title">Temporada 1 (${item.episodes.length} episódios)</h3>
      </div>
      <div class="episodes-grid">
        ${item.episodes
          .map(
            (ep) => `
          <article class="episode-card" data-play-id="${item.id}" data-episode-num="${ep.num}" tabindex="0" role="button">
            <div class="episode-thumb-wrap">
              <img src="${ep.image}" alt="${ep.title}" loading="lazy" />
              <div class="episode-play-badge">${ICON_PLAY}</div>
            </div>
            <div class="episode-info">
              <h4 class="episode-title">${ep.title} · ${ep.duration}</h4>
              <p class="episode-desc">${ep.synopsis}</p>
            </div>
          </article>`
          )
          .join('')}
      </div>
    `;
  } else if (state.detailTab === 'suggested') {
    tabContentHTML = `<div class="catalog-grid">${related.map((c) => createMediaCardHTML(c)).join('')}</div>`;
  } else if (state.detailTab === 'extras') {
    tabContentHTML = `
      <div class="episodes-grid">
        <article class="episode-card" data-play-id="${item.id}" data-is-trailer="true" tabindex="0" role="button">
          <div class="episode-thumb-wrap">
            <img src="${item.image}" alt="Trailer oficial de ${item.title}" />
            <div class="episode-play-badge">${ICON_PLAY}</div>
          </div>
          <div class="episode-info">
            <h4 class="episode-title">Trailer Oficial · 2 min</h4>
            <p class="episode-desc">Prévia cinematográfica em 4K Ultra HD de ${item.title}.</p>
          </div>
        </article>
        <article class="episode-card" data-play-id="${item.id}" data-is-trailer="true" tabindex="0" role="button">
          <div class="episode-thumb-wrap">
            <img src="${item.image}" alt="Bastidores de ${item.title}" />
            <div class="episode-play-badge">${ICON_PLAY}</div>
          </div>
          <div class="episode-info">
            <h4 class="episode-title">Por Trás das Câmeras · 8 min</h4>
            <p class="episode-desc">Conheça a direção de arte, trilha sonora e os bastidores da produção.</p>
          </div>
        </article>
      </div>
    `;
  } else {
    tabContentHTML = `
      <div class="details-spec-grid">
        <div>
          <h3 class="rail-title" style="margin-bottom: 12px;">${item.title}</h3>
          <p class="details-spec-synopsis">${item.synopsis}</p>
        </div>
        <div class="details-meta-cols">
          <div class="meta-block">
            <h4>Duração</h4>
            <p>${item.duration}</p>
          </div>
          <div class="meta-block">
            <h4>Lançamento</h4>
            <p>${item.year}</p>
          </div>
          <div class="meta-block">
            <h4>Gênero</h4>
            <p>${item.genres.join(', ')}</p>
          </div>
          <div class="meta-block">
            <h4>Classificação</h4>
            <p><span class="rating-badge rating-${item.rating}">${item.rating}</span></p>
          </div>
          <div class="meta-block">
            <h4>Direção</h4>
            <p>${item.director}</p>
          </div>
          <div class="meta-block">
            <h4>Elenco Principal</h4>
            <p>${item.cast}</p>
          </div>
        </div>
      </div>
    `;
  }

  const prog = state.progress[item.id];
  const playLabel = prog ? 'Continuar' : 'Assistir';

  appRoot.innerHTML = `
    <div class="detail-page-wrap">
      <div class="detail-backdrop">
        <img src="${item.image}" alt="" />
      </div>

      <section class="detail-hero">
        <div class="detail-hero-inner">
          <a href="#home" class="back-link">← Voltar ao catálogo</a>
          <span class="hero-kicker">${item.brandLabel} · ${item.kicker}</span>
          <h1 class="hero-title-art ${item.fontClass}">${item.title}</h1>
          <div class="meta-row">
            <span class="rating-badge rating-${item.rating}">${item.rating}</span>
            <span>${item.year}</span>
            <span class="meta-dot">•</span>
            <span>${item.duration}</span>
            <span class="meta-dot">•</span>
            <span>${item.genres.join(', ')}</span>
            ${item.tech.map((t) => `<span class="tech-badge">${t}</span>`).join('')}
          </div>

          <div class="hero-actions">
            <button type="button" class="btn-play-primary" data-play-id="${item.id}" id="detail-play-btn">
              ${ICON_PLAY}
              <span>${playLabel}</span>
            </button>
            <button type="button" class="btn-secondary-glass" data-play-id="${item.id}" data-is-trailer="true">
              <span>Trailer</span>
            </button>
            <button type="button" class="btn-circle-icon ${isInWatchlist(item.id) ? 'in-list' : ''}" data-watchlist-id="${item.id}" aria-label="${isInWatchlist(item.id) ? 'Remover de Minha Lista' : 'Adicionar à Minha Lista'}">
              ${isInWatchlist(item.id) ? ICON_CHECK : ICON_PLUS}
            </button>
          </div>

          <p class="detail-synopsis-lead">${item.synopsis}</p>
        </div>
      </section>

      <section class="detail-body">
        <div class="detail-tabs" role="tablist">
          ${availableTabs
            .map(
              (t) =>
                `<button type="button" class="detail-tab-btn ${state.detailTab === t.id ? 'active' : ''}" data-detail-tab="${t.id}" role="tab" aria-selected="${state.detailTab === t.id}">${t.label}</button>`
            )
            .join('')}
        </div>
        <div class="detail-tab-panel" role="tabpanel">${tabContentHTML}</div>
      </section>
    </div>
  `;

  document.querySelectorAll('[data-detail-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.detailTab = btn.dataset.detailTab;
      renderTitleDetailView(titleId);
    });
  });
}

/* ==========================================================================
   Hero Carousel Controls
   ========================================================================== */
function setHeroSlide(newIndex, total) {
  state.heroIndex = (newIndex + total) % total;
  document.querySelectorAll('.hero-slide').forEach((slide, idx) => {
    slide.classList.toggle('active', idx === state.heroIndex);
  });
  document.querySelectorAll('.hero-dot').forEach((dot, idx) => {
    dot.classList.toggle('active', idx === state.heroIndex);
  });
}

function startHeroAutoplay(total) {
  stopHeroAutoplay();
  if (total <= 1) return;
  state.heroTimer = setInterval(() => {
    setHeroSlide(state.heroIndex + 1, total);
  }, 6500);
}

function stopHeroAutoplay() {
  if (state.heroTimer) {
    clearInterval(state.heroTimer);
    state.heroTimer = null;
  }
}

function bindHeroControls(total) {
  const carousel = document.getElementById('hero-carousel');
  if (!carousel) return;

  carousel.addEventListener('mouseenter', stopHeroAutoplay);
  carousel.addEventListener('mouseleave', () => startHeroAutoplay(total));

  document.getElementById('hero-prev')?.addEventListener('click', () => {
    setHeroSlide(state.heroIndex - 1, total);
  });
  document.getElementById('hero-next')?.addEventListener('click', () => {
    setHeroSlide(state.heroIndex + 1, total);
  });
  document.querySelectorAll('[data-hero-dot]').forEach((dot) => {
    dot.addEventListener('click', () => {
      setHeroSlide(Number(dot.dataset.heroDot), total);
    });
  });
}

/* ==========================================================================
   Cinema Streaming Player
   ========================================================================== */
function openPlayer(itemId, options = {}) {
  const item = CATALOG.find((c) => c.id === itemId);
  if (!item) return;

  const episode = options.episodeNum && item.episodes
    ? item.episodes.find((e) => e.num === Number(options.episodeNum))
    : item.episodes?.[0] || null;

  const isTrailer = Boolean(options.isTrailer);
  const duration = isTrailer ? 135 : episode ? episode.durationSeconds : item.durationSeconds;
  const saved = !isTrailer ? state.progress[item.id] : null;
  const startSec = saved && !options.episodeNum ? Math.min(saved.seconds, duration - 30) : 8;

  state.player = {
    ...state.player,
    open: true,
    item,
    episode: isTrailer ? null : episode,
    isTrailer,
    playing: true,
    currentTime: startSec,
    duration
  };

  playerBackdropImg.src = episode && !isTrailer ? episode.image : item.image;
  playerTitleMain.textContent = item.title;
  playerTitleSub.textContent = isTrailer
    ? 'Trailer Oficial · 4K Ultra HD'
    : episode
    ? episode.title
    : `${item.year} · ${item.duration}`;

  playerModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  stopHeroAutoplay();

  updatePlayerUI();
  startPlayerTick();
}

function closePlayer() {
  if (!state.player.open) return;
  stopPlayerTick();

  // Save watch progress unless it's a trailer
  const { item, episode, isTrailer, currentTime, duration } = state.player;
  if (item && !isTrailer && currentTime > 5) {
    const remainingMin = Math.max(1, Math.round((duration - currentTime) / 60));
    state.progress[item.id] = {
      seconds: Math.floor(currentTime),
      duration,
      subtitle: episode ? `${episode.title.split(':')[0]} · Restam ${remainingMin} min` : `Restam ${remainingMin} min`
    };
    saveJSON(STORAGE_KEYS.progress, state.progress);
  }

  state.player.open = false;
  state.player.playing = false;
  playerModal.classList.add('hidden');
  playerCcPopover.classList.add('hidden');
  document.body.style.overflow = '';

  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  }

  if (parseRoute().view === 'home') {
    renderRoute();
  }
}

function togglePlayerPlay() {
  state.player.playing = !state.player.playing;
  if (state.player.playing) {
    startPlayerTick();
  } else {
    stopPlayerTick();
  }
  updatePlayerUI();
}

function startPlayerTick() {
  stopPlayerTick();
  state.player.intervalId = setInterval(() => {
    if (!state.player.playing) return;
    state.player.currentTime = Math.min(state.player.duration, state.player.currentTime + 1);
    if (state.player.currentTime >= state.player.duration) {
      state.player.playing = false;
      stopPlayerTick();
    }
    updatePlayerUI();
  }, 1000);
}

function stopPlayerTick() {
  if (state.player.intervalId) {
    clearInterval(state.player.intervalId);
    state.player.intervalId = null;
  }
}

function updatePlayerUI() {
  const { playing, currentTime, duration, item, subLang } = state.player;
  const pct = duration > 0 ? (currentTime / duration) * 100 : 0;

  playerStage.classList.toggle('playing', playing);
  playerPlayIcon.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
  playerCenterIcon.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
  playerTimelineFilled.style.width = `${pct}%`;
  playerTimelineThumb.style.left = `${pct}%`;
  playerTimeline.setAttribute('aria-valuenow', String(Math.round(pct)));
  playerTimeDisplay.textContent = `${formatTime(currentTime)} / ${formatTime(duration)}`;

  // Show "Pular abertura" between 5s and 95s
  const showSkip = currentTime >= 5 && currentTime <= 95 && !state.player.isTrailer;
  playerSkipIntro.classList.toggle('hidden', !showSkip);

  // Simulated subtitles
  const cues = item?.subtitles || ['Reproduzindo em 4K Ultra HD com Dolby Atmos.'];
  if (subLang !== 'off' && playing) {
    const cueIdx = Math.floor(currentTime / 6) % cues.length;
    const prefix = subLang === 'en' ? '[EN CC] ' : '';
    playerSubtitleBox.textContent = `${prefix}${cues[cueIdx]}`;
    playerSubtitleBox.classList.remove('hidden');
  } else {
    playerSubtitleBox.classList.add('hidden');
  }
}

/* ==========================================================================
   Profiles & Kids Mode
   ========================================================================== */
function renderProfileUI() {
  const active = getActiveProfile();
  activeProfileNameEl.textContent = active.name;
  activeProfileAvatarEl.textContent = active.initial;
  activeProfileAvatarEl.dataset.theme = active.theme;

  kidsActivePill.classList.toggle('hidden', !active.isKids);
  dropdownKidsLabel.textContent = active.isKids ? 'Sair do Modo Kids' : 'Ativar Modo Kids';

  dropdownProfileList.innerHTML = state.profiles
    .map(
      (p) => `
      <button type="button" class="dropdown-profile-row ${p.id === active.id ? 'active' : ''}" data-select-profile="${p.id}">
        <span class="mini-avatar profile-avatar" data-theme="${p.theme}">${p.initial}</span>
        <span>${p.name}</span>
      </button>`
    )
    .join('');

  profileCardsGrid.innerHTML = `
    ${state.profiles
      .map(
        (p) => `
        <button type="button" class="profile-card-btn ${p.id === active.id ? 'selected' : ''}" data-select-profile="${p.id}">
          <span class="profile-card-circle" data-theme="${p.theme}">${p.initial}</span>
          <span class="profile-card-label">${p.name}</span>
          ${p.isKids ? `<span class="profile-kids-tag">MODO KIDS</span>` : ''}
        </button>`
      )
      .join('')}
    <button type="button" class="profile-card-btn" id="btn-add-profile">
      <span class="profile-card-circle add-new">+</span>
      <span class="profile-card-label">Adicionar perfil</span>
    </button>
  `;

  document.querySelectorAll('[data-select-profile]').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchProfile(btn.dataset.selectProfile);
    });
  });

  document.getElementById('btn-add-profile')?.addEventListener('click', () => {
    const name = window.prompt('Nome do novo perfil:');
    if (!name || !name.trim()) return;
    const clean = name.trim().slice(0, 16);
    const themes = ['blue', 'emerald', 'crimson', 'kids'];
    const newProfile = {
      id: `user-${Date.now()}`,
      name: clean,
      initial: clean[0].toUpperCase(),
      theme: themes[state.profiles.length % themes.length],
      isKids: false
    };
    state.profiles.push(newProfile);
    saveJSON(STORAGE_KEYS.profiles, state.profiles);
    switchProfile(newProfile.id);
  });
}

function switchProfile(profileId) {
  state.activeProfileId = profileId;
  saveJSON(STORAGE_KEYS.profile, profileId);
  const active = getActiveProfile();
  profileOverlay.classList.add('hidden');
  profileMenuWrapper.classList.remove('open');
  renderProfileUI();
  showToast(`Perfil alterado para ${active.name}${active.isKids ? ' (Modo Kids)' : ''}`);
  renderRoute();
}

/* ==========================================================================
   Router
   ========================================================================== */
function parseRoute() {
  const hash = (window.location.hash || '#home').replace(/^#/, '');
  const [view, param] = hash.split('/');
  return { view: view || 'home', param: param || '' };
}

function updateActiveNav(view) {
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach((link) => {
    link.classList.toggle('active', link.dataset.route === view);
  });
}

function renderRoute() {
  const { view, param } = parseRoute();
  updateActiveNav(view);
  mobileDrawer.classList.remove('open');
  mobileMenuBtn.setAttribute('aria-expanded', 'false');

  if (view === 'search') {
    renderSearchView();
  } else if (view === 'watchlist') {
    renderWatchlistView();
  } else if (view === 'originals' || view === 'movies' || view === 'series') {
    state.catalogGenre = 'all';
    renderCatalogView(view);
  } else if (view === 'hub') {
    renderBrandHubView(param);
  } else if (view === 'title') {
    state.detailTab = 'default';
    renderTitleDetailView(param);
  } else {
    renderHomeView();
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
}

/* ==========================================================================
   Global Event Delegation & Listeners
   ========================================================================== */
function initEvents() {
  window.addEventListener('hashchange', renderRoute);

  // Sticky navbar background on scroll
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 24);
  });

  // Delegated clicks inside appRoot
  appRoot.addEventListener('click', (e) => {
    const watchBtn = e.target.closest('[data-watchlist-id]');
    if (watchBtn) {
      e.stopPropagation();
      toggleWatchlist(watchBtn.dataset.watchlistId);
      return;
    }

    const playBtn = e.target.closest('[data-play-id]');
    if (playBtn) {
      e.stopPropagation();
      openPlayer(playBtn.dataset.playId, {
        episodeNum: playBtn.dataset.episodeNum,
        isTrailer: playBtn.dataset.isTrailer === 'true'
      });
      return;
    }

    const railScrollBtn = e.target.closest('[data-rail-scroll]');
    if (railScrollBtn) {
      const rail = document.getElementById(`rail-${railScrollBtn.dataset.railScroll}`);
      if (rail) {
        const dir = Number(railScrollBtn.dataset.dir);
        rail.scrollBy({ left: dir * Math.max(320, rail.clientWidth * 0.78), behavior: 'smooth' });
      }
      return;
    }

    const card = e.target.closest('[data-open-title]');
    if (card) {
      window.location.hash = `#title/${card.dataset.openTitle}`;
    }
  });

  // Keyboard activation for media cards
  appRoot.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('[data-open-title]');
      if (card) {
        e.preventDefault();
        window.location.hash = `#title/${card.dataset.openTitle}`;
      }
    }
  });

  // Profile dropdown
  profileTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = profileMenuWrapper.classList.toggle('open');
    profileTrigger.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (e) => {
    if (!profileMenuWrapper.contains(e.target)) {
      profileMenuWrapper.classList.remove('open');
      profileTrigger.setAttribute('aria-expanded', 'false');
    }
    if (!e.target.closest('.player-cc-wrap')) {
      playerCcPopover.classList.add('hidden');
    }
  });

  document.getElementById('btn-open-profiles').addEventListener('click', () => {
    profileMenuWrapper.classList.remove('open');
    profileOverlay.classList.remove('hidden');
  });

  document.getElementById('btn-close-profile-overlay').addEventListener('click', () => {
    profileOverlay.classList.add('hidden');
  });

  document.getElementById('btn-toggle-kids').addEventListener('click', () => {
    const active = getActiveProfile();
    switchProfile(active.isKids ? 'voce' : 'kids');
  });

  kidsActivePill.addEventListener('click', () => switchProfile('voce'));

  document.getElementById('btn-clear-progress').addEventListener('click', () => {
    state.progress = {};
    saveJSON(STORAGE_KEYS.progress, state.progress);
    profileMenuWrapper.classList.remove('open');
    showToast('Histórico de reprodução limpo');
    if (parseRoute().view === 'home') renderRoute();
  });

  // Mobile drawer
  mobileMenuBtn.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
  });

  // Player controls
  document.getElementById('player-close-btn').addEventListener('click', closePlayer);
  document.getElementById('player-toggle-play').addEventListener('click', togglePlayerPlay);
  document.getElementById('player-center-play').addEventListener('click', togglePlayerPlay);

  document.getElementById('player-rewind-btn').addEventListener('click', () => {
    state.player.currentTime = Math.max(0, state.player.currentTime - 10);
    updatePlayerUI();
  });

  document.getElementById('player-forward-btn').addEventListener('click', () => {
    state.player.currentTime = Math.min(state.player.duration, state.player.currentTime + 10);
    updatePlayerUI();
  });

  playerSkipIntro.addEventListener('click', () => {
    state.player.currentTime = Math.min(state.player.duration, 100);
    updatePlayerUI();
    showToast('Abertura pulada');
  });

  playerTimeline.addEventListener('click', (e) => {
    const rect = playerTimeline.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    state.player.currentTime = ratio * state.player.duration;
    updatePlayerUI();
  });

  playerVolumeSlider.addEventListener('input', (e) => {
    state.player.volume = Number(e.target.value);
    state.player.muted = state.player.volume === 0;
    playerVolumeIcon.style.opacity = state.player.muted ? '0.45' : '1';
  });

  document.getElementById('player-mute-btn').addEventListener('click', () => {
    state.player.muted = !state.player.muted;
    playerVolumeSlider.value = state.player.muted ? '0' : String(state.player.volume || 80);
    playerVolumeIcon.style.opacity = state.player.muted ? '0.45' : '1';
  });

  document.getElementById('player-cc-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    playerCcPopover.classList.toggle('hidden');
  });

  playerCcPopover.addEventListener('click', (e) => {
    const audioBtn = e.target.closest('[data-audio]');
    if (audioBtn) {
      state.player.audioLang = audioBtn.dataset.audio;
      playerCcPopover.querySelectorAll('[data-audio]').forEach((b) => b.classList.toggle('active', b === audioBtn));
      showToast(`Áudio: ${audioBtn.textContent}`);
    }
    const subBtn = e.target.closest('[data-sub]');
    if (subBtn) {
      state.player.subLang = subBtn.dataset.sub;
      playerCcPopover.querySelectorAll('[data-sub]').forEach((b) => b.classList.toggle('active', b === subBtn));
      updatePlayerUI();
      showToast(`Legendas: ${subBtn.textContent}`);
    }
  });

  document.getElementById('player-fullscreen-btn').addEventListener('click', () => {
    if (!document.fullscreenElement) {
      playerStage.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (state.player.open) closePlayer();
      if (!profileOverlay.classList.contains('hidden')) profileOverlay.classList.add('hidden');
    }
    if (state.player.open && e.code === 'Space') {
      e.preventDefault();
      togglePlayerPlay();
    }
  });
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */
renderProfileUI();
initEvents();
renderRoute();
