import { useState } from 'react';
import { EpkLink } from '../components/EpkLink';
import { VisualGallery } from '../components/VisualGallery';
import { artist, assets, releases, soundcloudSelection, highlights } from '../data/artist';
import { ui } from '../data/ui';
import { Section, Pending } from '../components/Section';
import { Media } from '../components/Media';
import type { Language, Release } from '../types/content';
import { ReleasePlatforms } from '../components/ReleasePlatforms';
import { PlatformIcon } from '../components/PlatformIcon';
import './Sections.css';

const sortedReleases = [...releases].sort((a, b) =>
  (b.date ?? `${b.year}-01-01`).localeCompare(a.date ?? `${a.year}-01-01`),
);
const releaseCalendar = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Santiago' });
const releasesPerPage = 5;
const collapsedReleaseCount = 2;

function ReleaseCard({ item, lang, printMode }: { item: Release; lang: Language; printMode: boolean }) {
  const date = item.date;
  const releaseDate = date && <time dateTime={date}>{new Intl.DateTimeFormat(lang, {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(date))}</time>;

  const preorderUntil = item.preorderUntil ?? date;
  const preorder = Boolean(item.preorder && preorderUntil && releaseCalendar.format(new Date()) < preorderUntil);

  return <article>
    <div className="release-card">
      {item.cover && <Media photo={item.cover} lang={lang} eager={printMode}/>}
      <div className="release-details">
        <p className="metadata">
          {item.single && <>{lang === 'es' ? 'Sencillo' : 'Single'}<br/></>}
          {item.album && <>{item.album}<br/></>}
          {item.label} / {releaseDate || item.year}{preorder && (lang === 'es' ? ' · Preventa' : ' · Pre-order')}
        </p>
        <h3>{item.title}</h3>
        <ReleasePlatforms release={item} lang={lang} preorder={preorder}/>
      </div>
    </div>
  </article>;
}

export function Sections({ lang, printMode = false }: { lang: Language; printMode?: boolean }) {
  const t = ui[lang];
  const [soundcloudEnabled, setSoundcloudEnabled] = useState(false);
  const [releasesExpanded, setReleasesExpanded] = useState(false);
  const [releasePage, setReleasePage] = useState(0);
  const pageCount = Math.ceil(sortedReleases.length / releasesPerPage);
  const showPagination = releasesExpanded && pageCount > 1;
  const pageStart = releasePage * releasesPerPage;
  const visibleReleases = printMode ? sortedReleases.slice(0, releasesPerPage) : sortedReleases.slice(
    releasesExpanded ? pageStart : 0,
    releasesExpanded ? pageStart + releasesPerPage : collapsedReleaseCount,
  );
  const isSpanish = lang === 'es';
  const visibleRange = showPagination ? `${pageStart + 1}–${pageStart + visibleReleases.length}` : visibleReleases.length;

  function toggleReleases() {
    setReleasesExpanded(!releasesExpanded);
    setReleasePage(0);
  }
  return <><Section id="about" number="01" title={t.about}><p className="bio">{artist.bio[lang]}</p><p className="philosophy">{artist.philosophy[lang]}</p><div className="facts"><span>{artist.location}</span><span>{artist.bpm} BPM</span></div>{assets.about && <Media photo={assets.about} lang={lang} eager={printMode}/>}</Section><Section id="music" number="02" title={t.music}>{releases.length ? <><div className="cards" id="release-list">{visibleReleases.map(item =>
    <ReleaseCard key={`${item.title}-${item.date ?? item.year}`} item={item} lang={lang} printMode={printMode}/>
  )}</div>
    {!printMode && sortedReleases.length > collapsedReleaseCount && <div className="release-list-controls">
      <p className="metadata" role="status">
        {isSpanish ? `Mostrando ${visibleRange} de ${sortedReleases.length}` : `Showing ${visibleRange} of ${sortedReleases.length}`}
      </p>
      {showPagination && <nav className="release-pagination" aria-label={isSpanish ? 'Páginas de lanzamientos' : 'Release pages'}>
        <button type="button" className="button" aria-controls="release-list" disabled={releasePage === 0} onClick={() => setReleasePage(releasePage - 1)}>
          {isSpanish ? 'Anterior' : 'Previous'}
        </button>
        <span className="metadata">
          {isSpanish ? `Página ${releasePage + 1} de ${pageCount}` : `Page ${releasePage + 1} of ${pageCount}`}
        </span>
        <button type="button" className="button" aria-controls="release-list" disabled={releasePage === pageCount - 1} onClick={() => setReleasePage(releasePage + 1)}>
          {isSpanish ? 'Siguiente' : 'Next'}
        </button>
      </nav>}
      <button type="button" className="button primary releases-toggle" aria-expanded={releasesExpanded} aria-controls="release-list" onClick={toggleReleases}>
        {isSpanish ? (releasesExpanded ? 'Ver menos' : 'Ver más') : (releasesExpanded ? 'Show less' : 'Show more')}
      </button>
    </div>}
  </> : <Pending>{t.releaseTodo}</Pending>}</Section><Section id="highlights" number="03" title={t.highlights}>
    <dl className="trajectory-copy">
      {highlights.map((item, index) => <div className="trajectory-item" key={index}><dt>{item.label[lang]}</dt><dd>{item.description[lang]}{item.link && <><a href={item.link.url} target="_blank" rel="noopener noreferrer">{item.link.label[lang]}</a>{item.link.after?.[lang] ?? '.'}</>}</dd></div>)}
    </dl>
  </Section><Section id="sets" number="04" title={t.sets}>
    <div className="cards sets-selection">
      {soundcloudSelection.map(item => <article key={item.url}>
        {item.embedUrl && !printMode ? <div className="soundcloud-visual">
          <p className="metadata">{item.category[lang]}</p>
          {soundcloudEnabled ? <div className="soundcloud-frame"><iframe
            title="Noise Is The Message / DE155 Schranz Sets"
            width="100%"
            height="600"
            scrolling="no"
            loading="lazy"
            sandbox="allow-scripts allow-same-origin"
            referrerPolicy="no-referrer"
            allow="autoplay; encrypted-media"
            src={item.embedUrl}
          /></div> : <div className="soundcloud-consent">
            <Media photo={item.cover} lang={lang}/>
            <p>{lang === 'es' ? 'Al cargar el reproductor, te conectarás con SoundCloud, que recibirá tu dirección IP y datos del navegador.' : 'Loading the player connects to SoundCloud, which receives your IP address and browser data.'}</p>
            <button type="button" className="button" onClick={() => setSoundcloudEnabled(true)}>{lang === 'es' ? 'Cargar reproductor de SoundCloud' : 'Load SoundCloud player'}</button>
          </div>}
          <div className="soundcloud-credit">
            <a href="https://soundcloud.com/de-155-techno" target="_blank" rel="noopener noreferrer">DE155</a>
            {' \u00b7 '}
            <a href={item.url} target="_blank" rel="noopener noreferrer">DE155 Schranz Sets</a>
          </div>
        </div> : <div className="release-card">
          <Media photo={item.cover} lang={lang} eager={printMode}/>
          <div className="release-details">
            <p className="metadata">{item.category[lang]}</p>
            <h3>{item.title[lang]}</h3>
            <div className="release-platforms">
              <a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`${lang === 'es' ? 'Escuchar' : 'Listen to'} ${item.title[lang]} ${lang === 'es' ? 'en' : 'on'} SoundCloud`}>
                <PlatformIcon name="soundcloud"/>
                <span>SoundCloud &#8599;</span>
              </a>
            </div>
          </div>
        </div>}
      </article>)}
    </div>
  </Section><Section id="gallery" number="05" title={t.gallery}><VisualGallery lang={lang} printMode={printMode}/></Section><Section id="contact" number="06" title={t.contact}><p className="metadata">{t.booking}</p><div className="booking-options"><div><h3 className="booking-preferred">{t.bookingPreferred}</h3><a className="button primary" href={`mailto:${artist.bookingEmail}`} title={artist.bookingEmail}><PlatformIcon name="email"/>Email <span aria-hidden="true">&#8599;</span></a></div><a className="booking-instagram" href="https://www.instagram.com/de155.techno/" target="_blank" rel="noopener noreferrer"><PlatformIcon name="instagram"/><span>{t.bookingInstagram}<strong>@de155.techno <span aria-hidden="true">&#8599;</span></strong></span></a></div><div className="music-talk"><h3>Send some noise.</h3><a href="https://soundcloud.com/de-155-techno" target="_blank" rel="noopener noreferrer"><PlatformIcon name="soundcloud"/><span>SoundCloud <span aria-hidden="true">&#8599;</span></span></a></div><EpkLink lang={lang}/></Section></>;
}
