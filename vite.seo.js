// Build-time SEO for the React pages.
// AI crawlers (GPTBot, ClaudeBot, PerplexityBot) and some search bots do not run JavaScript, so an
// empty <div id="root"> tells them nothing. This plugin writes a plain-HTML summary of the same facts
// into #root (React replaces it on load), adds FAQ / Service schema, and emits /llms.txt.
// Everything comes from src/data.js, so the snapshot cannot drift from the visible site.
import { CONTACT, projects, projectPages, services, servicePages, cities, clients, faq, slugOf, workUrl, plain, projectSentence, pageIntro, guides, guidesIntro, societiesIntro, societySteps, societyChecklist, societyFaq, societyProjectNos, southMumbaiIntro, southMumbaiAreas, southMumbaiFaq, southMumbaiNote, projectByNo, CONTENT_UPDATED, captionOf } from './src/data.js';

const SITE = 'https://alkaenterprises.co.in';
const BUSINESS_ID = `${SITE}/#business`;
const GBP_MAP = 'https://www.google.com/maps/search/?api=1&query=Alka+Enterprises&query_place_id=ChIJxRddYAXP5zsRLGdTWSXOeyI';

// The full business record goes on every page: AI crawlers read one page at a time and do not
// follow an @id to another URL. Facts here must match src/data.js and the brochure.
const BUSINESS = {
  ...{
  "@type": "GeneralContractor",
  "@id": "https://alkaenterprises.co.in/#business",
  "name": "Alka Enterprises",
  "description": "Building repair, civil and structural contractor at Grant Road, Mumbai, working since 1992: building repair and restoration, waterproofing, structural and RCC works and turnkey fit-outs.",
  "telephone": [
    "+919892414604",
    "+919967737443"
  ],
  "email": "hello@alkaenterprises.co.in",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Room No. 401, 4th Floor, Dinath Building, 256, P B Marg, Grant Road (E)",
    "addressLocality": "Mumbai",
    "postalCode": "400004",
    "addressRegion": "Maharashtra",
    "addressCountry": "IN"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Mumbai"
    },
    {
      "@type": "City",
      "name": "Thane"
    },
    {
      "@type": "City",
      "name": "Navi Mumbai"
    },
    {
      "@type": "City",
      "name": "Pune"
    },
    {
      "@type": "City",
      "name": "Bengaluru"
    },
    {
      "@type": "City",
      "name": "Chennai"
    },
    {
      "@type": "State",
      "name": "Rajasthan"
    }
  ],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "00:00",
      "closes": "23:59"
    }
  ],
  "disambiguatingDescription": "Civil and structural construction contractor at Grant Road (E), Mumbai, founded 1992. Not a trader, retailer or manufacturer, and not related to other businesses named Alka Enterprises.",
  "knowsAbout": [
    "Building repair",
    "Structural repair",
    "RCC construction",
    "Waterproofing",
    "Building restoration",
    "Housing society repairs",
    "Turnkey interior fit-outs",
    "Plastering",
    "Painting"
  ],
  "foundingDate": "1992-03",
  "founder": { "@type": "Person", "name": "Arif Khatri" },
  "taxID": "27AMAPK4449B1ZD",
  "slogan": "Engineers & Contractors",
  "url": "https://alkaenterprises.co.in/",
  "logo": "https://alkaenterprises.co.in/favicon.png",
  "image": "https://alkaenterprises.co.in/og-image-v2.jpg",
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "telephone": ["+919892414604", "+919967737443"],
    "email": "hello@alkaenterprises.co.in",
    "areaServed": "IN"
  }
},
  // Verified Google Business Profile (place ID from the owner's GBP account, 2026-12-16).
  hasMap: GBP_MAP,
  sameAs: [GBP_MAP],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: servicePages.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', '@id': `${SITE}/services/${s.slug}/#service`, name: s.h1, url: `${SITE}/services/${s.slug}/` },
    })),
  },
};
const WEBSITE = { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Alka Enterprises', publisher: { '@id': BUSINESS_ID } };
const dated = (n) => (/(Web|About|Collection)Page/.test(n['@type']) ? { ...n, dateModified: CONTENT_UPDATED } : n);
const graph = (nodes) => ({ '@context': 'https://schema.org', '@graph': nodes.map(dated) });

// Static copy of the hero navbar (same classes as src/components/Hero.jsx), painted as soon as the CSS
// arrives so phones see the page before the ~180 KB of JS has run. React replaces #root on mount and
// renders the identical navbar, so nothing jumps. Keep in step with Hero.jsx; the logo comes from src/logo.js.
const logoImg = '<img src="/logo.webp" alt="Alka Enterprises" width="800" height="168" class="h-8 w-auto sm:h-10">';
// Same idea for every other page: header, back link, title and first paragraphs, with the classes from
// src/components/PageFrame.jsx and the pages. Plain divs (no h1) so the raw HTML keeps one h1, the one in the snapshot.
const pageShell = ({ back, h1, paras }) => `<div class="page-shell min-h-screen bg-[#0B0D0E] text-[#F1EEE7]" aria-hidden="true" data-nosnippet>
<div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-6"><div class="flex items-center">${logoImg}</div><div class="flex items-center gap-5 text-sm"><span class="hidden text-[#B8BCC4] sm:inline">Projects</span><span class="hidden text-[#B8BCC4] sm:inline">About</span><span class="rounded-lg bg-[#CC4410] px-4 py-2 font-medium text-white">Get a quote</span></div></div>
<div class="mx-auto max-w-6xl px-6 pb-24"><span class="inline-flex items-center gap-2 text-sm text-[#9A9FA8]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg> ${esc(back)}</span>
<div class="mt-6 max-w-4xl text-4xl font-light leading-tight md:text-6xl" style="letter-spacing:-0.04em">${esc(h1)}</div>
${paras.filter(Boolean).map((t, i) => `<div class="${i ? 'mt-4 max-w-2xl leading-relaxed text-[#9A9FA8]' : 'mt-5 max-w-2xl text-lg leading-relaxed text-[#B8BCC4]'}">${esc(t)}</div>`).join('')}</div></div>`;
const heroShell = () => `<div data-nosnippet class="hero-shell relative h-[100svh] min-h-[640px] w-full overflow-hidden" aria-hidden="true">
<div class="relative z-20 flex h-full flex-col px-6 pt-6 md:px-12 lg:px-16"><div class="relative">
<div class="liquid-glass flex items-center justify-between rounded-xl px-4 py-2">
<div class="flex items-center">${logoImg}</div>
<div class="hidden gap-8 md:flex">${['Projects', 'Services', 'About', 'Contact'].map((l) => `<span class="text-sm text-white/90">${l}</span>`).join('')}</div>
<div class="flex items-center gap-2"><span class="hidden rounded-lg bg-white px-6 py-2 text-sm font-medium text-black sm:block">Get a Quote</span><span class="rounded-lg p-2 text-white md:hidden"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg></span></div>
</div></div></div></div>`;

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

const projectImg = (p) =>
  p.img ? `<img src="${p.img}" alt="${esc(`${p.name}, ${p.location}`)}" loading="lazy" width="800" height="600">` : '';

const projectLine = (p) =>
  `${p.name}, ${p.location}: ${p.work} (${p.scale}${p.client ? `, for ${p.client}` : ''}${p.year ? `, ${p.year}` : ''}; ${p.status.toLowerCase()})`;

// A project list item that links to the project's page when it has one.
const projectItem = (p) =>
  `<li>${workUrl(p) ? `<a href="${workUrl(p)}">${esc(p.name)}</a>` : esc(p.name)}${esc(projectLine(p).slice(p.name.length))}${projectImg(p)}</li>`;

const contactHtml = () => `
<h2>Contact</h2>
<p>Alka Enterprises, ${esc(CONTACT.address)}.</p>
<p>Phone and WhatsApp: ${CONTACT.phones.map((p, i) => `<a href="tel:+${CONTACT.phonesRaw[i]}">${esc(p)}</a>`).join(', ')}. Email: <!--email_off--><a href="mailto:${CONTACT.email}">${CONTACT.email}</a><!--/email_off-->.</p>
<p>${esc(CONTACT.hours)}.</p>
<p>Alka Enterprises at Dinath Building, Grant Road (E) is not connected with other businesses of the same name.</p>
<p>More: <a href="/work/">projects</a>, <a href="/about/">about</a>, <a href="/guides/">guides</a>, <a href="/housing-societies/">housing societies</a>, <a href="/south-mumbai/">South Mumbai</a></p>`;

const serviceLinks = (skip) =>
  servicePages
    .filter((s) => s.slug !== skip)
    .map((s) => `<li><a href="/services/${s.slug}/">${esc(s.h1)}</a></li>`)
    .join('');

function homeHtml() {
  return `
<h1>Alka Enterprises: building repair and civil contractor in Mumbai since 1992</h1>
<p>Alka Enterprises is a building repair, civil and structural contractor at Grant Road, Mumbai, founded by Arif Khatri in 1992 (GSTIN 27AMAPK4449B1ZD). We do building repair and restoration, waterproofing, structural and RCC works, plastering and painting, interior and exterior finishing, and turnkey fit-outs in Mumbai, Thane, Navi Mumbai, Pune, Bengaluru and Chennai.</p>
<h2>Services</h2>
${services.map((s) => `<h3>${esc(s.title)}</h3><p>${esc(s.body)} Examples: ${esc(s.refs.join('; '))}.</p>`).join('')}
<ul>${serviceLinks()}</ul>
<h2>Projects</h2>
<ul>${projects.map(projectItem).join('')}</ul>
<p><a href="/work/">All projects with photos</a> · <a href="/about/">About Alka Enterprises</a></p>
<h2>Where we work</h2>
<ul>${cities.map((c) => `<li>${esc(c.name)}: ${esc(c.known)}</li>`).join('')}</ul>
<h2>Clients</h2>
<p>${esc(clients.join(', '))}.</p>
<h2>Common questions</h2>
${faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}
${contactHtml()}`;
}

const pageProjects = (page) => projects.filter((p) => page.match.test(p.work));

function serviceHtml(page) {
  const svc = services.find((s) => s.title === page.service);
  return `
<p><a href="/">Alka Enterprises</a> / Services</p>
<h1>${esc(page.h1)}</h1>
<p>${esc(page.intro)}</p>
${svc ? `<p>${esc(svc.body)}</p>` : ''}
${page.summary ? `<p>${esc(page.summary)}</p>` : ''}
${page.faq?.includes(3) ? '<p>On a society committee? See <a href="/housing-societies/">how we work with housing societies</a>. See also our <a href="/south-mumbai/">projects in South Mumbai</a>.</p>' : ''}
<h2>Projects</h2>
<ul>${pageProjects(page).map(projectItem).join('')}</ul>
${page.faq ? `<h2>Common questions</h2>${page.faq.map((i) => `<h3>${esc(faq[i].q)}</h3><p>${esc(faq[i].a)}</p>`).join('')}` : ''}
<h2>Other services</h2>
<ul>${serviceLinks(page.slug)}</ul>
${contactHtml()}`;
}

const faqSchema = (items = faq) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

const serviceSchema = (page) => {
  const url = `${SITE}/services/${page.slug}/`;
  const svc = services.find((s) => s.title === page.service);
  return graph([
    BUSINESS,
    WEBSITE,
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: page.h1,
      serviceType: page.service,
      description: [page.intro, svc?.body, page.summary].filter(Boolean).join(' '),
      url,
      provider: { '@id': BUSINESS_ID },
      areaServed: ['Mumbai', 'Thane', 'Navi Mumbai'].map((name) => ({ '@type': 'City', name })),
    },
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: page.h1, isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${url}#service` }, breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN' },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Alka Enterprises', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: page.h1, item: url },
      ],
    },
    ...(page.faq ? [{ ...faqSchema(page.faq.map((i) => faq[i])), '@context': undefined }] : []),
  ]);
};

