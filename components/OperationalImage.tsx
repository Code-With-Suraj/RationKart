'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Warehouse } from 'lucide-react';
import { RATIONKART_MEDIA, type MediaKey } from '@/lib/media';

interface OperationalImageProps {
  mediaKey: MediaKey;
  aspectClass?: string;
  priority?: boolean;
  className?: string;
  showCaption?: boolean;
}

export default function OperationalImage({
  mediaKey,
  aspectClass = 'aspect-[4/3]',
  priority = false,
  className = '',
  showCaption = false,
}: OperationalImageProps) {
  const [hasError, setHasError] = useState(false);
  const media = RATIONKART_MEDIA[mediaKey];

  return (
    <div
      className={`relative overflow-hidden bg-slate-100 border border-slate-200/80 ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <Image
          src={media.src}
          alt={media.alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center text-slate-600">
          <Warehouse className="w-8 h-8 text-slate-400" aria-hidden="true" />
          <span className="text-sm font-medium text-slate-700">{media.caption}</span>
        </div>
      )}

      {showCaption && !hasError && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent px-4 py-3">
          <p className="text-xs font-medium text-white tracking-wide">{media.caption}</p>
        </div>
      )}
    </div>
  );
}
