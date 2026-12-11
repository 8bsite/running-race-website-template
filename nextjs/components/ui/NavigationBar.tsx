'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#course', label: 'Course' },
  { href: '#races', label: 'Races' },
  { href: '#kit', label: 'Kit' },
  { href: '#orvalle', label: 'Orvalle' },
  { href: '#editions', label: 'Editions' },
  { href: '#entry', label: 'Entry' },
  { href: '#faq', label: 'FAQ' }
];

const BARS = (
  <span className="m-btn-3__bars" aria-hidden="true">
    <i />
    <i />
    <i />
  </span>
);

/** The whole navigation: the top bar slides away on scroll down, the phone menu overlay opens and closes. */
export default function NavigationBar() {
  const [open, setOpen] = useState(false);
  // null until the bar has first been hidden: the original leaves an empty class attribute after removing is-hidden.
  const [hidden, setHidden] = useState<boolean | null>(null);
  const bar = useRef<HTMLDivElement>(null);
  const openBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const isOpen = useRef(false);
  const focusTarget = useRef<'open' | 'close' | null>(null);

  const change = (next: boolean, focus: boolean) => {
    isOpen.current = next;
    setOpen(next);
    focusTarget.current = next ? 'close' : focus ? 'open' : null;
    if (next) window.motionKit?.wheel?.stop();
    else window.motionKit?.wheel?.start();
  };

  // Focus moves after the overlay has rendered open (a hidden overlay cannot take focus).
  useEffect(() => {
    if (focusTarget.current === 'close') closeBtn.current?.focus();
    else if (focusTarget.current === 'open') openBtn.current?.focus();
    focusTarget.current = null;
  }, [open]);

  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const size = entry?.borderBoxSize[0];
      if (size) document.documentElement.style.setProperty('--navigation-height', Math.round(size.blockSize) + 'px');
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let last = scrollY, travel = 0;
    const onScroll = () => {
      const y = scrollY, d = y - last;
      last = y;
      if (isOpen.current) return;
      if (Math.sign(d) !== Math.sign(travel)) travel = 0;
      travel += d;
      if (y < 120 || travel < -24) setHidden(h => (h === null ? h : false));
      else if (travel > 48) setHidden(true);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && isOpen.current) change(false, true); };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('keydown', onKey);
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <header id="navigation" data-8b-section="navigation" className={hidden === null ? undefined : hidden ? 'is-hidden' : ''} onFocus={() => setHidden(h => (h === null ? h : false))}>
      <div className="nav__bar" ref={bar}>
        <a className="nav__brand" href="#start" aria-label="SOLSTA, back to the top">
          <span className="m-mark" aria-hidden="true" />
          <span className="m-text-4">Solsta</span>
        </a>
        {" "}
        <nav className="nav__links" aria-label="Main">
          {LINKS.map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 ? ' ' : null}
              <a className="m-link" href={link.href}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
        {" "}
        <a className="m-btn nav__cta" href="#entry">
          <span className="m-btn__label">Enter the ballot</span>
        </a>
        {" "}
        <button className="m-btn-3 nav__menu" type="button" aria-label="Open menu" aria-expanded={open} aria-controls="nav-overlay" ref={openBtn} onClick={() => change(true, false)}>
          {BARS}
        </button>
      </div>
      <div
        className={open ? 'nav__overlay is-open' : 'nav__overlay'}
        id="nav-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        onClick={e => {
          if ((e.target as HTMLElement).closest('a')) {
            isOpen.current = false;
            setOpen(false);
            window.motionKit?.wheel?.start();
          }
        }}
      >
        <div className="nav__overlay-top">
          <a className="nav__brand" href="#start">
            <span className="m-mark" aria-hidden="true" />
            <span className="m-text-4">Solsta</span>
          </a>
          {" "}
          <button className="m-btn-3 nav__close" type="button" aria-label="Close menu" ref={closeBtn} onClick={() => change(false, true)}>
            {BARS}
          </button>
        </div>
        <nav className="nav__overlay-links" aria-label="Menu">
          {[...LINKS, { href: '#contact', label: 'Contact' }].map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 ? ' ' : null}
              <a className="m-text-3" href={link.href}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
        {" "}
        <a className="m-btn" href="#entry">
          <span className="m-btn__label">Enter the ballot</span>
        </a>
      </div>
    </header>
  );
}
