// Curated bright daylight aesthetic architectural property photography
// All shots feature natural daylight, sun-drenched spaces, and crisp architectural lines.

export interface ProjectGalleryImage {
  id?: string;
  url: string;
  title: string;
  category: string;
  storagePath?: string;
  sortOrder?: number;
  isCover?: boolean;
  fileSizeKB?: number;
  width?: number;
  height?: number;
  mimeType?: string;
}

const SUPABASE_STORAGE_BASE =
  'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos';

export const PROJECT_IMAGES: Record<string, string> = {
  // Residential: Bright Daylight Luxury Villas & Estates
  'casa-verde': `${SUPABASE_STORAGE_BASE}/casa-verde/01-daylight-front-corner-hero-elevation-cascading-terraces.jpg`,
  'michaels-villa': 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85',
  'indus-villa': `${SUPABASE_STORAGE_BASE}/indus-villa/01-twilight-front-elevation-pickleball-court-hero.jpg`,
  'mannat-bungalow': 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=85',
  'shaikh-residency': 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1600&q=85',
  'utopia-dream-villas-colony': 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1600&q=85',
  'utopia-dream-villa-single': 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
  'casa-sylva': `${SUPABASE_STORAGE_BASE}/casa-sylva/01-twilight-front-elevation-carport-hero-view.jpg`,
  'airani-mane': `${SUPABASE_STORAGE_BASE}/airani-mane/01-daylight-front-elevation-street-context.jpg`,

  // Interiors: Bright Sunlit Luxury Spaces
  'patil-house': 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85',
  'aggarwals-house': 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85',
  'shaikhs-house': 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=85',
  'deco-house': 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85',
  'naveens-den': 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=85',
  'minimal-haven': 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85',

  // Restaurants & Hospitality Architecture
  'the-crest-restobar': 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=85',
  'sol-coastal-dining': 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=85',

  // Workspaces & Commercial
  'fine-tone': 'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1600&q=85',
  'espirit-stones': 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85',
  'mad-studio-office': 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85',
  'regus-office': 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1600&q=85'
};

export const DEFAULT_PHOTO_CATEGORIES: string[] = [
  'Exterior',
  'Twilight & Night',
  'Living Room',
  'Dining & Lounge',
  'Bedroom Suite',
  'Recreation & Lounge',
  'Courtyard',
  'Outdoor & Pool',
  'Architectural Details',
  'Floor Plans',
  'Facade Concept',
  'Layout Concept',
  'Concept & Material Sheet',
  'Architectural Sketch',
  'Site Construction',
  'Workspace & Studio'
];

export const getStoredPhotoCategories = (): string[] => {
  if (typeof window === 'undefined') return DEFAULT_PHOTO_CATEGORIES;
  try {
    const raw = localStorage.getItem('mad_photo_categories');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const merged = Array.from(new Set([...DEFAULT_PHOTO_CATEGORIES, ...parsed.map((c: any) => String(c).trim()).filter(Boolean)]));
        return merged;
      }
    }
  } catch {}
  return DEFAULT_PHOTO_CATEGORIES;
};

export const saveStoredPhotoCategories = (categories: string[]): string[] => {
  const cleaned = Array.from(
    new Set(
      [...DEFAULT_PHOTO_CATEGORIES, ...categories]
        .map(c => c.trim())
        .filter(Boolean)
    )
  );
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('mad_photo_categories', JSON.stringify(cleaned));
      window.dispatchEvent(new Event('mad_photo_categories_updated'));
    } catch {}
  }
  return cleaned;
};

export const addCustomPhotoCategory = (newCategory: string): string[] => {
  const trimmed = newCategory.trim();
  if (!trimmed) return getStoredPhotoCategories();
  const current = getStoredPhotoCategories();
  const exists = current.some(c => c.toLowerCase() === trimmed.toLowerCase());
  if (exists) return current;
  return saveStoredPhotoCategories([...current, trimmed]);
};

