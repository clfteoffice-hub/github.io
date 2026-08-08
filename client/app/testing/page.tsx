import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';

export const metadata = {
  title: 'Professional Testing Centre',
  description:
    'VTILTC is an accredited computer-based testing centre for TOEFL, IELTS and professional certification exams in Bamenda, Cameroon.'
};

const services = [
  { icon: '🌐', title: 'International Certifications', text: 'Sit for globally recognized professional certification exams in a secure environment.' },
  { icon: '🖥️', title: 'Computer-Based Testing', text: 'Modern, comfortable computer-based testing facilities with reliable technology.' },
  { icon: '🔒', title: 'Secure Testing Environment', text: 'Proctored, secure environment that meets international exam integrity standards.' },
  { icon: '📋', title: 'Registration Process', text: 'Simple online registration with guidance from our experienced testing team.' },
  { icon: '📜', title: 'Examination Rules', text: 'Clear, transparent examination rules to ensure a fair experience for all candidates.' },
  { icon: '🎧', title: 'Preparation Classes', text: 'Expert-led preparation courses and practice tests to help you achieve your best score.' }
];

const exams = [
  { name: 'IELTS', desc: 'International English Language Testing System for academic and migration purposes.', icon: '🎯', score: 'Band 1-9' },
  { name: 'TOEFL', desc: 'Test of English as a Foreign Language, widely accepted at universities worldwide.', icon: '📝', score: '0-120' },
  { name: 'TOEIC', desc: 'Test of English for International Communication for workplace English skills.', icon: '💼', score: '10-990' }
];

const schedule = [
  { course: 'TOEFL Intensive', duration: '8 Weeks', schedule: 'Mon-Fri, 9AM-12PM', fee: '$299' },
  { course: 'TOEFL Weekend', duration: '12 Weeks', schedule: 'Sat & Sun, 10AM-2PM', fee: '$249' },
  { course: 'IELTS Academic', duration: '8 Weeks', schedule: 'Mon-Fri, 1PM-4PM', fee: '$299' },
  { course: 'IELTS General', duration: '6 Weeks', schedule: 'Sat & Sun, 10AM-2PM', fee: '$249' },
  { course: 'Combined TOEFL + IELTS', duration: '16 Weeks', schedule: 'Mon-Fri, 9AM-1PM', fee: '$499' }
];

export default function TestingPage() {
  return (
    <>
      <PageHeader
        title="Professional Testing Centre"
        subtitle="Accredited computer-based testing for English proficiency and professional certification exams."
        breadcrumb={['Home', 'Testing']}
      />

      {/* Intro */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Testing Centre"
            title="Secure, Accredited Testing Services"
            subtitle="VTILTC is an authorized testing centre providing a professional, secure and comfortable environment for candidates to succeed."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="card">
                <div className="text-4xl">{s.icon}</div>
                <h3 className="mt-3 text-lg font-bold text-brand-800">{s.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Language & Exam Preparation */}
      <section className="bg-cream py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Language & Exam Preparation"
            title="English Proficiency & Preparation"
            subtitle="Comprehensive preparation for English proficiency exams with expert instructors and practice tests."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {exams.map((e) => (
              <div key={e.name} className="card text-center">
                <div className="text-5xl">{e.icon}</div>
                <h3 className="mt-4 text-xl font-bold text-brand-800">{e.name}</h3>
                <p className="mt-2 text-sm text-gray-500">{e.desc}</p>
                <div className="mt-4">
                  <span className="badge bg-brand-50 text-brand-700">Score: {e.score}</span>
                </div>
                <Link href="/admissions" className="btn-primary mt-5 w-full">
                  Register
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Process */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="How It Works"
            title="Registration Process"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {[
              { n: '1', t: 'Choose Your Exam', d: 'Select the exam you wish to take and your preferred date.' },
              { n: '2', t: 'Register Online', d: 'Complete the online registration form with your details.' },
              { n: '3', t: 'Prepare', d: 'Access our preparation materials and practice tests.' },
              { n: '4', t: 'Take Your Exam', d: 'Sit for your exam in our secure testing environment.' }
            ].map((s) => (
              <div key={s.n} className="card text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-500 text-lg font-bold text-white">
                  {s.n}
                </div>
                <h3 className="mt-3 font-bold text-brand-800">{s.t}</h3>
                <p className="mt-2 text-sm text-gray-500">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section className="bg-brand-800 py-20 text-white">
        <div className="container-x">
          <h2 className="text-center text-3xl font-bold">Preparation Course Schedules</h2>
          <div className="mt-10 overflow-x-auto rounded-2xl bg-white">
            <table className="w-full text-left text-sm text-gray-700">
              <thead>
                <tr className="bg-brand-700 text-white">
                  <th className="p-4">Course</th>
                  <th className="p-4">Duration</th>
                  <th className="p-4">Schedule</th>
                  <th className="p-4">Fees</th>
                  <th className="p-4"></th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((s, i) => (
                  <tr key={i} className={i % 2 ? 'bg-gray-50' : ''}>
                    <td className="p-4 font-medium">{s.course}</td>
                    <td className="p-4">{s.duration}</td>
                    <td className="p-4">{s.schedule}</td>
                    <td className="p-4 font-semibold text-brand-700">{s.fee}</td>
                    <td className="p-4">
                      <Link href="/admissions" className="btn-primary !px-4 !py-2 text-xs">
                        Register
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="container-x">
          <h2 className="text-3xl font-extrabold text-brand-800">Ready to Take Your Exam?</h2>
          <p className="mx-auto mt-3 max-w-xl text-gray-500">
            Register for your preferred test and start your journey to global opportunities.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/admissions" className="btn-gold">Register Now</Link>
            <Link href="/contact" className="btn-outline">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
