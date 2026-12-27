/* Components first, then pages, then behaviour. Content is in content.js. */
{
const S = SITE, $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- placeholders ---------- */
const show = S.settings.showPlaceholders;
const isTodo = s => /^TODO:/.test(s || '');
const ok = s => !!s && (show || !isTodo(s));                       // may this text be shown?
const T = s => isTodo(s) ? (show ? `<span class="todo">${esc(s.slice(5))}</span>` : '') : esc(s);
const plain = s => (s || '').replace(/^TODO:/, '');
const live = (list, key) => list.filter(x => ok(key ? x[key] : x)); // drops unfinished entries when placeholders are off
const P = list => [].concat(list).filter(ok).map(t => `<p>${T(t)}</p>`).join('');

/* ---------- components ---------- */
const projects = live(S.projects, 'title');
const featuredOrder = ['mapping-air-pollution','life-expectancy','personality-facets','social-assistance'];
const featuredProjects = featuredOrder.map(slug => projects.find(p => p.slug === slug)).filter(Boolean);
const isFeatured = p => featuredOrder.includes(p.slug);
const resources = p => p.links.filter(l => l.url && ok(l.url) && ok(l.label));
const projectGroups = cat => {
  const matches = p => cat === 'all' || p.categories.includes(cat);
  const groups = [["Featured projects","In-depth analytical case studies with supporting code, reports or an interactive dashboard.",featuredProjects.filter(matches),'featured-gallery'],["Other selected work","Research, creative work and professional experiences, with supporting materials where available.",projects.filter(p => !isFeatured(p) && matches(p)),'other-gallery']];
  return groups.filter(g => g[2].length).map(([title,desc,items,cls]) => `<section class="work-group"><header><h2>${title}</h2><p>${desc}</p></header><div class="gallery ${cls} ${view}">${items.map(p => Project(p)).join('')}</div></section>`).join('') || '<p>Nothing filed here yet. Choose another subject.</p>';
};
const catName = id => S.categories.find(c => c.id === id)?.name || id;

const Picture = ({ image, alt, seed, sides, cols, rows }) => image
  ? `<img src="${esc(image)}" alt="${esc(alt)}" loading="lazy">` : paper(seed, sides, cols, rows);

const Snap = (p, i, cls = '') => (p.image || show) ? `<figure class="snap ${cls} ${p.shape || ''}">
    <button data-do="light" data-src="${esc(p.image)}" data-seed="snap${i}" data-note="${esc(plain(p.note))}" aria-label="Enlarge: ${esc(plain(p.note) || p.alt)}">${Picture({ ...p, seed: 'snap' + i, cols: 5, rows: 5 })}</button>
    ${ok(p.note) ? `<figcaption>${T(p.note)}</figcaption>` : ''}</figure>` : '';

const ProjectVisual = p => p.image
  ? Picture({ image:p.image, alt:p.imageAlt, seed:p.slug, sides:p.sides })
  : `<span class="type-cover ${esc(p.coverTheme || 'default')}"><span class="type-pattern" aria-hidden="true">${paper(p.slug,p.sides,10,2)}</span><span>${mark(p.sides,false)}<strong>${esc(p.coverLabel || p.categories.map(catName).join(' · '))}</strong></span></span>`;
const Project = (p, cls = '') => `<a class="project ${cls}" href="#case-${p.slug}">
    <span class="cover ${p.imageMode === 'contain' ? 'contain' : ''}">${ProjectVisual(p)}</span>
    <span class="cap"><strong>${T(p.title)}</strong>${ok(p.summary) ? `<span class="sum">${T(p.summary)}</span>` : ''}
    <span class="meta">${mark(p.sides)}<span>${esc(p.categories.map(catName).join(', '))}${p.year ? `, ${esc(p.year)}` : ''}</span></span></span></a>`;

const Skills = () => `<dl class="skills">${S.skills.map(g => ({ ...g, items: g.items.filter(ok) })).filter(g => g.items.length)
  .map(g => `<div><dt>${esc(g.group)}</dt><dd>${g.items.map(i => isTodo(i) ? T(i) : `<span>${esc(i)}</span>`).join('')}</dd></div>`).join('')}</dl>`;

const CVs = () => S.cvs.filter(c => c.file || show).map(c => c.file
  ? `<a class="cv" href="${esc(c.file)}" download="${c.title==='Academic CV'?'Vika-Joe-Academic-CV.pdf':'Vika-Joe-Professional-CV.pdf'}"><strong>${esc(c.title)}</strong><span>${esc(c.use)}</span><b>Download PDF</b></a>`
  : `<div class="cv empty"><strong>${esc(c.title)}</strong><span>${esc(c.use)}</span><b class="todo">PDF to be added</b></div>`).join('');

const Links = () => {
  const mail = S.contact.email;
  const items = [mail ? `<li><a href="mailto:${esc(mail)}">${esc(mail)}</a> <button class="text" data-do="copy" data-copy="${esc(mail)}">Copy email</button></li>` : show ? '<li><span class="todo">Email address</span></li>' : '',
    ...S.contact.links.map(l => l.url ? `<li><a href="${esc(l.url)}">${esc(l.label)}</a></li>` : show ? `<li><span class="todo">${esc(l.label)} link</span></li>` : '')];
  return `<ul class="links">${items.join('')}</ul>`;
};

/* ---------- pages ---------- */
const deskItem = (d, i) => {
  if ((d.kind === 'photo' && !d.image && !show) || (d.text && !ok(d.text))) return '';
  const name = plain(d.note || d.title || d.text) || 'Patterned paper';
  const inside = d.kind === 'photo' ? `<span class="pic">${Picture({ image: d.image, alt: '', seed: 'desk' + i, cols: 5, rows: 5 })}</span><em>${T(d.note)}</em>`
    : d.kind === 'pattern' ? paper('desk-paper', ['curious', 'human'], 5, 4)
    : d.kind === 'card' ? `<strong>${T(d.title)}</strong><span>${T(d.text)}</span>` : `<em>${T(d.text)}</em>`;
  return `<div class="scrap ${d.kind}" tabindex="0" role="group" aria-label="${esc(name)}. Use arrow keys to move." style="--x:${d.x};--y:${d.y};--r:${d.r}deg">${inside}</div>`;
};

const journeyLinks = {
 'Web Content Assistant':['university-web-research','See the audit'],
 'Digital Marketing Analyst':['digital-marketing','How I tracked applications'],
 'Head of Marketing':['idnsa-marketing','See the campaign work'],
 'Work Plan Coordinator — Creative Economy':['seagems','Visit the workshop'],
 'ASEAN+–EU Summer School — Digital Literacy':['mindful-ai','Explore the proposal']
};
const journeyLink = j => {
 const entry = journeyLinks[j.title];
 return entry ? '<a class="more" href="#case-'+entry[0]+'">'+entry[1]+'</a>' : '';
};
const pages = {
  home: () => ({ title: '', html: `
    <section class="hero">
      <div class="bloom">${flower()}${S.sides.map(s => `<button class="chip ${s.id}" data-do="side" data-side="${s.id}">${esc(s.name)}</button>`).join('')}</div>
      <div class="hero-name"><p class="eyebrow">Statistics & Psychology · University of Toronto</p><h1 tabindex="-1"><span>${esc(S.person.first)}</span> <small>${esc(S.person.rest)}</small></h1></div>
      <div class="me personal-hero">${S.person.portrait ? `<img class="cutout" src="${esc(S.person.portrait)}" alt="${esc(S.person.portraitAlt)}">` : cutout()}</div>
      <div class="hi"><p class="line">${esc(S.person.line)}</p><p>${esc(S.person.intro)}</p>
        <div class="row"><a class="btn" href="#work">Explore my work</a><a class="btn ghost" href="#about">Get to know me</a></div></div>
    </section>

    ${projects.length ? `<section class="band picks"><header><h2>Selected work</h2><p>What can a single monitoring station tell us about a commute? How much can five scores tell us about a person? These are the kinds of questions I explore with R, Python and Tableau.</p></header>
      <div class="spread">${featuredProjects.map((p, i) => Project(p, 'p' + i)).join('')}</div>
      <a class="btn dark" href="#work">Browse all work</a></section>` : ''}

    <section class="band sides" aria-label="Four sides of me">
      <header class="side-heading"><h2>More than one thing.</h2></header>
      <div class="spin" aria-hidden="true">${flower('big')}</div>
      <div class="panels">${S.sides.map(s => `<article class="side ${s.id}" id="side-${s.id}">
        <div>${mark([s.id], false)}<h2>${esc(s.title)}</h2><p class="fields">${esc(s.fields)}</p><p class="say">${T(s.text)}</p><a class="more" href="#${s.link.to}">${esc(s.link.label)}</a></div></article>`).join('')}</div>
      <a class="more sides-about" href="#about">Get to know me</a>
    </section>

    <section class="band desk"><header><h2>Things on my desk</h2><p class="can-drag">Pick something up and move it around.</p><button class="btn ghost can-drag" data-do="shuffle">Shuffle the desk</button></header>
      <div class="top" id="desk">${S.desk.map(deskItem).join('')}</div>
      <a class="more" href="#beyond">See my photos, postcards and favourite music</a></section>

    ${S.log.length ? `<section class="band log"><h2>Lately in the archive</h2><ol>${live(S.log, 'text').map(l => `<li><time>${esc(l.date)}</time><span>${T(l.text)}</span></li>`).join('')}</ol></section>` : ''}` }),

  about: () => ({ title: 'About me', html: `
    <section class="band about-top"><h1 tabindex="-1">${esc(S.about.title)}</h1>
      <div class="about-pic">${flower()}<div class="me personal-about"><img src="images/personal-swiss.jpg" alt="Vika looking towards the mountains in a Swiss village"></div></div></section>
    <section class="band story"><div class="prose">${P(S.about.story)}</div><aside>${S.about.photos.map((p, i) => Snap(p, 'a' + i, 'tilt')).join('')}</aside></section>
    <section class="band questions"><h2>Questions I’d like to study</h2>
    <p>Three directions I’m considering for graduate study, each with a question that grew out of a project.</p>
    <div>
    <article><h3>Biostatistics</h3><p>How do short spikes in air pollution during a commute relate to asthma symptoms later that day? I measured exposure in Toronto. Next, I’d like to pair sensor readings with daily symptom diaries.</p><a class="more" href="#case-mapping-air-pollution">My Toronto air study</a></article>
    <article><h3>Behavioural data science</h3><p>In my Big Five analysis, 13 of 30 personality facets overlapped across traits. Could those overlaps help predict how people respond to everyday stress better than five broad scores alone?</p><a class="more" href="#case-personality-facets">Inside the Big Five</a></article>
    <article><h3>AI for sustainable societies</h3><p>My team proposed a toolkit about the environmental cost of AI. I’d like to test whether showing students how much energy a task uses changes when they choose a smaller model.</p><a class="more" href="#case-mindful-ai">Our Mindful AI toolkit</a></article>
    </div></section>
    ${live(S.about.values, 'name').length ? `<section class="band values"><h2>What I hold on to</h2><ul>${live(S.about.values, 'name').map((v, i) => `<li>${mark([S.sides[i % 4].id], false)}<h3>${T(v.name)}</h3>${P(v.text)}</li>`).join('')}</ul></section>` : ''}
    <section class="band personal-spread"><header><p class="hand">A little more about me</p><h2>Beyond the numbers.</h2><p>I’ll sign up for ice canoeing in Québec City and stop on an ordinary walk to photograph the light through the trees. My digicam goes everywhere with me.</p><a class="more" href="#beyond">Open my scrapbook</a></header><div class="personal-grid">${S.about.personalPhotos.map((p,i)=>Snap(p,'personal'+i)).join('')}</div><figure class="personal-landscape"><img src="images/personal-forest.jpg" alt="Vika sitting beneath a canopy of trees in the late afternoon" loading="lazy"><figcaption class="hand">Taking the scenic route.</figcaption></figure></section>
    <section class="band mixes"><div><h2>Where the four sides meet</h2><p>${esc(S.about.motif)}</p></div>
      <div>${S.about.interests.some(ok) ? '<h3>Also interested in</h3>' : ''}<ul class="tags">${S.about.interests.filter(ok).map(i => `<li>${T(i)}</li>`).join('')}</ul><a class="more" href="#journey">Follow my journey</a></div></section>` }),

  work: (cat = 'all') => ({ title: 'My work', html: `
    <section class="band work-top"><h1 tabindex="-1">My work</h1><p>Academic, professional, research and creative projects. Pick a subject, or switch to the list for a quick scan.</p></section>
    <section class="band work"><div class="tools"><nav aria-label="Filter projects">${[{ id: 'all', name: 'Everything' }, ...S.categories].map(c => {
        const n = c.id === 'all' ? projects.length : projects.filter(p => p.categories.includes(c.id)).length;
        return n ? `<a href="#${c.id === 'all' ? 'work' : 'work-' + c.id}" ${c.id === cat ? 'aria-current="true"' : ''}>${esc(c.name)} <small>${n}</small></a>` : ''; }).join('')}</nav>
      <button class="text" data-do="view">${view === 'list' ? 'Show as pictures' : 'Show as a list'}</button></div>
      ${projectGroups(cat)}</section>` }),

  case: slug => {
    const i = projects.findIndex(p => p.slug === slug), p = projects[i];
    if (!p) return pages.missing();
    const ordered = [...featuredProjects,...projects.filter(x=>!isFeatured(x))]; const next=ordered[(ordered.indexOf(p)+1)%ordered.length];
    const facts = [['Subject', p.categories.map(catName).join(', ')], ['Year', p.year || (show && 'TODO:Year')], ['My role', p.role || (show && 'TODO:Role')], ['Tools', p.tools.join(', ') || (show && 'TODO:Tools used')]].filter(f => f[1]);
    return { title: plain(p.title), html: `
    <article class="case"><header class="band"><a class="more" href="#work">All work</a><h1 tabindex="-1">${T(p.title)}</h1>${ok(p.summary) ? `<p class="lead">${T(p.summary)}</p>` : ''}</header>
      <div class="case-cover ${p.image ? 'actual-cover' : 'text-cover'}">${p.image ? `<button class="zoom-visual" data-do="light" data-src="${esc(p.image)}" data-note="${esc(p.imageAlt)}" aria-label="Enlarge project visual">${ProjectVisual(p)}</button>` : ProjectVisual(p)}</div>
      <div class="band case-body"><aside>${mark(p.sides)}<dl>${facts.map(f => `<div><dt>${f[0]}</dt><dd>${T(f[1])}</dd></div>`).join('')}</dl>
        ${resources(p).length ? `<section class="case-resources"><h2>Project resources</h2><ul class="links">${resources(p).map(l => `<li><a href="${esc(l.url)}">${esc(l.label)}</a></li>`).join('')}</ul></section>` : ''}</aside>
        <div class="prose">${p.story.filter(b => [].concat(b.text).some(ok)).map((b, n) => `<section><h2>${esc(b.heading)}</h2>${P(b.text)}${b.image || (show && 'image' in b) ? `<figure>${b.image ? `<button class="zoom-visual" data-do="light" data-src="${esc(b.image)}" data-note="${esc(plain(b.caption))}" aria-label="Enlarge figure">${Picture({ image: b.image, alt: plain(b.caption), seed: p.slug + n, sides: p.sides, cols: 8, rows: 4 })}</button>` : Picture({image:b.image, alt:plain(b.caption),seed:p.slug+n,sides:p.sides,cols:8,rows:4})}${ok(b.caption) ? `<figcaption>${T(b.caption)}</figcaption>` : ''}</figure>` : ''}</section>`).join('')}</div></div>
      ${next !== p ? `<a class="next band" href="#case-${next.slug}"><span>Next project</span><strong>${T(next.title)}</strong></a>` : ''}</article>` };
  },

  summit: () => ({title:'Korea Youth Summit 2025',html:`
    <article class="band summit"><a class="more" href="#journey">Back to my journey</a>
    <h1 tabindex="-1">Korea Youth Summit</h1>
    <p class="stamp">July 2025 · Organising committee</p>
    <div><figure><img src="images/korea-summit.png" alt="Group photo at the Korea Youth Summit"><figcaption>Korea Youth Summit, 2025</figcaption></figure>
    <div><h2>On the microphone</h2>
    <p>Before I picked up the microphone, I was at the airport welcoming international participants. I’d been selected for a fully funded place on the six-person organising committee for a four-day summit in South Korea.</p><p>As master of ceremonies, I introduced speakers and guided the room from one session to the next. Outside the venue, I joined participants on university and cultural visits.</p>
    <h2>Behind the camera</h2>
    <p>I also helped photograph the summit and cover it live. Usually, I carry a camera so I can remember a trip. At the summit, the photos were also a way to share the sessions with people following along from elsewhere.</p>
    <a class="more" href="#beyond">More from my camera</a></div></div></article>`}),
  journey: () => { const list = live(S.journey, 'title'); return { title: 'My journey', html: `
    <section class="band journey-top"><h1 tabindex="-1">My journey</h1><p>From Gresik to Toronto, with a few stops along the way. Open a leaf to see what I worked on and who I worked with.</p><a class="more" href="#summit">Behind the scenes at Korea Youth Summit</a></section>
    <section class="band journey"><div class="tools"><div class="types" role="group" aria-label="Show on the timeline"><button aria-pressed="true" data-do="type" data-type="all">Everything</button>${S.journeyTypes.filter(t => list.some(j => j.type === t.id)).map(t => `<button aria-pressed="false" data-do="type" data-type="${t.id}">${esc(t.name)}</button>`).join('')}</div></div>
      <ol class="stem">${list.map((j, i) => `<li data-type="${j.type}" class="${j.sides[0]}"><span class="when">${esc(j.when)}</span><details ${i ? '' : 'open'}><summary><span class="kind">${esc(S.journeyTypes.find(t => t.id === j.type)?.name)}</span><strong>${T(j.title)}</strong><span>${esc(j.place)}</span></summary><div>${P(j.text)}${journeyLink(j)}${j.place==="Korea Youth Summit 2025"?'<a class="more" href="#summit">Read the summit story</a>':""}${mark(j.sides)}</div></details></li>`).join('')}</ol></section><section class="band community"><h2>Community snapshots</h2><div class="prints">${Journal.print([11],"Aksara Jawa at UTSC")}${S.beyond.photos.map((p,i)=>Snap(p,i)).join('')}</div></section>` }; },

  beyond: () => ({ title:'Beyond work', html: Journal.page() }),

  contact: () => ({ title: 'CV and contact', html: `
    <section class="band contact-top"><h1 tabindex="-1">Let’s talk</h1><div><p>If you’d like to talk about a project, research idea or opportunity to work together, I’d love to hear from you.</p>${Links()}</div></section>
    ${CVs() ? `<section class="band cvs"><h2>My CVs</h2><div>${CVs()}</div></section>` : ''}
    <section class="band glance"><h2>At a glance</h2><div class="cols"><div><h3>Experience and education</h3><ul class="plainlist">${live(S.journey, 'title').map(j => `<li><strong>${T(j.title)}</strong><span>${esc(j.place)}, ${esc(j.when.toLowerCase())}</span></li>`).join('')}</ul></div><div><h3>Skills</h3>${Skills()}</div></div></section>` }),

  missing: () => ({ title: 'Page not found', html: `<section class="band work-top"><h1 tabindex="-1">That page isn’t in the archive</h1><p>It may have been moved or renamed.</p><a class="btn dark" href="#work">Browse all work</a></section>` })
};

/* ---------- frame ---------- */
const nav = [['about', 'About me'], ['work', 'My work'], ['journey', 'My journey'], ['beyond', 'Beyond work'], ['contact', 'CV & contact']];
const menu = () => nav.map(([id, n]) => `<a href="#${id}" data-nav="${id}">${esc(n)}</a>`).join('');
$('#top').innerHTML = `<a class="logo" href="#home" aria-label="${esc(S.person.first)}, home">${mark(S.sides.map(s => s.id), false)}<span>${esc(S.person.first)}</span></a>
  <button class="burger" data-do="menu" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Main">${menu()}</nav><button class="btn quick" data-do="brief">One-minute version</button>`;
$('#foot').innerHTML = `<div class="band"><p class="bye">Thanks for stopping by.</p><nav aria-label="Footer"><a href="#home">Home</a>${menu()}</nav>${Links()}
  ${show ? '<p class="draftnote">Draft. Dashed text and patterned paper mark places waiting for my own words and pictures.</p>' : ''}</div><div class="strip" aria-hidden="true">${paper('foot', [], 40, 2)}</div>`;
$('#brief').innerHTML = `<div class="sheet"><button class="text close" data-do="close">Close</button><h2 id="brief-t">${esc(S.person.first)} ${esc(S.person.rest)}, in one minute</h2><p class="lead">${esc(S.person.brief)}</p>
  <section class="brief-links"><a href="#research">Research interests</a><a href="#journey">My journey</a><a href="#beyond">My scrapbook</a></section>
  <section><h3>CVs</h3><div class="cvrow">${CVs()}</div></section>
  <section><h3>Selected findings</h3><ul class="plainlist">${featuredProjects.map(p => `<li><a href="#case-${p.slug}">${T(p.title)}</a><span>${esc(p.summary)}</span></li>`).join('')}</ul></section>
  <section><h3>Technical skills</h3>${Skills()}</section>
  <section><h3>Contact</h3>${Links()}</section></div>`;

/* ---------- routes ---------- */
let view = 'pictures', first = true, last = '', clicked = null;
const parse = () => { const h = location.hash.slice(1) || "home"; if (h === "research") return ["about","research"];
  return h.startsWith('case-') ? ['case', h.slice(5)] : h.startsWith('work-') ? ['work', h.slice(5)] : [Object.hasOwn(pages, h) && h !== 'case' ? h : 'missing']; };
const go = () => {
  const [page, arg] = parse(), filterOnly = page === 'work' && last === 'work';
  const paint = () => {
    const r = pages[page](arg);
    $('#main').innerHTML = r.html; document.body.dataset.page = page;
    document.title = r.title ? `${r.title}, ${S.person.first} ${S.person.rest}` : `${S.person.first} ${S.person.rest} | Statistics & Psychology`;
    $$('[data-nav]').forEach(a => a.dataset.nav === (page === 'case' ? 'work' : page === 'summit' ? 'journey' : page) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    $('#brief').close(); $('#light').close(); shut();
    if (filterOnly) $('.work nav [aria-current]')?.focus({ preventScroll: true });
    else if (!first) { scrollTo({ top: 0, behavior: 'instant' }); $('h1')?.focus({ preventScroll: true }); }
    const cover = $('.case-cover'); if (cover && clicked) cover.style.viewTransitionName = 'cover';
    if (page === "about" && arg === "research") {const q=$(".questions");q.tabIndex=-1;q.focus({preventScroll:true});q.scrollIntoView({behavior:"instant"});} first = false; last = page; scroll();
  };
  if (first || calm.matches || !document.startViewTransition || document.hidden) return paint();
  if (page === 'case' && clicked?.isConnected) clicked.style.viewTransitionName = 'cover'; else clicked = null;
  const t = document.startViewTransition(paint);
  t.finished.catch(() => {}).finally(() => { const c = $('.case-cover'); if (c) c.style.viewTransitionName = ''; clicked = null; });
  t.ready.catch(() => {});
};
addEventListener('hashchange', go);

/* ---------- actions ---------- */
const shut = () => { $('#top').classList.remove('open'); $('.burger').setAttribute('aria-expanded', 'false'); };
const actions = {
  skip: () => { $('#main').focus(); $('#main').scrollIntoView(); },
  menu: b => b.setAttribute('aria-expanded', $('#top').classList.toggle('open')),
  brief: () => { shut(); $('#brief').showModal(); $('#brief').scrollTop = 0; },
  close: b => b.closest('dialog').close(),
  side: b => { const el=$('#side-' + b.dataset.side); el?.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block:'center' }); $$('.spin .petal').forEach(p=>p.classList.toggle('on',p.dataset.side===b.dataset.side)); },
  view: b => { view = view === 'list' ? 'pictures' : 'list'; $$('.gallery').forEach(g => g.classList.toggle('list', view === 'list')); b.textContent = view === 'list' ? 'Show as pictures' : 'Show as a list'; },
  type: b => { $$('.types button').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.stem li').forEach(l => l.hidden = b.dataset.type !== 'all' && l.dataset.type !== b.dataset.type); },
  light: b => { $('#light').innerHTML = `<button class="text close" data-do="close">Close</button>${b.dataset.src ? `<img src="${esc(b.dataset.src)}" alt="${esc(b.dataset.note)}">` : paper(b.dataset.seed, [], 7, 5)}<p class="hand">${esc(b.dataset.note)}</p>`; $('#light').showModal(); },
  shuffle: () => $$('.scrap').forEach(s => { s.style.setProperty('--x', 2 + Math.random() * 74); s.style.setProperty('--y', 4 + Math.random() * 58); s.style.setProperty('--r', (Math.random() * 18 - 9) + 'deg'); }),
  copy: async b => { try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; } catch { b.textContent = 'Select the address to copy it'; } setTimeout(() => b.textContent = 'Copy email', 2500); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-do]'); if (b) return actions[b.dataset.do](b);
  if (e.target.matches('dialog')) return e.target.close();
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  clicked = a.matches('.project') ? $('.cover', a) : null;
  if (a.hash === location.hash || (a.hash === '#home' && !location.hash)) { $('#brief').close(); shut(); scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' }); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });

/* hovering a label lifts its petal */
for (const ev of ['pointerover', 'focusin']) document.addEventListener(ev, e => {
  const c = e.target.closest?.('.bloom .chip'); $$('.bloom .petal').forEach(p => p.classList.toggle('up', p.dataset.side === c?.dataset.side)); });

/* desk: drag, or arrow keys */
let z = 10, drag = null;
const place = (s, x, y) => { s.style.setProperty('--x', Math.max(-3, Math.min(88, x))); s.style.setProperty('--y', Math.max(-4, Math.min(82, y))); };
const at = s => ['--x', '--y'].map(v => parseFloat(s.style.getPropertyValue(v)));
document.addEventListener('pointerdown', e => { const s = e.target.closest('.scrap'); if (!s || e.button || innerWidth <= 760) return;
  const box = $('#desk').getBoundingClientRect(), [x, y] = at(s); s.style.zIndex = ++z; s.classList.add('held'); s.setPointerCapture(e.pointerId);
  drag = { s, x, y, px: e.clientX, py: e.clientY, w: box.width / 100, h: box.height / 100 }; });
document.addEventListener('pointermove', e => { if (drag) place(drag.s, drag.x + (e.clientX - drag.px) / drag.w, drag.y + (e.clientY - drag.py) / drag.h); });
for (const ev of ['pointerup', 'pointercancel']) document.addEventListener(ev, () => { drag?.s.classList.remove('held'); drag = null; });
document.addEventListener('keydown', e => { const s = e.target.closest?.('.scrap'), d = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[e.key];
  if (!s || !d || innerWidth <= 760) return; e.preventDefault(); s.style.zIndex = ++z; const [x, y] = at(s); place(s, x + d[0], y + d[1]); });

/* Scroll and side interaction: a subtle parallax on the hero motif. */
const scroll = () => {
  const hero = $('.hero .bloom');
  if (hero && !calm.matches && innerWidth > 980) hero.style.translate = `0 ${Math.min(scrollY, 180) * .025}px`;
};
for(const ev of ['pointerover','focusin']) document.addEventListener(ev,e=>{
  const side=e.target.closest?.('.side'); if(!side)return;
  $$('.spin .petal').forEach(p=>p.classList.toggle('on',side.id==='side-'+p.dataset.side));
  const flower=$('.spin .flower'); if(flower && !calm.matches){
    const n=S.sides.findIndex(v=>side.id==='side-'+v.id); flower.style.rotate=`${135-90*n}deg`;
  }
});
let tick = 0;
addEventListener('scroll', () => { tick ||= requestAnimationFrame(() => { tick = 0; scroll(); }); }, { passive: true });
addEventListener('resize', scroll);
go();
}