const servicesFor = (p) => servicePages.filter((s) => s.match.test(p.work));
const picsOf = (p) => p.imgs || [p.img];

function projectHtml(p) {
  return `
<p><a href="/">Alka Enterprises</a> / <a href="/work/">Projects</a></p>
<h1>${esc(p.name)}</h1>
${p.headline ? `<p>${esc(p.headline)}</p>` : ''}
<p>${esc(projectSentence(p))}</p>
${p.note ? `<p>${esc(p.note)}</p>` : ''}
<ul>
<li>Status: ${p.status === 'In Progress' ? 'work in progress' : 'completed'}</li>
<li>Work: ${esc(p.work)}</li>
<li>Scale: ${esc(plain(p.scale))}</li>
${p.client ? `<li>Client: ${esc(p.client)}</li>` : ''}
${p.year ? `<li>Year: ${esc(p.year)}</li>` : ''}
<li>Location: ${esc(p.location)}</li>
</ul>
${picsOf(p).map((src, i) => `<img src="${src}" alt="${esc(`${p.name}, ${p.location}, ${captionOf(src) || `photo ${i + 1}`}`)}" loading="lazy" width="800" height="600">`).join('')}
${p.pairs ? `<h2>Before and after</h2>${p.pairs.map((x) => `<p>${esc(x.label)}</p>${['before', 'after'].map((k) => `<img src="${x[k]}" alt="${esc(`${p.name}, ${x.label.toLowerCase()} ${k}`)}" loading="lazy" width="800" height="600">`).join('')}${x.credit ? `<p>After photo: <a href="${x.credit.url}">${esc(x.credit.by)}</a>, <a href="${x.credit.licenseUrl}">${esc(x.credit.license)}</a>${esc(x.credit.changes)}</p>` : ''}`).join('')}` : ''}
${servicesFor(p).length ? `<p>Related: ${servicesFor(p).map((s) => `<a href="/services/${s.slug}/">${esc(s.h1)}</a>`).join(', ')}</p>` : ''}
<h2>More projects</h2>
<ul>${projectPages.filter((x) => x !== p).map((x) => `<li><a href="${workUrl(x)}">${esc(x.name)}, ${esc(x.location)}</a></li>`).join('')}</ul>
${contactHtml()}`;
}

