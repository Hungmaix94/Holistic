export interface VisualBaseline {
  name: string;
  scope: string;
  enabled: {
    geometry: boolean;
  };
}

export const visualBaselines: VisualBaseline[] = [
  {
    name: 'header',
    scope: 'section',
    enabled: { geometry: true },
  },
  {
    name: 'footer',
    scope: 'section',
    enabled: { geometry: true },
  },
];
