import React, { useMemo } from 'react';
import EventCard from '../components/EventCard';
import { useEvents } from '../hooks/useDataraData';

/**
 * Event cards with a computed status.
 *
 * `cards` is Person 1's design content (title, summary, poster, route...). For
 * each card, the matching published event (same slug) supplies the status:
 * Upcoming, Live, Completed, or TBD when the end time is not known. Cards with
 * no matching event keep the status they were written with. While the data is
 * loading, or if it fails, the cards render unchanged, so the page never blanks.
 */
export default function EventCardsContainer({ cards }) {
  const { events, status } = useEvents();

  const bySlug = useMemo(() => new Map(events.map((event) => [event.slug, event])), [events]);

  return cards.map((card) => {
    const live = status === 'ready' ? bySlug.get(card.slug) : null;
    return <EventCard key={card.id} event={live ? { ...card, status: live.timingLabel } : card} />;
  });
}
