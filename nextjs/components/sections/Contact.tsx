import type { CSSProperties } from 'react';

/** contact: the race office on a sky tile that turns from dusk to night: address, email, phone, hours and a form (animation: scene:contact-dusk) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="contact__tile m-surface-3" style={{ '--hour': ".78" } as CSSProperties}>
        <span className="m-surface-3__sky" aria-hidden="true">
          <i />
        </span>
        {" "}
        <span className="contact__glow" aria-hidden="true" />
        {" "}
        <span className="contact__night" aria-hidden="true" />
        {" "}
        <p className="m-badge contact__sticker">Race week: the office is open until last light</p>
        <div className="contact__grid">
          <div className="contact__info m-surface">
            <h2 className="m-text-3" id="contact-title">The race office</h2>
            <p className="m-text-6">Write, call or come by. We answer every message within two working days, and on race week within the hour.</p>
            <dl className="contact__facts m-text">
              <div>
                <dt className="m-text-5">Address</dt>
                <dd>Town hall, Example Square 1, Orvalle</dd>
              </div>
              <div>
                <dt className="m-text-5">Email</dt>
                <dd>
                  <a data-8b-placeholder="email" className="m-link" href="mailto:office@solsta.example">office@solsta.example</a>
                </dd>
              </div>
              <div>
                <dt className="m-text-5">Phone</dt>
                <dd>
                  <a data-8b-placeholder="phone" className="m-link" href="tel:+41270000000">+41 27 000 00 00</a>
                </dd>
              </div>
              <div>
                <dt className="m-text-5">Hours</dt>
                <dd>Monday to Friday 09:00–12:00; race week every day 07:00–21:40</dd>
              </div>
            </dl>
          </div>
          <form data-8b-placeholder="form" className="contact__form m-surface" action="mailto:office@solsta.example" method="post" encType="text/plain">
            <label className="m-field">
              <span className="m-field__label">Name</span>
              <input className="m-field__input" name="name" type="text" autoComplete="name" required />
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Email</span>
              <input className="m-field__input" name="email" type="email" autoComplete="email" required />
            </label>
            {" "}
            <label className="m-field wide">
              <span className="m-field__label">About</span>
              <select className="m-field__input" name="topic">
                <option>The ballot reminder</option>
                <option>Volunteering</option>
                <option>A question about the race</option>
                <option>Press</option>
              </select>
            </label>
            {" "}
            <label className="m-field wide">
              <span className="m-field__label">Message</span>
              <textarea className="m-field__input" name="message" rows={5} />
            </label>
            {" "}
            <button className="m-btn wide" type="submit">
              <span className="m-btn__label">Send to the office</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
