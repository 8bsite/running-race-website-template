/** kit: mandatory kit: a held photo of a runner with a weight badge beside a ten-item checklist (animation: scene:kit-zoom) */
export default function Kit() {
  return (
    <section id="kit" data-8b-section="kit" aria-labelledby="kit-title">
      <div className="kit__layout">
        <div className="kit__media">
          <figure className="m-photo kit__photo">
            <img src="https://images.unsplash.com/photo-1562571373-e12c2f3a53ec?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dHJhaWwlMjBydW5uaW5nJTIwdmVzdCUyMGh5ZHJhdGlvbnxlbnwxfDB8fHwxNzkxNDU0NDE1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A runner tightening the strap of a race vest, a soft flask in the front pocket" width="1600" height="1067" loading="lazy" />
            <span className="m-photo__light" aria-hidden="true">
              <i />
            </span>
          </figure>
          <p className="m-badge kit__weight">All of it: about 1.4 kg</p>
        </div>
        <div className="kit__copy">
          <h2 className="m-text-3" id="kit-title">What you carry</h2>
          <p className="m-text-6">The ridge stays above 2,400 metres for sixteen kilometres. In June it can be 24 °C in Orvalle and 2 °C on Kessel Tor. Everything here is checked at the start and can be checked again at any aid station.</p>
          <ul className="kit__list" data-8b-items=":scope > li">
            <li>
              <span className="kit__box" aria-hidden="true" />
              <span className="kit__item">
                <strong className="m-text-4">Waterproof jacket</strong>
                <span className="m-text-5">With a hood and taped seams</span>
              </span>
            </li>
            <li>
              <span className="kit__box" aria-hidden="true" />
              <span className="kit__item">
                <strong className="m-text-4">A warm layer</strong>
                <span className="m-text-5">Long sleeves, fleece or wool</span>
              </span>
            </li>
            <li>
              <span className="kit__box" aria-hidden="true" />
              <span className="kit__item">
                <strong className="m-text-4">Legs covered</strong>
                <span className="m-text-5">Tights or trousers down to the knee or below</span>
              </span>
            </li>
            <li>
              <span className="kit__box" aria-hidden="true" />
              <span className="kit__item">
                <strong className="m-text-4">Cap and gloves</strong>
                <span className="m-text-5">The ridge can be cold at noon</span>
              </span>
            </li>
            <li>
              <span className="kit__box" aria-hidden="true" />
              <span className="kit__item">
                <strong className="m-text-4">One litre of water</strong>
                <span className="m-text-5">Bottles or a bladder, full at every aid station</span>
              </span>
            </li>
            <li>
              <span className="kit__box" aria-hidden="true" />
              <span className="kit__item">
                <strong className="m-text-4">Your own cup</strong>
                <span className="m-text-5">The aid stations have no cups</span>
              </span>
            </li>
            <li>
              <span className="kit__box" aria-hidden="true" />
              <span className="kit__item">
                <strong className="m-text-4">Food for two hours</strong>
                <span className="m-text-5">Aid stations are up to 9 km apart</span>
              </span>
            </li>
            <li>
              <span className="kit__box" aria-hidden="true" />
              <span className="kit__item">
                <strong className="m-text-4">Emergency blanket</strong>
                <span className="m-text-5">At least 1.4 × 2 metres</span>
              </span>
            </li>
            <li>
              <span className="kit__box" aria-hidden="true" />
              <span className="kit__item">
                <strong className="m-text-4">Whistle</strong>
                <span className="m-text-5">Most vests have one on the chest strap</span>
              </span>
            </li>
            <li>
              <span className="kit__box" aria-hidden="true" />
              <span className="kit__item">
                <strong className="m-text-4">Phone</strong>
                <span className="m-text-5">Charged, with the race office number saved</span>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
