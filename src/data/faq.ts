export interface StudioFaqItem {
  id: string;
  question: string;
  answer: string;
  regionTag: string;
}

export const STUDIO_FAQS: StudioFaqItem[] = [
  {
    id: 'bandra-mumbai-interiors',
    regionTag: 'Bandra & Mumbai',
    question: 'Does M.A.D Studio provide luxury interior design services in Bandra and South Mumbai?',
    answer:
      'Yes. Led by Principal Architect Muddassir Haque from our Lower Parel studio in Mumbai, M.A.D Studio designs and executes luxury residential interiors, sea-facing apartments, penthouses, restaurants, and corporate offices across Bandra West, Pali Hill, Khar, Worli, Juhu, Goregaon, and South Mumbai.'
  },
  {
    id: 'lonavala-karjat-villas',
    regionTag: 'Lonavala & Karjat',
    question: 'Do you design and execute holiday villas and bungalow interiors in Lonavala and Karjat?',
    answer:
      'Yes. Lonavala and Karjat are core regions for M.A.D Studio, with landmark residential commissions including Indus Villa 8 & 9 in Sadapur (Lonavala), the 22-bungalow Utopia Dream Villas master plan in Lonavala, and Casa Verde in Karjat. We handle complete architectural design, hillside structural engineering, pools, landscape, and turnkey interiors.'
  },
  {
    id: 'turnkey-execution',
    regionTag: 'Turnkey Design-Build',
    question: 'Does M.A.D Studio offer end-to-end turnkey interior execution with BOQ management?',
    answer:
      'Yes. Clients can engage M.A.D Studio for architectural and interior design consultancy or complete turnkey execution covering 2D working drawings, 3D daylight modeling, transparent Bill of Quantities (BOQ), MEP coordination, custom Burma teak and stone craftsmanship, and daily on-site supervision through handover.'
  },
  {
    id: 'goa-coastal-architecture',
    regionTag: 'North & South Goa',
    question: 'What architectural style and materials define M.A.D Studio homes in Goa and Mumbai?',
    answer:
      'Our studio crafts climate-responsive contemporary architecture rooted in natural cross-ventilation, monsoon overhangs, and honest materials—including Goan laterite stone, seasoned Burma teak, fair-faced concrete, exposed wire-cut brick, basalt, and woven cane—with completed landmarks such as Casa Sylva in Siolim and Sol Coastal Kitchen & Bar.'
  },
  {
    id: 'consultation-booking',
    regionTag: 'Consultations',
    question: 'How do I schedule an interior design or architectural consultation with M.A.D Studio?',
    answer:
      'You can book a discovery consultation directly through our website, call or WhatsApp +91 8822225224, or email madstudio.reach@gmail.com. Studio meetings at Sun Mill Compound in Lower Parel, Mumbai and our Siolim, North Goa hub are open Monday to Saturday, 10:00 AM – 7:00 PM by appointment.'
  }
];
