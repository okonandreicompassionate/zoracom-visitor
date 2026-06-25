export const RETURNING_VISITOR = {
  id: 'v-001',
  name: 'John Doe',
  email: 'john.doe@example.com',
  phone: '08012345678',
  company: 'ABC Limited',
  type: 'returning',
  visitHistory: [
    { date: 'June 15, 2025', host: 'Sarah' },
    { date: 'June 20, 2025', host: 'Sarah' },
    { date: 'June 24, 2025', host: 'Sarah' },
  ],
};

export const VISITORS = [
  {
    id: 'v-001',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '08012345678',
    company: 'ABC Ltd',
    host: 'Sarah',
    time: '10:30 AM',
    type: 'returning',
    visitHistory: [
      { date: 'June 15, 2025', host: 'Sarah' },
      { date: 'June 20, 2025', host: 'Sarah' },
      { date: 'June 24, 2025', host: 'Sarah' },
    ],
  },
  {
    id: 'v-002',
    name: 'Jane Smith',
    email: 'jane@zenith.com',
    phone: '08023456789',
    company: 'Zenith',
    host: 'David',
    time: '11:05 AM',
    type: 'new',
    visitHistory: [],
  },
  {
    id: 'v-003',
    name: 'Mark Wilson',
    email: 'mark@mtn.com',
    phone: '08034567890',
    company: 'MTN',
    host: 'Victor',
    time: '11:30 AM',
    type: 'new',
    visitHistory: [],
  },
];

export const STATS = [
  { label: 'Total Visitors', value: 3, icon: 'users' },
  { label: 'Returning', value: 1, icon: 'refresh' },
  { label: 'New Today', value: 2, icon: 'user-plus' },
];

export const RETURNING_EMAIL = 'john.doe@example.com';
