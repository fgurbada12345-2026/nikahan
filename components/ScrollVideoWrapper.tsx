//File: components/ScrollVideoWrapper.tsx
'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef } from 'react';

interface ScrollVideoWrapperProps {
  videoSrc: string;
  children: ReactNode;
  overlayClassName?: string;
}

export default function ScrollVideoWrapper({
  videoSrc,
  children,
  overlayClassName = 'bg-black/45',
}: ScrollVideoWrapperProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    const playPromise = v.play();
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        console.warn('Autoplay video diblokir browser:', err);
      });
    }
  }, [videoSrc]);

  return (
    <div className="relative isolate">
      <div className="sticky top-0 h-screen w-full overflow-hidden -z-10 bg-rose-900">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => console.error('Video gagal dimuat:', videoSrc, e)}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
        {overlayClassName && (
          <div className={`absolute inset-0 ${overlayClassName}`} />
        )}
      </div>

      <div className="relative z-10 -mt-[100vh]">{children}</div>
    </div>
  );
}