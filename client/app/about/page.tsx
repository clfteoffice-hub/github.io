import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';

const values = [
  { icon: '💡', title: 'Innovation', text: 'We continuously evolve our programs to meet changing industry demands.' },
  { icon: '🤝', title: 'Integrity', text: 'We maintain the highest ethical standards in all our operations.' },
  { icon: '🌟', title: 'Excellence', text: 'We strive for excellence in everything we do, from teaching to support.' },
  { icon: '👥', title: 'Student-Centric', text: 'Our students are at the heart of all our decisions and programs.' },
  { icon: '🌍', title: 'Global Perspective', text: 'We prepare learners for opportunities on the global stage.' },
  { icon: '🚀', title: 'Empowerment', text: 'We equip learners with the skills and confidence to succeed.' }
];

const objectives = [
  'Provide accessible, industry-relevant vocational training',
  'Deliver internationally recognized certifications',
  'Operate a secure, accredited computer-based testing centre',
  'Develop practical skills for employment and entrepreneurship',
  'Foster innovation and digital transformation',
  'Build strong partnerships with government, NGOs and industry',
  'Become a leading Centre of Excellence in TVET in Africa'
];

export const metadata = {
  title: 'About Us',
  description:
    'Learn about VTILTC - our story, mission, vision, values and government authorization in Bamenda, Cameroon.'
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About VTILTC"
        subtitle="A government-authorized Centre of Excellence dedicated to transforming lives through practical education."
        breadcrumb={['Home', 'About']}
      />

      {/* Our Story */}
      <section className="py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              center={false}
              eyebrow="Our Story"
              title="From a Test Centre to a Centre of Excellence"
            />
            <div className="mt-6 space-y-4 text-gray-600">
              <p>
                The <strong>Vocational Training Institute of Learning, Testing and
                Centre for Excellence (VTILTC)</strong> was founded after identifying a
                major challenge faced by students and professionals who had to travel
                long distances to access accredited computer-based testing services and
                professional certification examinations.
              </p>
              <p>
                Originally established as a professional testing centre, VTILTC has
                grown into a comprehensive vocational training institution dedicated to
                developing practical skills, delivering internationally relevant
                education, and providing professional certification services.
              </p>
              <p>
                Today, VTILTC combines vocational training, digital skills
                development, professional certification, computer-based testing,
                career development, industry partnerships, innovation and digital
                transformation.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: '📚', label: 'Vocational Training' },
              { icon: '💻', label: 'Digital Skills' },
              { icon: '🏅', label: 'Certification' },
              { icon: '🖥️', label: 'CBT Testing' }
            ].map((c) => (
              <div key={c.label} className="card flex flex-col items-center justify-center py-10 text-center">
                <div className="text-5xl">{c.icon}</div>
                <div className="mt-3 font-semibold text-brand-800">{c.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accelerator strip */}
      <section className="bg-brand-800 py-14 text-center text-white">
        <div className="container-x">
          <p className="text-lg text-white/80">
            Our mission is to equip learners with practical skills that prepare them
            for <span className="font-bold text-gold-400">employment</span>,{' '}
            <span className="font-bold text-gold-400">entrepreneurship</span> and{' '}
            <span className="font-bold text-gold-400">lifelong learning</span>.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <div className="card !p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-3xl">
              🎯
            </div>
            <h3 className="mt-4 text-2xl font-bold text-brand-800">Our Mission</h3>
            <p className="mt-3 text-gray-600">
              To provide accessible, industry-relevant vocational training and
              certification programs that empower individuals with the skills,
              knowledge and confidence needed to succeed in the global workforce.
            </p>
          </div>
          <div className="card !p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-100 text-3xl">
              👁️
            </div>
            <h3 className="mt-4 text-2xl font-bold text-brand-800">Our Vision</h3>
            <p className="mt-3 text-gray-600">
              To become one of Africa&apos;s leading Centres of Excellence in
              Technical and Vocational Education and Training, transforming
              individuals from grassroots to global.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-cream py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Core Values"
            title="The Values That Guide Us"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="card">
                <div className="text-3xl">{v.icon}</div>
                <h3 className="mt-3 text-lg font-bold text-brand-800">{v.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Government Authorization & Accreditation */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Accreditation"
            title="Government Authorization"
            subtitle="VTILTC is a government-authorized vocational training institution operating in Bamenda, Cameroon."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <div className="card text-center">
              <div className="text-4xl">🏛️</div>
              <h3 className="mt-3 font-bold text-brand-800">Government Authorized</h3>
              <p className="mt-2 text-sm text-gray-500">
                Operating under government authorization to provide accredited
                vocational training and testing services.
              </p>
            </div>
            <div className="card text-center">
              <div className="text-4xl">📜</div>
              <h3 className="mt-3 font-bold text-brand-800">Recognized Certifications</h3>
              <p className="mt-2 text-sm text-gray-500">
                Our certifications are issued by internationally recognized bodies
                and valued by employers worldwide.
              </p>
            </div>
            <div className="card text-center">
              <div className="text-4xl">🌍</div>
              <h3 className="mt-3 font-bold text-brand-800">Centre of Excellence</h3>
              <p className="mt-2 text-sm text-gray-500">
                Committed to becoming a leading Centre of Excellence in Technical
                and Vocational Education and Training in Africa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Objectives */}
      <section className="bg-brand-800 py-20 text-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Objectives"
            title="Our Institutional Objectives"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {objectives.map((o, i) => (
              <div key={i} className="flex items-start gap-3 rounded-xl bg-white/5 p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-500 text-sm font-bold text-brand-900">
                  {i + 1}
                </span>
                <span className="text-white/85">{o}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="container-x">
          <h2 className="text-3xl font-extrabold text-brand-800">
            Start Your Journey With Us
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-gray-500">
            Take the first step towards a brighter future. Explore our programs and
            find the right path for you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/programmes" className="btn-gold">Explore Programmes</Link>
            <Link href="/contact" className="btn-outline">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
