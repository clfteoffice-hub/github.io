import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';

export const metadata = {
  title: 'Student Portal',
  description:
    'Access the VTILTC student portal for course registration, results, certificates and downloads.'
};

const features = [
  { icon: '📊', title: 'Student Dashboard', desc: 'A personalized dashboard summarizing your courses, progress and activities.' },
  { icon: '📝', title: 'Course Registration', desc: 'Register for courses and manage your curriculum online.' },
  { icon: '🏅', title: 'Results', desc: 'View your grades and assessment results as they become available.' },
  { icon: '📜', title: 'Certificates', desc: 'Download your certificates and credentials securely.' },
  { icon: '⬇️', title: 'Downloads', desc: 'Access study materials, resources and important documents.' }
];

export default function StudentPortalPage() {
  return (
    <>
      <PageHeader
        title="Student Portal"
        subtitle="Your gateway to courses, results, certificates and more. Coming soon."
        breadcrumb={['Home', 'Student Portal']}
      />

      <section className="py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Coming Soon"
            title="A Complete Digital Learning Experience"
            subtitle="The VTILTC Student Portal is part of our future-ready roadmap. Registered students will soon be able to access everything they need in one place."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="card text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-3xl">
                  {f.icon}
                </div>
                <h3 className="mt-4 text-lg font-bold text-brand-800">{f.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{f.desc}</p>
              </div>
            ))}

            <div className="card flex flex-col items-center justify-center text-center">
              <div className="text-4xl">🔔</div>
              <h3 className="mt-3 font-bold text-brand-800">Get Notified</h3>
              <p className="mt-2 text-sm text-gray-500">
                Be the first to know when the portal launches.
              </p>
              <Link href="/contact" className="btn-primary mt-4">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
