import type { CSSProperties } from 'react';

/** trailday: two huge words that widen, two photos and a card about the trail-work day with three steps (animation: scene:trailday-stretch) */
export default function Trailday() {
  return (
    <section id="trailday" data-8b-section="trailday" aria-labelledby="trailday-title">
      <h2 className="m-text-2 td__word" id="trailday-title">
        <span className="td__line" style={{ '--len': "3" } as CSSProperties}>One</span>
        <span className="td__line" style={{ '--len': "3" } as CSSProperties}>day</span>
      </h2>
      <div className="td__grid">
        <figure className="m-photo td__photo" data-8b-motion="daylight">
          <img src="https://images.unsplash.com/photo-1754685938370-b06b16f69cbf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHRyYWlsJTIwYnVpbGRpbmclMjB2b2x1bnRlZXJzJTIwc3RvbmUlMjBzdGVwc3xlbnwxfDB8fHwxNzkxNDU0MzU3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=830&amp;q=60" alt="Stone steps climbing a grassy hillside under a big sky" width="1600" height="1068" loading="lazy" />
          <span className="m-photo__light" aria-hidden="true">
            <i />
          </span>
        </figure>
        <div className="td__text m-surface">
          <p className="m-text-4">Every place at SOLSTA costs one day of trail work in May.</p>
          <p className="m-text">The race uses 58 km of path that the valley keeps. So every runner gives a day back: resetting steps, clearing the scree path, cutting back the larch wood. Lunch is on us.</p>
          <ol className="td__steps m-text">
            <li>
              <span className="m-text-7">01</span>
              <span><strong>Book a day</strong>Any Saturday in May, or two weekday mornings.</span>
            </li>
            <li>
              <span className="m-text-7">02</span>
              <span><strong>Work with the trail crew</strong>07:30 to 15:30, tools and gloves provided.</span>
            </li>
            <li>
              <span className="m-text-7">03</span>
              <span><strong>Collect your bib</strong>Handed over at the end of the day, by the crew.</span>
            </li>
          </ol>
        </div>
        <figure className="m-photo td__photo" data-8b-motion="daylight">
          <img src="https://images.unsplash.com/photo-1631624314928-ab6e061735b8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8aGFuZHMlMjBob2xkaW5nJTIwc3RvbmVzJTIwdHJhaWwlMjB3b3JrfGVufDF8MHx8fDE3OTE0NTQ0MjB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=740&amp;q=60" alt="Hands holding a heavy flat stone above a bed of pebbles" width="1600" height="1200" loading="lazy" />
          <span className="m-photo__light" aria-hidden="true">
            <i />
          </span>
        </figure>
      </div>
    </section>
  );
}
