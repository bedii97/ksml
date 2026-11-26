import type { LocalizedText } from '../i18n/types';

export interface JourneyStep {
  number: string;
  icon: string;
  title: LocalizedText;
  description: LocalizedText;
  points: LocalizedText[];
}

/** The 4-stage concierge journey (How It Works). */
export const journeySteps: JourneyStep[] = [
  {
    number: '01',
    icon: 'doc',
    title: {
      en: 'Online Medical Assessment & Clinic Matching',
      tr: 'Online Medikal Değerlendirme & Klinik Eşleştirme',
    },
    description: {
      en: 'Share your case through a confidential consultation. We review your history, answer questions and match you with the most suitable accredited clinic and surgeon.',
      tr: 'Vakanızı gizli bir konsültasyonla paylaşın. Geçmişinizi inceler, sorularınızı yanıtlar ve sizi en uygun akredite klinik ve cerrahla eşleştiririz.',
    },
    points: [
      { en: 'Confidential case review', tr: 'Gizli vaka incelemesi' },
      { en: 'Accredited clinic matching', tr: 'Akredite klinik eşleştirmesi' },
      { en: 'Transparent pricing', tr: 'Şeffaf fiyatlandırma' },
    ],
  },
  {
    number: '02',
    icon: 'plan',
    title: {
      en: 'Tailored Treatment & Travel Plan',
      tr: 'Size Özel Tedavi & Seyahat Planı',
    },
    description: {
      en: 'Receive a personalised itinerary: treatment timeline, surgeon selection, flight guidance and a fixed, all-inclusive package — no surprises.',
      tr: 'Kişisel bir program edinin: tedavi takvimi, cerrah seçimi, uçuş rehberliği ve sabit, her şey dahil paket — sürpriz yok.',
    },
    points: [
      { en: 'Personalised itinerary', tr: 'Kişisel seyahat programı' },
      { en: 'All-inclusive package', tr: 'Her şey dahil paket' },
      { en: 'Visa & flight support', tr: 'Vize & uçuş desteği' },
    ],
  },
  {
    number: '03',
    icon: 'vip',
    title: {
      en: 'VIP Arrival, Transfer & Partner Clinic Care',
      tr: 'VIP Karşılama, Transfer & Partner Klinik Bakımı',
    },
    description: {
      en: 'Land to a private transfer and 5-star accommodation. A multilingual coordinator accompanies you to every appointment and treatment.',
      tr: 'Özel transfer ve 5 yıldızlı konaklama ile karşılanın. Çok dilli bir koordinatör her randevu ve tedavide size eşlik eder.',
    },
    points: [
      { en: 'Private VIP transfers', tr: 'Özel VIP transferler' },
      { en: '5-star accommodation', tr: '5 yıldızlı konaklama' },
      { en: 'Multilingual coordinator', tr: 'Çok dilli koordinatör' },
    ],
  },
  {
    number: '04',
    icon: 'aftercare',
    title: {
      en: 'Aftercare & Follow-up',
      tr: 'Sonraki Bakım & Takip',
    },
    description: {
      en: 'Care does not end at departure. We coordinate remote follow-ups with your clinic and remain available long after you return home.',
      tr: 'Bakım ayrılışla bitmez. Kliniğinizle uzaktan takipleri koordine eder, eve döndükten çok sonra bile yanınızda oluruz.',
    },
    points: [
      { en: 'Remote follow-ups', tr: 'Uzaktan takipler' },
      { en: 'Dedicated aftercare line', tr: 'Özel bakım hattı' },
      { en: 'Lifetime support', tr: 'Ömür boyu destek' },
    ],
  },
];
