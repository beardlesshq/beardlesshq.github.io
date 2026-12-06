// Ventures built in the beardless dark factory.
// status: any of 'live', 'beta', 'building'. 'live' lights the signal.
export type Venture = {
  name: string;
  url: string;
  domain: string;
  status: ('live' | 'beta' | 'building')[];
  kind: string;
  summary: string;
};

export const ventures: Venture[] = [
  {
    name: 'backlap',
    url: 'https://backlap.com/',
    domain: 'backlap.com',
    status: ['live', 'beta'],
    kind: 'racing telemetry',
    summary:
      'pro-level racing tools for everyone: a live pit wall for the crew, a dash in the car and a debrief that explains every lap.',
  },
];
