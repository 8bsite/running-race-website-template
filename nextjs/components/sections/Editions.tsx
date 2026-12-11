import type { CSSProperties } from 'react';

/** editions: a held sky tile beside a table of ten past editions that shows each edition's weather as you read (animation: scene:editions-sky) */
export default function Editions() {
  return (
    <section id="editions" data-8b-section="editions" aria-labelledby="editions-title">
      <div className="editions__layout">
        <div className="editions__sky m-surface-3" style={{ '--hour': ".4" } as CSSProperties} aria-hidden="true">
          <span className="m-surface-3__sky">
            <i />
          </span>
          {" "}
          <span className="ed__drift">
            {" "}
            <span className="ed__layer is-on" data-sky="clear" />
            {" "}
            <span className="ed__layer" data-sky="fog" />
            {" "}
            <span className="ed__layer" data-sky="snow" />
            {" "}
            <span className="ed__layer" data-sky="wind" />
            {" "}
            <span className="ed__layer" data-sky="heat" />
            {" "}
            <span className="ed__layer" data-sky="none" />
            {" "}
            <span className="ed__layer" data-sky="storm" />
            {" "}
          </span>
          {" "}
          <div className="ed__top m-text-5">
            <span>The sky over Kessel Tor</span>
            <span className="ed__year">2026</span>
          </div>
          <p className="m-text-2 ed__word" style={{ '--len': "5" } as CSSProperties}>Clear</p>
          <p className="m-text-5 ed__caption">Every edition has had its own sky. The ridge decides how the day goes; the light only says when it ends.</p>
        </div>
        <div className="editions__main">
          <div className="section-head">
            <h2 className="m-text-3" id="editions-title" data-8b-motion="lift">Ten longest days</h2>
            <p className="m-text-6">Since 2017 the race has been run nine times and cancelled once. These are the days and the fastest people on the Long.</p>
          </div>
          <table className="ed__table m-text">
            <caption className="vh">SOLSTA editions, weather and fastest times on the Long</caption>
            {" "}
            <thead className="m-text-5">
              <tr>
                <th scope="col">Year</th>
                <th scope="col">The day</th>
                <th scope="col">Fastest woman</th>
                <th scope="col">Fastest man</th>
                <th scope="col">Finishers</th>
              </tr>
            </thead>
            <tbody data-8b-items=":scope > tr">
              <tr data-sky="clear">
                <th scope="row">2026</th>
                <td>
                  <span className="ed__day">Clear</span>
                  <span className="ed__note m-text-5">Dry ridge, 19 °C at the col</span>
                </td>
                <td data-label="Fastest woman">Ada Lindqvist 8:51</td>
                <td data-label="Fastest man">Mateo Ferraz 8:02</td>
                <td data-label="Finishers">1,712</td>
              </tr>
              <tr data-sky="fog">
                <th scope="row">2025</th>
                <td>
                  <span className="ed__day">Fog</span>
                  <span className="ed__note m-text-5">Cloud on the ridge all day</span>
                </td>
                <td data-label="Fastest woman">Ada Lindqvist 9:20</td>
                <td data-label="Fastest man">Jonas Veit 8:37</td>
                <td data-label="Finishers">1,604</td>
              </tr>
              <tr data-sky="snow">
                <th scope="row">2024</th>
                <td>
                  <span className="ed__day">Snow</span>
                  <span className="ed__note m-text-5">Fresh snow on the tops until ten</span>
                </td>
                <td data-label="Fastest woman">Noor Haddad 9:58</td>
                <td data-label="Fastest man">Pau Riera 9:01</td>
                <td data-label="Finishers">1,377</td>
              </tr>
              <tr data-sky="clear">
                <th scope="row">2023</th>
                <td>
                  <span className="ed__day">Clear</span>
                  <span className="ed__note m-text-5">Course record for the Half</span>
                </td>
                <td data-label="Fastest woman">Noor Haddad 8:59</td>
                <td data-label="Fastest man">Mateo Ferraz 8:09</td>
                <td data-label="Finishers">1,689</td>
              </tr>
              <tr data-sky="wind">
                <th scope="row">2022</th>
                <td>
                  <span className="ed__day">Wind</span>
                  <span className="ed__note m-text-5">Gusts of 70 km/h on Kessel Tor</span>
                </td>
                <td data-label="Fastest woman">Ines Morel 9:41</td>
                <td data-label="Fastest man">Jonas Veit 8:44</td>
                <td data-label="Finishers">1,421</td>
              </tr>
              <tr data-sky="heat">
                <th scope="row">2021</th>
                <td>
                  <span className="ed__day">Heat</span>
                  <span className="ed__note m-text-5">31 °C in the square at four</span>
                </td>
                <td data-label="Fastest woman">Ines Morel 9:36</td>
                <td data-label="Fastest man">Tomas Hale 8:52</td>
                <td data-label="Finishers">1,298</td>
              </tr>
              <tr data-sky="none">
                <th scope="row">2020</th>
                <td>
                  <span className="ed__day">Not run</span>
                  <span className="ed__note m-text-5">The crew rebuilt the scree path instead</span>
                </td>
                <td data-label="Fastest woman">—</td>
                <td data-label="Fastest man">—</td>
                <td data-label="Finishers">—</td>
              </tr>
              <tr data-sky="storm">
                <th scope="row">2019</th>
                <td>
                  <span className="ed__day">Storm</span>
                  <span className="ed__note m-text-5">Long stopped at the col at 14:10</span>
                </td>
                <td data-label="Fastest woman">Lena Ruiz 6:12</td>
                <td data-label="Fastest man">Tomas Hale 5:40</td>
                <td data-label="Finishers">1,103</td>
              </tr>
              <tr data-sky="fog">
                <th scope="row">2018</th>
                <td>
                  <span className="ed__day">Fog</span>
                  <span className="ed__note m-text-5">The tops in cloud until noon</span>
                </td>
                <td data-label="Fastest woman">Lena Ruiz 9:47</td>
                <td data-label="Fastest man">Tomas Hale 8:55</td>
                <td data-label="Finishers">744</td>
              </tr>
              <tr data-sky="clear">
                <th scope="row">2017</th>
                <td>
                  <span className="ed__day">Clear</span>
                  <span className="ed__note m-text-5">The first edition, 212 starters</span>
                </td>
                <td data-label="Fastest woman">Lena Ruiz 9:41</td>
                <td data-label="Fastest man">Tomas Hale 8:57</td>
                <td data-label="Finishers">181</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
