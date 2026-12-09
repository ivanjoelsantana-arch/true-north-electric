// tne.mjs: True North Electric page. A conversion-first spine built on the CCC engine:
// boot loader -> hero (A: ambient loop of their own film) -> agitate -> six objections -> push-through scrub (F)
// -> review carousel -> services -> horizontal project strip (D) -> family -> quote form -> footer (aurora + particles).
import { readFileSync } from 'node:fs';
import { LOGO_RED, LOGO_TXT, logo } from './tne-logo.mjs';

const I = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h3.2l1.6 4.2-2.1 1.4a12 12 0 0 0 6.7 6.7l1.4-2.1L20 15.8V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/></svg>',
  arr: '<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
  arrL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>',
  ne: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  star: (on) => `<svg class="${on ? '' : 'off'}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5L2.5 9.4l6.6-.8z"/></svg>`,
};

const stars = (n) => `<div class="stars" role="img" aria-label="${n} out of 5 stars">${[1, 2, 3, 4, 5].map((i) => I.star(i <= n)).join('')}</div>`;
const initials = (n) => n.replace(/&/g, ' ').split(/\s+/).filter(Boolean).filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join('');
const srcLabel = (r) => r.src === 'Google' ? ['G', 'Google review', false] : r.src === 'Homefield' ? ['H', 'Homefield review', true] : ['“', 'Customer testimonial', true];
const mark = (text, hl) => (hl && text.includes(hl)) ? text.replace(hl, `<mark>${hl}</mark>`) : text;

function reviewCard(r, { carousel = false } = {}) {
  const [g, lbl, alt] = srcLabel(r);
  const rating = !r.text;
  const cls = carousel ? `cc${rating ? ' score' : r.text.length < 110 ? ' big' : ''}` : 'rc';
  const body = rating
    ? `<div class="sc"><b>${r.stars}</b><span>out of 5<br>stars on Google</span></div><p class="note">Left a ${r.stars}-star rating on Google, no written review.</p>`
    : `<p>${carousel ? r.text : mark(r.text, r.hl)}</p>`;
  const who = r.org ? `${r.org}` : (r.src === 'Customer' ? 'Customer' : `${r.src} reviewer`);
  return `<article class="${cls}"${carousel ? '' : ' data-reveal'}>
      <div class="rc-top">${stars(r.stars)}<span class="rc-src"><span class="gg${alt ? ' alt' : ''}">${g}</span>${lbl}</span></div>
      ${body}
      <div class="rc-who"><span class="av">${initials(r.name)}</span><div><b>${r.name}</b><span>${who}</span></div></div>
    </article>`;
}

function media(m, c) {
  if (m.type === 'stat') {
    const s = c.stat;
    return `<div class="ob-stat" data-reveal>
        <div><div class="mono k">${s.k}</div><div class="big">${s.big}</div><p class="lbl">${s.lbl}</p></div>
        <div><div class="rows">${s.rows.map(([b, t]) => `<div><b>${b}</b><span>${t}</span></div>`).join('')}</div></div>
        <a class="src" href="${s.src}" target="_blank" rel="noopener">Source: Efficiency Manitoba project feature ↗</a>
      </div>`;
  }
  if (m.type === 'image') {
    return `<figure class="ob-media photo" data-reveal><img src="assets/img/${m.src}.webp" alt="${m.cap}" loading="lazy"><figcaption>${m.cap}</figcaption></figure>`;
  }
  return `<figure class="ob-media" data-reveal><video class="lv" muted loop playsinline preload="none" poster="assets/clips/${m.src}.jpg" data-src="assets/clips/${m.src}.mp4" aria-label="${m.cap}"></video><span class="rec">Real footage</span><figcaption>${m.cap}</figcaption></figure>`;
}

// footer particles: CSS-only (compositor-animated), deterministic so builds are stable
const ftParticles = () => {
  let seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const f = (n, d = 2) => n.toFixed(d);
  const out = [];
  for (let i = 0; i < 34; i++) out.push(`<i class="sn" style="left:${f(r() * 100, 1)}%;--sz:${f(r() * 2.6 + 1.6, 1)}px;--o:${f(r() * .45 + .2)};--d:${f(r() * 10 + 13, 1)}s;--dl:-${f(r() * 23, 1)}s;--sw:${f(r() * 26 + 8, 0)}px;--sd:${f(r() * 3 + 3, 1)}s"></i>`);
  for (let i = 0; i < 14; i++) out.push(`<i class="em" style="left:${f(r() * 96 + 2, 1)}%;--sz:${f(r() * 2 + 2.4, 1)}px;--o:${f(r() * .4 + .55)};--d:${f(r() * 6 + 8, 1)}s;--dl:-${f(r() * 14, 1)}s;--sw:${f(r() * 18 + 6, 0)}px;--sd:${f(r() * 2 + 2.4, 1)}s"></i>`);
  return out.join('');
};

