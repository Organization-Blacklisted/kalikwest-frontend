import { useEffect, useRef, useState } from "react";
import videoIcon from "@/assets/images/creativeWork/video-icon.svg";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import styles from "./ReelVideo.module.scss";

const SoundIcon = ({ muted }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
    {muted ? (
      <path d="M16.5 9.5l5 5m0-5l-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    ) : (
      <>
        <path d="M16.5 8.5a5 5 0 010 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M19 6a8.5 8.5 0 010 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </>
    )}
  </svg>
);

/**
 * One reel: autoplays muted and looping, but only while it is on screen (saves CPU and data),
 * and only starts downloading when it is close to the viewport (the files are ~7 MB each).
 * A sound button appears on hover / keyboard focus (always visible on touch screens).
 */
const ReelVideo = ({ src, label, muted, onToggleMute }) => {
  const tileRef = useRef(null);
  const videoRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [playing, setPlaying] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  // 1. attach the source once the tile is near the viewport
  useEffect(() => {
    const tile = tileRef.current;
    if (!tile) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(tile);
    return () => observer.disconnect();
  }, []);

  // 2. play while mostly visible, pause otherwise (nothing autoplays for reduced-motion users)
  useEffect(() => {
    const tile = tileRef.current;
    const video = videoRef.current;
    if (!shouldLoad || !tile || !video) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !reducedMotion) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(tile);
    return () => observer.disconnect();
  }, [shouldLoad, reducedMotion]);

  // 3. React does not update the `muted` attribute reliably, so set the property directly
  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = muted;
  }, [muted, shouldLoad]);

  return (
    <div ref={tileRef} className={styles.tile}>
      {!playing && <img src={videoIcon} alt="" width="46" height="46" className={styles.placeholder} />}

      {shouldLoad && (
        <video
          ref={videoRef}
          className={styles.video}
          // #t=0.1 makes browsers paint a first frame as a poster
          src={`${src}#t=0.1`}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={label}
          onPlaying={() => setPlaying(true)}
        />
      )}

      <button
        type="button"
        className={styles.soundButton}
        onClick={onToggleMute}
        aria-pressed={!muted}
        aria-label={muted ? `Unmute ${label}` : `Mute ${label}`}
      >
        <SoundIcon muted={muted} />
      </button>
    </div>
  );
};

export default ReelVideo;
