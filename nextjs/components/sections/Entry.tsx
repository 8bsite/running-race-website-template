import type { CSSProperties } from 'react';

/** entry: entry board: ballot dates with a reminder button, a fees table for three races, three tags and a note about the finisher stone */
export default function Entry() {
  return (
    <section id="entry" data-8b-section="entry" aria-labelledby="entry-title">
      <div className="entry__board m-surface">
        <div className="entry__intro">
          <h2 className="m-text-3" id="entry-title" data-8b-motion="lift">Getting a place</h2>
          <p className="m-text-6">Places are drawn by ballot. Everyone who applies in January has the same chance, whatever their time or their country.</p>
          <ol className="entry__dates" data-8b-items=":scope > li">
            <li>
              <strong className="m-text-4">11–31 January</strong>
              <span className="m-text">The ballot is open. Apply alone or as a group of up to four.</span>
            </li>
            <li>
              <strong className="m-text-4">8 February</strong>
              <span className="m-text">The draw, in public, in the Orvalle school hall.</span>
            </li>
            <li>
              <strong className="m-text-4">By 1 March</strong>
              <span className="m-text">Confirm your place and pay the fee.</span>
            </li>
            <li>
              <strong className="m-text-4">By 15 April</strong>
              <span className="m-text">Book your trail day in May.</span>
            </li>
          </ol>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Get the ballot reminder</span>
          </a>
        </div>
        <div className="entry__side">
          <table className="entry__fees m-text">
            <caption className="vh">Places and fees for 2027</caption>
            {" "}
            <thead className="m-text-5">
              <tr>
                <th scope="col">Race</th>
                <th scope="col">Places</th>
                <th scope="col">Fee</th>
                <th scope="col">Included</th>
              </tr>
            </thead>
            <tbody data-8b-items=":scope > tr" data-8b-fixed="3">
              <tr>
                <th scope="row">Long</th>
                <td>900</td>
                <td className="fee">€145</td>
                <td className="includes">Timing, six aid stations, the bus from the valley at 03:30, a seat at the long table</td>
              </tr>
              <tr>
                <th scope="row">Half</th>
                <td>700</td>
                <td className="fee">€95</td>
                <td className="includes">Timing, three aid stations, a seat at the long table</td>
              </tr>
              <tr>
                <th scope="row">Vertical</th>
                <td>300</td>
                <td className="fee">€45</td>
                <td className="includes">Timing, dinner at Kessel Hut, the bus down the pass road</td>
              </tr>
            </tbody>
          </table>
          <ul className="entry__tags">
            <li className="m-badge" data-8b-motion="stick" style={{ '--stick-delay': "0s" } as CSSProperties}>No qualifying race</li>
            <li className="m-badge-2" data-8b-motion="stick" style={{ '--stick-delay': "0.08s" } as CSSProperties}>Transfers until 1 May</li>
            <li className="m-badge-2" data-8b-motion="stick" style={{ '--stick-delay': "0.16s" } as CSSProperties}>No medals, a stone</li>
          </ul>
          <p className="m-text">There are no medals. Every finisher takes home a stone from the scree path, numbered with their bib.</p>
        </div>
      </div>
    </section>
  );
}
