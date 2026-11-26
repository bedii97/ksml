import type { LocalizedText } from '../i18n/types';

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  MODULAR MEDICAL VERTICALS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Adding a brand-new branch (e.g. Plastic & Reconstructive Surgery, hair
 *  transplantation, aesthetic medicine) requires ONLY appending a new object
 *  to `verticals` below (or moving an entry from `futureVerticals`). No layout
 *  or component refactor is needed — the showcase grid, filters, tilt cards and
 *  detail drawers all render from this schema.
 *
 *  Each localized string accepts any locale code; `local(locale, text)`
 *  resolves the best available language and falls back gracefully.
 */

export interface Treatment {
  slug: string;
  /** Icon key resolved by `src/components/ui/Icon.astro`. */
  icon: string;
  name: LocalizedText;
  summary: LocalizedText;
  /** Bulleted detail points shown in the treatment drawer. */
  details: LocalizedText[];
  /** Small mono metric, e.g. "2 visits" / "Same day". */
  meta: LocalizedText;
}

export interface Vertical {
  id: string;
  icon: string;
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  /** Accent hue used for tinting the vertical's cards. */
  accent: 'gold' | 'champagne' | 'slate';
  treatments: Treatment[];
}

export const verticals: Vertical[] = [
  {
    id: 'dental',
    icon: 'tooth',
    accent: 'gold',
    name: { en: 'Dental Treatments', tr: 'Diş Tedavileri' },
    tagline: {
      en: 'Digital smile design & implantology',
      tr: 'Dijital gülüş tasarımı & implantoloji',
    },
    description: {
      en: 'Aesthetic and restorative dentistry delivered by internationally accredited partner clinics — from single implants to full-mouth rehabilitation.',
      tr: 'Uluslararası akredite partner kliniklerde sunulan estetik ve restoratif diş hekimliği — tek implanttan tam ağız rehabilitasyonuna.',
    },
    treatments: [
      {
        slug: 'dental-implantology',
        icon: 'implant',
        name: { en: 'Dental Implantology', tr: 'Dental İmplantoloji' },
        summary: {
          en: 'Titanium implants for a permanent, natural foundation — planned in 3D and placed with guided precision.',
          tr: 'Kalıcı ve doğal bir temel için titanyum implantlar — 3D planlama ve rehberli hassasiyetle yerleştirilir.',
        },
        details: [
          {
            en: '3D CBCT diagnostics and digital surgical planning',
            tr: '3D CBCT teşhis ve dijital cerrahi planlama',
          },
          {
            en: 'Premium Swiss / German implant systems',
            tr: 'Premium İsviçre / Alman implant sistemleri',
          },
          {
            en: 'Same-day temporary crowns when indicated',
            tr: 'Uygun vakalarda aynı gün geçici kronlar',
          },
        ],
        meta: { en: '2–3 visits', tr: '2–3 ziyaret' },
      },
      {
        slug: 'digital-smile-design-veneers',
        icon: 'smile',
        name: {
          en: 'Digital Smile Design & Porcelain Veneers',
          tr: 'Dijital Gülüş Tasarımı & Porselen Veneer',
        },
        summary: {
          en: 'A bespoke smile previewed digitally before a single tooth is touched — then crafted in ultra-thin porcelain.',
          tr: 'Tek bir dişe dokunmadan önce dijital ortamda önizlenen size özel gülüş — ardından ultra ince porselenden işlenir.',
        },
        details: [
          {
            en: 'Digital mock-up you approve before treatment',
            tr: 'Tedavi öncesi onayladığınız dijital prova',
          },
          {
            en: 'Hand-layered E.max porcelain veneers',
            tr: 'El katmanlı E.max porselen veneerler',
          },
          {
            en: 'Minimal-prep, natural translucency',
            tr: 'Minimal preparasyon, doğal ışık geçirgenliği',
          },
        ],
        meta: { en: '2 visits', tr: '2 ziyaret' },
      },
      {
        slug: 'full-mouth-rehabilitation',
        icon: 'rehab',
        name: {
          en: 'Full-Mouth Rehabilitation',
          tr: 'Tam Ağız Rehabilitasyonu',
        },
        summary: {
          en: 'A complete functional and aesthetic rebuild for worn, missing or failing dentition — one coordinated plan.',
          tr: 'Aşınmış, eksik veya sorunlu dişler için eksiksiz bir fonksiyonel ve estetik yeniden yapılandırma — tek koordineli plan.',
        },
        details: [
          {
            en: 'Implant-supported fixed prosthetics',
            tr: 'İmplant destekli sabit protezler',
          },
          {
            en: 'Occlusion and function fully restored',
            tr: 'Oklüzyon ve fonksiyon tamamen restore edilir',
          },
          {
            en: 'Coordinated by a multidisciplinary team',
            tr: 'Çok disiplinli bir ekip tarafından koordine edilir',
          },
        ],
        meta: { en: '3–6 visits', tr: '3–6 ziyaret' },
      },
    ],
  },
  {
    id: 'eye',
    icon: 'eye',
    accent: 'champagne',
    name: { en: 'Eye Care / Ophthalmology', tr: 'Göz Sağlığı / Oftalmoloji' },
    tagline: {
      en: 'Laser vision correction & lens surgery',
      tr: 'Lazer görme düzeltme & lens cerrahisi',
    },
    description: {
      en: 'Advanced laser and lens procedures to free you from glasses — performed with cutting-edge diagnostics and surgeon-led care.',
      tr: 'Sizi gözlükten kurtaracak ileri lazer ve lens prosedürleri — son teknoloji teşhis ve cerrah öncülüğünde bakım ile gerçekleştirilir.',
    },
    treatments: [
      {
        slug: 'lasik-smile-laser',
        icon: 'laser',
        name: {
          en: 'LASIK / SMILE Laser Vision Correction',
          tr: 'LASIK / SMILE Lazer Görme Düzeltme',
        },
        summary: {
          en: 'Bladeless, all-laser correction for myopia, hyperopia and astigmatism — with rapid visual recovery.',
          tr: 'Miyop, hipermetrop ve astigmat için bıçaksız, tam lazer düzeltme — hızlı görsel iyileşme ile.',
        },
        details: [
          {
            en: 'Femtosecond laser, blade-free technique',
            tr: 'Femtosaniye lazer, bıçaksız teknik',
          },
          {
            en: 'Comprehensive pre-op corneal mapping',
            tr: 'Kapsamlı ameliyat öncesi kornea haritalama',
          },
          {
            en: 'Most patients resume activity within days',
            tr: 'Çoğu hasta birkaç gün içinde günlük hayata döner',
          },
        ],
        meta: { en: 'Same day', tr: 'Aynı gün' },
      },
      {
        slug: 'smart-lens-trifocal-cataract',
        icon: 'lens',
        name: {
          en: 'Smart Lens / Trifocal Cataract Surgery',
          tr: 'Akıllı Lens / Trifokal Katarakt Cerrahisi',
        },
        summary: {
          en: 'Premium trifocal and extended-depth lenses that restore distance, intermediate and near vision in a single procedure.',
          tr: 'Tek bir prosedürde uzak, orta ve yakın görüşü geri kazandıran premium trifokal ve genişletilmiş alan derinliği lensleri.',
        },
        details: [
          {
            en: 'Trifocal & EDOF premium lens options',
            tr: 'Trifokal & EDOF premium lens seçenekleri',
          },
          {
            en: 'Micro-incision, sutureless technique',
            tr: 'Mikro kesi, dikişsiz teknik',
          },
          {
            en: 'Reduces dependence on glasses',
            tr: 'Gözlük bağımlılığını azaltır',
          },
        ],
        meta: { en: '1 visit', tr: '1 ziyaret' },
      },
    ],
  },
];

/**
 * Future verticals — rendered as elegant "coming soon" markers. To launch one,
 * move it into `verticals` above and add its `treatments`. Nothing else changes.
 */
export const futureVerticals: Array<
  Pick<Vertical, 'id' | 'icon' | 'name' | 'tagline' | 'accent'>
> = [
  {
    id: 'plastic-surgery',
    icon: 'sculpt',
    accent: 'slate',
    name: { en: 'Plastic & Reconstructive Surgery', tr: 'Plastik & Rekonstrüktif Cerrahi' },
    tagline: { en: 'Aesthetic & reconstructive', tr: 'Estetik & rekonstrüktif' },
  },
  {
    id: 'hair-transplant',
    icon: 'hair',
    accent: 'slate',
    name: { en: 'Hair Transplantation', tr: 'Saç Ekimi' },
    tagline: { en: 'FUE & DHI restoration', tr: 'FUE & DHI restorasyonu' },
  },
  {
    id: 'aesthetic-medicine',
    icon: 'sparkle',
    accent: 'slate',
    name: { en: 'Aesthetic Medicine', tr: 'Estetik Tıp' },
    tagline: { en: 'Non-surgical rejuvenation', tr: 'Cerrahi dışı gençleştirme' },
  },
];
