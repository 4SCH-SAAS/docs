import React from 'react';
import order from '@site/src/data/watch-order.json';
import Video from './Video';
import styles from './WatchOrder.module.css';

type Stage = { name: string; when: string; videos: string[] };

/** The public videos for one role, in the order to watch them. */
export default function WatchOrder({ role }: { role: string }) {
  const stages = (order as Record<string, Stage[]>)[role];
  if (!stages) return null;
  return (
    <>
      {stages.map((stage) => (
        <div key={stage.name} className={styles.stage}>
          <p>
            <strong>{stage.name}</strong>
            <br />
            {stage.when}
          </p>
          <ol>
            {stage.videos.map((id) => (
              <li key={id}>
                <Video id={id} inList />
              </li>
            ))}
          </ol>
        </div>
      ))}
    </>
  );
}
