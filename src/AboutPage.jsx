import { CONTACT, IMG, cities, clients, services, servicePages, pageIntro, projectByNo, workUrl } from './data';
import { srcSet } from './components/brand';
import PageFrame from './components/PageFrame';

const serviceUrl = (title) => {
  const s = servicePages.find((x) => x.service === title);
  return s && `/services/${s.slug}/`;
};

/* /about/: who we are, from facts the owner gave and the brochure. No invented team, numbers or quotes. */
export default function AboutPage() {
  const details = [
    ['Founded', `1992, by ${CONTACT.founder}`],
    ['Office', CONTACT.address],
    ['Phone and WhatsApp', CONTACT.phones.join(', ')],
    ['Email', CONTACT.email],
    ['Hours', CONTACT.hours.replace(/^Open /, '')],
    ['GSTIN', CONTACT.gstin],
  ];

  return (
    <PageFrame>
      <h1 className="mt-6 max-w-4xl text-4xl font-light leading-tight md:text-6xl" style={{ letterSpacing: '-0.04em' }}>
        Civil contractors at Grant Road since 1992
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#B8BCC4]">
        {pageIntro.about}
      </p>

      <figure className="mt-10">
        <img
          src={IMG.kapurMahal}
          srcSet={srcSet(IMG.kapurMahal)}
          sizes="(min-width: 1152px) 1104px, 100vw"
          alt="Kapur Mahal on Marine Drive, Mumbai, during waterproofing and restoration by Alka Enterprises"
          width="1400"
          height="900"
          fetchPriority="high"
          className="max-h-[70svh] w-full rounded-2xl bg-[#12141A] object-cover"
        />
        <figcaption className="mt-3 text-sm text-[#9A9FA8]">
          Kapur Mahal, Marine Drive: <a href={workUrl(projectByNo('33'))} className="text-[#FF5A1F] underline-offset-4 hover:underline">waterproofing and restoration</a>
        </figcaption>
      </figure>

      <section className="mt-16 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <h2 className="text-3xl font-light" style={{ letterSpacing: '-0.03em' }}>What we do</h2>
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {services.map((s) => (
            <li key={s.k} className="py-5">
              <h3 className="font-medium">
                {serviceUrl(s.title) ? <a href={serviceUrl(s.title)} className="hover:text-[#FF5A1F]">{s.title}</a> : s.title}
              </h3>
              <p className="mt-2 leading-relaxed text-[#B8BCC4]">{s.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <h2 className="text-3xl font-light" style={{ letterSpacing: '-0.03em' }}>Where we have worked</h2>
        <dl className="grid gap-6 sm:grid-cols-2">
          {cities.map((c) => (
            <div key={c.name}>
              <dt className="font-medium">{c.name}</dt>
              <dd className="mt-1 text-[#B8BCC4]">{c.known}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-16 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <h2 className="text-3xl font-light" style={{ letterSpacing: '-0.03em' }}>Clients</h2>
        <ul className="flex flex-wrap gap-3">
          {clients.map((c) => (
            <li key={c} className="rounded-full border border-white/15 px-4 py-2 text-[#B8BCC4]">{c}</li>
          ))}
        </ul>
      </section>

      <section className="mt-16 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <h2 className="text-3xl font-light" style={{ letterSpacing: '-0.03em' }}>Company details</h2>
        <dl className="grid gap-5 rounded-xl border border-white/10 bg-[#12141A] p-6 sm:grid-cols-2">
          {details.map(([l, v]) => (
            <div key={l} className={l === 'Office' ? 'sm:col-span-2' : ''}>
              <dt className="text-sm text-[#9A9FA8]">{l}</dt>
              <dd className="mt-1 text-[#F1EEE7]">{v}</dd>
            </div>
          ))}
        </dl>
      </section>
    </PageFrame>
  );
}
