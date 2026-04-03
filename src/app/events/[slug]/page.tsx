import { fetchEventBySlug } from '@/lib/fetchers';
import { Event } from '@/types';

type Props = {
  params: { slug: string };
};

export default async function EventPage({ params }: Props) {
  const event: Event | null = await fetchEventBySlug(params.slug);

  if (!event) {
    return <div className="p-8">Event not found</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">{event.title}</h1>
      <p className="text-gray-600">
        {event.date ? new Date(event.date).toLocaleDateString() : ''}
      </p>

      <div className="mt-4">
        <h2 className="text-2xl font-semibold">Description</h2>
        <p>{event.description}</p>
      </div>

      <div className="mt-4">
        <h2 className="text-2xl font-semibold">Speaker</h2>
        <p>{event.speaker?.name ?? 'TBA'}</p>
        <p className="text-gray-600">{event.speaker?.bio ?? ''}</p>
      </div>
    </div>
  );
}