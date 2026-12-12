// Renders static HTML from content.mjs. No dependencies. Run: node src/build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import * as c from './content.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const p = c.profile;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const R = ' data-reveal';

/* ---------- components ---------- */
const link = (label, href, cls = 'link') =>
  `<a class="${cls}" href="${esc(href)}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ''}>${esc(label)}</a>`;

const section = (id, title, body, note = '') => `
<section id="${id}" class="section wrap" aria-labelledby="${id}-h">
  <header class="section-head"${R}><h2 id="${id}-h">${title}</h2>${note ? `<p>${note}</p>` : ''}</header>
  ${body}
</section>`;

const socials = () => [
  ['GitHub', p.github], ['LinkedIn', p.linkedin], ['Google Scholar', p.scholar],
  ['Zenodo', p.zenodo], ['Email', `mailto:${p.email}`],
].filter(([, h]) => h).map(([l, h]) => `<li>${link(l, h, 'social')}</li>`).join('');

const flow = (steps) => `<ol class="flow" aria-label="How data moves through the system">${steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>`;

const project = (x) => `
<article class="project" id="${x.id}"${R}>
  <div class="project-side">
    <h3>${x.title}</h3>
    <p class="kind">${x.kind}, ${x.year}</p>
    ${flow(x.flow)}
  </div>
  <div class="project-main">
    <dl>
      <div><dt>Problem</dt><dd>${x.problem}</dd></div>
      <div><dt>Solution</dt><dd>${x.solution}</dd></div>
      <div><dt>My part</dt><dd>${x.role}</dd></div>
    </dl>
    <details>
      <summary>Challenge and outcome</summary>
      <dl>
        <div><dt>Challenge</dt><dd>${x.challenge}</dd></div>
        <div><dt>Outcome</dt><dd>${x.result}</dd></div>
      </dl>
    </details>
    <ul class="stack" aria-label="Technologies">${x.stack.map((s) => `<li>${s}</li>`).join('')}</ul>
    ${x.links.length ? `<p class="links">${x.links.map(([l, h]) => link(l, h, l === 'Live demo' ? 'btn sm' : 'link')).join('')}</p>` : ''}
  </div>
</article>`;

/* A leaf whose veins carry the three ways the thesis ensemble reads an image. Lives in the research section. */
function leaf() {
  const outline = 'M210 18 C262 62 338 160 336 270 C334 380 270 452 214 512 C160 456 86 384 84 272 C82 160 156 66 210 18 Z';
  const nodes = [];
  const veins = [100, 160, 222, 284, 346, 406].map((y, i) => {
    const reach = [58, 90, 108, 108, 90, 56][i];
    return [-1, 1].map((d) => {
      const x = 211 + d * reach, ey = y - reach * 0.55;
      nodes.push([x, ey]);
      return `<path d="M211 ${y + 24} Q ${211 + d * reach * 0.45} ${y + 4} ${x} ${ey}"/>`;
    }).join('');
  }).join('');
  const grid = (step) => {
    let s = '';
    for (let x = 70; x <= 350; x += step) s += `M${x} 0V540`;
    for (let y = 18; y <= 520; y += step) s += `M60 ${y}H360`;
    return s;
  };
  const patches = [[154, 130], [210, 186], [126, 242], [238, 270], [182, 354], [210, 74]]
    .map(([x, y], i) => `<rect x="${x}" y="${y}" width="56" height="56" style="--i:${i}"/>`).join('');
  const dense = nodes.flatMap(([x, y], i) => nodes.slice(i + 2, i + 6).map(([x2, y2]) =>
    `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}"/>`)).join('');
  return `
<figure class="specimen" data-lens="cnn"${R}>
  <svg viewBox="40 0 340 540" role="img" aria-label="Illustration of a mango leaf overlaid with how each model in the ensemble reads it">
    <defs><clipPath id="blade"><path d="${outline}"/></clipPath></defs>
    <path class="blade" d="${outline}"/>
    <g class="veins" fill="none"><path class="midrib" d="M214 538 C208 470 211 390 211 300 S211 110 210 20"/>${veins}</g>
    <g class="layer layer-cnn" clip-path="url(#blade)"><path d="${grid(28)}"/><rect class="kernel" x="98" y="102" width="84" height="84"/></g>
    <g class="layer layer-vit"><g clip-path="url(#blade)"><path d="${grid(56)}"/>${patches}</g></g>
    <g class="layer layer-dense">${dense}${nodes.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>
  </svg>
  <div class="lenses" role="group" aria-label="Choose how the leaf is read">
    <button type="button" data-lens="cnn" aria-pressed="true">CNN</button>
    <button type="button" data-lens="vit" aria-pressed="false">ViT</button>
    <button type="button" data-lens="dense" aria-pressed="false">DenseNet</button>
  </div>
  <figcaption id="lens-text" aria-live="polite">A convolutional network slides small filters across the leaf to pick up local texture and edges.</figcaption>
</figure>`;
}

