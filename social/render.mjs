// Renders the social media graphics into social/out. Run command: see social/README.md
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';

const b64 = (path) => readFileSync(path).toString('base64');
const font = (family, file, weight) =>
  `@font-face{font-family:'${family}';font-weight:${weight};src:url(data:font/woff2;base64,${b64(`/tmp/node_modules/${file}`)}) format('woff2')}`;

const fonts = [
  font('Display', '@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2', '300 700'),
  font('Body', '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2', '100 900'),
  font('Mono', '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2', 500),
].join('');

const logo = (name) => `data:image/png;base64,${b64(`public/logo-${name}.png`)}`;
const email = 'senkuzlabs@gmail.com';
const phone = '+63 938 649 2792';
const vision = 'Every AI-assisted decision comes with an accuracy figure you can <mark>defend.</mark>';
const mission = 'Give organisations the evidence to deploy AI with confidence, and the alarms to <mark>stop deploying it blindly.</mark>';

const css = `${fonts}
*{box-sizing:border-box;margin:0;padding:0}
body{width:var(--w);height:var(--h);overflow:hidden;background:#f4f1e8;color:#14130f;font-family:Body}
h1,h2,.brand{font-family:Display}
mark{background:linear-gradient(transparent 60%,#e4ff3a 60% 93%,transparent 93%);color:inherit}
.kicker{display:flex;align-items:center;gap:.8em;font:500 var(--k,22px) Mono;letter-spacing:.1em;text-transform:uppercase}
.kicker:before{content:'';width:.8em;height:.8em;background:#e4ff3a;border:2px solid #14130f}
.brand{display:flex;align-items:center;gap:14px;font-weight:700}
`;

const post = (label, statement, size) => ({
  w: 1080, h: 1350,
  html: `<style>
  .top{display:flex;justify-content:space-between;align-items:center;padding:56px 80px;border-bottom:4px solid #14130f}
  .brand{font-size:36px}.brand img{width:76px}
  main{height:944px;padding:0 80px;display:flex;flex-direction:column;justify-content:center;background:#fffdf7}
  h1{font-size:176px;line-height:1;letter-spacing:-.045em;margin:28px 0 56px}
  h2{font-size:${size}px;line-height:1.18;letter-spacing:-.025em;font-weight:500}
  footer{height:217px;background:#14130f;color:#fffdf7;padding:0 80px;display:flex;align-items:center;justify-content:space-between}
  footer strong{font:700 56px/1.05 Display;letter-spacing:-.03em}footer em{color:#e4ff3a;font-style:normal;display:block}
  footer p{font:500 22px/1.9 Mono;text-align:right}
  </style>
  <div class="top"><div class="brand"><img src="${logo('black')}">Senkuz Labs</div><div class="kicker">AI evaluation</div></div>
  <main><div class="kicker">Our</div><h1>${label}</h1><h2>${statement}</h2></main>
  <footer><strong>No number,<em>no change.</em></strong><p>${email}<br>${phone}</p></footer>`,
});

const graphics = {
  'post-vision': post('Vision', vision, 76),
  'post-mission': post('Mission', mission, 72),

  // Facebook crops the sides on phones, so everything stays inside the middle 1080px.
  'cover-facebook': {
    w: 1640, h: 624,
    html: `<style>
    main{width:1080px;height:100%;margin:0 auto;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}
    .brand{font-size:34px;margin-bottom:30px}.brand img{width:72px}
    h1{font-size:104px;line-height:1;letter-spacing:-.045em;white-space:nowrap}
    p{font-size:30px;margin-top:28px;color:#55524a}
    .kicker{margin-top:36px;--k:20px}
    body:before,body:after{content:'';position:absolute;top:0;bottom:0;width:120px;background:#14130f}
    body:before{left:0}body:after{right:0;background:#e4ff3a}
    </style>
    <main><div class="brand"><img src="${logo('black')}">Senkuz Labs</div><h1>No number, <mark>no change.</mark></h1>
    <p>We check whether your AI is actually right, before your customers do.</p><div class="kicker">Independent AI evaluation</div></main>`,
  },

  // X puts the profile picture over the lower left and trims top and bottom on some screens.
  'cover-x': {
    w: 1500, h: 500,
    html: `<style>
    body{background:#14130f;color:#fffdf7;position:relative}
    main{position:absolute;left:380px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center}
    h1{font-size:96px;line-height:1.02;letter-spacing:-.045em}h1 em{display:block;font-style:normal;color:#e4ff3a}
    .kicker{--k:20px;margin-top:30px}.kicker:before{border-color:#e4ff3a}
    img{position:absolute;right:110px;top:135px;width:240px}
    </style>
    <main><h1>No number,<em>no change.</em></h1><div class="kicker">Independent AI evaluation</div></main><img src="${logo('white')}">`,
  },

  'profile-picture': {
    w: 1080, h: 1080,
    html: `<style>body{background:#14130f;position:relative}img{position:absolute;width:1080px;left:-10px;top:43px;mix-blend-mode:screen}</style><img src="data:image/png;base64,${b64('icon.png')}">`,
  },
};

const browser = await chromium.launch();
for (const [name, { w, h, html }] of Object.entries(graphics)) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: name === 'profile-picture' ? 1 : 2 });
  await page.setContent(`<!doctype html><style>:root{--w:${w}px;--h:${h}px}${css}</style>${html}`);
  await page.evaluate(() => document.fonts.ready);
  const over = await page.evaluate(() =>
    [...document.querySelectorAll('h1,h2,p,strong,.brand,.kicker')].filter((e) => {
      const r = e.getBoundingClientRect();
      return r.left < 0 || r.top < 0 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1 || e.scrollWidth > e.clientWidth + 1;
    }).map((e) => e.textContent));
  if (over.length) throw new Error(`${name}: text does not fit: ${over.join(' | ')}`);
  await page.screenshot({ path: `social/out/${name}.png` });
  console.log(`social/out/${name}.png ${w}x${h}`);
  await page.close();
}
await browser.close();