export const page = (c) => {
  const R = Object.fromEntries(c.reviews.map((r) => [r.id, r]));
  const k = c.contact;
  const boot = readFileSync(new URL('./tne-boot.js', import.meta.url), 'utf8');
  const year = new Date().getFullYear();
  const jsonld = {
    '@context': 'https://schema.org', '@type': 'Electrician', name: 'True North Electric',
    url: 'https://truenorthelectricltd.ca/', telephone: '+1-204-822-4012',
    address: { '@type': 'PostalAddress', streetAddress: '805 Stephen Street', addressLocality: 'Morden', addressRegion: 'MB', postalCode: 'R6M 1G2', addressCountry: 'CA' },
    geo: { '@type': 'GeoCoordinates', latitude: 49.1899303, longitude: -98.1131947 },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '08:00', closes: '17:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '08:00', closes: '16:00' },
    ],
    foundingDate: '2012', areaServed: 'Morden, Manitoba and area',
  };

  return `<!DOCTYPE html><html lang="en-CA"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>${c.title}</title>
<meta name="description" content="${c.description}">
<meta name="theme-color" content="${c.bg}">
<script>(function(){var t=matchMedia('(hover:none),(pointer:coarse)').matches;if(t)document.documentElement.classList.add('touch');})();</script>
<meta property="og:title" content="${c.title}"><meta property="og:description" content="${c.description}"><meta property="og:image" content="assets/clips/hero.jpg"><meta property="og:type" content="website">
<link rel="icon" href="assets/img/leaf.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=${c.font}&display=swap" rel="stylesheet">
<link rel="preload" as="image" href="assets/clips/hero.jpg">
<link rel="stylesheet" href="_shared/premium2.css">
<style>:root{--bg:${c.bg};--bg2:${c.bg2};--bg3:${c.bg3};--ink:${c.ink};--muted:${c.muted};--dim:${c.dim};--red:${c.accent};--accent:${c.accent};--snow:${c.snow};--snowInk:${c.snowInk};--disp:'Archivo',system-ui,sans-serif;--sans:'Archivo',system-ui,sans-serif;--serif:'Instrument Serif',Georgia,serif;--mono:'JetBrains Mono',ui-monospace,monospace}</style>
<link rel="stylesheet" href="assets/tne.css">
<script type="application/ld+json">${JSON.stringify(jsonld)}</script>
</head><body class="booting">

<!-- ============ BOOT: current traces the leaf, the sign strikes, the breaker opens ============ -->
<div class="boot" id="boot" aria-hidden="true">
  <div class="boot-sh t"></div><div class="boot-sh b"></div>
  <div class="boot-grid"></div>
  <div class="boot-core">
    <div class="boot-mark">
      <span class="wire wire-l"><i></i></span>
      <svg class="boot-logo" viewBox="300 222 1792 748" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="blClip"><rect x="290" y="960" width="740" height="0"/></clipPath>
          <clipPath id="btClip"><rect x="470" y="230" width="0" height="740"/></clipPath>
        </defs>
        <g transform="translate(0,1200) scale(1,-1)"><path class="bl-base" fill-rule="evenodd" d="${LOGO_RED}"/></g>
        <g class="bl-fillg" clip-path="url(#blClip)"><g transform="translate(0,1200) scale(1,-1)"><path class="bl-fill" fill-rule="evenodd" d="${LOGO_RED}"/></g></g>
        <g transform="translate(0,1200) scale(1,-1)"><path class="bl-line" d="${LOGO_RED}"/><circle class="bl-spark" r="13" cx="-99" cy="-99" style="filter:drop-shadow(0 0 10px var(--red))"/></g>
        <g clip-path="url(#btClip)"><g transform="translate(0,1200) scale(1,-1)"><path class="bl-txt" fill-rule="evenodd" d="${LOGO_TXT}"/></g></g>
      </svg>
      <span class="wire wire-r"><i></i></span>
    </div>
    <div class="boot-read"><span>Line test</span><span class="v"><b id="bootV">000</b>V</span><span class="boot-seg" id="bootSeg">${'<i></i>'.repeat(20)}</span><span class="boot-st" id="bootSt">Energizing</span></div>
  </div>
  <div class="boot-seam"></div>
</div>

<nav class="nav" id="nav">
  <a class="nlogo" href="#top" aria-label="True North Electric, home">${logo('', 'var(--ink)')}</a>
  <div class="nl"><a href="#worries">Your worries</a><a href="#reviews">Reviews</a><a href="#work">Services</a><a href="#about">About</a><a href="#quote">Contact</a></div>
  <div class="nr">
    <a class="nphone" href="tel:${k.tel}" data-hot>${I.phone}<span>${k.phone}</span></a>
    <a class="btn btn-red nbtn" href="#quote" data-magnetic>Free quote</a>
    <button class="nmenu" id="nmenu" aria-label="Menu"><i></i><i></i></button>
  </div>
</nav>
<div class="mm" id="mm"><a href="#worries">Your worries</a><a href="#reviews">Reviews</a><a href="#work">Services</a><a href="#about">About</a><a href="#quote">Free quote</a><a class="mm-ph" href="tel:${k.tel}">Call ${k.phone}</a></div>

<!-- ============ HERO (A: ambient loop cut from their own film) ============ -->
<header class="hero" id="top">
  <video class="hero-v" id="heroV" muted loop playsinline autoplay preload="auto" poster="assets/clips/hero.jpg" aria-hidden="true"></video>
  <script>(function(){var v=document.getElementById('heroV');v.src=innerWidth<820?'assets/clips/hero-sm.mp4':'assets/clips/hero.mp4';v.muted=true;var p=v.play();p&&p.catch&&p.catch(function(){});})();</script>
  <div class="hero-grade"></div><div class="hero-shade"></div>
  <div class="wrap hero-in">
    <div class="hero-eye"><span class="dot-live"></span>${c.hero.eye}</div>
    <h1 class="hero-h">${c.hero.lines.map((l) => `<span class="ln"><span>${l}</span></span>`).join('')}</h1>
    <p class="hero-sub">${c.hero.sub}</p>
    <div class="hero-cta">
      <a class="btn btn-red" href="#quote" data-magnetic>${c.hero.cta} ${I.arr}</a>
      <a class="btn btn-ghost" href="tel:${k.tel}"><span class="ph">${I.phone}</span>${k.phone}</a>
    </div>
    <div class="hero-proof">${c.hero.proof.map((p) => `<div class="pf">${p.img ? `<img src="assets/img/${p.img}.webp" alt="Morden Chamber of Commerce Business of the Year 2022 badge">` : ''}<div><b>${p.b}</b><span>${p.s}</span></div></div>`).join('')}</div>
  </div>
  <div class="hero-scroll">Scroll</div>
</header>
<script>${boot}</script>

<div class="tick" aria-hidden="true"><div class="tick-t">${[0, 1].map(() => `<span>${c.ticker.map((t) => `${t}<i></i>`).join('')}</span>`).join('')}</div></div>

<!-- ============ AGITATE ============ -->
<section class="agi"><div class="wrap agi-grid">
  <div><div class="lab" data-reveal>${c.agitate.lab}</div><h2 data-split>${c.agitate.h}</h2></div>
  <div>
    <p class="agi-p" data-reveal>${c.agitate.p}</p>
    <ul class="agi-list" id="agiList">${c.agitate.list.map((t) => `<li><span class="t">${t}</span></li>`).join('')}</ul>
    <p class="agi-close" data-reveal>${c.agitate.close}</p>
  </div>
</div></section>

<!-- ============ THE SIX WORRIES ============ -->
<section class="obj" id="worries">
  <div class="wrap">
    <div class="obj-head"><div class="lab" data-reveal>${c.objHead.lab}</div><h2 data-split>${c.objHead.h}</h2></div>
    <div class="obj-grid">
      <aside class="obj-rail" aria-label="Jump to a worry">
        <ol id="rail"><span class="bar" id="railBar"></span>${c.objections.map((o, i) => `<li${i === 0 ? ' class="on"' : ''}><a href="#w${i + 1}"><b>0${i + 1}</b>${o.rail}</a></li>`).join('')}</ol>
        <div class="rail-cta"><span>Rather just ask?</span><a href="tel:${k.tel}">${k.phone}</a></div>
      </aside>
      <div class="obj-list">
        ${c.objections.map((o, i) => `<article class="ob" id="w${i + 1}" data-i="${i}">
          <div class="ob-n mono" data-reveal>0${i + 1} <span>/ 06 · ${o.rail}</span></div>
          <blockquote class="ob-q" data-reveal>${o.q}”</blockquote>
          <div class="ob-al" data-reveal><div class="lab">The straight answer</div><h3 class="ob-a">${o.a}</h3><p class="ob-p">${o.p}</p></div>
          <div class="ob-proof">
            ${media(o.media, c)}
            <div class="ob-revs">${o.reviews.map((id) => reviewCard(R[id])).join('')}</div>
          </div>
          <ul class="ob-chips" data-reveal>${o.chips.map((t) => `<li>${t}</li>`).join('')}</ul>
        </article>`).join('\n        ')}
      </div>
    </div>
  </div>
</section>

<section class="midcta"><div class="wrap">
  <h2 data-split>${c.midCta.h}</h2>
  <p data-reveal>${c.midCta.p}</p>
  <div class="acts" data-reveal><a class="btn btn-red" href="tel:${k.tel}" data-magnetic>${I.phone} Call ${k.phone}</a><a class="btn btn-ghost" href="#quote">Request a quote ${I.arr}</a></div>
</div></section>

<!-- ============ PUSH-THROUGH (F): down the aisle of their own warehouse ============ -->
<section class="stage" id="push">
  <div class="pin">
    <canvas id="pushC" aria-hidden="true"></canvas>
    <div class="push-grade"></div><div class="push-shade"></div>
    <div class="push-k lab">${c.push.k}</div>
    ${c.push.caps.map((p) => `<div class="pcap" data-from="${p.from}" data-to="${p.to}"><div class="mono k">${p.k}</div><h2>${p.h}</h2></div>`).join('\n    ')}
    <div class="push-meter mono"><span>Aisle</span><span class="trk"><i id="pushBar"></i></span><span id="pushPct">00</span></div>
  </div>
</section>

<!-- ============ REVIEWS ============ -->
<section class="revs" id="reviews">
  <div class="wrap revs-head">
    <div><div class="lab" data-reveal>${c.revHead.lab}</div><h2 data-split>${c.revHead.h}</h2></div>
    <p data-reveal>${c.revHead.p}</p>
  </div>
  <div class="car" id="car" aria-roledescription="carousel" aria-label="Customer reviews">
    <div class="car-track" id="carTrack">${(c.carousel || c.reviews.map((r) => r.id)).map((id) => reviewCard(R[id], { carousel: true })).join('')}</div>
  </div>
  <div class="wrap car-ui">
    <div class="car-btns"><button class="cb" id="carPrev" aria-label="Previous reviews">${I.arrL}</button><button class="cb" id="carNext" aria-label="Next reviews">${I.arr.replace('class="arr" ', '')}</button></div>
    <span class="mono car-hint">Drag · Swipe · Or just watch</span>
  </div>
</section>

<!-- ============ SERVICES ============ -->
<section class="svc" id="work"><div class="wrap">
  <div class="svc-head"><div><div class="lab" data-reveal>${c.svcHead.lab}</div><h2 data-split>${c.svcHead.h}</h2></div>
    <a class="btn btn-ghost" href="#quote" data-reveal>Book a visit ${I.arr}</a></div>
  <div class="svc-rows">
    ${c.services.map((s) => `<a class="sr" href="#quote" data-img="${s.img}" data-hot data-reveal><span class="n">${s.n}</span><h3>${s.h}</h3><div><p>${s.p}</p>${s.img ? `<img class="sr-thumb" src="assets/img/${s.img}.webp" alt="${s.h} electrical work by True North Electric" loading="lazy">` : ''}</div><span class="go">${I.ne}</span></a>`).join('\n    ')}
  </div>
  <div class="svc-all"><div class="lab" data-reveal>Every service we offer</div><ul data-reveal>${c.serviceList.map((t) => `<li>${t}</li>`).join('')}</ul></div>
</div>
<div class="svc-prev" aria-hidden="true">${c.services.filter((s) => s.img).map((s) => `<img data-k="${s.img}" src="assets/img/${s.img}.webp" alt="" loading="lazy">`).join('')}</div>
</section>

<!-- ============ PROJECT STRIP (D: horizontal pan) ============ -->
<section class="hs" id="projects">
  <div class="hs-track" id="hsTrack">
    <div class="hs-intro"><div class="lab">Recent work</div><h2>Powered by <em>True North.</em></h2><p>From custom homes in Morden to 3M Canada. A few of the projects our crew has wired.</p></div>
    ${c.strip.map((p) => `<figure class="hp ${p.shape}" style="margin:0"><img src="assets/img/${p.img}.webp" alt="${p.h}, ${p.k.toLowerCase()} electrical project" loading="lazy"><figcaption class="hp-cap"><div class="mono k">${p.k}</div><h3>${p.h}</h3>${p.s ? `<small>${p.s}</small>` : ''}</figcaption></figure>`).join('\n    ')}
    <div class="hp-end"><div class="lab">Your project</div><h3>Next on the list? <em>Let us quote it.</em></h3><a class="btn btn-red" href="#quote">Get my free quote ${I.arr}</a></div>
  </div>
</section>

<!-- ============ FAMILY / ABOUT ============ -->
<section class="fam" id="about"><div class="wrap fam-grid">
  <div class="fam-ph" data-reveal><img data-par src="assets/img/family.webp" alt="Owners Bryan and Jami-Lynn Rutledge with their family" loading="lazy"><span class="tag">The Rutledge family, owners since 2012</span></div>
  <div>
    <div class="lab" data-reveal>${c.family.lab}</div>
    <h2 data-split>${c.family.h}</h2>
    ${c.family.p.map((t) => `<p class="fp" data-reveal>${t}</p>`).join('')}
    <div class="badges" data-reveal>
      <div class="badge"><span class="bx">2022</span><div><b>Business of the Year</b><span>Morden Chamber of Commerce, 7+ employees</span></div></div>
      <div class="badge"><img src="assets/img/cor.webp" alt="COR National Standard logo" loading="lazy"><div><b>COR certified</b><span>National safety standard</span></div></div>
    </div>
    <div class="team-h mono" data-reveal>The crew · ${c.family.team.length} people</div>
    <ul class="team" data-reveal>${c.family.team.map(([n, r]) => `<li><b>${n}</b><span>${r}</span></li>`).join('')}</ul>
  </div>
</div></section>

<!-- ============ QUOTE / CONTACT ============ -->
<section class="qt" id="quote"><div class="wrap">
  <div class="qt-card" data-reveal>
    <div class="qt-form">
      <div class="lab">${c.quote.lab}</div>
      <h2>${c.quote.h}</h2>
      <p>${c.quote.p}</p>
      <form class="qf" id="qf" novalidate>
        <div class="frow">
          <div class="f"><input id="fn" name="name" type="text" placeholder=" " autocomplete="name" required><label for="fn">Your name</label></div>
          <div class="f"><input id="fp" name="phone" type="tel" placeholder=" " autocomplete="tel" required><label for="fp">Phone number</label></div>
        </div>
        <div class="f"><input id="fe" name="email" type="email" placeholder=" " autocomplete="email"><label for="fe">Email (optional)</label></div>
        <div class="ftype"><span>Type of job</span><div class="chips">${c.quote.types.map((t, i) => `<input type="radio" name="type" id="ft${i}" value="${t}"${i === 0 ? ' checked' : ''}><label for="ft${i}">${t}</label>`).join('')}</div></div>
        <div class="f"><textarea id="fm" name="message" placeholder=" "></textarea><label for="fm">What’s going on? Big or small, tell us.</label></div>
        <button class="btn btn-red" type="submit" data-magnetic>${c.quote.btn} ${I.arr}</button>
        <div class="qf-note">${I.lock}We only use your details to call you back about your job.</div>
      </form>
      <div class="qf-ok" role="status" aria-live="polite"><h3>Got it, <span id="okName">thanks</span>.</h3><p>We’ll call you back shortly during office hours. If the power’s out or anything is sparking, don’t wait: call the 24-hour emergency line at <a href="tel:${k.telEm}">${k.emergency}</a>.</p></div>
    </div>
    <aside class="qt-side">
      <div class="qt-vid"><video class="lv" muted loop playsinline preload="none" poster="assets/clips/desk.jpg" data-src="assets/clips/desk.mp4" aria-label="Our front desk in Morden"></video><span>Our front desk, 805 Stephen Street</span></div>
      <div class="qt-info">
        <a class="cl" href="tel:${k.tel}"><span class="mono">Office</span><b>${k.phone}</b></a>
        <a class="cl" href="tel:${k.telTF}"><span class="mono">Toll-free</span><b>${k.tollfree}</b></a>
        <a class="cl em" href="tel:${k.telEm}"><span class="mono">24-hr emergency</span><b>${k.emergency}</b></a>
        <div class="qt-addr">
          <div><h4>Visit the shop</h4><p>${k.street}<br>${k.city}</p><p style="margin-top:8px"><a href="${k.map}" target="_blank" rel="noopener">Get directions</a></p></div>
          <div><h4>Office hours</h4><ul>${k.hours.map(([d, h]) => `<li>${h}<span>${d}</span></li>`).join('')}</ul></div>
        </div>
      </div>
    </aside>
  </div>
</div></section>

<!-- ============ MAP ============ -->
<section class="mapsec" id="map"><div class="wrap">
  <div class="map-head">
    <div><div class="lab" data-reveal>Find us</div><h2 data-split>${k.street}, <em>Morden.</em></h2></div>
    <p data-reveal>Drop by the counter for parts and free advice, or call ahead and we’ll have it waiting.</p>
  </div>
  <div class="map-card" data-reveal>
    <iframe class="map-frame" title="Map showing True North Electric at ${k.street}, ${k.city}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" tabindex="-1"
      src="https://www.google.com/maps?q=${encodeURIComponent('True North Electric, ' + k.street + ', ' + k.city)}&z=15&output=embed"></iframe>
    <div class="map-tint" aria-hidden="true"></div>
    <button class="map-shield" type="button" aria-label="Interact with the map"><span>${I.arr}Click to explore the map</span></button>
    <div class="map-pin" aria-hidden="true"><i></i></div>
    <div class="map-info">
      <div class="mono k">True North Electric</div>
      <h3>${k.street}<br>${k.city}</h3>
      <ul>${k.hours.map(([d, t]) => `<li><span>${d}</span><b>${t}</b></li>`).join('')}</ul>
      <div class="map-acts">
        <a class="btn btn-red" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(k.street + ', ' + k.city)}">Get directions ${I.arr}</a>
        <a class="btn btn-ghost" href="tel:${k.tel}">${k.phone}</a>
      </div>
    </div>
  </div>
</div></section>

<!-- ============ FOOTER ============ -->
<footer class="ft">
  <div class="ft-aur" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="ft-fx" aria-hidden="true">${ftParticles()}</div>
  <div class="wrap">
    <h2 class="ft-h" data-split>${c.foot.h}</h2>
    <div class="ft-cta"><a class="ft-phone" href="tel:${k.tel}">${k.phone}</a><a class="btn btn-red" href="#quote" data-magnetic>Get my free quote ${I.arr}</a></div>
    <div class="ft-cols">
      <div><a class="ft-logo" href="#top" aria-label="True North Electric">${logo('', 'var(--ink)')}</a><p class="ft-tag">Local & family owned journeyman electricians. Residential, farm, commercial and industrial.</p></div>
      <div class="ft-col"><h4>Call</h4><a href="tel:${k.tel}">${k.phone}<span>Office</span></a><a href="tel:${k.telTF}">${k.tollfree}<span>Toll-free</span></a><a href="tel:${k.telEm}">${k.emergency}<span>24-hour emergency</span></a></div>
      <div class="ft-col"><h4>Visit</h4><p>${k.street}<br>${k.city}</p><a href="${k.map}" target="_blank" rel="noopener">Directions ↗</a></div>
      <div class="ft-col"><h4>Hours</h4>${k.hours.map(([d, h]) => `<p>${h}<span>${d}</span></p>`).join('')}</div>
    </div>
    <div class="ft-bot"><span>© ${year} True North Electric Ltd. All rights reserved.</span><span>Licensed electricians · COR certified · Morden, Manitoba</span></div>
  </div>
</footer>

<div class="mbar" id="mbar"><a class="btn btn-ghost" href="tel:${k.tel}"><span class="ph">${I.phone}</span>Call</a><a class="btn btn-red" href="#quote">Free quote ${I.arr}</a></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://unpkg.com/lenis@1.1.14/dist/lenis.min.js"></script>
<script src="https://unpkg.com/split-type@0.3.4/umd/index.min.js"></script>
<script>
  // engine after webfonts so SplitType measures real line breaks; then the page layer
  (function(){
    function load(src,cb){var s=document.createElement('script');s.src=src;s.onload=cb;s.onerror=cb;document.body.appendChild(s);}
    var started=false;function go(){if(started)return;started=true;load('_shared/premium2.js',function(){load('assets/site.js');});}
    (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(go);setTimeout(go,2500);
  })();
</script>
</body></html>`;
};
