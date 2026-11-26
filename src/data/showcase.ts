import type { LocalizedText } from '../i18n/types';

export interface ShowcaseSlide {
  id: string;
  icon: string;
  kicker: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  /** Small stat row rendered in the slide footer. */
  stats: Array<{ value: LocalizedText; label: LocalizedText }>;
}

/** Hero interactive carousel — core verticals + VIP concierge privileges. */
export const showcaseSlides: ShowcaseSlide[] = [
  {
    id: 'dental',
    icon: 'tooth',
    kicker: { en: 'Vertical 01', tr: 'Dikey 01' },
    title: { en: 'Dental Excellence', tr: 'Diş Estetiğinde Mükemmellik' },
    description: {
      en: 'Implants, porcelain veneers and full-mouth rehabilitation — planned digitally, crafted by master technicians.',
      tr: 'İmplantlar, porselen veneerler ve tam ağız rehabilitasyonu — dijital planlanır, usta teknisyenlerce işlenir.',
    },
    stats: [
      { value: { en: '3D', tr: '3D' }, label: { en: 'Guided planning', tr: 'Rehberli planlama' } },
      { value: { en: '2', tr: '2' }, label: { en: 'Visits avg.', tr: 'Ort. ziyaret' } },
    ],
  },
  {
    id: 'eye',
    icon: 'eye',
    kicker: { en: 'Vertical 02', tr: 'Dikey 02' },
    title: { en: 'Clarity of Vision', tr: 'Görüşte Netlik' },
    description: {
      en: 'Bladeless LASIK / SMILE and trifocal smart-lens surgery — free yourself from glasses with surgeon-led precision.',
      tr: 'Bıçaksız LASIK / SMILE ve trifokal akıllı lens cerrahisi — cerrah öncülüğünde hassasiyetle gözlükten kurtulun.',
    },
    stats: [
      { value: { en: 'Same-day', tr: 'Aynı gün' }, label: { en: 'Procedure', tr: 'Prosedür' } },
      { value: { en: '0', tr: '0' }, label: { en: 'Blades used', tr: 'Bıçak kullanımı' } },
    ],
  },
  {
    id: 'concierge',
    icon: 'vip',
    kicker: { en: 'The Difference', tr: 'Fark' },
    title: { en: 'VIP Concierge Privileges', tr: 'VIP Concierge Ayrıcalıkları' },
    description: {
      en: 'Private transfers, 5-star stays and a multilingual coordinator — hospitality that treats you as a guest, not a patient file.',
      tr: 'Özel transferler, 5 yıldızlı konaklama ve çok dilli koordinatör — sizi bir hasta dosyası değil, misafir gibi ağırlayan bir misafirperverlik.',
    },
    stats: [
      { value: { en: '24/7', tr: '7/24' }, label: { en: 'Concierge line', tr: 'Concierge hattı' } },
      { value: { en: 'VIP', tr: 'VIP' }, label: { en: 'End-to-end', tr: 'Uçtan uca' } },
    ],
  },
];
