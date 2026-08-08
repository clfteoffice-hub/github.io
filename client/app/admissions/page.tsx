'use client';

import { useState } from 'react';
import { api } from '@/lib/api';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';

const requirements = [
  'A valid national ID or passport',
  'Passport-sized photographs',
  'Relevant educational certificates',
  'Basic computer literacy (for most programs)',
  'Completed application form'
];

const steps = [
  { icon: '📧', title: 'Confirmation Email', text: 'Receive a confirmation email with your registration details within 24 hours.' },
  { icon: '📞', title: 'Phone Call', text: "Our admissions team contacts you to discuss program details and answer questions." },
  { icon: '📋', title: 'Documentation', text: 'We guide you through the enrollment process and required documentation.' },
  { icon: '🎓', title: 'Start Learning', text: 'Begin your learning journey on the scheduled start date!' }
];

const faqs = [
  { q: 'What are the admission requirements?', a: 'Requirements vary by program but generally include a valid ID, passport photos, and relevant educational certificates. Some programs may require prior knowledge.' },
  { q: 'How do I apply?', a: 'You can apply online through this page, or visit our office in person during business hours.' },
  { q: 'Do you offer flexible payment plans?', a: 'Yes, we offer flexible payment options for many programs. Contact our admissions team for details.' },
  { q: 'Can international students apply?', a: 'Yes, we welcome international students. Contact us for guidance on the application process.' }
];

export default function AdmissionsPage() {
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    programme: '',
    start_date: '',
    notes: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);
    try {
      await api('/admissions', {
        method: 'POST',
        body: JSON.stringify(form)
      });
      setMessage({ type: 'success', text: 'Your application has been submitted successfully! We will contact you soon.' });
      setForm({ full_name: '', email: '', phone: '', programme: '', start_date: '', notes: '' });
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Failed to submit application.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Admissions"
        subtitle="Apply to join VTILTC and start your journey to a brighter future."
        breadcrumb={['Home', 'Admissions']}
      />

      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          {/* Application Form */}
          <div>
            <SectionHeading
              center={false}
              eyebrow="Apply Online"
              title="Student Application"
              subtitle="Fill out the form below to apply for your chosen program."
            />

            <form onSubmit={handleSubmit} className="mt-8 space-y-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-soft">
              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-700">Full Name *</label>
                <input
                  type="text"
                  name="full_name"
                  required
                  value={form.full_name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none"
                  placeholder="Enter your full name"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-semibold text-gray-700">Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold text-gray-700">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none"
                    placeholder="+237 ..."
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-700">Programme</label>
                <select
                  name="programme"
                  value={form.programme}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none"
                >
                  <option value="">Select a programme</option>
                  <option>Artificial Intelligence</option>
                  <option>Graphic Design</option>
                  <option>Cloud Computing</option>
                  <option>Cybersecurity</option>
                  <option>Penetration Testing</option>
                  <option>Digital Marketing</option>
                  <option>Web Development</option>
                  <option>Software Engineering</option>
                  <option>Computer Networking</option>
                  <option>Data Analysis</option>
                  <option>Office Productivity</option>
                  <option>Entrepreneurship</option>
                  <option>IELTS / TOEFL Preparation</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-700">Preferred Start Date</label>
                <input
                  type="date"
                  name="start_date"
                  value={form.start_date}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-700">Additional Notes</label>
                <textarea
                  name="notes"
                  rows={3}
                  value={form.notes}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none"
                  placeholder="Any questions or additional information..."
                />
              </div>

              {message && (
                <div
                  className={
                    message.type === 'success'
                      ? 'rounded-xl bg-green-50 p-4 text-sm text-green-700'
                      : 'rounded-xl bg-red-50 p-4 text-sm text-red-700'
                  }
                >
                  {message.text}
                </div>
              )}

              <button type="submit" disabled={submitting} className="btn-primary w-full !py-4">
                {submitting ? 'Submitting...' : 'Submit Application'}
              </button>
            </form>
          </div>

          {/* Requirements & Info */}
          <div className="space-y-8">
            <div className="card !p-8">
              <h3 className="text-xl font-bold text-brand-800">Admission Requirements</h3>
              <ul className="mt-4 space-y-3">
                {requirements.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="mt-0.5 text-brand-600">✓</span> {r}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card !p-8">
              <h3 className="text-xl font-bold text-brand-800">Tuition Information</h3>
              <p className="mt-3 text-sm text-gray-600">
                Tuition fees vary by program and duration. We offer flexible payment
                plans and scholarship opportunities for deserving students.
              </p>
              <p className="mt-3 text-sm text-gray-600">
                Contact our admissions team for a detailed fee schedule and to learn
                about available scholarships.
              </p>
            </div>

            <div className="card !p-8">
              <h3 className="text-xl font-bold text-brand-800">What Happens Next?</h3>
              <div className="mt-4 space-y-4">
                {steps.map((s) => (
                  <div key={s.title} className="flex items-start gap-3">
                    <div className="text-2xl">{s.icon}</div>
                    <div>
                      <div className="font-semibold text-brand-800">{s.title}</div>
                      <p className="text-sm text-gray-500">{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-cream py-20">
        <div className="container-x">
          <SectionHeading eyebrow="FAQs" title="Frequently Asked Questions" />
          <div className="mx-auto mt-10 max-w-3xl space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-xl border border-gray-200 bg-white p-5">
                <summary className="flex cursor-pointer items-center justify-between font-semibold text-brand-800">
                  {f.q}
                  <span className="text-gold-500 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-sm text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
