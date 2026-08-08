import { api } from '@/lib/api';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';

async function getPartners() {
  try {
    return await api('/public/partners');
  } catch {
    return [];
  }
}

export const metadata = {
  title: 'Partners',
  description:
    'Meet VTILTC partners - government institutions, NGOs, universities, companies and technology partners.'
};

const categories = [
  { icon: '🏛️', label: 'Government Institutions' },
  { icon: '🤝', label: 'NGOs' },
  { icon: '🏫', label: 'Universities' },
  { icon: '🏢', label: 'Companies' },
  { icon: '💻', label: 'Technology Partners' }
];

export default async function PartnersPage() {
  const partners = await getPartners();

  return (
    <>
      <PageHeader
        title="Our Partners"
        subtitle="Collaborating to deliver world-class education and opportunities."
        breadcrumb={['Home', 'Partners']}
      />

      <section className="py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Partnerships"
            title="Who We Work With"
            subtitle="We partner with government, NGOs, universities, companies and technology providers to expand opportunities for our learners."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((c) => (
              <div key={c.label} className="card text-center">
                <div className="text-4xl">{c.icon}</div>
                <div className="mt-3 font-semibold text-brand-800">{c.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <h3 className="text-center text-2xl font-bold text-brand-800">Current Partners</h3>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {partners.map((p: any) => (
                <div key={p.id} className="card flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-50 text-2xl">
                    🏢
                  </div>
                  <div>
                    <div className="font-semibold text-brand-800">{p.name}</div>
                    <div className="text-xs text-gray-400">{p.type}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
