import type { LocalizedText } from '../i18n/types';

export interface Standard {
  icon: string;
  title: LocalizedText;
  description: LocalizedText;
  /** Animated counter metric (value is the final number). */
  metric: {
    value: number;
    prefix?: string;
    suffix?: string;
    label: LocalizedText;
  };
}

/** Why discerning patients trust KSMileStudio's curated network. */
export const standards: Standard[] = [
  {
    icon: 'shield',
    title: { en: 'Accredited Partner Clinics', tr: 'Akredite Partner Klinikler' },
    description: {
      en: 'Every clinic is internationally accredited (JCI / ISO) and re-audited by our team before and during your care.',
      tr: 'Her klinik uluslararası akreditasyona (JCI / ISO) sahiptir ve bakımınız öncesinde ve sırasında ekibimizce yeniden denetlenir.',
    },
    metric: { value: 40, suffix: '+', label: { en: 'vetted clinics', tr: 'doğrulanmış klinik' } },
  },
  {
    icon: 'package',
    title: { en: 'Transparent All-Inclusive Packages', tr: 'Şeffaf Her Şey Dahil Paketler' },
    description: {
      en: 'One fixed, written quote covering treatment, transfers and accommodation — no hidden costs, ever.',
      tr: 'Tedavi, transfer ve konaklamayı kapsayan tek, yazılı ve sabit teklif — asla gizli maliyet yok.',
    },
    metric: { value: 100, suffix: '%', label: { en: 'transparent pricing', tr: 'şeffaf fiyatlandırma' } },
  },
  {
    icon: 'translator',
    title: { en: 'Multilingual Medical Coordinators', tr: 'Çok Dilli Medikal Koordinatörler' },
    description: {
      en: 'A dedicated coordinator fluent in your language stays with you through every appointment, transfer and follow-up.',
      tr: 'Dilinizi konuşan, size atanmış bir koordinatör her randevu, transfer ve takipte yanınızda olur.',
    },
    metric: { value: 12, suffix: '+', label: { en: 'languages spoken', tr: 'konuşulan dil' } },
  },
  {
    icon: 'vip',
    title: { en: 'End-to-End VIP Logistics', tr: 'Uçtan Uca VIP Lojistik' },
    description: {
      en: 'Private airport transfers, 5-star stays and concierge hospitality — orchestrated down to the last detail.',
      tr: 'Özel havalimanı transferleri, 5 yıldızlı konaklama ve concierge misafirperverliği — en ince ayrıntısına kadar yönetilir.',
    },
    metric: { value: 5000, suffix: '+', label: { en: 'journeys delivered', tr: 'tamamlanan yolculuk' } },
  },
];

/** Marquee / ticker band text. */
export const tickerItems: LocalizedText[] = [
  { en: 'JCI Accredited', tr: 'JCI Akreditasyonlu' },
  { en: 'VIP Transfers', tr: 'VIP Transferler' },
  { en: 'Digital Smile Design', tr: 'Dijital Gülüş Tasarımı' },
  { en: 'Precision Ophthalmology', tr: 'Hassas Oftalmoloji' },
  { en: '5-Star Accommodation', tr: '5 Yıldızlı Konaklama' },
  { en: 'Multilingual Concierge', tr: 'Çok Dilli Concierge' },
];
