import { faq, projects, societiesIntro, societySteps, societyChecklist, societyFaq, societyProjectNos, workUrl, CONTACT } from './data';
import PageFrame from './components/PageFrame';

/* /housing-societies/: how a society works with us. Content lives in data.js (shared with the crawler snapshot). */
const societyProjects = societyProjectNos.map((no) => projects.find((p) => p.no === no)).filter(Boolean);
const head = { letterSpacing: '-0.03em' };

export default function SocietiesPage() {
  return (
    <PageFrame>
      <h1 className="mt-6 max-w-4xl text-4xl font-light leading-tight md:text-6xl" style={{ letterSpacing: '-0.04em' }}>
        Building repair for housing societies in Mumbai
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soft">{societiesIntro}</p>

      <section className="mt-16 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <h2 className="text-3xl font-light" style={head}>How we work with a society</h2>
        <ol className="divide-y divide-white/10 border-y border-white/10">
          {societySteps.map(([t, d], i) => (
            <li key={t} className="grid grid-cols-[2.5rem_minmax(0,1fr)] py-5">
              <span className="text-ember">{String(i + 1).padStart(2, '0')}</span>
              <div><h3 className="text-lg">{t}</h3><p className="mt-1 leading-relaxed text-soft">{d}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <h2 className="text-3xl font-light" style={head}>Societies and residences we have worked on</h2>
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {societyProjects.map((p) => {
            const url = workUrl(p);
            return (
              <li key={p.no} className="py-4">
                {url ? <a href={url} className="hover:text-ember">{p.name}</a> : <span>{p.name}</span>}
                <p className="text-soft">{p.location} · {p.scale} · {p.work.toLowerCase()} · {p.status.toLowerCase()}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-16 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <h2 className="text-3xl font-light" style={head}>Before your society picks a contractor</h2>
        <ol className="divide-y divide-white/10 border-y border-white/10">
          {societyChecklist.map((c) => <li key={c} className="py-4 leading-relaxed text-soft">{c}</li>)}
        </ol>
      </section>

      <section className="mt-16 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <h2 className="text-3xl font-light" style={head}>Questions committees ask</h2>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {societyFaq.map((i) => (
            <div key={i} className="py-4"><h3 className="text-lg">{faq[i].q}</h3><p className="mt-1 leading-relaxed text-soft">{faq[i].a}</p></div>
          ))}
        </div>
      </section>

      <p className="mt-16 max-w-2xl text-soft">
        Book a free site visit: call <a href={`tel:+${CONTACT.phonesRaw[0]}`} className="text-ember">{CONTACT.phones[0]}</a>. More advice in our <a href="/guides/" className="text-ember">guides</a>.
      </p>
    </PageFrame>
  );
}