function workHtml() {
  return `
<p><a href="/">Alka Enterprises</a> / Projects</p>
<h1>Our projects since 1992</h1>
<p>${esc(pageIntro.work)}</p>
<ul>${projects.map(projectItem).join('')}</ul>
<h2>Services</h2>
<ul>${serviceLinks()}</ul>
${contactHtml()}`;
}

function aboutHtml() {
  return `
<p><a href="/">Alka Enterprises</a> / About</p>
<h1>Civil contractors at Grant Road since 1992</h1>
<p>${esc(pageIntro.about)}</p>
<h2>What we do</h2>
${services.map((s) => `<h3>${esc(s.title)}</h3><p>${esc(s.body)}</p>`).join('')}
<ul>${serviceLinks()}</ul>
<h2>Where we have worked</h2>
<ul>${cities.map((c) => `<li>${esc(c.name)}: ${esc(c.known)}</li>`).join('')}</ul>
<h2>Clients</h2>
<p>${esc(clients.join(', '))}.</p>
<h2>Company details</h2>
<ul>
<li>Founded: March 1992, by ${esc(CONTACT.founder)}</li>
<li>GSTIN: ${esc(CONTACT.gstin)}</li>
</ul>
<p><a href="/work/">See all projects</a></p>
${contactHtml()}`;
}

