/** course: the course as a sideways row of five part tiles that climb with the altitude, an intro column with a GPX link (animation: scene:course-climb) */
export default function Course() {
  return (
    <section id="course" data-8b-section="course" aria-labelledby="course-title">
      <div className="course__stage">
        <div className="course__track" data-8b-items=":scope > .course__part" data-8b-fixed="5">
          <div className="course__intro">
            <h2 className="m-text-3" id="course-title">58 km over the Kessel ridge</h2>
            <p className="m-text-6">Five parts, one loop. Up through the larch wood and the scree to eleven tops above 2,400 metres, then the long way down to the square you started from.</p>
            {" "}
            <a className="m-link" href="solsta-2027-long.gpx" download>Download the GPX of the Long</a>
          </div>
          <article className="course__part m-surface-2">
            <figure className="m-photo part__photo">
              <img src="https://images.unsplash.com/photo-1627066911027-d92323d0e701?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGFscGluZSUyMHZpbGxhZ2UlMjB2YWxsZXklMjBzdW1tZXJ8ZW58MXwwfHx8MTc5MTQ1NDQxOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="A wide valley floor with farm tracks winding between meadows below wooded slopes" width="1600" height="1200" loading="lazy" />
              <span className="m-photo__light" aria-hidden="true">
                <i />
              </span>
            </figure>
            <div className="part__body">
              <div className="part__head">
                <span className="m-text-7">01</span>
                <h3 className="m-text-4">The valley floor</h3>
              </div>
              <p className="m-text-5 part__facts">km 0–9 · 260 m up · high point <data className="part__alt" value="1310">1,310 m</data></p>
              <p className="m-text">Orvalle to Pra Bas in the first blue light, on farm tracks between the meadows. Run it easy: the day is long.</p>
            </div>
          </article>
          <article className="course__part m-surface-2">
            <figure className="m-photo part__photo">
              <img src="https://images.unsplash.com/photo-1789121418155-32c361aeeab9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YWxwaW5lJTIwZm9yZXN0JTIwdHJhaWwlMjBydW5uZXJ8ZW58MXwxfHx8MTc5MTQ1NDM2MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="A runner with poles crossing a wooden walkway at the edge of a forest" width="1600" height="2131" loading="lazy" />
              <span className="m-photo__light" aria-hidden="true">
                <i />
              </span>
            </figure>
            <div className="part__body">
              <div className="part__head">
                <span className="m-text-7">02</span>
                <h3 className="m-text-4">The larch wood</h3>
              </div>
              <p className="m-text-5 part__facts">km 9–17 · 740 m up · high point <data className="part__alt" value="1890">1,890 m</data></p>
              <p className="m-text">Switchbacks under the larches to the Sella aid station, where the soup has been ready since four.</p>
            </div>
          </article>
          <article className="course__part m-surface-2">
            <figure className="m-photo part__photo">
              <img src="https://images.unsplash.com/photo-1767622398131-c9c782b25d3a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHRyYWlsJTIwcnVubmVyJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ1NDMwN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="A runner climbing a rocky step with hands on the rock, a lake far below" width="1600" height="2133" loading="lazy" />
              <span className="m-photo__light" aria-hidden="true">
                <i />
              </span>
            </figure>
            <div className="part__body">
              <div className="part__head">
                <span className="m-text-7">03</span>
                <h3 className="m-text-4">The scree</h3>
              </div>
              <p className="m-text-5 part__facts">km 17–25 · 1,100 m up · high point <data className="part__alt" value="2610">2,610 m</data></p>
              <p className="m-text">The Kessel couloir to the col: loose stone, hands on the rock for the last hundred metres. Cut-off at the col 12:30.</p>
            </div>
          </article>
          <article className="course__part m-surface-2">
            <figure className="m-photo part__photo">
              <img src="https://images.unsplash.com/photo-1760363958141-82cc82c2f46c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHRyYWlsJTIwcnVubmluZyUyMG1vdW50YWluJTIwcmlkZ2V8ZW58MXwwfHx8MTc5MTQ1NDMwOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=660&amp;q=60" alt="Small figures walking along a grassy ridge above a sea of cloud, mountains beyond" width="1600" height="1067" loading="lazy" />
              <span className="m-photo__light" aria-hidden="true">
                <i />
              </span>
            </figure>
            <p className="m-badge-2 part__tag">Highest point</p>
            <div className="part__body">
              <div className="part__head">
                <span className="m-text-7">04</span>
                <h3 className="m-text-4">The ridge</h3>
              </div>
              <p className="m-text-5 part__facts">km 25–41 · 1,350 m up · Kessel Tor <data className="part__alt" value="2742">2,742 m</data></p>
              <p className="m-text">Eleven tops in sixteen kilometres, never below 2,400 metres. The wind decides your pace here, not your legs.</p>
            </div>
          </article>
          <article className="course__part m-surface-2">
            <figure className="m-photo part__photo">
              <img src="https://images.unsplash.com/photo-1625297756846-21ce73796c99?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHRyYWlsJTIwcnVubmluZyUyMG1vdW50YWluJTIwcmlkZ2V8ZW58MXwwfHx8MTc5MTQ1NDMwOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=700&amp;q=60" alt="A path dropping off a long grassy ridge towards cloud in the valley" width="1600" height="1008" loading="lazy" />
              <span className="m-photo__light" aria-hidden="true">
                <i />
              </span>
            </figure>
            <div className="part__body">
              <div className="part__head">
                <span className="m-text-7">05</span>
                <h3 className="m-text-4">The long descent</h3>
              </div>
              <p className="m-text-5 part__facts">km 41–58 · 2,700 m down · finish <data className="part__alt" value="1040">1,040 m</data></p>
              <p className="m-text">Seventeen kilometres down through pasture and wood to the church square, where the long table is already laid.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
