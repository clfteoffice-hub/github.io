import Link from 'next/link';
import { api } from '@/lib/api';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';

async function getCertifications() {
  try {
    return await api('/public/certifications');
  } catch {
    return [];
  }
}

export const metadata = {
  title: 'Certifications',
  description:
    'Explore VTILTC certification pathways from Microsoft, Cisco, AWS, Google, Adobe and CompTIA.'
};

const benefits = [
  { icon: '💰', title: 'Higher Earning Potential', text: 'Certified professionals earn 15-25% more than non-certified peers.' },
  { icon: '🚀', title: 'Career Advancement', text: 'Stand out in the job market with industry-recognized credentials.' },
  { icon: '🌍', title: 'Global Recognition', text: 'Certifications are recognized worldwide, opening global opportunities.' },
  { icon: '📚', title: 'Knowledge Validation', text: 'Prove your skills with standardized, vendor-neutral credentials.' }
];

export default async function CertificationsPage() {
  const certifications = await getCertifications();
  const providers = ['All', 'Microsoft', 'Cisco', 'AWS', 'Google', 'Adobe', 'CompTIA'];

  return (
    <>
      <PageHeader
        title="Certification Pathways"
        subtitle="Earn industry-recognized certifications to advance your career."
        breadcrumb={['Home', 'Certifications']}
      />

      <section className="py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Certifications"
            title="Our Certification Programs"
            subtitle="Prepare for globally recognized certifications from leading technology providers with our expert-led courses."
          />

          {/* Provider filters */}
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {providers.map((p) => (
              <span
                key={p}
                className="cursor-pointer rounded-full border border-brand-200 px-5 py-2 text-sm font-semibold text-brand-700 transition hover:bg-brand-600 hover:text-white"
              >
                {p}
              </span>
            ))}
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c: any) => (
              <div key={c.id} className="card">
                <div className="flex items-center gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-3xl">
                    {c.icon || '🏆'}
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-800">{c.title}</h3>
                    <span className="text-xs font-medium text-gold-600">{c.provider}</span>
                  </div>
                </div>
                <p className="mt-3 text-sm text-gray-500">{c.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="badge bg-brand-50 text-brand-700">
                    {c.category} · {c.duration}
                  </span>
                  <Link href="/admissions" className="text-sm font-semibold text-brand-600 hover:text-gold-600">
                    Get Certified →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-cream py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why Get Certified"
            title="Benefits of Certification"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <div key={b.title} className="card text-center">
                <div className="text-4xl">{b.icon}</div>
                <h3 className="mt-3 font-bold text-brand-800">{b.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-900 py-20 text-center text-white">
        <div className="container-x">
          <h2 className="text-3xl font-extrabold">Start Your Certification Journey</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/70">
            Choose the certification that fits your career goals and register today.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/admissions" className="btn-gold">Register Now</Link>
            <Link href="/contact" className="btn-white-outline">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
