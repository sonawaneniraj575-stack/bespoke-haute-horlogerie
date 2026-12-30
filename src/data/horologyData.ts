export interface CalloutSpec {
  id: string;
  label: string;
  value: string;
  note: string;
  /** SVG path coordinates inside a 1000 x 640 overlay viewBox */
  target: { x: number; y: number };
  elbow: { x: number; y: number };
  end: { x: number; y: number };
  /** Horizontal alignment relative to end.x */
  align: 'left' | 'right';
}

export interface ExplodedStage {
  index: number;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  metricLabel: string;
  metricValue: string;
  secondaryMetricLabel: string;
  secondaryMetricValue: string;
  callouts: CalloutSpec[];
}

export const EXPLODED_STAGES: ExplodedStage[] = [
  {
    index: 0,
    code: '01',
    title: 'THE DIAL',
    subtitle: 'Smoked Guilloché Architecture',
    description:
      'Engine-turned by hand on a nineteenth-century rose engine, the anthracite plate absorbs stray light so only eighteen-karat rose gold facets register.',
    image: '/images/stage-dial.jpg',
    alt: 'Macro orthographic view of the Vanderbilt Genève smoked charcoal guilloché dial',
    metricLabel: 'SURFACE FINISH',
    metricValue: 'HAND GUILLOCHÉ',
    secondaryMetricLabel: 'INDICES',
    secondaryMetricValue: '18K ROSE GOLD',
    callouts: [
      {
        id: 'dial-indices',
        label: 'APPLIED INDICES',
        value: '5N Rose Gold · Faceted',
        note: 'Diamond-milled at 45° for low-light legibility',
        target: { x: 404, y: 206 },
        elbow: { x: 288, y: 150 },
        end: { x: 145, y: 150 },
        align: 'left',
      },
      {
        id: 'dial-aperture',
        label: 'TOURBILLON APERTURE',
        value: 'Ø 11.4 mm Beveled Well',
        note: 'Inner wall hand-chamfered and mirror-lapped',
        target: { x: 540, y: 408 },
        elbow: { x: 678, y: 472 },
        end: { x: 848, y: 472 },
        align: 'right',
      },
    ],
  },
  {
    index: 1,
    code: '02',
    title: 'TOURBILLON CAGE',
    subtitle: '60-Second Flying Escapement',
    description:
      'Suspended without an upper bridge, sixty-three Grade-5 titanium and rose gold elements rotate once every minute at a total mass of 0.29 grams.',
    image: '/images/stage-tourbillon.jpg',
    alt: 'Extreme macro photography of the Vanderbilt Genève flying tourbillon cage',
    metricLabel: 'CAGE MASS',
    metricValue: '0.29 GRAMS',
    secondaryMetricLabel: 'FREQUENCY',
    secondaryMetricValue: '21,600 VPH',
    callouts: [
      {
        id: 'cage-balance',
        label: 'FREE-SPRUNG BALANCE',
        value: 'Variable Inertia · 3.0 Hz',
        note: 'Six rose gold timing poising screws',
        target: { x: 432, y: 244 },
        elbow: { x: 300, y: 162 },
        end: { x: 140, y: 162 },
        align: 'left',
      },
      {
        id: 'cage-jewel',
        label: 'PIVOT BEARING',
        value: 'Synthetic Ruby Chaton',
        note: 'Mounted atop ceramic ball-bearing architecture',
        target: { x: 530, y: 344 },
        elbow: { x: 688, y: 438 },
        end: { x: 850, y: 438 },
        align: 'right',
      },
    ],
  },
  {
    index: 2,
    code: '03',
    title: 'SAPPHIRE CASEBACK',
    subtitle: 'Calibre VG-01 Rear Architecture',
    description:
      'Viewed beneath box-domed anti-reflective sapphire, smoked maillechort bridges display parallel Côtes de Genève over hand-spotted perlage plates.',
    image: '/images/stage-caseback.jpg',
    alt: 'Macro view of the Vanderbilt Genève exhibition sapphire caseback movement',
    metricLabel: 'POWER RESERVE',
    metricValue: '72 HOURS',
    secondaryMetricLabel: 'COMPONENTS',
    secondaryMetricValue: '312 PARTS',
    callouts: [
      {
        id: 'back-bridges',
        label: 'SMOKED BRIDGES',
        value: 'Côtes de Genève · Anglage',
        note: 'Ruthenium-treated German silver plate',
        target: { x: 422, y: 222 },
        elbow: { x: 282, y: 148 },
        end: { x: 142, y: 148 },
        align: 'left',
      },
      {
        id: 'back-barrels',
        label: 'TWIN BARRELS',
        value: 'Series-Coupled Mainsprings',
        note: 'Constant torque delivery across three full days',
        target: { x: 568, y: 378 },
        elbow: { x: 702, y: 458 },
        end: { x: 850, y: 458 },
        align: 'right',
      },
    ],
  },
  {
    index: 3,
    code: '04',
    title: 'FULL ASSEMBLY',
    subtitle: 'Monobloc Smoked Titanium',
    description:
      'Every component returns into a 9.8-millimeter vault of brushed Grade-5 titanium and rose gold—regulated across six positions for fourteen days.',
    image: '/images/stage-assembly.jpg',
    alt: 'Macro studio photograph of the fully assembled Vanderbilt Genève tourbillon timepiece',
    metricLabel: 'CASE PROFILE',
    metricValue: '40.5 × 9.8 MM',
    secondaryMetricLabel: 'EDITION',
    secondaryMetricValue: '24 NUMBERED',
    callouts: [
      {
        id: 'asm-case',
        label: 'MIDDLE CASE',
        value: 'Grade-5 Smoked Titanium',
        note: 'Linear satin flanks with mirror chamfered lugs',
        target: { x: 382, y: 248 },
        elbow: { x: 256, y: 170 },
        end: { x: 132, y: 170 },
        align: 'left',
      },
      {
        id: 'asm-crystal',
        label: 'DOMED SAPPHIRE',
        value: 'Mohs 9 · Dual AR Coating',
        note: '0.02 mm tolerance gasketed vault seal',
        target: { x: 604, y: 368 },
        elbow: { x: 726, y: 446 },
        end: { x: 856, y: 446 },
        align: 'right',
      },
    ],
  },
];

