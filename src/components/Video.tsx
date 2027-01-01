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

/**
 * A tutorial video. Only a picture from this site loads with the page; YouTube is contacted after a click.
 * The list in src/data/videos.json holds public videos only, so an ID that is not public shows nothing.
 */
export default function Video({ id, inList = false }: { id: string; inList?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const player = useRef<HTMLIFrameElement>(null);
  const picture = useBaseUrl(`/img/videos/${id}.webp`);
  const pictureAddress = useBaseUrl(`/img/videos/${id}.webp`, { absolute: true });
  useEffect(() => {
    if (playing) player.current?.focus();
  }, [playing]);

  const video = (videos as Record<string, Entry>)[id];
  if (!video) return null;

  const minutes = Math.floor(video.seconds / 60);
  const seconds = video.seconds % 60;
  const length = `${minutes}:${String(seconds).padStart(2, '0')}`;
  const watch = `https://www.youtube.com/watch?v=${video.youtubeId}`;
  const embed = `https://www.youtube-nocookie.com/embed/${video.youtubeId}`;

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
        {playing ? (
          <iframe
            ref={player}
            src={`${embed}?autoplay=1&rel=0`}
            title={`Video: ${video.title}`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          // A real link, so that it also works before the page's scripts have loaded
          <a
            href={watch}
            aria-label={`Play the video: ${video.title}, ${minutes} min ${seconds} s`}
            onClick={(event) => {
              if (event.ctrlKey || event.metaKey || event.shiftKey) return;
              event.preventDefault();
              setPlaying(true);
            }}
          >
            <img src={picture} alt="" width={960} height={540} loading="lazy" />
            <span className={styles.play} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="30" height="30">
                <path d="M8 5v14l11-7z" fill="currentColor" />
              </svg>
            </span>
          </a>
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
