import { useState } from 'react';
import { projects, projectPages, servicePages, slugOf, workUrl, plain, projectSentence, pageIntro, captionOf } from './data';
import { srcSet } from './components/brand';
import PageFrame from './components/PageFrame';
import BeforeAfter from './components/BeforeAfter';

const focus = 'active:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember';
const h1Class = 'mt-6 max-w-4xl text-4xl font-light leading-tight md:text-6xl';
const h1Style = { letterSpacing: '-0.04em' };

/* Photo card linking to the project's page. Used on service pages, the project index and "more projects". */
export function ProjectCard({ p }) {
  return (
    <a href={workUrl(p)} className={`group block overflow-hidden rounded-2xl border border-white/10 bg-site-2 transition-colors hover:border-ember/60 ${focus}`}>
      <img
        src={p.img}
        srcSet={srcSet(p.img)}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        alt={`${p.name}, ${p.location}`}
        loading="lazy"
        width="800"
        height="600"
        className="h-56 w-full object-cover"
      />
      <span className="block p-5">
        <span className="block font-medium">{p.name}</span>
        <span className="mt-1 block text-sm text-muted">{p.location}</span>
        <span className="mt-3 block text-sm text-ember">{p.imgs?.length > 1 ? `${p.imgs.length} photos` : 'View project'}</span>
      </span>
    </a>
  );
}

/* /work/<slug>/: one project, every photo we have, and the facts from the brochure. */
export function ProjectPage({ slug }) {
  const p = projectPages.find((x) => slugOf(x) === slug);
  if (!p) return null;
  const pics = p.imgs || [p.img];
  // photos already in the before/after frame are not repeated below it
  const rest = pics.slice(1).filter((src) => !p.pairs?.some((x) => x.after === src));
  const services = servicePages.filter((s) => s.match.test(p.work));
  const more = projectPages
    .filter((x) => x !== p)
    .sort((a, b) => (b.type === p.type) - (a.type === p.type))
    .slice(0, 3);
  const facts = [
    ['Status', p.status === 'In Progress' ? 'Work in progress' : 'Completed'],
    ['Work', p.work],
    ['Scale', plain(p.scale)],
    p.client && ['Client', p.client],
    p.year && ['Year', p.year],
    ['Location', p.location],
  ].filter(Boolean);

  return (
    <PageFrame back={['/work/', 'All projects']} cta="Planning similar work?">
      <h1 className={h1Class} style={h1Style}>{p.name}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soft">{p.headline || projectSentence(p)}</p>

      <figure className="mt-10">
        <img
          src={pics[0]}
          srcSet={srcSet(pics[0])}
          sizes="(min-width: 1152px) 1104px, 100vw"
          alt={`${p.name}, ${p.location}, photo 1 of ${pics.length}`}
          width="1400"
          height="900"
          fetchPriority="high"
          className="max-h-[78svh] w-full rounded-2xl bg-site-2 object-cover"
        />
      </figure>

      <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div>
          <h2 className="text-2xl font-medium">About the project</h2>
          {p.headline && <p className="mt-4 max-w-xl leading-relaxed text-soft">{projectSentence(p)}</p>}
          {p.note && <p className="mt-4 max-w-xl leading-relaxed text-soft">{p.note}</p>}
          {p.type === 'Restoration' && (
            <p className="mt-4 max-w-xl leading-relaxed text-soft">
              On occupied buildings we phase the work, control dust and plan around the residents.
            </p>
          )}
          {services.length > 0 && (
            <p className="mt-6 text-soft">
              Related {services.length > 1 ? 'services' : 'service'}:{' '}
              {services.map((s, i) => (
                <span key={s.slug}>
                  {i > 0 && ', '}
                  <a href={`/services/${s.slug}/`} className={`text-ember underline-offset-4 hover:underline ${focus}`}>{s.h1}</a>
                </span>
              ))}
            </p>
          )}
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 self-start rounded-xl border border-white/10 bg-site-2 p-6">
          {facts.map(([l, v]) => (
            <div key={l} className={l === 'Work' || l === 'Location' ? 'col-span-2' : ''}>
              <dt className="text-sm text-muted">{l}</dt>
              <dd className="mt-1 text-[15px] text-concrete">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      {p.pairs && (
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-medium">Before and after</h2>
          <BeforeAfter pairs={p.pairs} name={p.name} />
        </section>
      )}

      {rest.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-medium">More photos</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {rest.map((src) => (
              <figure key={src}>
                <img
                  src={src}
                  srcSet={srcSet(src)}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  alt={`${p.name}, ${p.location}, ${captionOf(src) || `photo ${pics.indexOf(src) + 1} of ${pics.length}`}`}
                  loading="lazy"
                  width="800"
                  height="600"
                  className="aspect-[4/3] w-full rounded-2xl bg-site-2 object-cover"
                />
                {captionOf(src) && <figcaption className="mt-2 text-sm text-muted">{captionOf(src)}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="mt-16">
        <h2 className="text-2xl font-medium">More projects</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((x) => <ProjectCard key={x.no} p={x} />)}
        </div>
      </section>
    </PageFrame>
  );
}

const TYPES = ['All', ...new Set(projects.map((p) => p.type))];

/* /work/: every project in the brochure list, with a filter by kind of building. */
export function WorkIndex() {
  const [type, setType] = useState('All');
  const pick = (list) => (type === 'All' ? list : list.filter((p) => p.type === type));
  const shots = pick(projectPages);
  const rows = pick(projects);

  return (
    <PageFrame>
      <h1 className={h1Class} style={h1Style}>Our projects since 1992</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soft">
        {pageIntro.work}
      </p>

      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by type">
        {TYPES.map((t) => {
          const n = t === 'All' ? projects.length : projects.filter((p) => p.type === t).length;
          return (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              aria-pressed={type === t}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${focus} ${
                type === t ? 'border-ember bg-ember text-site' : 'border-white/15 text-soft hover:border-ember'
              }`}
            >
              {t} <span className="tabular-nums opacity-70">{n}</span>
            </button>
          );
        })}
      </div>

      {shots.length > 0 && (
        <section className="mt-10" aria-label="Projects with photos">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shots.map((p) => <ProjectCard key={p.no} p={p} />)}
          </div>
        </section>
      )}

      <section className="mt-16">
        <h2 className="text-2xl font-medium">Full list{type !== 'All' && `: ${type.toLowerCase()}`}</h2>
        <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
          {rows.map((p) => (
            <li key={p.no} className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-4">
              <span className="font-medium sm:col-span-4">
                {workUrl(p) ? <a href={workUrl(p)} className={`underline-offset-4 hover:text-ember hover:underline ${focus}`}>{p.name}</a> : p.name}
              </span>
              <span className="text-sm text-muted sm:col-span-3">{p.location}</span>
              <span className="text-sm text-muted sm:col-span-3">{p.work}</span>
              <span className="text-sm text-muted sm:col-span-2 sm:text-right">{p.status === 'In Progress' ? 'In progress' : p.year || 'Completed'}</span>
            </li>
          ))}
        </ul>
      </section>
    </PageFrame>
  );
}
