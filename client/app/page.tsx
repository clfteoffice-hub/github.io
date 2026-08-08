import Link from 'next/link';
import { api } from '@/lib/api';
import SectionHeading from '@/components/SectionHeading';
import StatCard from '@/components/StatCard';

async function getData() {
  try {
    const [programmes, certifications, news, testimonials, partners, events] = await Promise.all([
      api('/public/programmes'),
      api('/public/certifications'),
      api('/public/news'),
      api('/public/testimonials'),
      api('/public/partners'),
      api('/public/events')
    ]);
    return { programmes, certifications, news, testimonials, partners, events };
  } catch {
    return {
      programmes: [],
      certifications: [],
      news: [],
      testimonials: [],
      partners: [],
      events: []
    };
  }
}

const whyChoose = [
  {
    icon: '🎯',
    title: 'Industry-Relevant Curriculum',
    text: 'Programs designed with input from industry leaders so you learn exactly what employers need.'
  },
  {
    icon: '🏛️',
    title: 'Government Authorized',
    text: 'A government-authorized vocational training institution committed to recognized standards.'
  },
  {
    icon: '🌍',
    title: 'Global Recognition',
    text: 'Certifications from Microsoft, Cisco, AWS, Google, Adobe and CompTIA open doors worldwide.'
  },
  {
    icon: '💼',
    title: 'Career Support',
    text: 'Job placement assistance, internships and career guidance to launch your future.'
  },
  {
    icon: '🏆',
    title: 'Centre of Excellence',
    text: 'Aiming to become one of Africa\'s leading Centres of Excellence in TVET.'
  },
  {
    icon: '🔬',
    title: 'Professional Testing',
    text: 'Accredited computer-based testing for TOEFL, IELTS and professional certifications.'
  }
];

