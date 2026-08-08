import { api } from '@/lib/api';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';

async function getGallery() {
  try {
    return await api('/public/gallery');
  } catch {
    return [];
  }
}

export const metadata = {
  title: 'Gallery',
  description:
    'Explore photos of the VTILTC campus, graduation ceremonies, workshops, training sessions and events.'
};

const placeholders = [
  { title: 'Campus', icon: '🏫', category: 'campus' },
  { title: 'Graduation', icon: '🎓', category: 'graduation' },
  { title: 'Workshops', icon: '🛠️', category: 'workshops' },
  { title: 'Training Sessions', icon: '💻', category: 'training' },
  { title: 'Computer Labs', icon: '🖥️', category: 'labs' },
  { title: 'Events', icon: '🎉', category: 'events' }
];

export default async function GalleryPage() {
  const gallery = await getGallery();

  return (
    <>
      <PageHeader
        title="Gallery"
        subtitle="A glimpse into life at VTILTC."
        breadcrumb={['Home', 'Gallery']}
      />

      <section className="py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Campus"
            title="Moments at VTILTC"
            subtitle="Explore our facilities, training sessions, workshops and events."
          />

          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
            {gallery.length > 0
              ? gallery.map((g: any) => (
                  <div key={g.id} className="group relative aspect-square overflow-hidden rounded-2xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={g.image}
                      alt={g.title || 'Gallery image'}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                    {g.title && (
                      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
                        <span className="text-sm font-semibold text-white">{g.title}</span>
                      </div>
                    )}
                  </div>
                ))
              : placeholders.map((p, i) => (
                  <div key={i} className="flex aspect-square flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-gold-50 text-center">
                    <div className="text-5xl">{p.icon}</div>
                    <div className="mt-3 font-semibold text-brand-800">{p.title}</div>
                  </div>
                ))}
          </div>
        </div>
      </section>
    </>
  );
}
