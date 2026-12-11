import type { CSSProperties } from 'react';

/** faq: eight questions as native details elements beside a heading and a link to the office */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="faq__layout">
        <div className="faq__head">
          <h2 className="m-text-3" id="faq-title" data-8b-motion="lift">Before you apply</h2>
          <p className="m-text-6">The questions the race office hears most, answered once.</p>
          <p className="m-badge faq__note" data-8b-motion="stick" style={{ '--stick-delay': "0s" } as CSSProperties}>Something else? <a className="m-link" href="#contact">Ask the office</a></p>
        </div>
        <div className="faq__list" data-8b-items=":scope > details">
          <details className="m-surface-2 faq__item">
            <summary className="m-text-4">Do I need a qualifying race?</summary>
            <p className="m-text">No. We ask Long runners to have finished one mountain race of 40 km or more; you tick a box and we trust you.</p>
          </details>
          <details className="m-surface-2 faq__item">
            <summary className="m-text-4">Are poles allowed?</summary>
            <p className="m-text">Yes, in all three races. Pack them before the scree, where you will want your hands.</p>
          </details>
          <details className="m-surface-2 faq__item">
            <summary className="m-text-4">What if the weather turns?</summary>
            <p className="m-text">The ridge has a lower route along the 2,000 m contour. If the 03:00 forecast shows storms the Long runs it; if a storm arrives during the day, marshals turn runners at the col.</p>
          </details>
          <details className="m-surface-2 faq__item">
            <summary className="m-text-4">What are the cut-offs?</summary>
            <p className="m-text">Long: the col at 12:30, Kessel Tor at 15:40, the finish at 21:40. Half: the col at 14:00, the finish at 19:30. Vertical: Kessel Hut at 20:10.</p>
          </details>
          <details className="m-surface-2 faq__item">
            <summary className="m-text-4">Can I give my place away?</summary>
            <p className="m-text">Once, until 1 May, through the race office. The trail day goes with the place.</p>
          </details>
          <details className="m-surface-2 faq__item">
            <summary className="m-text-4">How do I get to Orvalle?</summary>
            <p className="m-text">Train to the valley town, then the post bus, 40 minutes. On race day extra buses run from 03:30; the village has no parking on Saturday.</p>
          </details>
          <details className="m-surface-2 faq__item">
            <summary className="m-text-4">Pacers or dogs?</summary>
            <p className="m-text">Neither on the course. Supporters can meet you at Pra Bas, at Sella and in the square.</p>
          </details>
          <details className="m-surface-2 faq__item">
            <summary className="m-text-4">Where do I sleep?</summary>
            <p className="m-text">Orvalle has 300 beds. The school gym opens on Friday night: mattress, shower and breakfast at 03:30 for €18.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
