/**
 * OFLIM Console Bar: presentation layer for the bottom console.
 * - A console control (Colour Filter, Film Size, Density, Pull/Push) expands into a
 *   full-width scale across the bar; it drives the renderer's own controls.
 * - Closes the scale / the Advanced drawer on outside click or Esc.
 * - Mirrors the darkroom state (owned by renderer.js) into the big console readouts
 *   and the emulsion plate, by observing the DOM the renderer already updates.
 */

document.addEventListener('DOMContentLoaded', () => {
  const items = Array.from(document.querySelectorAll('.console-item'));
  const drawer = document.querySelector('aside.control-sidebar');
  const btnAdvanced = document.getElementById('btnToggleSidebar');
  const btnCloseAdvanced = document.getElementById('btnCloseAdvanced');

  // ---------- Full-width value scale ----------
  // A console control expands into a scale across the whole bar (AgBr full bar):
  // numbers in thirds of a stop for Density / Pull-Push, the formats, the filters.
  const fullbar = document.getElementById('fullbar');
  const fullbarTrack = document.getElementById('fullbarTrack');
  const fullbarDone = document.getElementById('fullbarDone');
  let openKey = null;

  const THIRDS = ['', '⅓', '⅔'];

  function thirdsText(v, signed) {
    const k = Math.round(v * 3);
    if (Math.abs(v - k / 3) > 0.02) {
      const t = parseFloat(v.toFixed(2)).toString();
      return v > 0 && signed ? `+${t}` : t.replace('-', '−');
    }
    if (k === 0) return '0';
    const whole = Math.floor(Math.abs(k) / 3);
    const frac = THIRDS[Math.abs(k) % 3];
    const sign = k < 0 ? '−' : (signed ? '+' : '');
    return `${sign}${whole || ''}${frac}`;
  }

  function numericScale(sliderId, label) {
    const slider = document.getElementById(sliderId);
    const min = Math.round(parseFloat(slider.min) * 3);
    const max = Math.round(parseFloat(slider.max) * 3);
    const current = Math.round(parseFloat(slider.value) * 3);
    const options = [];
    for (let k = min; k <= max; k++) {
      const major = k % 3 === 0;
      options.push({
        html: major ? (k === 0 ? '0' : (k < 0 ? '−' : '') + Math.abs(k / 3)) : THIRDS[Math.abs(k) % 3],
        className: major ? 'is-major' : 'is-minor',
        active: k === current,
        label,
        apply: () => setSlider(slider, k / 3)
      });
    }
    return options;
  }

  function setSlider(slider, value) {
    slider.dispatchEvent(new Event('pointerdown'));          // renderer snapshots history
    slider.value = String(value);
    slider.dispatchEvent(new Event('input', { bubbles: true }));
    slider.dispatchEvent(new Event('change', { bubbles: true }));
  }

  const SCALES = {
    density: () => numericScale('sliderDensity', 'Density'),
    pullpush: () => numericScale('sliderPullPush', 'Pull/Push'),
    size: () => Array.from(sizeControl.querySelectorAll('.segmented-btn')).map(btn => ({
      html: { '135': '135<sup>MM</sup>', '120': '120', '4x5': '4×5' }[btn.dataset.size] || btn.dataset.size,
      className: 'is-major is-wide',
      active: btn.classList.contains('active'),
      label: 'Film Size',
      apply: () => btn.click()
    })),
    filter: () => Array.from(filterGrid.querySelectorAll('.optical-filter-cell')).map(cell => {
      const f = COLOUR_FILTERS.find(x => x.id === cell.dataset.id);
      const none = f.id === 'none';
      return {
        html: `<span class="fb-swatch${none ? ' is-none' : ''}" style="--swatch:${none ? 'transparent' : f.hex}"></span>`,
        className: 'is-swatch',
        active: cell.classList.contains('active'),
        label: none ? 'No Filter' : f.name.charAt(0) + f.name.slice(1).toLowerCase(),
        apply: () => cell.click()
      };
    })
  };

  // Items are built once per scale and then only restyled
  function renderFullbar(center) {
    if (!openKey) return;
    const options = SCALES[openKey]();
    let els = Array.from(fullbarTrack.querySelectorAll('.fb-item'));
    const rebuild = fullbarTrack.dataset.key !== openKey || els.length !== options.length;

    if (rebuild) {
      els.forEach(el => el.remove());
      fullbarTrack.dataset.key = openKey;
      els = options.map((opt, i) => {
        const el = document.createElement('button');
        el.type = 'button';
        el.setAttribute('role', 'option');
        el.innerHTML = `<span class="fb-value">${opt.html}</span>`;
        el.addEventListener('click', () => {
          const current = SCALES[openKey]()[i];
          if (!current) return;
          if (current.active) { closeFullbar(); return; }
          current.apply();
          renderFullbar(false);
        });
        fullbarTrack.appendChild(el);
        return el;
      });
    }

    options.forEach((opt, i) => {
      const el = els[i];
      el.className = `fb-item ${opt.className}${opt.active ? ' is-active' : ''}`;
      el.setAttribute('aria-selected', String(opt.active));
      el.dataset.label = opt.label;
    });

    const active = fullbarTrack.querySelector('.fb-item.is-active');
    if (active && center) {
      fullbarTrack.scrollLeft = active.offsetLeft - (fullbarTrack.clientWidth - active.offsetWidth) / 2;
    }
  }

  function setControlState(key) {
    items.forEach(item => {
      const on = item.dataset.pop === key;
      item.classList.toggle('open', on);
      const trigger = item.querySelector('.console-control');
      if (trigger) trigger.setAttribute('aria-expanded', String(on));
    });
  }

  function openFullbar(key) {
    openKey = key;
    setControlState(key);
    fullbar.classList.add('open');
    fullbar.setAttribute('aria-hidden', 'false');
    renderFullbar(true);
  }

  function closeFullbar() {
    endGesture();
    if (!openKey) return;
    openKey = null;
    setControlState(null);
    fullbar.classList.remove('open');
    fullbar.setAttribute('aria-hidden', 'true');
  }

  function stepFullbar(dir) {
    const opts = Array.from(fullbarTrack.querySelectorAll('.fb-item'));
    const idx = opts.findIndex(el => el.classList.contains('is-active'));
    const next = opts[Math.max(0, Math.min(opts.length - 1, (idx < 0 ? 0 : idx) + dir))];
    if (next && next !== opts[idx]) {
      next.click();
      const active = fullbarTrack.querySelector('.is-active');
      if (active) active.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }

  items.forEach(item => {
    const trigger = item.querySelector('.console-control');
    trigger.addEventListener('click', () => {
      openFullbar(item.dataset.pop);
      trigger.blur();
    });
  });

  fullbarDone.addEventListener('click', closeFullbar);

  // ---------- Wheel / trackpad changes values ----------
  // Over an open scale or a console control: wheel up / swipe left-to-right steps up.
  const SLIDER_OF = { density: 'sliderDensity', pullpush: 'sliderPullPush' };
  const gesture = { key: null, timer: 0 };

  function endGesture() {
    clearTimeout(gesture.timer);
    if (!gesture.key) return;
    const slider = document.getElementById(SLIDER_OF[gesture.key]);
    gesture.key = null;
    slider.dispatchEvent(new Event('change', { bubbles: true })); // one history entry per gesture
  }

  function nudge(key, dir) {
    const sliderId = SLIDER_OF[key];
    if (sliderId) {
      const slider = document.getElementById(sliderId);
      const min = Math.round(parseFloat(slider.min) * 3);
      const max = Math.round(parseFloat(slider.max) * 3);
      const k = Math.max(min, Math.min(max, Math.round(parseFloat(slider.value) * 3) + dir));
      if (k / 3 === parseFloat(slider.value)) return;
      if (gesture.key !== key) {
        endGesture();
        slider.dispatchEvent(new Event('pointerdown')); // renderer snapshots history
        gesture.key = key;
      }
      slider.value = String(k / 3);
      slider.dispatchEvent(new Event('input', { bubbles: true }));
      clearTimeout(gesture.timer);
      gesture.timer = setTimeout(endGesture, 450);
    } else {
      const options = SCALES[key]();
      const idx = options.findIndex(o => o.active);
      const next = options[idx + dir];
      if (next) next.apply();
    }
    if (openKey === key) {
      renderFullbar(false);
      const active = fullbarTrack.querySelector('.is-active');
      if (active) {
        fullbarTrack.scrollTo({
          left: active.offsetLeft - (fullbarTrack.clientWidth - active.offsetWidth) / 2,
          behavior: 'smooth'
        });
      }
    }
  }

  const wheel = { acc: 0, key: null, last: 0 };
  const WHEEL_STEP = 36; // px of trackpad travel per step

  function onValueWheel(e, key) {
    if (!key || e.ctrlKey) return;
    e.preventDefault();
    const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    const delta = horizontal ? e.deltaX : -e.deltaY;
    if (!delta) return;

    const now = performance.now();
    if (wheel.key !== key || now - wheel.last > 250) wheel.acc = 0;
    wheel.key = key;
    wheel.last = now;

    // A mouse wheel notch (or line-based scrolling) is always exactly one step
    const legacy = horizontal ? e.wheelDeltaX : e.wheelDeltaY;
    const isNotch = e.deltaMode !== 0 || (legacy && Math.abs(legacy) >= 120 && legacy % 120 === 0);
    if (isNotch) {
      nudge(key, Math.sign(delta));
      return;
    }

    wheel.acc += delta;
    while (Math.abs(wheel.acc) >= WHEEL_STEP) {
      const dir = Math.sign(wheel.acc);
      wheel.acc -= dir * WHEEL_STEP;
      nudge(key, dir);
    }
  }

  fullbar.addEventListener('wheel', (e) => onValueWheel(e, openKey), { passive: false });
  items.forEach(item => {
    item.addEventListener('wheel', (e) => onValueWheel(e, item.dataset.pop), { passive: false });
  });

  function isDrawerOpen() {
    return drawer && !drawer.classList.contains('collapsed');
  }

  function closeDrawer() {
    if (isDrawerOpen() && btnAdvanced) btnAdvanced.click();
  }

  if (btnCloseAdvanced) btnCloseAdvanced.addEventListener('click', closeDrawer);
  if (btnAdvanced) btnAdvanced.addEventListener('click', () => { closeFullbar(); btnAdvanced.blur(); });

  document.addEventListener('pointerdown', (e) => {
    if (openKey && !e.target.closest('.fullbar')) closeFullbar();
  });

  // While the scale is open, arrows move the selection and Esc / Enter close it
  window.addEventListener('keydown', (e) => {
    if (!openKey) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      e.stopPropagation();
      stepFullbar(e.key === 'ArrowLeft' ? -1 : 1);
    } else if (e.key === 'Escape' || e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      closeFullbar();
    }
  }, true);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !openKey) closeDrawer();
  });

  // Return keyboard shortcuts to the app once a slider is released
  document.querySelectorAll('input[type="range"]').forEach(slider => {
    slider.addEventListener('change', () => slider.blur());
  });

  // ---------- Readouts ----------
  const ccFilterSwatch = document.getElementById('ccFilterSwatch');
  const ccFilmSize = document.getElementById('ccFilmSize');
  const ccDensity = document.getElementById('ccDensity');
  const ccPullPush = document.getElementById('ccPullPush');
  const valDensity = document.getElementById('valDensity');
  const valPullPush = document.getElementById('valPullPush');
  const filterGrid = document.getElementById('filterChipsGrid');
  const sizeControl = document.getElementById('filmSizeControl');
  const carousel = document.getElementById('filmCarousel');
  const splitPresetTag = document.getElementById('splitPresetTag');

  const plate = {
    code: document.getElementById('plateCode'),
    brand: document.getElementById('plateBrand'),
    name: document.getElementById('plateName'),
    year: document.getElementById('plateYear'),
    iso: document.getElementById('plateIso')
  };

  const sliderDensity = document.getElementById('sliderDensity');
  const sliderPullPush = document.getElementById('sliderPullPush');

  function renderThirds(target, value, unit) {
    const text = thirdsText(value, true);
    target.innerHTML = text === '0' ? '0' : `${text}<sup>${unit}</sup>`;
  }

  function syncDensity() { renderThirds(ccDensity, parseFloat(sliderDensity.value), 'EV'); refreshFullbar('density'); }
  function syncPullPush() { renderThirds(ccPullPush, parseFloat(sliderPullPush.value), 'STOP'); refreshFullbar('pullpush'); }

  // Keep an open scale in step with undo / redo / reset
  function refreshFullbar(key) {
    if (openKey === key) renderFullbar(false);
  }

  const SIZE_READOUT = {
    '135': '135<sup>MM</sup>',
    '120': '120',
    '4x5': '4×5'
  };

  function syncFilmSize() {
    const active = sizeControl.querySelector('.segmented-btn.active');
    ccFilmSize.innerHTML = SIZE_READOUT[active ? active.dataset.size : '135'] || '135<sup>MM</sup>';
    refreshFullbar('size');
  }

  function syncFilter() {
    const active = filterGrid.querySelector('.optical-filter-cell.active');
    const filter = active && COLOUR_FILTERS.find(f => f.id === active.dataset.id);
    const isNone = !filter || filter.id === 'none';
    ccFilterSwatch.classList.toggle('is-none', isNone);
    ccFilterSwatch.style.setProperty('--swatch', isNone ? 'transparent' : filter.hex);
    ccFilterSwatch.parentElement.parentElement.title = isNone ? 'No colour filter' : `${filter.name} filter · ${filter.wavelength}`;
    refreshFullbar('filter');
  }

  function syncPlate() {
    const active = carousel.querySelector('.film-cassette.active');
    const preset = FILM_PRESETS[active ? parseInt(active.dataset.index, 10) : 0];
    if (!preset) return;
    plate.code.textContent = preset.code;
    plate.brand.textContent = preset.brand;
    plate.name.textContent = preset.name;
    plate.year.textContent = preset.year;
    plate.iso.textContent = `ISO ${preset.iso}`;
    if (splitPresetTag) splitPresetTag.textContent = preset.code;
  }

  const watch = (el, fn, opts) => {
    if (!el) return;
    new MutationObserver(fn).observe(el, opts);
    fn();
  };

  watch(valDensity, syncDensity, { childList: true, characterData: true, subtree: true });
  watch(valPullPush, syncPullPush, { childList: true, characterData: true, subtree: true });
  watch(sizeControl, syncFilmSize, { attributes: true, attributeFilter: ['class'], subtree: true });
  watch(filterGrid, syncFilter, { attributes: true, attributeFilter: ['class'], subtree: true, childList: true });
  watch(carousel, syncPlate, { attributes: true, attributeFilter: ['class'], subtree: true, childList: true });

  /* ---------- Mouse wheel scrolls the film strip sideways ---------- */
  if (carousel) {
    let target = null;
    let frame = 0;

    const step = () => {
      const delta = target - carousel.scrollLeft;
      if (Math.abs(delta) < 0.5) {
        carousel.scrollLeft = target;
        target = null;
        frame = 0;
        return;
      }
      carousel.scrollLeft += delta * 0.22;
      frame = requestAnimationFrame(step);
    };

    carousel.addEventListener('wheel', (e) => {
      // Native horizontal gestures (trackpad swipe, shift+wheel) scroll on their own
      if (e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
      const max = carousel.scrollWidth - carousel.clientWidth;
      if (max <= 0) return;
      e.preventDefault();

      const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? carousel.clientWidth : 1;
      const base = target === null ? carousel.scrollLeft : target;
      target = Math.max(0, Math.min(max, base + e.deltaY * unit));
      if (!frame) frame = requestAnimationFrame(step);
    }, { passive: false });

    // A click or keyboard jump (smooth scrollIntoView) takes over from the wheel animation
    carousel.addEventListener('pointerdown', () => {
      cancelAnimationFrame(frame);
      frame = 0;
      target = null;
    });
  }
});
