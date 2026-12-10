// Schedule data for DATARA '27 (Asia/Kolkata).
// Follows Schedule props contract: { groups: [{ dateLabel, items }], isEmpty }

export const INITIAL_SCHEDULE = {
  isEmpty: false,
  groups: [
    {
      dateLabel: '14 December 2026',
      items: [
        {
          id: 'sched-launch',
          title: "DATARA '27 Official Launch",
          startTime: 'TBD',
          endTime: 'TBD',
          venue: 'TBD',
          description: 'Official launch of DATARA ’27.',
        },
      ],
    },
    {
      dateLabel: '15 December 2026 onwards',
      items: [
        {
          id: 'sched-preevents',
          title: 'Technical Pre-events Begin',
          startTime: 'TBD',
          endTime: 'TBD',
          venue: 'TBD',
          description: 'Series of technical competitions and collaborative challenges.',
        },
      ],
    },
    {
      dateLabel: '16 January 2027 — Main Day',
      items: [
        {
          id: 'sched-dept-day',
          title: 'Department Day & Women in Excellence',
          startTime: '10:00 AM',
          endTime: '1:00 PM',
          venue: 'TBD',
          description: 'Departmental celebration and five-category Women in Excellence award ceremony.',
        },
        {
          id: 'sched-proshow',
          title: 'Pro Show — Live Musical Performance',
          startTime: '2:00 PM',
          endTime: '3:00 PM',
          venue: 'TBD',
          description: 'Live musical performance. Artist and access details TBD.',
        },
      ],
    },
  ],
};
