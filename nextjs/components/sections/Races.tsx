import type { CSSProperties } from 'react';

/** races: three race cards on sky tiles coloured by start hour: Long, Half, Vertical (animation: scene:races-deal) */
export default function Races() {
  return (
    <section id="races" data-8b-section="races" aria-labelledby="races-title">
      <div className="section-head races__head">
        <h2 className="m-text-3" id="races-title" data-8b-motion="lift">Three races, one day</h2>
        <p className="m-text-6">Each race starts at its own hour, and every one of them finishes before the light goes.</p>
      </div>
      <div className="races__deck" data-8b-items=":scope > .race" data-8b-fixed="3">
        <article className="race m-surface-3" style={{ '--hour': ".06" } as CSSProperties}>
          <span className="m-surface-3__sky" aria-hidden="true">
            <i />
          </span>
          {" "}
          <p className="m-text-5 race__start">
            <span>Starts 04:50</span>
            <span>First light</span>
          </p>
          <h3 className="m-text-2 race__name" style={{ '--len': "4" } as CSSProperties}>Long</h3>
          <p className="m-text-4">58 km · 3,900 m up</p>
          <p className="m-text">The whole loop: valley, wood, scree, the eleven tops of the ridge and the long way down. Finish by last light.</p>
          <p className="m-badge">900 places</p>
        </article>
        <article className="race m-surface-3" style={{ '--hour': ".43" } as CSSProperties}>
          <span className="m-surface-3__sky" aria-hidden="true">
            <i />
          </span>
          {" "}
          <p className="m-text-5 race__start">
            <span>Starts 09:30</span>
            <span>Full sun</span>
          </p>
          <h3 className="m-text-2 race__name" style={{ '--len': "4" } as CSSProperties}>Half</h3>
          <p className="m-text-4">27 km · 1,700 m up</p>
          <p className="m-text">Up the larch wood and the scree to the col, then back down the old mule track with the ridge in view. Finish by 19:30.</p>
          <p className="m-badge">700 places</p>
        </article>
        <article className="race m-surface-3" style={{ '--hour': ".79" } as CSSProperties}>
          <span className="m-surface-3__sky" aria-hidden="true">
            <i />
          </span>
          {" "}
          <p className="m-text-5 race__start">
            <span>Starts 17:40</span>
            <span>Evening light</span>
          </p>
          <h3 className="m-text-2 race__name" style={{ '--len': "8" } as CSSProperties}>Vertical</h3>
          <p className="m-text-4">6 km · 1,000 m up</p>
          <p className="m-text">Straight up the fall line from the church to Kessel Hut at 2,140 metres. Dinner at the hut, then the bus down the pass road.</p>
          <p className="m-badge">300 places</p>
        </article>
      </div>
    </section>
  );
}
