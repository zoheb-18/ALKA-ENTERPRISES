import { faq, projectByNo, southMumbaiIntro, southMumbaiAreas, southMumbaiFaq, southMumbaiNote, workUrl, CONTACT } from './data';
import PageFrame from './components/PageFrame';
import { ProjectCard } from './ProjectPages';

/* /south-mumbai/: listed projects grouped by area. Content lives in data.js (shared with the crawler snapshot). */
const head = { letterSpacing: '-0.03em' };
const row = 'mt-16 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]';
const withPhotos = southMumbaiAreas.flatMap(([, nos]) => nos.map(projectByNo)).filter((p) => p.img).slice(0, 3);

export default function SouthMumbaiPage() {
  return (
    <PageFrame>
      <h1 className="mt-6 max-w-4xl text-4xl font-light leading-tight md:text-6xl" style={{ letterSpacing: '-0.04em' }}>
        Building repair and waterproofing in South Mumbai
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soft">{southMumbaiIntro}</p>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {withPhotos.map((p) => <ProjectCard key={p.no} p={p} />)}
      </div>

      <section className={row}>
        <h2 className="text-3xl font-light" style={head}>Our projects by area</h2>
        <div className="space-y-10">
          {southMumbaiAreas.map(([area, nos]) => (
            <div key={area}>
              <h3 className="text-xl">{area}</h3>
              <ul className="mt-3 divide-y divide-white/10 border-y border-white/10">
                {nos.map(projectByNo).map((p) => (
                  <li key={p.no} className="py-4">
                    {workUrl(p) ? <a href={workUrl(p)} className="hover:text-ember">{p.name}</a> : <span>{p.name}</span>}
                    <p className="text-soft">{p.location}. {p.work}, {p.scale.replace(/ · /g, ', ')} ({p.status.toLowerCase()})</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className={row}>
        <h2 className="text-3xl font-light" style={head}>Common questions</h2>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {southMumbaiFaq.map((i) => (
            <div key={i} className="py-4"><h3 className="text-lg">{faq[i].q}</h3><p className="mt-1 leading-relaxed text-soft">{faq[i].a}</p></div>
          ))}
        </div>
      </section>

      <p className="mt-16 max-w-2xl text-soft">
        {southMumbaiNote} Phone: <a href={`tel:+${CONTACT.phonesRaw[0]}`} className="text-ember">{CONTACT.phones[0]}</a>. For societies, see <a href="/housing-societies/" className="text-ember">how we work with committees</a>.
      </p>
    </PageFrame>
  );
}
