import type { ArtistLink, Highlight, Photo, Release } from '../types/content';

export const artist = {
  name: 'DE155', tagline: 'Noise Is The Message', location: 'Santiago, Chile', bpm: '145 – 165',
  genres: ['Schranz', 'Hard Techno', 'Hardgroove'],
  bio: {
    es: 'DE155 es un DJ y productor de música electrónica radicado en Santiago de Chile. Su sonido combina la agresividad del schranz contemporáneo con elementos hipnóticos, melódicos, industriales y experimentales.',
    en: 'DE155 is an electronic music DJ and producer based in Santiago, Chile. His sound combines the aggression of contemporary schranz with hypnotic, melodic, industrial and experimental elements.',
  },
  philosophy: {
    es: 'Una identidad vinculada a la electrónica underground, las estéticas industriales y las influencias futuristas.',
    en: 'An identity rooted in underground electronic music, industrial aesthetics and futuristic influences.',
  },
  bookingEmail: 'de155.audio+bookings@gmail.com',
};
// TODO: añadir únicamente contenido y enlaces verificados. Nunca usar URLs ficticias.
export const releases: Release[] = [
  {
    title: 'Check This Out',
    label: 'HardTool Vision Records',
    album: 'THE WORLD OF HARDTOOL VISION (VA)',
    year: 2026,
    date: '2026-12-18',
    cover: {
      src: 'media/releases/check-this-out.jpg',
      alt: { es: 'Portada de THE WORLD OF HARDTOOL VISION', en: 'THE WORLD OF HARDTOOL VISION cover artwork' },
    },
    preorder: true,
    preorderUntil: '2026-12-04',
    platforms: [
      {
        platform: 'beatport',
        url: 'https://www.beatport.com/track/check-this-out/31275058',
        description: { es: 'Exclusiva de Beatport', en: 'Beatport exclusive' },
      },
      {
        platform: 'soundcloud',
        url: 'https://on.soundcloud.com/79W4pU4Q3EU9dxJS72',
        description: { es: 'Premiere en SoundCloud', en: 'SoundCloud premiere' },
      },
    ],
  },
  {
    title: 'Open Your Mind',
    single: true,
    label: 'Flower Vision Label',
    year: 2026,
    date: '2026-07-09',
    cover: {
      src: 'media/releases/open-your-mind.webp',
      alt: { es: 'Portada de Open Your Mind de DE155', en: 'Cover artwork for Open Your Mind by DE155' },
    },
    url: 'https://open.spotify.com/track/79QJ3nEIR5WtumnmMZzBba',
    platforms: [
      { platform: 'spotify', url: 'https://open.spotify.com/track/79QJ3nEIR5WtumnmMZzBba' },
      { platform: 'soundcloud', url: 'https://on.soundcloud.com/OylhBjyutRtS0wBwMM' },
      { platform: 'beatport', url: 'https://www.beatport.com/release/open-your-mind/7110827' },
      { platform: 'appleMusic', url: 'https://music.apple.com/es/song/open-your-mind/6782980251' },
    ],
  },
  {
    title: 'Keep It Pumping',
    single: true,
    label: 'Flower Vision Label',
    year: 2026,
    date: '2026-09-17',
    cover: {
      src: 'media/releases/keep-it-pumping.webp',
      alt: { es: 'Portada de Keep It Pumping de DE155', en: 'Cover artwork for Keep It Pumping by DE155' },
    },
    url: 'https://open.spotify.com/track/7GXkJojGkA2Bm1dyt2U6pk',
    platforms: [
      { platform: 'spotify', url: 'https://open.spotify.com/track/7GXkJojGkA2Bm1dyt2U6pk' },
      { platform: 'soundcloud', url: 'https://on.soundcloud.com/G0mL2rPm2qH3hAGND8' },
      { platform: 'beatport', url: 'https://www.beatport.com/release/keep-it-pumping/7420181' },
      { platform: 'appleMusic', url: 'https://music.apple.com/es/song/keep-it-pumping/6808274769' },
    ],
  },
  {
    title: 'Beat Go',
    label: 'Crystal Cult',
    album: 'Fragments Volumen I (VA)',
    year: 2026,
    date: '2026-10-30',
    cover: {
      src: 'media/releases/beat-go.webp',
      alt: { es: 'Portada de Fragments Volumen I (VA), que incluye Beat Go de DE155', en: 'Cover artwork for Fragments Volumen I (VA), featuring Beat Go by DE155' },
    },
    url: 'https://open.spotify.com/track/3EHJy4NHVCTVFIfbiYwGdi',
    platforms: [
      { platform: 'spotify', url: 'https://open.spotify.com/track/3EHJy4NHVCTVFIfbiYwGdi' },
      { platform: 'soundcloud', url: 'https://on.soundcloud.com/18KlW7t02YbVWfIeyr' },
      { platform: 'beatport', url: 'https://www.beatport.com/es/release/fragments-i/7540399' },
      { platform: 'appleMusic', url: 'https://music.apple.com/es/song/beat-go/6816893476' },
    ],
  },
  {
    title: 'Heavyweight',
    single: true,
    label: 'Inherente Project Records',
    year: 2026,
    date: '2026-11-13',
    cover: {
      src: 'media/releases/heavyweight.jpg',
      alt: { es: 'Portada de Heavyweight de DE155', en: 'Cover artwork for Heavyweight by DE155' },
    },
    url: 'https://go.protonradio.com/r/rlmSqhbVm03XY',
    platforms: [
      { platform: 'spotify', url: 'https://open.spotify.com/album/2HJroLhrNiccplzg5aKP16' },
      { platform: 'soundcloud', url: 'https://on.soundcloud.com/qw9hKPaUDxHfApFwMB' },
      { platform: 'beatport', url: 'https://www.beatport.com/release/heavyweight/7693175' },
      { platform: 'appleMusic', url: 'https://music.apple.com/us/album/heavyweight/6831627512' },
      { platform: 'proton', url: 'https://go.protonradio.com/r/rlmSqhbVm03XY' },
    ],
  },
];
export const highlights: Highlight[] = [
  {
    label: { es: 'Lanzamientos', en: 'Releases' },
    description: {
      es: 'Desde julio de 2026, DE155 ha publicado música en sellos chilenos e internacionales, con sencillos y aportes a compilaciones de varios artistas.',
      en: 'Since July 2026, DE155 has released music on Chilean and international labels, including singles and tracks featured on various-artist compilations.',
    },
  },
  {
    label: { es: 'DJ Support', en: 'DJ Support' },
    description: {
      es: 'La música de DE155 ha llegado a otros DJs tanto a través de sus inéditos como de sus lanzamientos. Vendex, Rudosa, Aiden, In Furcht, GNRØ, Buchecha, Dana Vicii y Nikolina han descargado sus producciones inéditas. Dos de sus lanzamientos también han sonado en pista: Aiden abrió su ',
      en: 'DE155’s music has reached fellow DJs through both unreleased tracks and official releases. Vendex, Rudosa, Aiden, In Furcht, GNRØ, Buchecha, Dana Vicii and Nikolina have downloaded his unreleased productions. Two of his releases have also made it onto the dance floor: Aiden opened his ',
    },
    link: {
      url: 'https://youtu.be/i60w2f4NBQk',
      label: { es: 'set en Gotec Club', en: 'set at Gotec Club' },
      after: {
        es: ' con «Beat Go», y PET DUO pinchó «Keep It Pumping» durante el cuarto aniversario de Club Radikals.',
        en: ' with “Beat Go,” and PET DUO played “Keep It Pumping” during Club Radikals’ fourth anniversary.',
      },
    },
  },
  {
    label: { es: 'Presentaciones', en: 'Live appearances' },
    description: {
      es: 'Presentaciones en Club Guilty, Club Ámbar y Clubroom.',
      en: 'Performances at Club Guilty, Club Ámbar and Clubroom.',
    },
  },
];
export const assets: { logo: Photo; hero?: Photo; about?: Photo } = {
  logo: { src: 'media/de155-logo.png', alt: { es: 'DE155', en: 'DE155' } },
  hero: { src: 'media/hero.jpg', alt: { es: 'Retrato de perfil de DE155 frente a un muro de concreto', en: 'Profile portrait of DE155 against a concrete wall' } },
};
export const links: ArtistLink[] = [
  { label: 'Instagram', url: 'https://www.instagram.com/de155.techno/' },
  { label: 'SoundCloud', url: 'https://soundcloud.com/de-155-techno' },
  { label: 'Linktree', url: 'https://linktr.ee/de155.techno' },
];

export const soundcloudSelection = [
  { title: { es: 'SUPPRA EXCLUSIVE PODCAST w/ DE155', en: 'SUPPRA EXCLUSIVE PODCAST w/ DE155' }, category: { es: 'Mix destacado', en: 'Featured mix' }, cover: { src: 'media/sets/featured-mix.jpg', alt: { es: 'Portada del podcast de DE155 para SUPPRA', en: 'DE155 podcast artwork for SUPPRA' } }, url: 'https://soundcloud.com/suppra-us/suppra-exclusive-podcast-w-6' },
  { title: { es: 'Noise Is The Message', en: 'Noise Is The Message' }, category: { es: 'Playlist', en: 'Playlist' }, embedUrl: 'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/soundcloud%253Aplaylists%253A2244175817&color=%2321435e&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true', cover: { src: 'media/sets/noise-is-the-message.jpg', alt: { es: 'Portada de la playlist Noise Is The Message', en: 'Noise Is The Message playlist artwork' } }, url: 'https://soundcloud.com/de-155-techno/sets/noise-is-the-message' },
];
