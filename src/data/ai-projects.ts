/**
 * ai-projects.ts — AI-native practice slate.
 *
 * Reuses the IntellectualProperty type from entertainment.ts since the
 * IPBrowser component renders both. Each entry below describes an
 * AI-augmented workflow, app, or tool built or actively developed
 * inside the studio.
 */

import type { IntellectualProperty } from "./entertainment";

export const aiProjects: IntellectualProperty[] = [
  {
    slug: "prisma",
    title: "Prisma",
    format: "Web App. PWA.",
    genre: "Adtech · Pitch Intelligence · AI-Native Product",
    // No client, agency, pilot or employer named. The link opens the live
    // app, which sits behind Cloudflare Access (login by e-mail code).
    logline: {
      en: "An AI-first platform for agency pitches and campaign creation. Prisma gathers the brief, the research and the data in one place, turns them into findings a strategist can defend, and lets the client ask questions live. Every claim carries a verifiable source: with no data, it says so. The AI works backstage; everything the client sees passes a named human approval.",
      pt: "Uma plataforma AI-first para pitch de agência e criação de campanha. O Prisma reúne o briefing, as pesquisas e os dados num só lugar, transforma tudo em conhecimento que o estrategista consegue defender e deixa o cliente perguntar ao vivo. Toda afirmação tem fonte verificável: sem dado, ele diz que não tem. A IA trabalha nos bastidores; tudo o que o cliente vê passa por uma aprovação humana com nome.",
    },
    year: "2026",
    status: "online",
    confidentiality: "request-gated",
    // Animated 3D version of the Prisma symbol (adtech/prisma/app/public/
    // marca/simbolo.png), drawn in code: source in motion/prisma-logo/.
    videoPath: "/videos/ai/prisma.mp4",
    // Fallback tint if the video fails to load.
    tint: { r: 140, g: 80, b: 220 },
    cta: {
      label: { en: "ACCESS", pt: "ACESSAR" },
      href: "https://prisma-pitch.ai",
    },
  },
  {
    slug: "compliance-zero",
    title: "Compliance Zero Game",
    format: "Browser Game. PT-BR.",
    genre: "Political Satire · AI + Real-Time News",
    // Premise taken from the game's own copy (compliance-zero-art). Names no
    // individuals on purpose: everyone in the underlying case is unconvicted.
    logline: {
      en: "A satirical card game about the Banco Master case. You play an ordinary man climbing from city hall to billionaire, three cards a round, trying to hit the target before a journalist publishes and the Federal Police knock. Every card stamped FATO is a published, sourced fact. The rest is declared satire. Built with Claude and updated with the news as the case unfolds.",
      pt: "Um jogo de cartas satírico sobre o Caso Master. Você é um cidadão de bem subindo da prefeitura ao bilionário, três cartas por rodada, tentando bater a meta antes que a jornalista publique e a Polícia Federal bata à porta. Toda carta com o selo FATO aconteceu e tem fonte. O resto é sátira declarada. Feito com Claude e atualizado com o noticiário conforme o caso avança.",
    },
    year: "2026",
    status: "online",
    // Public: the game itself is the case, so no request-a-case panel.
    confidentiality: "public",
    // No launch film yet — static key art from the game (pixel-art PF search
    // scene, generic figures), shown with IPBrowser's slow poster pan.
    posterPath: "/images/ai/compliance-zero.jpg",
    // Sunset magenta from the key art
    tint: { r: 200, g: 70, b: 90 },
    // Live and playable — the only action on the panel.
    cta: {
      label: { en: "PLAY ON ITCH.IO", pt: "JOGAR NO ITCH.IO" },
      href: "https://compliancezerosim.itch.io/compliance-zero",
    },
  },
  {
    slug: "koma-ip-platform",
    title: "KOMA IP Platform",
    format: "Web App. Open-Source Engine.",
    genre: "IP Scouting · Anime · AI-Native Workflow",
    // Copy taken from the KOMA README (~/koma-ip-scouting). The scouting
    // dataset is private; only the engine is public, so nothing here names
    // a scouted title.
    logline: {
      en: "An IP scouting terminal. KOMA finds comics, webtoons and novels from outside Japan that could become anime while their screen rights are still open, and ranks each one by a score built only from measured signals: audience, international reach, anime fit, validation and momentum. Every claim, from country of origin to rights status, carries the verbatim quote it rests on, re-checked against the live source. A title only shows as open after a dated rights check.",
      pt: "Um terminal de scouting de IPs. O KOMA encontra quadrinhos, webtoons e romances de fora do Japão que poderiam virar anime enquanto os direitos de tela ainda estão livres, e ranqueia cada título por uma nota feita só de sinais medidos: audiência, alcance internacional, aderência ao anime, validação e momento. Toda afirmação, do país de origem ao status dos direitos, carrega a citação literal em que se apoia, conferida de novo na fonte viva. Um título só aparece como livre depois de uma checagem de direitos datada.",
    },
    year: "2026",
    status: "online",
    // Public engine — the code is the case, so no request-a-case panel.
    confidentiality: "public",
    // Background chosen by Francisco (2026-10-08): first 30s of a third-party
    // "Big 3" anime fan edit (YouTube UVqi5du-Za0, channel Molob). Not his
    // footage and not licensed — remove this line to fall back to the tint.
    videoPath: "/videos/ai/koma-ip-platform.mp4",
    // KOMA red-orange, used if the video is removed or fails to load.
    tint: { r: 210, g: 60, b: 35 },
    cta: {
      label: { en: "VIEW ON GITHUB", pt: "VER NO GITHUB" },
      href: "https://github.com/ofranciscoalencar/koma-ip-scouting",
    },
  },
  {
    slug: "arq",
    title: "ARQ",
    format: "Mobile Web App. WhatsApp-first.",
    genre: "Sport · Civic Participation · AI-Native Product",
    // Formerly "Prompt São Paulo FC"; the project folder is still "Bonde".
    logline: {
      en: "The game of running the club for real. São Paulo FC fans decide one question a day and take on a weekly mission tied to the club's actual planning, from next season's squad to the budget. An AI cell reads club documents and the public debate to draft the questions; a person approves every one, and every number comes from a primary source.",
      pt: "O jogo de gerenciar o clube de verdade. A torcida do São Paulo FC decide uma pergunta por dia e encara uma missão por semana ligada ao planejamento real do clube, do elenco da próxima temporada ao orçamento. Uma célula de IA lê documentos do clube e o debate público para rascunhar as perguntas; uma pessoa aprova cada uma, e todo número vem de fonte primária.",
    },
    year: "2026",
    status: "in development",
    confidentiality: "request-gated",
    videoPath: "/videos/ai/prompt-sao-paulo-fc.mp4",
    // São Paulo FC red
    tint: { r: 220, g: 60, b: 40 },
  },
  {
    slug: "votex",
    title: "VoteX",
    format: "Web App. Prototype.",
    genre: "Civic Tech · Democracy · AI-Native Product",
    logline: {
      en: "A popular thermometer of the issues that matter most to ordinary people, set against what Congress actually voted. You answer the same question lawmakers voted on and see both scoreboards side by side. AI maps the issues and follows them through public documents; it never recommends a vote, a candidate or a party, and a person reviews everything before it goes out.",
      pt: "Um termômetro popular das pautas que mais importam para o cidadão comum, lado a lado com o que o Congresso votou de fato. Você responde à mesma pergunta que os parlamentares votaram e vê os dois placares. A IA mapeia as pautas e acompanha cada uma por documentos públicos; nunca recomenda voto, candidato ou partido, e uma pessoa revisa tudo antes de publicar.",
    },
    year: "2026",
    status: "in development",
    confidentiality: "request-gated",
    // Background from the VoteX visual system v0.1 (plenário, five-colour
    // band, prototype wordmark): source in motion/votex-bg/.
    videoPath: "/videos/ai/votex.mp4",
    // VoteX azul, used if the video fails to load.
    tint: { r: 29, g: 92, b: 204 },
  },
  {
    slug: "stand",
    title: "Stand",
    format: "Mobile App. Prototype.",
    genre: "Mental Health · AI-Native Product",
    // Formerly "Interoception". Copy follows the project's own voice rules:
    // no clinical or nervous-system claims.
    logline: {
      en: "A daily practice for young men: name precisely what they feel, be witnessed by the people they choose, and reach the right help when they need it. The third thing between the therapy they don't look for yet and the influencers selling the wrong answer. Launching in 2027.",
      pt: "Uma prática diária para homens jovens: nomear com precisão o que sentem, ser testemunhados por quem escolhem e chegar à ajuda certa quando precisarem. A terceira coisa entre a terapia que eles ainda não procuram e os influenciadores que vendem a resposta errada. Lançamento em 2027.",
    },
    year: "2026",
    status: "in development",
    confidentiality: "request-gated",
    videoPath: "/videos/ai/interoception.mp4",
    // Calm cyan
    tint: { r: 30, g: 180, b: 220 },
  },
];

// Page-level background video. Plays on initial load before any AI
// project is hovered; once a project is active its tint takes over.
export const AI_INTRO_VIDEO = "/videos/ai/intro.mp4";
