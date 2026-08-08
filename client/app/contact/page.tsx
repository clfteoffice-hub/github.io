'use client';

import { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';

const contactInfo = [
  { icon: '📍', title: 'Address', lines: ['Bamenda, Cameroon', 'North-West Region'] },
  { icon: '📧', title: 'Email', lines: ['info@vtiltc.org', 'admissions@vtiltc.org'] },
  { icon: '📞', title: 'Phone', lines: ['+237 123 456 789', '+237 987 654 321'] },
  { icon: '🕐', title: 'Office Hours', lines: ['Mon-Fri: 8AM - 6PM', 'Sat: 9AM - 2PM'] }
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="We'd love to hear from you. Get in touch with us today."
        breadcrumb={['Home', 'Contact']}
      />

      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          {/* Contact Info */}
          <div>
            <SectionHeading
              center={false}
              eyebrow="Get in Touch"
              title="Contact Information"
              subtitle="Have questions about our programs? Need help with registration? Reach out using any of the methods below."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {contactInfo.map((c) => (
                <div key={c.title} className="card">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-2xl">
                    {c.icon}
                  </div>
                  <h4 className="mt-3 font-bold text-brand-800">{c.title}</h4>
                  {c.lines.map((l, i) => (
                    <p key={i} className="text-sm text-gray-500">{l}</p>
                  ))}
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-gray-100 shadow-soft">
              <div className="flex h-64 items-center justify-center bg-gradient-to-br from-brand-50 to-gold-50">
                <div className="text-center">
                  <div className="text-4xl">📍</div>
                  <p className="mt-2 text-sm font-semibold text-brand-800">Bamenda, Cameroon</p>
                  <p className="text-xs text-gray-500">Google Maps embed placeholder</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card !p-8">
            <h3 className="text-xl font-bold text-brand-800">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-700">Your Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none"
                  placeholder="Enter your name"
                />
              </div>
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
                <label className="mb-1 block text-sm font-semibold text-gray-700">Subject *</label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none"
                  placeholder="What is this about?"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold text-gray-700">Message *</label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none"
                  placeholder="How can we help you?"
                />
              </div>

              {sent && (
                <div className="rounded-xl bg-green-50 p-4 text-sm text-green-700">
                  Thank you for your message! We will get back to you soon.
                </div>
              )}

              <button type="submit" className="btn-primary w-full !py-4">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
