import { guides, guidesIntro } from './data';
import PageFrame from './components/PageFrame';

/* /guides/: general advice for building owners. Content lives in data.js (shared with the crawler snapshot). */
export default function GuidesPage() {
  return (
    <PageFrame>
      <h1 className="mt-6 max-w-4xl text-4xl font-light leading-tight md:text-6xl" style={{ letterSpacing: '-0.04em' }}>
        Guides for building owners
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soft">{guidesIntro}</p>

      <nav aria-label="Guides" className="mt-8">
        <ul className="flex flex-wrap gap-3">
          {guides.map((g) => (
            <li key={g.slug}>
              <a href={`#${g.slug}`} className="inline-block rounded-full border border-white/15 px-4 py-2 text-soft hover:text-ember focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember">
                {g.title.split(':')[0]}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {guides.map((g) => (
        <section key={g.slug} id={g.slug} className="mt-16 grid scroll-mt-24 gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <h2 className="text-3xl font-light" style={{ letterSpacing: '-0.03em' }}>{g.title}</h2>
          <ol className="divide-y divide-white/10 border-y border-white/10">
            {g.points.map((p) => (
              <li key={p} className="py-4 leading-relaxed text-soft">{p}</li>
            ))}
          </ol>
        </section>
      ))}

      <p className="mt-16 max-w-2xl text-soft">
        Every building is different. For your building, call us for a site visit before deciding on any repair.
      </p>
    </PageFrame>
  );
}
