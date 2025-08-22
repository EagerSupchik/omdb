'use client';

import { useCallback, useState } from 'react';

type Props = {
  src: string;
  alt: string;
  className?: string;
};

export default function FallbackImage({ src, alt, className }: Props) {
  const [currentSrc, setCurrentSrc] = useState(src);

  const handleError = useCallback(() => {
    if (currentSrc.endsWith('/no-poster.svg')) return;
    setCurrentSrc('/no-poster.svg');
  }, [currentSrc]);

  return (
    <img className={className} src={currentSrc} alt={alt} onError={handleError} />
  );
}