/* ---------- page ---------- */
const nav = [['About', 'about'], ['Expertise', 'expertise'], ['Projects', 'projects'], ['Research', 'research'], ['Education', 'education'], ['Contact', 'contact']];

const research = `
<ul class="ledger" aria-label="Research by publication status">
  <li${R}><span class="status is-submitted">Submitted</span><div><h3>Two manuscripts from the thesis</h3><p>Submitted to Q1 international journals and under peer review. I am the first author on one of them. Links and DOIs will follow acceptance.</p></div></li>
  <li${R}><span class="status is-published">Published</span><div><h3>Mango leaf image dataset</h3><p>Open dataset on Zenodo with a DOI. This is a data release, not a peer-reviewed paper.</p></div>${link('View record', p.zenodo)}</li>
  <li${R}><span class="status is-ongoing">Ongoing</span><div><h3>Biomedical image analysis</h3><p>Deep learning with CNNs and Vision Transformers for medical image classification at BRAC University. Details are confidential for now.</p></div></li>
  <li${R}><span class="status">Unpublished</span><div><h3>Music genre clustering with a Beta-VAE</h3><p>Coursework comparing latent representations with K-Means, agglomerative clustering and DBSCAN.</p></div>${link('View code', 'https://github.com/SHA-fayet/Music-Genre-Clustering-VAE')}</li>
</ul>

<div class="study" id="thesis">
  <div class="study-text">
    <h3${R}>From leaf to fruit: predicting mango variety and flavour early</h3>
    <p class="measure"${R}>Leaves are available long before fruit. The thesis asks whether a photograph of one can identify the variety and indicate whether the fruit will be sweet or sour. Supervisor: Dr. Chowdhury Mofizur Rahman.</p>
    <ol class="method" aria-label="Method"${R}>
      <li><strong>Collect</strong><span>Leaf images, 11,200+ in the thesis experiments</span></li>
      <li><strong>Prepare</strong><span>Preprocessing and morphological feature extraction with OpenCV</span></li>
      <li><strong>Learn</strong><span>CNN, Vision Transformer and DenseNet trained as baselines</span></li>
      <li><strong>Combine</strong><span>Triensemble prediction of variety and flavour</span></li>
    </ol>
    <table${R}>
      <caption>Thesis results. The ensemble outperformed each individual baseline.</caption>
      <thead><tr><th scope="col">Task</th><th scope="col">Predicts</th><th scope="col">Accuracy</th></tr></thead>
      <tbody>
        <tr><th scope="row">Multiclass</th><td>Mango variety</td><td class="num">97.57%</td></tr>
        <tr><th scope="row">Binary</th><td>Sweet or sour</td><td class="num">99.00%</td></tr>
      </tbody>
    </table>
  </div>
  ${leaf()}
</div>

<div class="dataset" id="dataset"${R}>
  <div>
    <h3>The public dataset</h3>
    <p>The public release is a smaller, curated set of 1,873 original images collected in Rajshahi District orchards, separate from the larger 11,200+ image set used in the thesis. Each image carries two labels: variety and flavour. Flavour labels came from consultation with local gardeners and agricultural officers.</p>
    <dl class="facts">
      <div><dt>Original images</dt><dd>1,873</dd></div>
      <div><dt>Preprocessed images</dt><dd>1,759</dd></div>
      <div><dt>Varieties</dt><dd>23</dd></div>
      <div><dt>Licence</dt><dd>CC BY 4.0</dd></div>
    </dl>
    <p class="links">${link('Open on Zenodo', p.zenodo)}${link('DOI ' + p.doi, 'https://doi.org/' + p.doi)}<button type="button" class="link" id="cite">Copy citation</button></p>
    <p id="cite-text" class="cite">Prottasha, M. L., Haseen, F. T., Nahin, W., Chowdhury, M. S. M., Mehedi, M. H. K., Nasim, H. I., &amp; Rahman, C. M. (2026). <i>A dual-labeled mango leaf image dataset for varietal classification and flavor prediction</i> (Version v1) [Data set]. Zenodo. https://doi.org/${p.doi}</p>
  </div>
  <div>
    <ul class="varieties" aria-label="The 23 varieties">${c.varieties.map((v) => `<li${v === 'Asshina' ? ' class="sour"' : ''}>${v}</li>`).join('')}</ul>
    <p class="legend">Asshina is labelled sour. The other 22 are labelled sweet.</p>
  </div>
</div>`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${p.name} | Software Engineer and AI Researcher</title>
<meta name="description" content="${p.name}: software engineer and AI researcher in Dhaka. Graduated with Distinction from BRAC University and seeking a PhD in computer vision and deep learning.">
<link rel="canonical" href="${p.url}">
<meta property="og:type" content="profile">
<meta property="og:title" content="${p.name}">
<meta property="og:description" content="Software engineer and AI researcher seeking a PhD in computer vision and deep learning.">
<meta property="og:url" content="${p.url}">
<meta property="og:image" content="${p.url}assets/social-card.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#fafaf8">
<link rel="icon" href="favicon.ico?v=2" sizes="any">
<link rel="icon" href="assets/icons/sc.svg?v=2" type="image/svg+xml">
<link rel="icon" href="assets/icons/sc-32.png?v=2" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="assets/icons/sc-180.png?v=2">
<link rel="preload" href="assets/fonts/newsreader-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<script>try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}document.documentElement.classList.add('js')</script>
<link rel="stylesheet" href="assets/styles.css">
<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org', '@type': 'Person', name: p.name, url: p.url, jobTitle: p.role,
  image: p.url + 'assets/portrait.webp', email: `mailto:${p.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Dhaka', addressCountry: 'BD' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'BRAC University' },
  knowsAbout: ['Computer vision', 'Deep learning', 'Software engineering'],
  sameAs: [p.github, p.linkedin, p.scholar].filter(Boolean),
})}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="progress" aria-hidden="true"></div>
<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="#home" aria-label="${p.name}, back to top"><span class="mark" aria-hidden="true">SC</span><span class="brand-name">${p.short}</span></a>
    <nav id="nav" aria-label="Main"><ul>${nav.map(([n, id]) => `<li><a href="#${id}">${n}</a></li>`).join('')}</ul></nav>
    <div class="tools">
      <button type="button" id="theme" aria-label="Switch colour theme"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z"/></svg></button>
      <button type="button" id="menu" aria-controls="nav" aria-expanded="false">Menu</button>
    </div>
  </div>
</header>

<main id="main">
<section id="home" class="hero wrap">
  <div class="hero-copy">
    <h1><span>Mohammed Shafayet</span> <span>Muhtasim Chowdhury</span></h1>
    <p class="role">${c.hero.role}</p>
    <p class="hero-lead">${c.hero.lead}</p>
    <p class="intro">${c.hero.intro}</p>
    <p class="actions"><a class="btn" href="#projects">Explore my work</a><a class="btn ghost" href="${p.resume}" download>Download resume</a></p>
    <ul class="socials" aria-label="Profiles">${socials()}</ul>
  </div>
  <figure class="portrait">
    <div class="frame"><img src="assets/portrait.webp" width="544" height="773" alt="Portrait of ${p.name}" fetchpriority="high"></div>
    <figcaption>Dhaka, Bangladesh. Open to PhD positions worldwide.</figcaption>
  </figure>
</section>
<div class="wrap strip">${c.hero.facts.map(([t, d]) => `<div${R}><strong>${t}</strong><span>${d}</span></div>`).join('')}</div>

${section('about', 'About', `
<div class="about">
  <figure${R}><img src="assets/about.webp" width="450" height="400" alt="${p.short} smiling slightly, standing in front of green foliage" loading="lazy"></figure>
  <div>
    <p class="lead"${R}>${c.about.lead}</p>
    <p class="measure"${R}>${c.about.body}</p>
    <dl class="points">${c.about.points.map(([t, d]) => `<div${R}><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
  </div>
</div>`)}

