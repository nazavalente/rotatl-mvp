import { useState, useEffect } from 'react';
import { resolveWikimediaFile } from '../utils/wikimediaImage';

const FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1599571234909-29ed5d1321d6?w=800&auto=format&fit=crop&q=80',
];

export default function ImageWithFallback({ src, wikiFile, alt, className = '', credit, t, fallbackCreditText }) {
  const resetKey = `${src}|${wikiFile}|${alt}`;
  const [prevKey, setPrevKey] = useState(resetKey);
  const [currentSrc, setCurrentSrc] = useState(() => getInitialSrc(src, alt));
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isRealPhoto, setIsRealPhoto] = useState(() => isRealPhotoUrl(getInitialSrc(src, alt)));
  const [wikiInfo, setWikiInfo] = useState(null);

  // Sync state to a new src/alt during render (React's recommended pattern)
  // instead of inside the effect below, which would cause an extra render pass.
  if (prevKey !== resetKey) {
    const initialSrc = getInitialSrc(src, alt);
    setPrevKey(resetKey);
    setCurrentSrc(initialSrc);
    setIsLoading(true);
    setHasError(false);
    setIsRealPhoto(isRealPhotoUrl(initialSrc));
    setWikiInfo(null);
  }

  useEffect(() => {
    if (!wikiFile) return undefined;

    let cancelled = false;

    resolveWikimediaFile(wikiFile).then((info) => {
      if (cancelled || !info) return;

      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.onload = () => {
        if (cancelled) return;
        setCurrentSrc(info.url);
        setWikiInfo(info);
        setIsRealPhoto(true);
        setIsLoading(false);
        setHasError(false);
      };
      img.onerror = () => {
        // Keep current valid src on preload error
      };
      img.src = info.url;
    });

    return () => {
      cancelled = true;
    };
  }, [src, wikiFile, alt]);

  function handleError() {
    if (!hasError) {
      setHasError(true);
      setIsRealPhoto(false);
      setWikiInfo(null);
      const fallback = FALLBACK_IMAGES[Math.abs(hashString(alt || 'timor')) % FALLBACK_IMAGES.length];
      setCurrentSrc(fallback);
      setIsLoading(false);
    }
  }

  function handleLoad() {
    setIsLoading(false);
  }

  // Credit the photo actually shown: Commons' own author/license metadata for
  // a Commons photo, the stored credit for any other real photo, and an
  // "illustrative photo" label for stock fallbacks.
  const wikiCredit = isRealPhoto && wikiInfo && currentSrc === wikiInfo.url ? formatWikiCredit(wikiInfo) : '';
  const captionText = isRealPhoto
    ? wikiCredit || credit
    : fallbackCreditText || t?.('illustrativePhotoLabel');
  const captionHref = wikiCredit ? wikiInfo.descriptionUrl : '';
  const captionClassName =
    'absolute bottom-2 left-2 right-2 z-20 truncate rounded-full bg-slate-950/70 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm';

  return (
    <div className="relative overflow-hidden bg-slate-200">
      {isLoading && (
        <div className="absolute inset-0 z-10 animate-pulse bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200" />
      )}
      <img
        src={currentSrc}
        alt={alt}
        className={`${className} transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onLoad={handleLoad}
        onError={handleError}
      />
      {captionText && !isLoading && (
        captionHref ? (
          <a
            href={captionHref}
            target="_blank"
            rel="noreferrer"
            title={captionText}
            className={`${captionClassName} hover:bg-slate-950/85 hover:underline`}
          >
            {captionText}
          </a>
        ) : (
          <span title={captionText} className={captionClassName}>
            {captionText}
          </span>
        )
      )}
    </div>
  );
}

function formatWikiCredit(info) {
  return [info.artist, 'Wikimedia Commons', info.license].filter(Boolean).join(' / ');
}

// Real photos are anything except the Unsplash stock images used as
// illustrative placeholders.
function isRealPhotoUrl(url) {
  return typeof url === 'string' && url.startsWith('http') && !url.includes('images.unsplash.com');
}

function getInitialSrc(src, alt = '') {
  if (src && typeof src === 'string' && src.startsWith('http') && !src.includes('Special:FilePath')) {
    return src;
  }
  return FALLBACK_IMAGES[Math.abs(hashString(alt || 'timor')) % FALLBACK_IMAGES.length];
}

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}