// Maps any legacy local /assets/aistudio/... path to its live Supabase Storage public URL
const LEGACY_LOCAL_TO_SUPABASE_MAP: Record<string, string> = {
  '/assets/aistudio/image_0867248f.png': `${SUPABASE_STORAGE_BASE}/casa-sylva/01-mobile-hero-twilight-portrait-9x16.png`,
  '/assets/aistudio/CASA_SYLVA_HERO_RENDER_LANSCAPE_3d1aaccd.jpeg': `${SUPABASE_STORAGE_BASE}/casa-sylva/01-twilight-front-elevation-carport-hero-view.jpg`,
  '/assets/aistudio/CASA_SYLVA_COMPLETED_fad9089c.jpg': `${SUPABASE_STORAGE_BASE}/casa-sylva/02-completed-daylight-front-elevation-stone-volume.jpg`,
  '/assets/aistudio/CASA_SYLVA_COMPLETED_fad9089c.png': `${SUPABASE_STORAGE_BASE}/casa-sylva/02-completed-daylight-front-elevation-stone-volume.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_4__2026__01_31_48_AM_e1133e8b.jpg': `${SUPABASE_STORAGE_BASE}/casa-sylva/03-golden-hour-southwest-corner-perspective.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_4__2026__01_31_48_AM_e1133e8b.png': `${SUPABASE_STORAGE_BASE}/casa-sylva/03-golden-hour-southwest-corner-perspective.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_4__2026__01_34_30_AM_097a8043.jpg': `${SUPABASE_STORAGE_BASE}/casa-sylva/04-dusk-street-perspective-cantilevered-gable.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_4__2026__01_34_30_AM_097a8043.png': `${SUPABASE_STORAGE_BASE}/casa-sylva/04-dusk-street-perspective-cantilevered-gable.jpg`,
  '/assets/aistudio/WhatsApp_Image_2026-10-17_at_9.23.45_PM_7debb722.jpeg': `${SUPABASE_STORAGE_BASE}/casa-sylva/05-aerial-street-corner-view-sunken-garden-court.jpg`,
  '/assets/aistudio/CASAA_SYLVA_HER0_RENDER_53d7f6b4.jpg': `${SUPABASE_STORAGE_BASE}/casa-sylva/06-monsoon-dusk-vertical-perspective-reflections.jpg`,
  '/assets/aistudio/CASAA_SYLVA_HER0_RENDER_53d7f6b4.png': `${SUPABASE_STORAGE_BASE}/casa-sylva/06-monsoon-dusk-vertical-perspective-reflections.jpg`,
  '/assets/aistudio/WhatsApp_Image_2026-08-03_at_11.51.04_PM_9770dc56.jpeg': `${SUPABASE_STORAGE_BASE}/casa-sylva/07-facade-materiality-stone-cladding-lighting-details.jpg`,
  '/assets/aistudio/WhatsApp_Image_2026-08-04_at_1.35.47_AM_9770dc56.jpeg': `${SUPABASE_STORAGE_BASE}/casa-sylva/07-facade-materiality-stone-cladding-lighting-details.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_4__2026__12_27_28_AM_1aa9b151.jpg': `${SUPABASE_STORAGE_BASE}/casa-sylva/08-main-living-room-with-coffered-timber-ceiling-fluted-niche.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_4__2026__12_27_28_AM_1aa9b151.png': `${SUPABASE_STORAGE_BASE}/casa-sylva/08-main-living-room-with-coffered-timber-ceiling-fluted-niche.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_4__2026__12_34_19_AM_e8b57ee3.jpg': `${SUPABASE_STORAGE_BASE}/casa-sylva/09-daylight-living-lounge-tropical-garden-view.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_4__2026__12_34_19_AM_e8b57ee3.png': `${SUPABASE_STORAGE_BASE}/casa-sylva/09-daylight-living-lounge-tropical-garden-view.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_4__2026__12_57_10_AM_99cf6052.jpg': `${SUPABASE_STORAGE_BASE}/casa-sylva/10-open-plan-kitchen-island-bar-dining-space-in-warm-sunlight.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_4__2026__12_57_10_AM_99cf6052.png': `${SUPABASE_STORAGE_BASE}/casa-sylva/10-open-plan-kitchen-island-bar-dining-space-in-warm-sunlight.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_4__2026__01_02_08_AM_1fe44209.jpg': `${SUPABASE_STORAGE_BASE}/casa-sylva/11-open-plan-dining-kitchen-spiral-staircase-view.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_4__2026__01_02_08_AM_1fe44209.png': `${SUPABASE_STORAGE_BASE}/casa-sylva/11-open-plan-dining-kitchen-spiral-staircase-view.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_4__2026__01_02_08_AM1_109586e0.jpg': `${SUPABASE_STORAGE_BASE}/casa-sylva/12-cane-teak-kitchen-cabinetry-and-dining-detail.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_4__2026__01_02_08_AM1_109586e0.png': `${SUPABASE_STORAGE_BASE}/casa-sylva/12-cane-teak-kitchen-cabinetry-and-dining-detail.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_4__2026__01_26_46_AM_4a68cc37.jpg': `${SUPABASE_STORAGE_BASE}/casa-sylva/13-master-bedroom-suite-with-pitched-timber-ceiling-forest-balcony.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_4__2026__01_26_46_AM_4a68cc37.png': `${SUPABASE_STORAGE_BASE}/casa-sylva/13-master-bedroom-suite-with-pitched-timber-ceiling-forest-balcony.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_4__2026__01_43_27_AM_60ded003.jpg': `${SUPABASE_STORAGE_BASE}/casa-sylva/14-upper-level-recreation-table-tennis-lounge-daylight.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_4__2026__01_43_27_AM_60ded003.png': `${SUPABASE_STORAGE_BASE}/casa-sylva/14-upper-level-recreation-table-tennis-lounge-daylight.jpg`,
  '/assets/aistudio/Gemini_Generated_Image_ki6kbaki6kbaki6k_cc2ecb97.jpg': `${SUPABASE_STORAGE_BASE}/casa-sylva/15-upper-level-recreation-table-tennis-lounge-evening.jpg`,
  '/assets/aistudio/Gemini_Generated_Image_ki6kbaki6kbaki6k_cc2ecb97.png': `${SUPABASE_STORAGE_BASE}/casa-sylva/15-upper-level-recreation-table-tennis-lounge-evening.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO_505fe2bd.jpg': `${SUPABASE_STORAGE_BASE}/casa-sylva/16-casa-sylva-isometric-architectural-presentation-sketch.jpg`,
  '/assets/aistudio/CASA_SYLVA_SKETCH_PNG_c4bf9f9a.jpg': `${SUPABASE_STORAGE_BASE}/casa-sylva/17-casa-sylva-hand-rendered-elevation-sketch.jpg`,
  '/assets/aistudio/CASA_SYLVA_SKETCH_PNG_c4bf9f9a.png': `${SUPABASE_STORAGE_BASE}/casa-sylva/17-casa-sylva-hand-rendered-elevation-sketch.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_4__2026__12_20_36_AM_fa41f22d.jpg': `${SUPABASE_STORAGE_BASE}/casa-sylva/18-roof-facade-concept-monsoon-protection-stone-jali-deep-overhangs.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_4__2026__12_20_36_AM_fa41f22d.png': `${SUPABASE_STORAGE_BASE}/casa-sylva/18-roof-facade-concept-monsoon-protection-stone-jali-deep-overhangs.jpg`,
  '/assets/aistudio/ChatGPT_Image_Aug_1__2026__04_43_33_PM1-Photoroom_3bf12914.png': `${SUPABASE_STORAGE_BASE}/casa-sylva/19-architectural-language-5-element-massing-equation.png`,
  '/assets/aistudio/ChatGPT_Image_Aug_1__2026__04_43_33_PM_783b0552.png': `${SUPABASE_STORAGE_BASE}/casa-sylva/19-architectural-language-5-element-massing-equation.png`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__28__21c361af.jpg': `${SUPABASE_STORAGE_BASE}/airani-mane/01-daylight-front-elevation-street-context.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__19__c6a8cac3.jpg': `${SUPABASE_STORAGE_BASE}/airani-mane/02-twilight-front-elevation-warm-illumination.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__20__5a237e05.jpg': `${SUPABASE_STORAGE_BASE}/airani-mane/03-exposed-wire-cut-brick-massing-concrete-bay.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__29__7e8f1a06.jpg': `${SUPABASE_STORAGE_BASE}/airani-mane/04-southwest-corner-perspective-brick-envelope.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__31__a2f2ccc6.jpg': `${SUPABASE_STORAGE_BASE}/airani-mane/05-southeast-street-perspective-entry-portal.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__30__257817fe.jpg': `${SUPABASE_STORAGE_BASE}/airani-mane/06-entrance-planter-basalt-plinth-timber-louvers-detail.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__21__fb3e4e90.jpg': `${SUPABASE_STORAGE_BASE}/airani-mane/07-airani-mane-hand-rendered-architectural-sketch.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__22__78be8fa9.jpg': `${SUPABASE_STORAGE_BASE}/airani-mane/08-complete-architectural-sheet-concepts-plans-material-palette.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__27__40e28a29.jpg': `${SUPABASE_STORAGE_BASE}/airani-mane/09-floor-plans-ground-floor-first-floor.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__23__99a30c12.jpg': `${SUPABASE_STORAGE_BASE}/airani-mane/10-detailed-ground-first-floor-furniture-layout-plans.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__25__16b9fea8.jpg': `${SUPABASE_STORAGE_BASE}/airani-mane/11-facade-concept-4-stage-massing-courtyard-evolution.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__26__25d4ed09.jpg': `${SUPABASE_STORAGE_BASE}/airani-mane/12-layout-concept-zoning-courtyard-as-heart-privacy-layering.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__24__2d399cdd.jpg': `${SUPABASE_STORAGE_BASE}/airani-mane/13-spatial-diagrams-courtyard-light-ventilation-flow.jpg`,
  '/assets/aistudio/WhatsApp_Image_2026-10-14_at_10.57.28_PM_6b8b2bff.jpeg': `${SUPABASE_STORAGE_BASE}/casa-verde/01-daylight-front-corner-hero-elevation-cascading-terraces.jpg`,
  '/assets/aistudio/WhatsApp_Image_2026-10-14_at_10.57.27_PM_57ecb648.jpeg': `${SUPABASE_STORAGE_BASE}/casa-verde/02-golden-hour-perspective-double-height-glazing-stone-wall.jpg`,
  '/assets/aistudio/WhatsApp_Image_2026-10-14_at_10.57.28_PM__1__f372bf0f.jpeg': `${SUPABASE_STORAGE_BASE}/casa-verde/03-daylight-side-elevation-stepped-green-terraces-stone-piers.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__6__901465e1.jpg': `${SUPABASE_STORAGE_BASE}/casa-verde/04-casa-verde-annotated-architectural-concept-sketch.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__9__21073924.jpg': `${SUPABASE_STORAGE_BASE}/casa-verde/05-site-construction-plinth-slab-rebar-hillside-context.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__7__260bf82b.jpg': `${SUPABASE_STORAGE_BASE}/casa-verde/06-site-construction-monsoon-plinth-foundation-work.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__8__bb0c44ad.jpg': `${SUPABASE_STORAGE_BASE}/casa-verde/07-site-construction-rcc-plinth-beams-basalt-infill.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__10__ee5025da.jpg': `${SUPABASE_STORAGE_BASE}/casa-verde/08-site-construction-elevated-plinth-monsoon-progress.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__11__b7933c7e.jpg': `${SUPABASE_STORAGE_BASE}/indus-villa/01-twilight-front-elevation-pickleball-court-hero.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__13__9e25ddc6.jpg': `${SUPABASE_STORAGE_BASE}/indus-villa/02-indus-villa-hand-rendered-elevation-sketch.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__17__06dd4e9f.jpg': `${SUPABASE_STORAGE_BASE}/indus-villa/03-facade-concept-6-stage-massing-evolution.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__18__742b43bb.jpg': `${SUPABASE_STORAGE_BASE}/indus-villa/04-complete-architectural-sheet-massing-and-floor-plans.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__12__44ed35d1.jpg': `${SUPABASE_STORAGE_BASE}/indus-villa/05-site-construction-monsoon-structure-scaffolding.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__14__62426cff.jpg': `${SUPABASE_STORAGE_BASE}/indus-villa/06-ground-floor-plan-pickleball-pool-living.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__16__dba6a42d.jpg': `${SUPABASE_STORAGE_BASE}/indus-villa/07-first-floor-plan-bedroom-suites-terrace.jpg`,
  '/assets/aistudio/Copy_of_2025-26_MAD_STUDIO_SELECTED_WORKS_PORTFOLIO__15__8bc27a92.jpg': `${SUPABASE_STORAGE_BASE}/indus-villa/08-second-floor-plan-av-room-bar-sky-terrace.jpg`
};