${section('expertise', 'Technical expertise', `
<div class="skills">${c.skills.map(([k, v, e]) => `
  <div class="skill"${R}><h3>${k}</h3><p>${v}</p><p class="evidence"><span>Seen in</span>${e.map(([l, a]) => `<a href="#${a}">${l}</a>`).join('')}</p></div>`).join('')}
</div>`, 'Each group points to work where you can see it applied.')}

${section('projects', 'Featured projects', `
${c.projects.map(project).join('')}
<h3 class="sub" id="more"${R}>More work</h3>
<ul class="more">${c.moreProjects.map(([t, d, s, h, id]) => `
  <li id="${id}"${R}><h4>${h ? link(t, h) : t}</h4><p>${d}</p><span>${s}</span></li>`).join('')}
</ul>`)}

${section('research', 'Research and publications', research, 'Labelled by status, so published, submitted, ongoing and unpublished work are never mixed.')}

${section('education', 'Education and milestones', `
<ol class="timeline">${c.timeline.map(([w, t, o, d]) => `
  <li${R}><span class="when">${w}</span><div><h3>${t}</h3><p class="org">${o}</p><p>${d}</p></div></li>`).join('')}
</ol>
<h3 class="sub" id="achievements"${R}>Achievements</h3>
<ul class="awards">${c.achievements.map(([t, d]) => `<li${R}><h4>${t}</h4><p>${d}</p></li>`).join('')}</ul>`)}

