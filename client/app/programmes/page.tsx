import Link from 'next/link';
import { api } from '@/lib/api';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import { toArray } from '@/lib/utils';

async function getProgrammes() {
  try {
    return await api('/public/programmes');
  } catch {
    return [];
  }
}

export const metadata = {
  title: 'Programmes',
  description:
    'Explore VTILTC vocational training programmes including AI, Cloud Computing, Cybersecurity, Web Development, Data Analysis and more.'
};

export default async function ProgrammesPage() {
  const programmes = await getProgrammes();

  return (
    <>
      <PageHeader
        title="Our Training Programmes"
        subtitle="Master in-demand skills with hands-on, industry-ready vocational training."
        breadcrumb={['Home', 'Programmes']}
      />

      <section className="py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Programmes"
            title="Choose Your Path"
            subtitle="Each programme includes a comprehensive description, duration, entry requirements, learning outcomes and career opportunities."
          />

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {programmes.map((p: any) => (
              <div key={p.id} className="flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-soft transition hover:shadow-lift">
                <div className="bg-gradient-to-br from-brand-700 to-brand-900 p-6 text-white">
                  <div className="text-4xl">{p.icon || '🎓'}</div>
                  <h3 className="mt-3 text-xl font-bold">{p.title}</h3>
                  <span className="badge mt-2 bg-white/10 text-gold-300">{p.category}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm text-gray-600">{p.description}</p>

                  <div className="mt-4">
                    <span className="text-xs font-semibold uppercase tracking-wide text-gold-600">
                      Duration
                    </span>
                    <p className="text-sm font-medium text-brand-800">{p.duration}</p>
                  </div>

                  {p.outcomes && toArray(p.outcomes).length > 0 && (
                    <div className="mt-4">
                      <span className="text-xs font-semibold uppercase tracking-wide text-gold-600">
                        Learning Outcomes
                      </span>
                      <ul className="mt-2 space-y-1 text-sm text-gray-600">
                        {toArray(p.outcomes).slice(0, 3).map((o: string, i: number) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-brand-600">✓</span> {o}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-auto pt-5">
                    <Link href="/admissions" className="btn-primary w-full">
                      Apply Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-900 py-20 text-center text-white">
        <div className="container-x">
          <h2 className="text-3xl font-extrabold">Not Sure Where to Start?</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/70">
            Our admissions team can help you find the right programme for your goals.
            Get in touch today.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/admissions" className="btn-gold">Apply Now</Link>
            <Link href="/contact" className="btn-white-outline">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
