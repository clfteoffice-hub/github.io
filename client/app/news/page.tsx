import { api } from '@/lib/api';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';

async function getNews() {
  try {
    const [news, events] = await Promise.all([
      api('/public/news'),
      api('/public/events')
    ]);
    return { news, events };
  } catch {
    return { news: [], events: [] };
  }
}

export const metadata = {
  title: 'News & Events',
  description:
    'Stay updated with the latest news, announcements and upcoming events from VTILTC.'
};

export default async function NewsPage() {
  const { news, events } = await getNews();

  return (
    <>
      <PageHeader
        title="News & Events"
        subtitle="Stay updated with the latest news, announcements and upcoming events."
        breadcrumb={['Home', 'News & Events']}
      />

      {/* Upcoming Events */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Events" title="Upcoming Events" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {events.map((e: any) => (
              <div key={e.id} className="card">
                <div className="flex items-center gap-3">
                  <span className="badge bg-gold-100 text-gold-700">
                    {new Date(e.event_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                  <span className="text-xs text-gray-400">{e.location}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-brand-800">{e.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{e.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <section className="bg-cream py-20">
        <div className="container-x">
          <SectionHeading eyebrow="News" title="Latest News & Announcements" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {news.map((n: any) => (
              <div key={n.id} className="card">
                <span className="text-xs font-semibold text-gold-600">
                  {new Date(n.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
                <h3 className="mt-2 text-lg font-bold text-brand-800">{n.title}</h3>
                <p className="mt-2 line-clamp-4 text-sm text-gray-500">{n.excerpt || n.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
