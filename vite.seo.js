// Build-time SEO for the React pages.
// AI crawlers (GPTBot, ClaudeBot, PerplexityBot) and some search bots do not run JavaScript, so an
// empty <div id="root"> tells them nothing. This plugin writes a plain-HTML summary of the same facts
// into #root (React replaces it on load), adds FAQ / Service schema, and emits /llms.txt.
// Everything comes from src/data.js, so the snapshot cannot drift from the visible site.
import { CONTACT, projects, services, servicePages, cities, clients, faq } from './src/data.js';

const SITE = 'https://alkaenterprises.co.in';
const BUSINESS_ID = `${SITE}/#business`;

// The full business record goes on every page: AI crawlers read one page at a time and do not
// follow an @id to another URL. Facts here must match src/data.js and the brochure.
const BUSINESS = {
  ...{
  "@type": "GeneralContractor",
  "@id": "https://alkaenterprises.co.in/#business",
  "name": "Alka Enterprises",
  "description": "Civil and structural contractor at Grant Road, Mumbai, working since 1992: structural and RCC works, waterproofing, building restoration and turnkey fit-outs.",
  "telephone": [
    "+919892414604",
    "+919967737443"
  ],
  "email": "alkaenterprisesint@yahoo.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "256, Dinath Bldg, 4th Floor, Room No. 401, P B Marg, Grant Road (E)",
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
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "10:00",
      "closes": "19:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "11:00",
      "closes": "16:00"
    }
  ],
  "disambiguatingDescription": "Civil and structural construction contractor at Grant Road (E), Mumbai, founded 1992. Not a trader, retailer or manufacturer, and not related to other businesses named Alka Enterprises.",
  "knowsAbout": [
    "Structural repair",
    "RCC construction",
    "Waterproofing",
    "Building restoration",
    "Housing society repairs",
    "Turnkey interior fit-outs",
    "Plastering",
    "Painting"
  ],
  "foundingDate": "1992",
  "url": "https://alkaenterprises.co.in/",
  "logo": "https://alkaenterprises.co.in/favicon.svg",
  "image": "https://alkaenterprises.co.in/og-image.jpg",
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "telephone": "+919892414604",
    "email": "alkaenterprisesint@yahoo.com",
    "areaServed": "IN"
  }
},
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
const graph = (nodes) => ({ '@context': 'https://schema.org', '@graph': nodes });

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

const projectLine = (p) =>
  `${p.name}, ${p.location}: ${p.work} (${p.scale}${p.client ? `, for ${p.client}` : ''}${p.year ? `, ${p.year}` : ''}; ${p.status.toLowerCase()})`;

const contactHtml = () => `
<h2>Contact</h2>
<p>Alka Enterprises, ${esc(CONTACT.address)}.</p>
<p>Phone and WhatsApp: ${CONTACT.phones.map((p, i) => `<a href="tel:+${CONTACT.phonesRaw[i]}">${esc(p)}</a>`).join(', ')}. Email: <!--email_off--><a href="mailto:${CONTACT.email}">${CONTACT.email}</a><!--/email_off-->.</p>
<p>${esc(CONTACT.hours)}.</p>`;

const serviceLinks = (skip) =>
  servicePages
    .filter((s) => s.slug !== skip)
    .map((s) => `<li><a href="/services/${s.slug}/">${esc(s.h1)}</a></li>`)
    .join('');

function homeHtml() {
  return `
<h1>Alka Enterprises: civil and structural contractor in Mumbai since 1992</h1>
<p>Alka Enterprises is a design and civil construction firm at Grant Road, Mumbai, working since 1992. We do structural and RCC works, waterproofing, building restoration, plastering and painting, interior and exterior finishing, and turnkey fit-outs in Mumbai, Thane, Navi Mumbai, Pune, Bengaluru and Chennai.</p>
<h2>Services</h2>
${services.map((s) => `<h3>${esc(s.title)}</h3><p>${esc(s.body)} Examples: ${esc(s.refs.join('; '))}.</p>`).join('')}
<ul>${serviceLinks()}</ul>
<h2>Projects</h2>
<ul>${projects.map((p) => `<li>${esc(projectLine(p))}</li>`).join('')}</ul>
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
<h2>Projects</h2>
<ul>${pageProjects(page).map((p) => `<li>${esc(projectLine(p))}</li>`).join('')}</ul>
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
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Alka Enterprises', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: page.h1, item: url },
      ],
    },
    ...(page.faq ? [{ ...faqSchema(page.faq.map((i) => faq[i])), '@context': undefined }] : []),
  ]);
};

function llmsTxt() {
  return `# Alka Enterprises

> Civil and structural contractor at Grant Road, Mumbai, working since 1992. Structural and RCC works, waterproofing, building restoration, plastering and painting, finishing and turnkey fit-outs in Mumbai, Thane and Navi Mumbai, with past projects in Pune, Bengaluru, Chennai and Rajasthan.

Other, unrelated businesses also use the name "Alka Enterprises" (steel and industrial traders, electronics shops, packaging makers). This site is only the construction contractor at Dinath Building, Grant Road (E), Mumbai 400004.

- Address: ${CONTACT.address}
- Phone / WhatsApp: ${CONTACT.phones.join(', ')}
- Email: ${CONTACT.email}
- Hours: ${CONTACT.hours}
- Clients: ${clients.join(', ')}

## Pages

- [Home](${SITE}/): services, full project list, cities, FAQ and contact
${servicePages.map((s) => `- [${s.h1}](${SITE}/services/${s.slug}/): ${s.intro}${s.summary ? ` ${s.summary}` : ''}`).join('\n')}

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
      const slug = (html.match(/data-service="([^"]+)"/) || [])[1];
      const page = slug && servicePages.find((s) => s.slug === slug);
      const body = page ? serviceHtml(page) : homeHtml();
      const schema = page ? ld(serviceSchema(page)) : `${ld(graph([BUSINESS, WEBSITE]))}\n${ld(faqSchema())}`;
      return html
        .replace('<div id="root"></div>', `<div id="root"><div class="seo-snapshot">${body}</div></div>`)
        .replace(
          '</head>',
          // the snapshot is for crawlers without JavaScript; browsers hide it until React replaces it
          `${schema}\n<script>document.documentElement.className+=' js'</script><style>.js .seo-snapshot{display:none}</style>\n</head>`
        );
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt() });
    },
  };
}