function guidesHtml() {
  return `
<p><a href="/">Alka Enterprises</a> / Guides</p>
<h1>Guides for building owners</h1>
<p>${esc(guidesIntro)}</p>
${guides.map((g) => `<h2 id="${g.slug}">${esc(g.title)}</h2><ol>${g.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ol>`).join('')}
<p>Every building is different. For your building, call us for a site visit before deciding on any repair.</p>
${contactHtml()}`;
}

const crumbs = (url, items) => ({
  '@type': 'BreadcrumbList',
  '@id': `${url}#breadcrumb`,
  itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
});
const webPage = (url, name, extra = {}) => ({
  '@type': 'WebPage', '@id': `${url}#webpage`, url, name, isPartOf: { '@id': `${SITE}/#website` },
  breadcrumb: { '@id': `${url}#breadcrumb` }, inLanguage: 'en-IN', ...extra,
});

const projectSchema = (p) => {
  const url = `${SITE}${workUrl(p)}`;
  return graph([
    BUSINESS,
    WEBSITE,
    webPage(url, p.name, {
      description: p.headline || projectSentence(p),
      primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE}${p.img}` },
      image: picsOf(p).map((src) => `${SITE}${src}`),
      about: { '@id': BUSINESS_ID },
    }),
    crumbs(url, [['Alka Enterprises', `${SITE}/`], ['Projects', `${SITE}/work/`], [p.name, url]]),
  ]);
};

const workSchema = () => {
  const url = `${SITE}/work/`;
  return graph([
    BUSINESS,
    WEBSITE,
    webPage(url, 'Our projects since 1992', {
      '@type': 'CollectionPage',
      description: pageIntro.work,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: projectPages.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}${workUrl(p)}`, name: p.name })),
      },
    }),
    crumbs(url, [['Alka Enterprises', `${SITE}/`], ['Projects', url]]),
  ]);
};

const aboutSchema = () => {
  const url = `${SITE}/about/`;
  return graph([
    BUSINESS,
    WEBSITE,
    webPage(url, 'About Alka Enterprises', { '@type': 'AboutPage', description: pageIntro.about, about: { '@id': BUSINESS_ID }, mainEntity: { '@id': BUSINESS_ID } }),
    crumbs(url, [['Alka Enterprises', `${SITE}/`], ['About', url]]),
  ]);
};