export const SPEC_TICKER_ITEMS = [
  { label: 'CALIBRE', value: 'VG-01 MANUAL' },
  { label: 'FREQUENCY', value: '21,600 VPH / 3.0 HZ' },
  { label: 'POWER RESERVE', value: '72 HOURS' },
  { label: 'TOURBILLON CAGE', value: '0.29 G TITANIUM' },
  { label: 'COMPONENTS', value: '312 HAND-FINISHED' },
  { label: 'JEWELS', value: '31 SYNTHETIC RUBIES' },
  { label: 'DIMENSIONS', value: '40.5 MM × 9.8 MM' },
  { label: 'WATER RESISTANCE', value: '3 ATM / 30 M' },
  { label: 'ALLOCATION', value: '24 PIECES WORLDWIDE' },
  { label: 'CERTIFICATION', value: 'POINÇON DE GENÈVE' },
];

export const FINISHING_DISCIPLINES = [
  { name: 'Interior Anglage (42 sharp corners)', hours: 148, share: 36 },
  { name: 'Côtes de Genève & Perlage', hours: 94, share: 23 },
  { name: 'Black Polishing (Speculaire)', hours: 86, share: 21 },
  { name: 'Engine-Turned Guilloché Dial', hours: 52, share: 13 },
  { name: 'Chronometric Regulation (6 pos.)', hours: 30, share: 7 },
];

export const SALONS = [
  {
    id: 'geneva',
    city: 'Geneva',
    address: 'Rue du Rhône 42, 1204 Genève',
    note: 'Manufacture Vault & Private Salon',
  },
  {
    id: 'zurich',
    city: 'Zurich',
    address: 'Bahnhofstrasse 64, 8001 Zürich',
    note: 'By Written Appointment',
  },
  {
    id: 'london',
    city: 'London',
    address: '19 Mount Street, Mayfair',
    note: 'Private Collector Room',
  },
  {
    id: 'courier',
    city: 'Private Dossier',
    address: 'Armored Courier Presentation',
    note: 'Global Discreet Dispatch',
  },
];

export const EDITIONS = [
  {
    id: 'vg01-ti',
    ref: 'REF. VG-01.TI',
    name: 'Smoked Titanium',
    allocation: '16 Pieces · 3 Unassigned',
  },
  {
    id: 'vg01-rg',
    ref: 'REF. VG-01.RG',
    name: '18k Rose Gold',
    allocation: '8 Pieces · 1 Unassigned',
  },
];
