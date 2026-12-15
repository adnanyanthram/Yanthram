import { Lang } from '../utils/whatsapp';

export interface KeralaDistrict {
  id: string;
  code: string;
  name: Record<Lang, string>;
  /** Coordinates within the 360x640 Kerala SVG coordinate system */
  x: number;
  y: number;
  labelAlign: 'left' | 'right';
}

/**
 * All 14 districts of Kerala ordered North -> South
 * Coordinates mapped accurately along Kerala's north-west to south-east coastline & Western Ghats spine.
 */
export const KERALA_DISTRICTS: KeralaDistrict[] = [
  {
    id: 'kasaragod',
    code: 'KL-14',
    name: { ml: 'കാസർഗോഡ്', en: 'Kasaragod', hi: 'कासरगोड' },
    x: 92,
    y: 52,
    labelAlign: 'right',
  },
  {
    id: 'kannur',
    code: 'KL-13',
    name: { ml: 'കണ്ണൂർ', en: 'Kannur', hi: 'कन्नूर' },
    x: 112,
    y: 102,
    labelAlign: 'left',
  },
  {
    id: 'wayanad',
    code: 'KL-12',
    name: { ml: 'വയനാട്', en: 'Wayanad', hi: 'वायनाड' },
    x: 162,
    y: 128,
    labelAlign: 'right',
  },
  {
    id: 'kozhikode',
    code: 'KL-11',
    name: { ml: 'കോഴിക്കോട്', en: 'Kozhikode', hi: 'कोझिकोड' },
    x: 124,
    y: 168,
    labelAlign: 'left',
  },
  {
    id: 'malappuram',
    code: 'KL-10',
    name: { ml: 'മലപ്പുറം', en: 'Malappuram', hi: 'मलप्पुरम' },
    x: 158,
    y: 214,
    labelAlign: 'right',
  },
  {
    id: 'palakkad',
    code: 'KL-09',
    name: { ml: 'പാലക്കാട്', en: 'Palakkad', hi: 'पलक्कड़' },
    x: 204,
    y: 256,
    labelAlign: 'right',
  },
  {
    id: 'thrissur',
    code: 'KL-08',
    name: { ml: 'തൃശ്ശൂർ', en: 'Thrissur', hi: 'त्रिशूर' },
    x: 162,
    y: 294,
    labelAlign: 'left',
  },
  {
    id: 'ernakulam',
    code: 'KL-07',
    name: { ml: 'എറണാകുളം', en: 'Ernakulam', hi: 'एर्नाकुलम' },
    x: 178,
    y: 354,
    labelAlign: 'left',
  },
  {
    id: 'idukki',
    code: 'KL-06',
    name: { ml: 'ഇടുക്കി', en: 'Idukki', hi: 'इडुक्की' },
    x: 238,
    y: 386,
    labelAlign: 'right',
  },
  {
    id: 'kottayam',
    code: 'KL-05',
    name: { ml: 'കോട്ടയം', en: 'Kottayam', hi: 'कोट्टायम' },
    x: 198,
    y: 418,
    labelAlign: 'right',
  },
  {
    id: 'alappuzha',
    code: 'KL-04',
    name: { ml: 'ആലപ്പുഴ', en: 'Alappuzha', hi: 'अलप्पुझा' },
    x: 168,
    y: 446,
    labelAlign: 'left',
  },
  {
    id: 'pathanamthitta',
    code: 'KL-03',
    name: { ml: 'പത്തനംതിട്ട', en: 'Pathanamthitta', hi: 'पत्तनमथिट्टा' },
    x: 226,
    y: 472,
    labelAlign: 'right',
  },
  {
    id: 'kollam',
    code: 'KL-02',
    name: { ml: 'കൊല്ലം', en: 'Kollam', hi: 'कोल्लम' },
    x: 206,
    y: 522,
    labelAlign: 'left',
  },
  {
    id: 'thiruvananthapuram',
    code: 'KL-01',
    name: { ml: 'തിരുവനന്തപുരം', en: 'Thiruvananthapuram', hi: 'तिरुवनंतपुरम' },
    x: 232,
    y: 582,
    labelAlign: 'left',
  },
];