function societiesHtml() {
  const ps = societyProjectNos.map((no) => projects.find((p) => p.no === no)).filter(Boolean);
  return `
<p><a href="/">Alka Enterprises</a> / Housing societies</p>
<h1>Building repair for housing societies in Mumbai</h1>
<p>${esc(societiesIntro)}</p>
<h2>How we work with a society</h2>
<ol>${societySteps.map(([t, d]) => `<li><strong>${esc(t)}</strong>: ${esc(d)}</li>`).join('')}</ol>
<h2>Societies and residences we have worked on</h2>
<ul>${ps.map((p) => `<li>${workUrl(p) ? `<a href="${workUrl(p)}">${esc(p.name)}</a>` : esc(p.name)}, ${esc(p.location)}: ${esc(p.work)} (${esc(p.status)})</li>`).join('')}</ul>
<h2>Before your society picks a contractor</h2>
<ol>${societyChecklist.map((c) => `<li>${esc(c)}</li>`).join('')}</ol>
<h2>Questions committees ask</h2>
${societyFaq.map((i) => `<h3>${esc(faq[i].q)}</h3><p>${esc(faq[i].a)}</p>`).join('')}
<p>Book a free site visit. See also our <a href="/guides/">guides</a> and <a href="/services/building-restoration/">building restoration</a>.</p>
${contactHtml()}`;
}
const societiesSchema = () => {
  const url = `${SITE}/housing-societies/`;
  return graph([
    BUSINESS,
    WEBSITE,
    webPage(url, 'Building repair for housing societies in Mumbai', { description: societiesIntro, about: { '@id': BUSINESS_ID } }),
    crumbs(url, [['Alka Enterprises', `${SITE}/`], ['Housing societies', url]]),
    { ...faqSchema(societyFaq.map((i) => faq[i])), '@context': undefined },
  ]);
};
function southMumbaiHtml() {
  return `
<p><a href="/">Alka Enterprises</a> / South Mumbai</p>
<h1>Building repair and waterproofing in South Mumbai</h1>
<p>${esc(southMumbaiIntro)}</p>
<h2>Our projects by area</h2>
${southMumbaiAreas.map(([area, nos]) => `<h3>${esc(area)}</h3><ul>${nos.map(projectByNo).map(projectItem).join('')}</ul>`).join('')}
<h2>Common questions</h2>
${southMumbaiFaq.map((i) => `<h3>${esc(faq[i].q)}</h3><p>${esc(faq[i].a)}</p>`).join('')}
<p>${esc(southMumbaiNote)} For societies, see <a href="/housing-societies/">how we work with committees</a>.</p>
<ul>${serviceLinks()}</ul>
${contactHtml()}`;
}
const southMumbaiSchema = () => {
  const url = `${SITE}/south-mumbai/`;
  return graph([
    BUSINESS,
    WEBSITE,
    webPage(url, 'Building repair and waterproofing in South Mumbai', { description: southMumbaiIntro, about: { '@id': BUSINESS_ID } }),
    crumbs(url, [['Alka Enterprises', `${SITE}/`], ['South Mumbai', url]]),
    { ...faqSchema(southMumbaiFaq.map((i) => faq[i])), '@context': undefined },
  ]);
};
const guidesSchema = () => {
  const url = `${SITE}/guides/`;
  return graph([
    BUSINESS,
    WEBSITE,
    webPage(url, 'Guides for building owners', { description: guidesIntro, about: { '@id': BUSINESS_ID } }),
    crumbs(url, [['Alka Enterprises', `${SITE}/`], ['Guides', url]]),
  ]);
};

const allUrls = () => [
  '/',
  ...servicePages.map((s) => `/services/${s.slug}/`),
  '/work/',
  ...projectPages.map(workUrl),
  '/about/',
  '/guides/',
  '/housing-societies/',
  '/south-mumbai/',
];
const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls().map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${CONTENT_UPDATED}</lastmod></url>`).join('\n')}
</urlset>
`;

