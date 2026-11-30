import React, { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1C1717] via-[#171717] to-[#241315] p-6 text-center border border-[#F3EEE7]/10 ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-display italic text-2xl text-[#F3EEE7]/80">Arlésien</span>
        <span className="mt-2 text-xs text-[#A5A19B] max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#171717] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
};
