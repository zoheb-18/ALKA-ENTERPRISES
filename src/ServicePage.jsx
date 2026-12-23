import { projects, services, servicePages, faq, workUrl } from './data';
import PageFrame from './components/PageFrame';
import { ProjectCard } from './ProjectPages';

/* One crawlable page per core service. Content comes only from the brochure data in data.js. */
export default function ServicePage({ slug }) {
  const page = servicePages.find((p) => p.slug === slug);
  if (!page) return null;
  const service = services.find((s) => s.title === page.service);
  const work = projects.filter((p) => page.match.test(p.work));
  const shown = work.filter((p) => p.img).slice(0, 6);
  const others = servicePages.filter((p) => p.slug !== slug);

  return (
    <PageFrame back={['/#services', 'All services']}>
      <h1 className="mt-6 max-w-4xl text-4xl font-light leading-tight md:text-6xl" style={{ letterSpacing: '-0.04em' }}>
        {page.h1}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soft">{service?.body}</p>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">{page.intro}</p>
      {page.summary && <p className="mt-4 max-w-2xl leading-relaxed text-muted">{page.summary}</p>}

      {page.faq?.includes(3) && (
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          On a society committee? See <a href="/housing-societies/" className="text-ember underline-offset-4 hover:underline">how we work with housing societies</a>. See also our <a href="/south-mumbai/" className="text-ember underline-offset-4 hover:underline">projects in South Mumbai</a>.
        </p>
      )}

      <section className="mt-16">
        <h2 className="text-2xl font-medium">{work.length} projects from our list</h2>
        {shown.length > 0 && (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => <ProjectCard key={p.no} p={p} />)}
          </div>
        )}
        <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {work.map((p) => (
            <li key={p.no} className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-4">
              <span className="font-medium sm:col-span-4">
                {workUrl(p) ? <a href={workUrl(p)} className="underline-offset-4 hover:text-ember hover:underline">{p.name}</a> : p.name}
              </span>
              <span className="text-sm text-muted sm:col-span-4">{p.location}</span>
              <span className="text-sm text-muted sm:col-span-2">{p.scale}</span>
              <span className="text-sm text-muted sm:col-span-2 sm:text-right">{p.status}</span>
            </li>
          ))}
        </ul>
      </section>

      {page.faq && (
        <section className="mt-16">
          <h2 className="text-2xl font-medium">Common questions</h2>
          <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {page.faq.map((i) => (
              <details key={i} className="group py-4">
                <summary className="cursor-pointer list-none font-medium hover:text-ember">
                  <h3 className="inline">{faq[i].q}</h3>
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-soft">{faq[i].a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <nav className="mt-16" aria-label="Other services">
        <h2 className="text-lg font-medium">Other services</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {others.map((o) => (
            <li key={o.slug}>
              <a href={`/services/${o.slug}/`} className="inline-block rounded-full border border-white/15 px-4 py-2 text-sm hover:border-ember hover:text-ember">
                {o.h1}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </PageFrame>
  );
}
