# Disney+ Clone UI

Interface web responsiva inspirada na experiência visual e interativa do **Disney+**, desenvolvida com **HTML5, CSS3 puro e JavaScript modular (ES Modules)** — sem dependências externas de build, pronta para rodar localmente ou publicar gratuitamente no **GitHub Pages**.

## Funcionalidades

- **Barra de navegação fixa estilo Disney+** com transição suave no scroll, sublinhado animado nos links e menu de perfil interativo.
- **Carrossel Hero cinematográfico** com reprodução automática (pausa ao passar o mouse), controles laterais, indicadores, selos técnicos (`4K Ultra HD`, `Dolby Vision`, `Dolby Atmos`, `IMAX`) e classificação indicativa brasileira (`L`, `10`, `12`, `14`, `16`).
- **6 Hubs das Marcas** (*Disney, Pixar, Marvel, Star Wars, National Geographic e Star*) com efeitos luminosos ao passar o mouse e páginas exclusivas por universo.
- **Trilhos horizontais com rolagem suave**, incluindo:
  - *Continuar Assistindo* com barra de progresso sincronizada via `localStorage`
  - *Originais Exclusivos* em formato pôster vertical (`2:3`)
  - *Recomendados*, *Novidades*, *Ação e Ficção Científica*, *Animações e Família* e *Documentários*
- **Página completa de Detalhes do Título** com plano de fundo em tela cheia e abas interativas (**Episódios**, **Sugestões**, **Extras** e **Detalhes**).
- **Pesquisa em tempo real** com filtros rápidos por tipo e gênero.
- **Minha Lista persistente** salva no navegador (`localStorage`).
- **Troca de Perfis e Modo Kids** ("Quem está assistindo?"), com criação de novos perfis e filtragem automática de conteúdo infantil (`L` e `10`).
- **Player cinematográfico interativo** com barra de progresso clicável, atalhos de teclado (`Espaço` para pausar/reproduzir, `Esc` para fechar), avanço/retrocesso de 10s, botão **Pular abertura**, seletor de **Áudio e Legendas** e salvamento automático em *Continuar Assistindo*.

## Tecnologias Utilizadas

- **HTML5** semântico e acessível (ARIA roles, navegação por teclado)
- **CSS3** (Custom Properties, Grid, Flexbox, animações e responsividade para desktop, tablet e mobile)
- **JavaScript (ES Modules)** com roteamento SPA por hash (`#home`, `#search`, `#watchlist`, `#hub/...`, `#title/...`) e persistência em `localStorage`

## Estrutura do Projeto

```text
disney-plus-clone/
├── index.html          # Estrutura semântica, navbar, modais e player
├── css/
│   └── styles.css      # Sistema visual completo estilo Disney+
├── js/
│   ├── data.js         # Catálogo, hubs das marcas e perfis padrão
│   └── app.js          # Roteamento SPA, estado, busca, perfis e player
├── assets/
│   └── images/         # Artes widescreen (16:9) e pôsteres verticais (2:3)
├── .gitignore
└── README.md
```

## Como Executar Localmente

Como o projeto utiliza ES Modules (`type="module"`), abra através de um servidor estático local:

```bash
# Opção 1: Python 3
python3 -m http.server 8080

# Opção 2: Node.js (npx)
npx serve .
```

Depois acesse `http://localhost:8080` no navegador.

## Como Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie os arquivos deste projeto.
2. Acesse **Settings → Pages** no repositório.
3. Em **Build and deployment**, selecione **Deploy from a branch**, escolha a branch `main` e a pasta `/ (root)`.
4. Salve — em poucos instantes o site estará no ar em `https://<seu-usuario>.github.io/<nome-do-repo>/`.

## Aviso

Projeto front-end criado para fins educacionais e de portfólio. Todos os títulos, sinopses e artes presentes no catálogo são originais e fictícios.