function llmsTxt() {
  return `# Alka Enterprises

> Building repair, civil and structural contractor at Grant Road, Mumbai, founded by Arif Khatri in 1992 (GSTIN 27AMAPK4449B1ZD). Building repair and restoration, waterproofing, structural and RCC works, plastering and painting, finishing and turnkey fit-outs in Mumbai, Thane and Navi Mumbai, with past projects in Pune, Bengaluru, Chennai and Rajasthan.

Other, unrelated businesses also use the name "Alka Enterprises" (steel and industrial traders, electronics shops, packaging makers). This site is only the construction contractor at Dinath Building, Grant Road (E), Mumbai 400004.

- Address: ${CONTACT.address}
- Phone / WhatsApp: ${CONTACT.phones.join(', ')}
- Email: ${CONTACT.email}
- Hours: ${CONTACT.hours}
- Site visit: free
- Quotation: within one week of the site visit; payment in stages
- Waterproofing guarantee: 10 years
- Clients: ${clients.join(', ')}

## Pages

- [Home](${SITE}/): services, full project list, cities, FAQ and contact
${servicePages.map((s) => `- [${s.h1}](${SITE}/services/${s.slug}/): ${s.intro}${s.summary ? ` ${s.summary}` : ''}`).join('\n')}
- [Projects](${SITE}/work/): ${pageIntro.work}
${projectPages.map((p) => `- [${p.name}](${SITE}${workUrl(p)}): ${p.headline ? `${p.headline}. ` : ''}${projectSentence(p)}`).join('\n')}
- [About](${SITE}/about/): ${pageIntro.about}
- [Guides](${SITE}/guides/): ${guidesIntro}
- [Housing societies](${SITE}/housing-societies/): ${societiesIntro} Free site visit, then a quotation for the committee.
- [South Mumbai](${SITE}/south-mumbai/): ${southMumbaiIntro}

## Services

${services.map((s) => `- ${s.title}: ${s.body}`).join('\n')}

## Projects

${projects.map((p) => `- ${projectLine(p)}`).join('\n')}

## FAQ

${faq.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}
`;
}

export default function seoSnapshot() {
  return {
    name: 'alka-seo-snapshot',
    transformIndexHtml(html) {
      const attr = (name) => (html.match(new RegExp(`data-${name}="([^"]+)"`)) || [])[1];
      const svc = servicePages.find((s) => s.slug === attr('service'));
      const proj = projectPages.find((p) => slugOf(p) === attr('project'));
      const kind = attr('page');
      const homeSchema = `${ld(graph([BUSINESS, WEBSITE, { '@type': 'WebPage', '@id': `${SITE}/#webpage`, url: `${SITE}/`, name: 'Alka Enterprises', isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': BUSINESS_ID }, inLanguage: 'en-IN' }]))}\n${ld(faqSchema())}`;
      const [shell, body, schema] = svc
        ? [pageShell({ back: 'All services', h1: svc.h1, paras: [services.find((s) => s.title === svc.service)?.body, svc.intro, svc.summary] }), serviceHtml(svc), ld(serviceSchema(svc))]
        : proj
          ? [pageShell({ back: 'All projects', h1: proj.name, paras: [proj.headline || projectSentence(proj)] }), projectHtml(proj), ld(projectSchema(proj))]
          : kind === 'work'
            ? [pageShell({ back: 'Home', h1: 'Our projects since 1992', paras: [pageIntro.work] }), workHtml(), ld(workSchema())]
            : kind === 'about'
              ? [pageShell({ back: 'Home', h1: 'Civil contractors at Grant Road since 1992', paras: [pageIntro.about] }), aboutHtml(), ld(aboutSchema())]
              : kind === 'guides'
                ? [pageShell({ back: 'Home', h1: 'Guides for building owners', paras: [guidesIntro] }), guidesHtml(), ld(guidesSchema())]
              : kind === 'societies'
                ? [pageShell({ back: 'Home', h1: 'Building repair for housing societies in Mumbai', paras: [societiesIntro] }), societiesHtml(), ld(societiesSchema())]
              : kind === 'south-mumbai'
                ? [pageShell({ back: 'Home', h1: 'Building repair and waterproofing in South Mumbai', paras: [southMumbaiIntro] }), southMumbaiHtml(), ld(southMumbaiSchema())]
              : [heroShell(), homeHtml(), homeSchema];
      return html
        .replace('<div id="root"></div>', `<div id="root">${shell}<div class="seo-snapshot">${body}</div></div>`)
        .replace(
          '</head>',
          // the snapshot is for crawlers without JavaScript; browsers hide it until React replaces it
          `${schema}\n<script>document.documentElement.className+=' js'</script><style>.js .seo-snapshot{display:none}html:not(.js) .hero-shell,html:not(.js) .page-shell{display:none}</style>\n</head>`
        );
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt() });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap() });
    },
  };
}
