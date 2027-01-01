import React, { useEffect, useRef, useState } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import videos from '@site/src/data/videos.json';
import styles from './Video.module.css';

type Entry = {
  youtubeId: string;
  title: string;
  description: string;
  seconds: number;
  published: string;
  guide?: string;
};

const YOUTUBE = 'https://www.youtube-nocookie.com';

/**
 * A tutorial video. Only a picture from this site loads with the page; YouTube is contacted after a click.
 * The picture stays in front until the video really plays, so that nobody looks at an empty box.
 * The list in src/data/videos.json holds public videos only, so an ID that is not public shows nothing.
 */
export default function Video({ id, inList = false }: { id: string; inList?: boolean }) {
  const [state, setState] = useState<'picture' | 'waiting' | 'playing'>('picture');
  const player = useRef<HTMLIFrameElement>(null);
  const picture = useBaseUrl(`/img/videos/${id}.webp`);
  const pictureAddress = useBaseUrl(`/img/videos/${id}.webp`, { absolute: true });
  useEffect(() => {
    if (state !== 'waiting') return undefined;
    player.current?.focus();
    const listen = (e: MessageEvent) => {
      if (e.source !== player.current?.contentWindow || typeof e.data !== 'string') return;
      try {
        const { event, info } = JSON.parse(e.data);
        const now = event === 'onStateChange' ? info : info?.playerState;
        // 1 is playing, 2 paused, 5 ready for a press of its own button
        if (event === 'onError' || [1, 2, 5].includes(now)) setState('playing');
      } catch {
        // Not a message of the player
      }
    };
    window.addEventListener('message', listen);
    // If YouTube never says that it plays, show whatever it has to say
    const late = setTimeout(() => setState('playing'), 6000);
    return () => {
      window.removeEventListener('message', listen);
      clearTimeout(late);
    };
  }, [state]);

  const video = (videos as Record<string, Entry>)[id];
  if (!video) return null;

  const minutes = Math.floor(video.seconds / 60);
  const seconds = video.seconds % 60;
  const length = `${minutes}:${String(seconds).padStart(2, '0')}`;
  const watch = `https://www.youtube.com/watch?v=${video.youtubeId}`;
  const embed = `${YOUTUBE}/embed/${video.youtubeId}`;
  const cover = (
    <>
      <img src={picture} alt="" width={960} height={540} loading="lazy" />
      <span className={styles.play} aria-hidden="true">
        {state === 'picture' ? (
          <svg viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
        ) : (
          <span className={styles.waiting} />
        )}
      </span>
      <span className={styles.length} aria-hidden="true">
        {length}
      </span>
    </>
  );

  return (
    <figure className={styles.video}>
      {/* Search engines get the details from the guide page, not from the list as well */}
      {!inList && (
        <Head>
          <script type="application/ld+json">
            {JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'VideoObject',
              name: video.title,
              description: video.description,
              thumbnailUrl: pictureAddress,
              uploadDate: video.published,
              duration: `PT${minutes}M${seconds}S`,
              embedUrl: embed,
            })}
          </script>
        </Head>
      )}
      <div className={styles.screen}>
        {state !== 'picture' && (
          <iframe
            ref={player}
            src={`${embed}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`}
            title={`Video: ${video.title}`}
            onLoad={() =>
              player.current?.contentWindow?.postMessage(
                JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }),
                YOUTUBE,
              )
            }
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}
        {state === 'picture' ? (
          // A real link, so that it also works before the page's scripts have loaded
          <a
            className={styles.cover}
            href={watch}
            aria-label={`Play the video: ${video.title}, ${minutes} min ${seconds} s`}
            onClick={(event) => {
              if (event.ctrlKey || event.metaKey || event.shiftKey) return;
              event.preventDefault();
              setState('waiting');
            }}
          >
            {cover}
          </a>
        ) : (
          <div className={`${styles.cover} ${styles.leaving}`} data-gone={state === 'playing'}>
            {cover}
          </div>
        )}
      </div>
      <figcaption>
        <strong>{video.title}</strong> · {length} ·{' '}
        {inList && video.guide ? (
          <Link to={video.guide}>Read the guide</Link>
        ) : (
          <a href={watch} target="_blank" rel="noopener noreferrer">
            Watch on YouTube
          </a>
        )}
      </figcaption>
    </figure>
  );
}
