import type { CSSProperties } from 'react';

/** opening: first screen on a sky tile: two-line headline, first-light and last-light times, a paragraph about the sixteen hours of daylight, a button and a link (animation: scene:start-sky) */
export default function Start() {
  return (
    <section id="start" data-8b-section="opening" aria-labelledby="start-title">
      <div className="start__sky">
        <div className="sky__frame m-surface-3" style={{ '--hour': ".8" } as CSSProperties}>
          <span className="m-surface-3__sky" aria-hidden="true">
            <i />
          </span>
          {" "}
          <h1 className="m-text-2 sky__title" id="start-title">
            <span className="sky__line" style={{ '--len': "11" } as CSSProperties}>First light</span>
            <span className="sky__line" style={{ '--len': "13" } as CSSProperties}>to last light</span>
          </h1>
          <div className="sky__row">
            <ul className="sky__times">
              <li className="m-badge">04:50 · first light, the Long starts</li>
              <li className="m-badge-2">21:40 · last light, the finish closes</li>
            </ul>
            <div className="sky__copy">
              <p className="m-text-6">On Saturday 19 June 2027 the sun gives Orvalle sixteen hours and fifty minutes. That is the race. Every distance starts and finishes inside them, and the only clock that counts is the sky.</p>
              <div className="sky__actions">
                <a className="m-btn" href="#entry">
                  <span className="m-btn__label">Enter the ballot</span>
                </a>
                <a className="m-link" href="#course">See how the course spends them</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