export default async function HomePage() {
  const data = await getData();
  const featuredProgrammes = data.programmes.slice(0, 6);
  const featuredCerts = data.certifications.slice(0, 4);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-brand-900 text-white">
        <div className="absolute inset-0">
          <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="absolute -right-16 bottom-0 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />
        </div>
        <div className="container-x relative grid items-center gap-10 py-24 lg:grid-cols-2 lg:py-32">
          <div>
            <span className="badge bg-white/10 text-gold-300">
              📍 Bamenda, Cameroon
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Empowering Skills for a{' '}
              <span className="text-gold-400">Global Future</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/80">
              VTILTC is a government-authorized vocational training institution
              combining vocational training, digital skills, professional
              certification and computer-based testing — all in one Centre of
              Excellence.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/programmes" className="btn-gold !px-8 !py-4 text-base">
                Explore Programmes
              </Link>
              <Link href="/admissions" className="btn-white-outline !px-8 !py-4 text-base">
                Apply Now
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-white/70">
              <span>✓ Authorized Test Centre</span>
              <span>✓ Government Recognized</span>
              <span>✓ International Certifications</span>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative mx-auto max-w-md">
              <div className="animate-float rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 p-8 shadow-lift">
                <div className="text-6xl">🎓</div>
                <h3 className="mt-4 text-2xl font-bold">Build. Learn. Excel.</h3>
                <p className="mt-2 text-white/75">
                  From grassroots to global — we transform lives through practical
                  education and recognized credentials.
                </p>
                <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                  {[
                    { v: '20+', l: 'Programmes' },
                    { v: '5k+', l: 'Graduates' },
                    { v: '95%', l: 'Pass Rate' }
                  ].map((s) => (
                    <div key={s.l} className="rounded-2xl bg-white/10 p-3">
                      <div className="text-xl font-extrabold text-gold-300">{s.v}</div>
                      <div className="text-xs text-white/70">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WELCOME */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Welcome"
            title="A Premier Centre of Learning & Excellence"
            subtitle="VTILTC was founded to bridge the gap between education and employment, providing accessible, accredited training and testing services that open doors to global opportunities."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {[
              { icon: '📚', title: 'Vocational Training', text: 'Hands-on, industry-ready programs designed by experts to master in-demand skills.' },
              { icon: '🏅', title: 'Professional Certification', text: 'Internationally recognized certifications that validate your expertise and boost your career.' },
              { icon: '💻', title: 'Computer-Based Testing', text: 'A secure, accredited testing centre for TOEFL, IELTS and professional certification exams.' }
            ].map((c) => (
              <div key={c.title} className="card text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-3xl">
                  {c.icon}
                </div>
                <h3 className="mt-4 text-xl font-bold text-brand-800">{c.title}</h3>
                <p className="mt-2 text-gray-500">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="bg-cream py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why VTILTC"
            title="Why Choose VTILTC?"
            subtitle="We combine practical skills, recognized credentials and real-world experience to prepare you for success."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((w) => (
              <div key={w.title} className="card hover:translate-y-1">
                <div className="text-3xl">{w.icon}</div>
                <h3 className="mt-3 text-lg font-bold text-brand-800">{w.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-brand-800 py-16">
        <div className="container-x grid grid-cols-2 gap-8 lg:grid-cols-4">
          <StatCard value={5000} label="Students Trained" />
          <StatCard value={50} label="Expert Trainers" />
          <StatCard value={30} label="Certification Programs" suffix="+" />
          <StatCard value={95} label="% Success Rate" suffix="%" />
        </div>
      </section>

      {/* FEATURED PROGRAMMES */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Programmes"
            title="Featured Training Programmes"
            subtitle="Explore our most in-demand vocational training programmes."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProgrammes.map((p: any) => (
              <div key={p.id} className="card group">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-3xl transition group-hover:scale-110">
                  {p.icon || '🎓'}
                </div>
                <h3 className="mt-4 text-lg font-bold text-brand-800">{p.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-gray-500">{p.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="badge bg-brand-50 text-brand-700">{p.duration}</span>
                  <Link href="/programmes" className="text-sm font-semibold text-brand-600 hover:text-gold-600">
                    Learn more →
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/programmes" className="btn-outline">View All Programmes</Link>
          </div>
        </div>
      </section>

      {/* FEATURED CERTIFICATIONS */}
      <section className="bg-gradient-to-br from-brand-900 to-brand-800 py-20 text-white">
        <div className="container-x">
          <div className="text-center">
            <span className="badge bg-white/10 text-gold-300">Certifications</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Industry-Recognized Certifications
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-white/70">
              Prepare for globally recognized certifications from Microsoft, Cisco,
              AWS, Google, Adobe and CompTIA — right here in Bamenda.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCerts.map((c: any) => (
              <div key={c.id} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:bg-white/10">
                <div className="text-4xl">{c.icon || '🏆'}</div>
                <h3 className="mt-4 font-bold">{c.title}</h3>
                <p className="mt-1 text-xs font-medium text-gold-300">{c.provider}</p>
                <p className="mt-2 line-clamp-3 text-sm text-white/60">{c.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/certifications" className="btn-gold">Explore Certifications</Link>
          </div>
        </div>
      </section>

      {/* TESTING CENTRE CTA */}
      <section className="py-20">
        <div className="container-x">
          <div className="grid items-center gap-10 rounded-3xl bg-brand-700 p-8 text-white lg:grid-cols-2 lg:p-14">
            <div>
              <span className="badge bg-white/10 text-gold-300">Testing Centre</span>
              <h2 className="mt-3 text-3xl font-bold">
                Professional Computer-Based Testing
              </h2>
              <p className="mt-3 text-white/80">
                As an accredited testing centre, we provide a secure and comfortable
                environment for TOEFL, IELTS and professional certification exams.
                Get expert preparation and convenient scheduling.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link href="/testing" className="btn-gold">About Testing Centre</Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {['🖥️', '🔒', '📝', '🎧'].map((e, i) => (
                <div key={i} className="flex h-28 items-center justify-center rounded-2xl bg-white/10 text-5xl">
                  {e}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-cream py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Success Stories"
            title="What Our Students Say"
            subtitle="Hear from graduates who transformed their careers with VTILTC."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {data.testimonials.slice(0, 3).map((t: any) => (
              <div key={t.id} className="card">
                <div className="text-gold-400">
                  {'★'.repeat(t.rating || 5)}
                  <span className="text-gray-300">{'★'.repeat(Math.max(0, 5 - (t.rating || 5)))}</span>
                </div>
                <p className="mt-3 italic text-gray-600">"{t.content}"</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 font-bold text-white">
                    {t.name?.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-brand-800">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="py-16">
        <div className="container-x">
          <h2 className="text-center text-2xl font-bold text-brand-800">
            Trusted by Government, NGOs & Industry Partners
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            {data.partners.slice(0, 6).map((p: any) => (
              <div
                key={p.id}
                className="flex items-center gap-2 rounded-xl border border-gray-100 bg-white px-5 py-3 text-sm font-semibold text-gray-500 shadow-soft"
              >
                <span className="text-lg">🏢</span> {p.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST NEWS */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="News & Events"
            title="Latest News & Announcements"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {data.news.slice(0, 3).map((n: any) => (
              <div key={n.id} className="card">
                <span className="text-xs font-semibold text-gold-600">
                  {new Date(n.published_at).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </span>
                <h3 className="mt-2 text-lg font-bold text-brand-800">{n.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-gray-500">{n.excerpt || n.content}</p>
                <Link href="/news" className="mt-3 inline-block text-sm font-semibold text-brand-600 hover:text-gold-600">
                  Read more →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-900 py-20 text-center text-white">
        <div className="container-x">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Ready to Start Your Journey?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/70">
            Join thousands of successful graduates who transformed their careers
            through VTILTC&apos;s comprehensive programs.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/admissions" className="btn-gold !px-8 !py-4 text-base">
              Apply Now
            </Link>
            <Link href="/contact" className="btn-white-outline !px-8 !py-4 text-base">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
