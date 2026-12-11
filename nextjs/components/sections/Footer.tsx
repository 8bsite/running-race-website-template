import type { CSSProperties } from 'react';

/** footer: footer: giant wordmark, a line about the race, three link columns and a legal line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <p className="m-text-2 footer__word" style={{ '--len': "6" } as CSSProperties} aria-hidden="true">Solsta</p>
      <div className="footer__grid">
        <div>
          <p className="m-text-6">The longest-day mountain race. Orvalle, once a year, on the Saturday nearest the solstice.</p>
          <p className="m-badge-2 footer__tag" data-8b-motion="stick" style={{ '--stick-delay': "0s" } as CSSProperties}>See you at first light</p>
        </div>
        <div>
          <h2 className="m-text-5">The race</h2>
          <ul className="m-text">
            <li>
              <a className="m-link" href="#course">Course</a>
            </li>
            <li>
              <a className="m-link" href="#races">Races</a>
            </li>
            <li>
              <a className="m-link" href="#kit">Kit</a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="m-text-5">Taking part</h2>
          <ul className="m-text">
            <li>
              <a className="m-link" href="#entry">Entry</a>
            </li>
            <li>
              <a className="m-link" href="#faq">Questions</a>
            </li>
            <li>
              <a className="m-link" href="#contact">Race office</a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="m-text-5">Follow</h2>
          <ul className="m-text">
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.youtube.com/">YouTube</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link" href="https://www.strava.com/">Strava club</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer__legal m-text-5">
        <p>© 2027 SOLSTA Mountain Race Association, Orvalle · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p><a className="m-link" href="#contact">Race rules</a> · <a className="m-link" href="#contact">Privacy</a></p>
      </div>
    </footer>
  );
}
