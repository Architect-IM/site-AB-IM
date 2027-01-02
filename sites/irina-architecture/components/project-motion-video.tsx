"use client";

import { useEffect, useRef, useState } from "react";
import { sitePath } from "@/lib/site-path";
import styles from "./project-motion-video.module.css";

export function ProjectMotionVideo({ source, poster, label, controls = true, width = 1920, height = 1080 }: {
  source: string;
  poster: string;
  label: string;
  controls?: boolean;
  width?: number;
  height?: number;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [near, setNear] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionAllowed(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!video.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      setNear(entry.isIntersecting);
      if (entry.isIntersecting) setLoaded(true);
    }, { rootMargin: "300px 0px" });
    observer.observe(video.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const media = video.current;
    if (!media) return;
    media.muted = true;
    if (motionAllowed && near && loaded && !userPaused && !failed) void media.play().catch(() => setPlaying(false));
    else media.pause();
  }, [motionAllowed, near, loaded, userPaused, failed]);

  const toggle = () => {
    const media = video.current;
    if (!media) return;
    if (media.paused) {
      setUserPaused(false);
      void media.play().catch(() => setPlaying(false));
    } else {
      setUserPaused(true);
      media.pause();
    }
  };

  return <>
    <video
      ref={video}
      className={styles.video}
      src={motionAllowed && loaded && !failed ? sitePath(source) : undefined}
      poster={sitePath(poster)}
      autoPlay={motionAllowed && near && !userPaused}
      muted
      loop
      playsInline
      disablePictureInPicture
      disableRemotePlayback
      preload={loaded ? "auto" : "none"}
      width={width}
      height={height}
      aria-label={label}
      onCanPlay={() => setReady(true)}
      onError={() => setFailed(true)}
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
    />
    {controls && ready && motionAllowed && !failed && <button className={styles.toggle} type="button" onClick={toggle} aria-label={playing ? "Остановить видео" : "Продолжить видео"}>
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={playing ? "M8 6v12M16 6v12" : "M9 6l9 6-9 6V6Z"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>}
  </>;
}
