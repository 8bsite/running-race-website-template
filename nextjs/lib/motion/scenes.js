// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:course-climb
  motionKit.scene('course-climb', () => {
    const section = document.getElementById('course');
    const track = section.querySelector('.course__track');
    const parts = [...track.querySelectorAll(':scope > .course__part')];
    parts.forEach(part => motionKit.set(part, { '--rise': Math.max(0, Math.min(1, (Number(part.querySelector('data.part__alt').value) - 1000) / 1800)).toFixed(3) }));
    motionKit.measure(() => {
      const view = innerWidth, distance = Math.max(0, track.scrollWidth - view);
      motionKit.set(section, { '--course-distance': distance + 'px' });
      parts.forEach(part => {
        const room = view - part.offsetLeft, arrive = view * .48, pass = view + part.offsetWidth;
        motionKit.set(part, { '--course-arrive-at': (room / arrive).toFixed(5), '--course-arrive-by': (distance / arrive).toFixed(5), '--course-pass-at': (room / pass).toFixed(5), '--course-pass-by': (distance / pass).toFixed(5) });
      });
    });
  });

  // scene-script:races-deal
  motionKit.scene('races-deal', () => {
    const tiles = [...document.querySelectorAll('#races .races__deck > .race')];
    const first = tiles[0];
    motionKit.measure(() => {
      const wide = matchMedia('(min-width: 900px)').matches;
      tiles.forEach((tile, i) => motionKit.set(tile, {
        '--races-x': (wide ? first.offsetLeft - tile.offsetLeft + i * 14 : i * 10) + 'px',
        '--races-y': (wide ? i * 10 : first.offsetTop - tile.offsetTop + i * 14) + 'px',
        '--races-turn': (i ? i === 1 ? 4 : 9 : -3) + 'deg',
        '--races-share': i ? .7 + i * .15 : 1
      }));
    });
  });

  // scene-script:kit-zoom
  motionKit.scene('kit-zoom', () => {
    const section = document.getElementById('kit');
    const items = [...section.querySelectorAll('.kit__list > li')];
    motionKit.track(section, 'top 100%', 'bottom 0%', progress => {
      const line = innerHeight * .64;
      items.forEach(item => item.classList.toggle('is-in', progress < 1 && item.getBoundingClientRect().top <= line));
    });
  });

  // scene-script:editions-sky
  motionKit.scene('editions-sky', () => {
    const section = document.getElementById('editions');
    const sky = section.querySelector('.editions__sky');
    const layers = [...sky.querySelectorAll('.ed__layer')];
    const word = sky.querySelector('.ed__word');
    const year = sky.querySelector('.ed__year');
    const table = section.querySelector('.ed__table');
    const rows = [...table.querySelectorAll('tbody > tr')];
    const copies = new Map(rows.map(row => {
      const text = row.querySelector('.ed__day').textContent.trim();
      return [row, { text, year: row.querySelector('th').textContent.trim(), vars: { '--len': text.length } }];
    }));
    let current = null, drop = null;
    const show = row => {
      if (row === current) return;
      current = row;
      const copy = copies.get(row);
      layers.forEach(layer => layer.classList.toggle('is-on', layer.dataset.sky === row.dataset.sky));
      word.textContent = copy.text;
      motionKit.set(word, copy.vars);
      year.textContent = copy.year;
      rows.forEach(other => other.classList.toggle('is-current', other === row));
      drop?.cancel();
      drop = word.animate([{ translate: '0 45%', opacity: 0 }, { translate: '0 0', opacity: 1 }], { duration: 450, easing: 'cubic-bezier(.25, 1, .5, 1)' });
    };
    motionKit.track(table, 'top 58%', 'bottom 58%', () => {
      const line = innerHeight * .58;
      const row = rows.find(other => { const box = other.getBoundingClientRect(); return box.top <= line && box.bottom > line; });
      if (row) show(row);
    });
  });

  // scene-script:trailday-stretch
  motionKit.scene('trailday-stretch', () => {
    const lines = [...document.querySelectorAll('#trailday .td__line')];
    motionKit.measure(() => lines.forEach(line => {
      const range = document.createRange();
      range.selectNodeContents(line);
      const width = stretch => { line.style.fontStretch = stretch + '%'; return range.getBoundingClientRect().width; };
      const full = width(150), vars = {};
      for (let step = 0; step < 8; step++) vars['--trailday-w' + step] = (width(75 + step * 9.375) / full).toFixed(4);
      line.style.removeProperty('font-stretch');
      motionKit.set(line, vars);
    }));
  });
}