export const normalizeImageLink = (url?: string): string => {
  if (!url) return '';
  const trimmed = url.trim();
  if (LEGACY_LOCAL_TO_SUPABASE_MAP[trimmed]) {
    return LEGACY_LOCAL_TO_SUPABASE_MAP[trimmed];
  }
  // Convert Google Drive share links to direct thumbnail/view URLs if needed
  const driveMatch =
    trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/) ||
    trimmed.match(/drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/) ||
    trimmed.match(/drive\.google\.com\/uc\?.*id=([a-zA-Z0-9_-]+)/);
  if (driveMatch && driveMatch[1]) {
    return `https://lh3.googleusercontent.com/d/${driveMatch[1]}=w1600`;
  }
  return trimmed;
};

export const getProjectPhoto = (projectId: string): string => {
  return PROJECT_IMAGES[projectId] || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85';
};

// Rich multi-photo gallery for each project hosted in Supabase Storage
export const PROJECT_GALLERIES: Record<string, ProjectGalleryImage[]> = {
  'casa-sylva': [
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-sylva/01-twilight-front-elevation-carport-hero-view.jpg`,
      storagePath: 'casa-sylva/01-twilight-front-elevation-carport-hero-view.jpg',
      title: 'Twilight Front Elevation & Carport — Hero View',
      category: 'Exterior',
      isCover: true,
      sortOrder: 0,
      fileSizeKB: 186,
      width: 1600,
      height: 800,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-sylva/02-completed-daylight-front-elevation-stone-volume.jpg`,
      storagePath: 'casa-sylva/02-completed-daylight-front-elevation-stone-volume.jpg',
      title: 'Completed Daylight Front Elevation & Stone Volume',
      category: 'Exterior',
      isCover: false,
      sortOrder: 1,
      fileSizeKB: 176,
      width: 1024,
      height: 1280,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-sylva/03-golden-hour-southwest-corner-perspective.jpg`,
      storagePath: 'casa-sylva/03-golden-hour-southwest-corner-perspective.jpg',
      title: 'Golden Hour Southwest Corner Perspective',
      category: 'Exterior',
      isCover: false,
      sortOrder: 2,
      fileSizeKB: 179,
      width: 1024,
      height: 1280,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-sylva/04-dusk-street-perspective-cantilevered-gable.jpg`,
      storagePath: 'casa-sylva/04-dusk-street-perspective-cantilevered-gable.jpg',
      title: 'Dusk Street Perspective & Cantilevered Gable',
      category: 'Exterior',
      isCover: false,
      sortOrder: 3,
      fileSizeKB: 177,
      width: 1024,
      height: 1280,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-sylva/05-aerial-street-corner-view-sunken-garden-court.jpg`,
      storagePath: 'casa-sylva/05-aerial-street-corner-view-sunken-garden-court.jpg',
      title: 'Aerial Street Corner View & Sunken Garden Court',
      category: 'Twilight & Night',
      isCover: false,
      sortOrder: 4,
      fileSizeKB: 138,
      width: 1024,
      height: 1024,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-sylva/06-monsoon-dusk-vertical-perspective-reflections.jpg`,
      storagePath: 'casa-sylva/06-monsoon-dusk-vertical-perspective-reflections.jpg',
      title: 'Monsoon Dusk Vertical Perspective & Reflections',
      category: 'Twilight & Night',
      isCover: false,
      sortOrder: 5,
      fileSizeKB: 180,
      width: 960,
      height: 1280,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-sylva/07-facade-materiality-stone-cladding-lighting-details.jpg`,
      storagePath: 'casa-sylva/07-facade-materiality-stone-cladding-lighting-details.jpg',
      title: 'Facade Materiality, Stone Cladding & Lighting Details',
      category: 'Architectural Details',
      isCover: false,
      sortOrder: 6,
      fileSizeKB: 190,
      width: 1600,
      height: 800,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-sylva/08-main-living-room-with-coffered-timber-ceiling-fluted-niche.jpg`,
      storagePath: 'casa-sylva/08-main-living-room-with-coffered-timber-ceiling-fluted-niche.jpg',
      title: 'Main Living Room with Coffered Timber Ceiling & Fluted Niche',
      category: 'Living Room',
      isCover: false,
      sortOrder: 7,
      fileSizeKB: 181,
      width: 1536,
      height: 1024,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-sylva/09-daylight-living-lounge-tropical-garden-view.jpg`,
      storagePath: 'casa-sylva/09-daylight-living-lounge-tropical-garden-view.jpg',
      title: 'Daylight Living Lounge & Tropical Garden View',
      category: 'Living Room',
      isCover: false,
      sortOrder: 8,
      fileSizeKB: 178,
      width: 1536,
      height: 1024,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-sylva/10-open-plan-kitchen-island-bar-dining-space-in-warm-sunlight.jpg`,
      storagePath: 'casa-sylva/10-open-plan-kitchen-island-bar-dining-space-in-warm-sunlight.jpg',
      title: 'Open-Plan Kitchen, Island Bar & Dining Space in Warm Sunlight',
      category: 'Dining & Lounge',
      isCover: false,
      sortOrder: 9,
      fileSizeKB: 183,
      width: 1536,
      height: 1024,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-sylva/11-open-plan-dining-kitchen-spiral-staircase-view.jpg`,
      storagePath: 'casa-sylva/11-open-plan-dining-kitchen-spiral-staircase-view.jpg',
      title: 'Open-Plan Dining, Kitchen & Spiral Staircase View',
      category: 'Dining & Lounge',
      isCover: false,
      sortOrder: 10,
      fileSizeKB: 180,
      width: 1536,
      height: 1024,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-sylva/12-cane-teak-kitchen-cabinetry-and-dining-detail.jpg`,
      storagePath: 'casa-sylva/12-cane-teak-kitchen-cabinetry-and-dining-detail.jpg',
      title: 'Cane & Teak Kitchen Cabinetry and Dining Detail',
      category: 'Dining & Lounge',
      isCover: false,
      sortOrder: 11,
      fileSizeKB: 175,
      width: 1536,
      height: 1024,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-sylva/13-master-bedroom-suite-with-pitched-timber-ceiling-forest-balcony.jpg`,
      storagePath: 'casa-sylva/13-master-bedroom-suite-with-pitched-timber-ceiling-forest-balcony.jpg',
      title: 'Master Bedroom Suite with Pitched Timber Ceiling & Forest Balcony',
      category: 'Bedroom Suite',
      isCover: false,
      sortOrder: 12,
      fileSizeKB: 176,
      width: 1536,
      height: 1024,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-sylva/14-upper-level-recreation-table-tennis-lounge-daylight.jpg`,
      storagePath: 'casa-sylva/14-upper-level-recreation-table-tennis-lounge-daylight.jpg',
      title: 'Upper Level Recreation & Table Tennis Lounge — Daylight',
      category: 'Recreation & Lounge',
      isCover: false,
      sortOrder: 13,
      fileSizeKB: 174,
      width: 1536,
      height: 960,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-sylva/15-upper-level-recreation-table-tennis-lounge-evening.jpg`,
      storagePath: 'casa-sylva/15-upper-level-recreation-table-tennis-lounge-evening.jpg',
      title: 'Upper Level Recreation & Table Tennis Lounge — Evening',
      category: 'Recreation & Lounge',
      isCover: false,
      sortOrder: 14,
      fileSizeKB: 179,
      width: 1536,
      height: 1024,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-sylva/16-casa-sylva-isometric-architectural-presentation-sketch.jpg`,
      storagePath: 'casa-sylva/16-casa-sylva-isometric-architectural-presentation-sketch.jpg',
      title: 'Casa Sylva — Isometric Architectural Presentation Sketch',
      category: 'Architectural Sketch',
      isCover: false,
      sortOrder: 15,
      fileSizeKB: 168,
      width: 1600,
      height: 1024,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-sylva/17-casa-sylva-hand-rendered-elevation-sketch.jpg`,
      storagePath: 'casa-sylva/17-casa-sylva-hand-rendered-elevation-sketch.jpg',
      title: 'Casa Sylva — Hand-Rendered Elevation Sketch',
      category: 'Architectural Sketch',
      isCover: false,
      sortOrder: 16,
      fileSizeKB: 165,
      width: 1024,
      height: 1280,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-sylva/18-roof-facade-concept-monsoon-protection-stone-jali-deep-overhangs.jpg`,
      storagePath: 'casa-sylva/18-roof-facade-concept-monsoon-protection-stone-jali-deep-overhangs.jpg',
      title: 'Roof & Facade Concept — Monsoon Protection, Stone Jali & Deep Overhangs',
      category: 'Facade Concept',
      isCover: false,
      sortOrder: 17,
      fileSizeKB: 158,
      width: 1400,
      height: 900,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-sylva/19-architectural-language-5-element-massing-equation.png`,
      storagePath: 'casa-sylva/19-architectural-language-5-element-massing-equation.png',
      title: 'Architectural Language — 5-Element Massing Equation',
      category: 'Facade Concept',
      isCover: false,
      sortOrder: 18,
      fileSizeKB: 155,
      width: 1600,
      height: 360,
      mimeType: 'image/png'
    }
  ],
  'casa-verde': [
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-verde/01-daylight-front-corner-hero-elevation-cascading-terraces.jpg`,
      storagePath: 'casa-verde/01-daylight-front-corner-hero-elevation-cascading-terraces.jpg',
      title: 'Daylight Front-Corner Hero Elevation & Cascading Terraces',
      category: 'Exterior',
      isCover: true,
      sortOrder: 0,
      fileSizeKB: 234,
      width: 1408,
      height: 768,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-verde/02-golden-hour-perspective-double-height-glazing-stone-wall.jpg`,
      storagePath: 'casa-verde/02-golden-hour-perspective-double-height-glazing-stone-wall.jpg',
      title: 'Golden Hour Perspective — Double-Height Glazing & Natural Stone Wall',
      category: 'Twilight & Night',
      isCover: false,
      sortOrder: 1,
      fileSizeKB: 236,
      width: 1368,
      height: 768,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-verde/03-daylight-side-elevation-stepped-green-terraces-stone-piers.jpg`,
      storagePath: 'casa-verde/03-daylight-side-elevation-stepped-green-terraces-stone-piers.jpg',
      title: 'Daylight Side Elevation — Stepped Green Terraces & Stone Piers',
      category: 'Exterior',
      isCover: false,
      sortOrder: 2,
      fileSizeKB: 244,
      width: 1408,
      height: 768,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-verde/04-casa-verde-annotated-architectural-concept-sketch.jpg`,
      storagePath: 'casa-verde/04-casa-verde-annotated-architectural-concept-sketch.jpg',
      title: 'Casa Verde — Annotated Architectural Concept & Facade Callouts Sketch',
      category: 'Architectural Sketch',
      isCover: false,
      sortOrder: 3,
      fileSizeKB: 5818,
      width: 1600,
      height: 1131,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-verde/05-site-construction-plinth-slab-rebar-hillside-context.jpg`,
      storagePath: 'casa-verde/05-site-construction-plinth-slab-rebar-hillside-context.jpg',
      title: 'Site Construction — RCC Plinth Slab & Western Ghats Hillside Context',
      category: 'Site Construction',
      isCover: false,
      sortOrder: 4,
      fileSizeKB: 494,
      width: 1080,
      height: 706,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-verde/06-site-construction-monsoon-plinth-foundation-work.jpg`,
      storagePath: 'casa-verde/06-site-construction-monsoon-plinth-foundation-work.jpg',
      title: 'Site Construction — Monsoon Plinth & Foundation Execution',
      category: 'Site Construction',
      isCover: false,
      sortOrder: 5,
      fileSizeKB: 831,
      width: 1179,
      height: 822,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-verde/07-site-construction-rcc-plinth-beams-basalt-infill.jpg`,
      storagePath: 'casa-verde/07-site-construction-rcc-plinth-beams-basalt-infill.jpg',
      title: 'Site Construction — RCC Plinth Beams, Shuttering & Basalt Rubble Infill',
      category: 'Site Construction',
      isCover: false,
      sortOrder: 6,
      fileSizeKB: 1049,
      width: 828,
      height: 1472,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/casa-verde/08-site-construction-elevated-plinth-monsoon-progress.jpg`,
      storagePath: 'casa-verde/08-site-construction-elevated-plinth-monsoon-progress.jpg',
      title: 'Site Construction — Elevated Plinth & Column Reinforcement Progress',
      category: 'Site Construction',
      isCover: false,
      sortOrder: 7,
      fileSizeKB: 153,
      width: 414,
      height: 552,
      mimeType: 'image/jpeg'
    }
  ],
  'indus-villa': [
    {
      url: `${SUPABASE_STORAGE_BASE}/indus-villa/01-twilight-front-elevation-pickleball-court-hero.jpg`,
      storagePath: 'indus-villa/01-twilight-front-elevation-pickleball-court-hero.jpg',
      title: 'Twilight Front Elevation, Pickleball Court & Illuminated Facade — Hero View',
      category: 'Exterior',
      isCover: true,
      sortOrder: 0,
      fileSizeKB: 4098,
      width: 1600,
      height: 1131,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/indus-villa/02-indus-villa-hand-rendered-elevation-sketch.jpg`,
      storagePath: 'indus-villa/02-indus-villa-hand-rendered-elevation-sketch.jpg',
      title: 'Indus Villa — Hand-Rendered Architectural Elevation Sketch',
      category: 'Architectural Sketch',
      isCover: false,
      sortOrder: 1,
      fileSizeKB: 4846,
      width: 1600,
      height: 1131,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/indus-villa/03-facade-concept-6-stage-massing-evolution.jpg`,
      storagePath: 'indus-villa/03-facade-concept-6-stage-massing-evolution.jpg',
      title: 'Facade Concept — 6-Stage Massing & Tectonic Evolution Diagram',
      category: 'Facade Concept',
      isCover: false,
      sortOrder: 2,
      fileSizeKB: 1171,
      width: 800,
      height: 1280,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/indus-villa/04-complete-architectural-sheet-massing-and-floor-plans.jpg`,
      storagePath: 'indus-villa/04-complete-architectural-sheet-massing-and-floor-plans.jpg',
      title: 'Complete Architectural Presentation Sheet — Massing Evolution & Master Plans',
      category: 'Concept & Material Sheet',
      isCover: false,
      sortOrder: 3,
      fileSizeKB: 3719,
      width: 1600,
      height: 1131,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/indus-villa/05-site-construction-monsoon-structure-scaffolding.jpg`,
      storagePath: 'indus-villa/05-site-construction-monsoon-structure-scaffolding.jpg',
      title: 'Site Construction — Monsoon Structural Frame & Facade Plastering Progress',
      category: 'Site Construction',
      isCover: false,
      sortOrder: 4,
      fileSizeKB: 1393,
      width: 1200,
      height: 1600,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/indus-villa/06-ground-floor-plan-pickleball-pool-living.jpg`,
      storagePath: 'indus-villa/06-ground-floor-plan-pickleball-pool-living.jpg',
      title: 'Ground Floor Plan — Pickleball Court, Swimming Pool, Gazebo & Living Pavilion',
      category: 'Floor Plans',
      isCover: false,
      sortOrder: 5,
      fileSizeKB: 1190,
      width: 1131,
      height: 1600,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/indus-villa/07-first-floor-plan-bedroom-suites-terrace.jpg`,
      storagePath: 'indus-villa/07-first-floor-plan-bedroom-suites-terrace.jpg',
      title: 'First Floor Plan — Bedrooms 2, 3 & 4, Walk-In Wardrobe, Swing Alcove & Terrace 1',
      category: 'Floor Plans',
      isCover: false,
      sortOrder: 6,
      fileSizeKB: 420,
      width: 896,
      height: 1280,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/indus-villa/08-second-floor-plan-av-room-bar-sky-terrace.jpg`,
      storagePath: 'indus-villa/08-second-floor-plan-av-room-bar-sky-terrace.jpg',
      title: 'Second Floor Plan — AV Room, Sky Bar Area, Spiral Staircase & Panoramic Terrace 2',
      category: 'Floor Plans',
      isCover: false,
      sortOrder: 7,
      fileSizeKB: 456,
      width: 1004,
      height: 1280,
      mimeType: 'image/jpeg'
    }
  ],
  'airani-mane': [
    {
      url: `${SUPABASE_STORAGE_BASE}/airani-mane/01-daylight-front-elevation-street-context.jpg`,
      storagePath: 'airani-mane/01-daylight-front-elevation-street-context.jpg',
      title: 'Daylight Front Elevation & Street Context',
      category: 'Exterior',
      isCover: true,
      sortOrder: 0,
      fileSizeKB: 184,
      width: 1280,
      height: 853,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/airani-mane/02-twilight-front-elevation-warm-illumination.jpg`,
      storagePath: 'airani-mane/02-twilight-front-elevation-warm-illumination.jpg',
      title: 'Twilight Front Elevation & Warm Illumination',
      category: 'Twilight & Night',
      isCover: false,
      sortOrder: 1,
      fileSizeKB: 192,
      width: 1280,
      height: 700,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/airani-mane/03-exposed-wire-cut-brick-massing-concrete-bay.jpg`,
      storagePath: 'airani-mane/03-exposed-wire-cut-brick-massing-concrete-bay.jpg',
      title: 'Exposed Wire-Cut Brick Massing & Concrete Bay',
      category: 'Exterior',
      isCover: false,
      sortOrder: 2,
      fileSizeKB: 176,
      width: 1280,
      height: 1024,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/airani-mane/04-southwest-corner-perspective-brick-envelope.jpg`,
      storagePath: 'airani-mane/04-southwest-corner-perspective-brick-envelope.jpg',
      title: 'Southwest Corner Perspective & Brick Envelope',
      category: 'Exterior',
      isCover: false,
      sortOrder: 3,
      fileSizeKB: 179,
      width: 1280,
      height: 920,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/airani-mane/05-southeast-street-perspective-entry-portal.jpg`,
      storagePath: 'airani-mane/05-southeast-street-perspective-entry-portal.jpg',
      title: 'Southeast Street Perspective & Entry Portal',
      category: 'Exterior',
      isCover: false,
      sortOrder: 4,
      fileSizeKB: 181,
      width: 1280,
      height: 615,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/airani-mane/06-entrance-planter-basalt-plinth-timber-louvers-detail.jpg`,
      storagePath: 'airani-mane/06-entrance-planter-basalt-plinth-timber-louvers-detail.jpg',
      title: 'Entrance Planter, Basalt Plinth & Timber Louvers Detail',
      category: 'Architectural Details',
      isCover: false,
      sortOrder: 5,
      fileSizeKB: 172,
      width: 1200,
      height: 1280,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/airani-mane/07-airani-mane-hand-rendered-architectural-sketch.jpg`,
      storagePath: 'airani-mane/07-airani-mane-hand-rendered-architectural-sketch.jpg',
      title: 'Airani Mane — Hand-Rendered Architectural Sketch',
      category: 'Architectural Sketch',
      isCover: false,
      sortOrder: 6,
      fileSizeKB: 188,
      width: 1280,
      height: 820,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/airani-mane/08-complete-architectural-sheet-concepts-plans-material-palette.jpg`,
      storagePath: 'airani-mane/08-complete-architectural-sheet-concepts-plans-material-palette.jpg',
      title: 'Complete Architectural Sheet — Concepts, Plans & Material Palette',
      category: 'Concept & Material Sheet',
      isCover: false,
      sortOrder: 7,
      fileSizeKB: 194,
      width: 1200,
      height: 1280,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/airani-mane/09-floor-plans-ground-floor-first-floor.jpg`,
      storagePath: 'airani-mane/09-floor-plans-ground-floor-first-floor.jpg',
      title: 'Floor Plans — Ground Floor & First Floor',
      category: 'Floor Plans',
      isCover: false,
      sortOrder: 8,
      fileSizeKB: 164,
      width: 800,
      height: 1280,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/airani-mane/10-detailed-ground-first-floor-furniture-layout-plans.jpg`,
      storagePath: 'airani-mane/10-detailed-ground-first-floor-furniture-layout-plans.jpg',
      title: 'Detailed Ground & First Floor Furniture Layout Plans',
      category: 'Floor Plans',
      isCover: false,
      sortOrder: 9,
      fileSizeKB: 162,
      width: 800,
      height: 1280,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/airani-mane/11-facade-concept-4-stage-massing-courtyard-evolution.jpg`,
      storagePath: 'airani-mane/11-facade-concept-4-stage-massing-courtyard-evolution.jpg',
      title: 'Facade Concept — 4-Stage Massing & Courtyard Evolution',
      category: 'Facade Concept',
      isCover: false,
      sortOrder: 10,
      fileSizeKB: 148,
      width: 600,
      height: 1280,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/airani-mane/12-layout-concept-zoning-courtyard-as-heart-privacy-layering.jpg`,
      storagePath: 'airani-mane/12-layout-concept-zoning-courtyard-as-heart-privacy-layering.jpg',
      title: 'Layout Concept — Zoning, Courtyard as Heart & Privacy Layering',
      category: 'Layout Concept',
      isCover: false,
      sortOrder: 11,
      fileSizeKB: 145,
      width: 560,
      height: 1280,
      mimeType: 'image/jpeg'
    },
    {
      url: `${SUPABASE_STORAGE_BASE}/airani-mane/13-spatial-diagrams-courtyard-light-ventilation-flow.jpg`,
      storagePath: 'airani-mane/13-spatial-diagrams-courtyard-light-ventilation-flow.jpg',
      title: 'Spatial Diagrams — Courtyard Light & Ventilation Flow',
      category: 'Layout Concept',
      isCover: false,
      sortOrder: 12,
      fileSizeKB: 142,
      width: 540,
      height: 1280,
      mimeType: 'image/jpeg'
    }
  ],
  'michaels-villa': [
    {
      url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85',
      title: 'Sculptural Floating Balconies',
      category: 'Exterior'
    },
    {
      url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85',
      title: 'Double-Height Living Core',
      category: 'Living Room'
    },
    {
      url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85',
      title: 'Pool Veranda in Palm Grove',
      category: 'Outdoor & Pool'
    },
    {
      url: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85',
      title: 'Upper Floor Bedroom Suite',
      category: 'Bedroom Suite'
    }
  ],
  'mannat-bungalow': [
    {
      url: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=85',
      title: 'Tri-Level Residence Facade',
      category: 'Exterior'
    },
    {
      url: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=85',
      title: 'Double-Height Dining Void',
      category: 'Dining & Lounge'
    },
    {
      url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=85',
      title: 'Balcony Planters & Terraces',
      category: 'Outdoor & Pool'
    }
  ],
  'mad-studio-office': [
    {
      url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85',
      title: 'Principal Meeting Chamber',
      category: 'Workspace & Studio'
    },
    {
      url: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85',
      title: 'Conference & Collaboration Space',
      category: 'Workspace & Studio'
    },
    {
      url: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1600&q=85',
      title: 'Material Library & Design Pods',
      category: 'Workspace & Studio'
    }
  ],
  'espirit-stones': [
    {
      url: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85',
      title: 'Monolithic Stone Reception',
      category: 'Workspace & Studio'
    },
    {
      url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
      title: 'Acoustic Wood Boardroom',
      category: 'Workspace & Studio'
    },
    {
      url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=85',
      title: 'Stone Experience Center',
      category: 'Workspace & Studio'
    }
  ],
  'the-crest-restobar': [
    {
      url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=85',
      title: 'Main Dining Hall & Ambient Bar',
      category: 'Dining & Lounge'
    },
    {
      url: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1600&q=85',
      title: 'Terrace Garden Alfresco Seating',
      category: 'Outdoor & Pool'
    },
    {
      url: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=1600&q=85',
      title: 'Fluted Wood Cocktail Bar Counter',
      category: 'Dining & Lounge'
    },
    {
      url: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1600&q=85',
      title: 'Private Dining Booth & Lighting',
      category: 'Dining & Lounge'
    }
  ],
  'sol-coastal-dining': [
    {
      url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=85',
      title: 'Coastal Dining Veranda & Cane Lamps',
      category: 'Dining & Lounge'
    },
    {
      url: 'https://images.unsplash.com/photo-1525610553991-2bede1a236e2?auto=format&fit=crop&w=1600&q=85',
      title: 'Reflecting Water Pool & Bar Plinth',
      category: 'Courtyard'
    },
    {
      url: 'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&w=1600&q=85',
      title: 'Handcrafted Brick Arches & Booths',
      category: 'Architectural Details'
    },
    {
      url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1600&q=85',
      title: 'Evening Mood Illumination',
      category: 'Twilight & Night'
    }
  ]
};

export const getStoredProjectGalleries = (): Record<string, ProjectGalleryImage[]> => {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem('mad_project_galleries');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        let updatedCache = false;
        Object.keys(parsed).forEach(pid => {
          if (Array.isArray(parsed[pid])) {
            parsed[pid] = parsed[pid].map((item: any) => {
              if (item?.url) {
                const normalized = normalizeImageLink(String(item.url));
                if (normalized !== item.url) {
                  updatedCache = true;
                  return { ...item, url: normalized };
                }
              }
              return item;
            });
          }
        });
        for (const pid of ['airani-mane', 'casa-sylva', 'casa-verde', 'indus-villa']) {
          const storedList = parsed[pid];
          if (
            Array.isArray(storedList) &&
            storedList.length > 0 &&
            (storedList.every((item: any) => String(item?.url || '').includes('images.unsplash.com')) ||
              storedList.some((item: any) => String(item?.url || '').startsWith('/assets/aistudio/')) ||
              storedList.length < PROJECT_GALLERIES[pid].length)
          ) {
            // Merge any user-uploaded non-unsplash photos on top of the curated Supabase Storage portfolio set
            const customUploaded = storedList.filter(
              (item: any) =>
                item?.url &&
                !String(item.url).includes('images.unsplash.com') &&
                !String(item.url).startsWith('/assets/aistudio/') &&
                !PROJECT_GALLERIES[pid].some(def => def.url === item.url)
            );
            parsed[pid] = [...PROJECT_GALLERIES[pid], ...customUploaded];
            updatedCache = true;
          }
        }
        if (updatedCache) {
          try {
            localStorage.setItem('mad_project_galleries', JSON.stringify(parsed));
          } catch {}
        }
        return parsed;
      }
    }
  } catch {}
  return {};
};

export const saveStoredProjectGallery = (projectId: string, gallery: ProjectGalleryImage[]) => {
  if (typeof window === 'undefined') return;
  try {
    const current = getStoredProjectGalleries();
    current[projectId] = gallery;
    localStorage.setItem('mad_project_galleries', JSON.stringify(current));
    // Also register any custom photo categories used in this gallery
    const galleryCats = gallery.map(g => g.category).filter(Boolean);
    if (galleryCats.length > 0) {
      saveStoredPhotoCategories(galleryCats);
    }
    window.dispatchEvent(new Event('mad_projects_updated'));
  } catch {}
};

export const saveAllStoredProjectGalleries = (galleries: Record<string, ProjectGalleryImage[]>) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('mad_project_galleries', JSON.stringify(galleries));
    const allCats: string[] = [];
    Object.values(galleries).forEach(list => {
      (list || []).forEach(g => {
        if (g.category) allCats.push(g.category);
      });
    });
    if (allCats.length > 0) {
      saveStoredPhotoCategories(allCats);
    }
    window.dispatchEvent(new Event('mad_projects_updated'));
  } catch {}
};

export const getProjectGallery = (
  projectId: string,
  projectObj?: { gallery?: ProjectGalleryImage[]; imageUrl?: string }
): ProjectGalleryImage[] => {
  // If this is airani-mane, casa-sylva, casa-verde, or indus-villa and projectObj has old Unsplash placeholders or local /assets/aistudio/ paths, prefer the Supabase Storage portfolio images
  if (
    (projectId === 'airani-mane' || projectId === 'casa-sylva' || projectId === 'casa-verde' || projectId === 'indus-villa') &&
    projectObj?.gallery &&
    projectObj.gallery.length > 0 &&
    (projectObj.gallery.every(g => String(g.url || '').includes('images.unsplash.com')) ||
      projectObj.gallery.some(g => String(g.url || '').startsWith('/assets/aistudio/')) ||
      projectObj.gallery.length < PROJECT_GALLERIES[projectId].length)
  ) {
    const customUploaded = projectObj.gallery
      .map(g => ({ ...g, url: normalizeImageLink(g.url) }))
      .filter(
        g =>
          g?.url &&
          !String(g.url).includes('images.unsplash.com') &&
          !String(g.url).startsWith('/assets/aistudio/') &&
          !PROJECT_GALLERIES[projectId].some(def => def.url === g.url)
      );
    return [...PROJECT_GALLERIES[projectId], ...customUploaded];
  }

  if (projectObj?.gallery && projectObj.gallery.length > 0) {
    return projectObj.gallery.map(g => ({ ...g, url: normalizeImageLink(g.url) }));
  }
  const storedGalleries = getStoredProjectGalleries();
  if (storedGalleries[projectId] && storedGalleries[projectId].length > 0) {
    return storedGalleries[projectId];
  }
  if (PROJECT_GALLERIES[projectId]) {
    return PROJECT_GALLERIES[projectId];
  }
  const defaultPhoto = normalizeImageLink(projectObj?.imageUrl) || getProjectPhoto(projectId);
  return [
    { url: defaultPhoto, title: 'Architectural Perspective', category: 'Exterior', isCover: true, sortOrder: 0 },
    { url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85', title: 'Open Living Pavilion', category: 'Living Room', sortOrder: 1 },
    { url: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85', title: 'Bedroom Suite', category: 'Bedroom Suite', sortOrder: 2 },
    { url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85', title: 'Outdoor Veranda', category: 'Outdoor & Pool', sortOrder: 3 }
  ];
};