${section('contact', 'Looking for a PhD student or engineer?', `
<div class="contact">
  <div${R}>
    <p class="lead">I am seeking a PhD position in computer vision and deep learning, and I welcome supervisors, collaborators and recruiters.</p>
    <p class="mail">${link(p.email, 'mailto:' + p.email)}<button type="button" class="link" id="copy-mail" data-mail="${p.email}">Copy address</button></p>
    <ul class="socials">${socials()}</ul>
  </div>
  <form id="form" action="${p.web3formsKey ? 'https://api.web3forms.com/submit' : p.formEndpoint.replace('/ajax', '')}" method="post" data-endpoint="${p.formEndpoint}" data-key="${p.web3formsKey || ''}" data-mail="${p.email}"${R}>
    ${p.web3formsKey ? `<input type="hidden" name="access_key" value="${p.web3formsKey}">` : ''}
    <label>Name<input name="name" autocomplete="name" required maxlength="100"></label>
    <label>Email<input name="email" type="email" autocomplete="email" required maxlength="150"></label>
    <label>Message<textarea name="message" rows="5" required minlength="10" maxlength="3000"></textarea></label>
    <input class="trap" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
    <input type="hidden" name="subject" value="Message from your portfolio">
    <button class="btn" type="submit">Send message</button>
    <p id="form-status" role="status"></p>
  </form>
</div>`)}
</main>

<footer class="wrap foot"><p>© <span id="year">2026</span> ${p.name}. Last updated ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}.</p><a href="#home">Back to top</a></footer>
<script src="assets/main.js" defer></script>
</body>
</html>
`;

writeFileSync(root + 'index.html', html);
for (const f of ['styles.css', 'main.js']) writeFileSync(root + 'assets/' + f, readFileSync(root + 'src/' + f));
writeFileSync(root + 'robots.txt', `User-agent: *\nAllow: /\nSitemap: ${p.url}sitemap.xml\n`);
writeFileSync(root + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${p.url}</loc></url></urlset>\n`);
mkdirSync(root + 'assets/icons', { recursive: true });
writeFileSync(root + '.nojekyll', '');
writeFileSync(root + 'assets/icons/sc.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#2a47c9"/><text x="16" y="22.5" text-anchor="middle" font-family="Georgia,\'Times New Roman\',serif" font-size="17" font-weight="700" fill="#fff">SC</text></svg>');
console.log('Built index.html');
