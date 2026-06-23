import { useState } from 'react';
import { getLocalImage, getCategoryFallback } from '../../utils/imageRegistry';
import './SafeImage.css';

const SafeImage = ({ src, alt, category, className = '', priority = false }) => {
  const resolvedSrc = getLocalImage(src) || null;
  const fallbackSrc = getCategoryFallback(category);

  // Start with the resolved local image; null means "nothing yet"
  const [prevSrc, setPrevSrc] = useState(src);
  const [prevFallbackSrc, setPrevFallbackSrc] = useState(fallbackSrc);
  const [imgSrc, setImgSrc]       = useState(resolvedSrc || fallbackSrc);
  const [loaded, setLoaded]        = useState(false);
  const [failed, setFailed]        = useState(false);
  const [triedFallback, setTriedFallback] = useState(false);

  if (src !== prevSrc || fallbackSrc !== prevFallbackSrc) {
    setPrevSrc(src);
    setPrevFallbackSrc(fallbackSrc);
    setImgSrc(resolvedSrc || fallbackSrc);
    setLoaded(false);
    setFailed(false);
    setTriedFallback(false);
  }

  const handleError = () => {
    if (!triedFallback && fallbackSrc && imgSrc !== fallbackSrc) {
      setTriedFallback(true);
      setImgSrc(fallbackSrc);
    } else {
      // both primary and fallback failed — collapse container
      setFailed(true);
    }
  };

  // If both primary and fallback are unavailable, render nothing
  if (failed || !imgSrc) return null;

  return (
    <div className={`safe-image-wrap${loaded ? '' : ' loading'} ${className}`}>
      <img
        src={imgSrc}
        alt={alt}
        className={`safe-img${loaded ? ' visible' : ''}`}
        onLoad={() => setLoaded(true)}
        onError={handleError}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
    </div>
  );
};

export default SafeImage;
