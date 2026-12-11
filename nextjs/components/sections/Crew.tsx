import type { CSSProperties } from 'react';

/** crew: volunteers: heading with a link, four portraits with name tags and a quote */
export default function Crew() {
  return (
    <section id="crew" data-8b-section="crew" aria-labelledby="crew-title">
      <div className="crew__grid" data-8b-items=":scope > .crew__person">
        <div className="crew__lead">
          <h2 className="m-text-3" id="crew-title" data-8b-motion="lift">212 people on the mountain</h2>
          <p className="m-text-6">Six aid stations, two radio posts, a kitchen at 2,100 metres and the sweepers who walk behind the last runner. Most of them have done it for years.</p>
          {" "}
          <a className="m-link" href="#contact">Volunteer in 2027</a>
        </div>
        <figure className="m-photo crew__person" data-8b-motion="daylight">
          <img src="https://images.unsplash.com/photo-1720098110121-26aa70b87bfc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8d29tYW4lMjBwb3J0cmFpdCUyMHdpbmRicmVha2VyJTIwb3V0ZG9vcnN8ZW58MXwxfHx8MTc5MTQ1NDM4OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=460&amp;q=60" alt="A smiling woman wrapped in a hooded rain jacket" width="1600" height="2400" loading="lazy" />
          <span className="m-photo__light" aria-hidden="true">
            <i />
          </span>
          <figcaption className="m-badge-2 crew__name" data-8b-motion="stick" style={{ '--stick-delay': "0s" } as CSSProperties}>Marta · Sella aid station</figcaption>
        </figure>
        <figure className="m-photo crew__person" data-8b-motion="daylight">
          <img src="https://images.unsplash.com/photo-1626189399554-1a2153cd0b20?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8b2xkZXIlMjBtYW4lMjBwb3J0cmFpdCUyMG1vdW50YWluJTIwb3V0ZG9vcnxlbnwxfDF8fHwxNzkxNDU0Mzg4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" alt="A bearded man in glasses and a mountain jacket, snowy peaks behind him" width="1600" height="2504" loading="lazy" />
          <span className="m-photo__light" aria-hidden="true">
            <i />
          </span>
          <figcaption className="m-badge-2 crew__name" data-8b-motion="stick" style={{ '--stick-delay': "0.08s" } as CSSProperties}>Ravi · radio at the col</figcaption>
        </figure>
        <figure className="m-photo crew__person" data-8b-motion="daylight">
          <img src="https://images.unsplash.com/photo-1640557443065-cd2b7ed858d6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8d29tYW4lMjBwb3J0cmFpdCUyMHdpbmRicmVha2VyJTIwb3V0ZG9vcnN8ZW58MXwxfHx8MTc5MTQ1NDM4OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" alt="A woman in a hooded parka with a fur trim, looking into the camera" width="1600" height="2400" loading="lazy" />
          <span className="m-photo__light" aria-hidden="true">
            <i />
          </span>
          <figcaption className="m-badge-2 crew__name" data-8b-motion="stick" style={{ '--stick-delay': "0.16s" } as CSSProperties}>Leyla · sweeper</figcaption>
        </figure>
        <figure className="m-photo crew__person" data-8b-motion="daylight">
          <img src="https://images.unsplash.com/photo-1787948258081-683c5a6b4bd7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8b2xkZXIlMjBtYW4lMjBwb3J0cmFpdCUyMG1vdW50YWluJTIwb3V0ZG9vcnxlbnwxfDF8fHwxNzkxNDU0Mzg4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=310&amp;q=60" alt="An older man seen from behind, his hat covered in pins, looking over a valley" width="1600" height="2131" loading="lazy" />
          <span className="m-photo__light" aria-hidden="true">
            <i />
          </span>
          <figcaption className="m-badge-2 crew__name" data-8b-motion="stick" style={{ '--stick-delay': "0.24s" } as CSSProperties}>Teo · Kessel Tor, since 2017</figcaption>
        </figure>
        <blockquote className="m-surface-2 crew__quote">
          <p className="m-text-4">“We start the soup at three in the morning. By the time the first runner reaches Sella it has been ready for an hour.”</p>
          <footer className="m-text-5">Marta Albi, Sella aid station, every edition</footer>
        </blockquote>
      </div>
    </section>
  );
}
