'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const banners = [
  {source:'/assets/hero-banner-01.mp4', poster:'/assets/upper-fit-video-02-poster.webp', duration:6000},
  {source:'/assets/hero-banner-02.mp4', poster:'/assets/upper-fit-video-01-poster.webp', duration:10000},
];

export default function HeroBanners() {
  const surface = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [canPlay, setCanPlay] = useState(false);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const node = surface.current;
    if (!node) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection;
    const playback = () => setCanPlay(!reduced.matches && !connection?.saveData);
    playback();
    reduced.addEventListener('change', playback);
    connection?.addEventListener('change', playback);

    const opening = node.closest('.home-feature')?.querySelector('.hero-opening');
    const entrance = opening?.getAnimations()[0];
    let mounted = true;
    const reveal = () => { if (mounted) setReady(true); };
    if (entrance) entrance.finished.then(reveal, reveal);
    else reveal();

    let inView = false;
    const updateVisibility = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .15;
      updateVisibility();
    }, {threshold:.15});
    observer.observe(node);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      mounted = false;
      observer.disconnect();
      reduced.removeEventListener('change', playback);
      connection?.removeEventListener('change', playback);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    const clip = video.current;
    if (!clip || !visible) return;
    clip.muted = true;
    let rotation: number | undefined;
    const schedule = () => {
      rotation = window.setTimeout(() => {
        clip.pause();
        setActive(index => (index + 1) % banners.length);
      }, Math.max(500, banners[active].duration - clip.currentTime * 1000));
    };
    if (!clip.paused && clip.readyState >= 3) schedule();
    else clip.addEventListener('playing', schedule, {once:true});
    clip.play().catch(() => { /* The poster remains visible if the browser blocks playback. */ });
    return () => {
      clip.removeEventListener('playing', schedule);
      window.clearTimeout(rotation);
      clip.pause();
    };
  }, [active, ready, canPlay, visible]);

  const banner = banners[active];
  return <>
    <div className="home-photo hero-media" ref={surface} aria-hidden="true">
      <Image key={banner.poster} src={banner.poster} alt="" fill sizes="100vw" loading="eager" />
      {ready && canPlay && <video key={banner.source} ref={video} src={banner.source} poster={banner.poster}
        muted playsInline loop autoPlay={visible} preload="none"
        onPlaying={event => { event.currentTarget.dataset.playing = 'true'; }}
        onError={event => { delete event.currentTarget.dataset.playing; }} />}
    </div>
    <div className="hero-media-options" role="group" aria-label="Banners da academia" hidden={!ready}>
      {banners.map((item, index) => <button key={item.source} type="button" aria-label={'Banner ' + (index + 1)}
        aria-pressed={active === index} onClick={() => {
          if (active === index) return;
          video.current?.pause();
          setActive(index);
        }}><span aria-hidden="true" /></button>)}
    </div>
  </>;
}
