import { getProjectPhoto, getProjectGallery, ProjectGalleryImage } from './projectImages';

export interface MaterialItem {
  name: string;
  category: string;
  description: string;
  color: string;
  texture?: string;
}

export interface FloorPlanLevel {
  id: string;
  label: string;
  sublabel: string;
  spaces: string[];
  dimensionsSummary: string;
  keyFeatures: string[];
  imageUrl?: string;
}

export interface ProjectDossier {
  statusTag: string;
  location: string;
  projectType: string;
  configuration: string;
  plotArea?: string;
  builtUpArea?: string;
  unitArea?: string;
  carpetArea?: string;
  timeline: string;
  status: string;
  scopeOfWork: string[];
  description: string;
  quote: string;
  stampTagline: string;
  currentStageNote?: string;
  designConcept: {
    title: string;
    points: { title: string; desc: string }[];
  };
  floorPlans: FloorPlanLevel[];
  materialPalette: MaterialItem[];
  experienceImages?: { title: string; subtitle?: string; caption: string; tag: string }[];
  sections?: string[];
}

export interface Project {
  id: string;
  title: string;
  category: 'residential' | 'restaurant' | 'commercial';
  location: string;
  pageNumber: string;
  catalogIndex: number;
  highlight?: string;
  hasDossier: boolean;
  dossierId?: string;
  dossier?: ProjectDossier;
  imageUrl?: string;
  gallery?: ProjectGalleryImage[];
}

export const PROJECTS_DATA: Project[] = [
  // 01: CASA SYLVA (Flagship Siolim Villa)
  {
    id: 'casa-sylva',
    title: 'CASA SYLVA',
    category: 'residential',
    location: 'Siolim, North Goa',
    pageNumber: '01',
    catalogIndex: 1,
    highlight: 'Signature 3BHK Tropical Villa with Steep Charcoal Gable Roof, Stone Block & Vertical Louver Screen',
    hasDossier: true,
    dossierId: 'casa-sylva',
    imageUrl: 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/01-twilight-front-elevation-carport-hero-view.jpg',
    dossier: {
      statusTag: 'COMPLETED — PRIVATE ESTATE',
      location: 'Siolim, North Goa.',
      projectType: 'Private Holiday Villa',
      configuration: '3 Bedroom Luxury Villa + Recreation Lounge',
      plotArea: '200 SQM',
      builtUpArea: '210 SQM (2,260 Sq. Ft.)',
      timeline: '2025 - 2026',
      status: 'Completed & Handed Over',
      scopeOfWork: ['Architectural Design', 'Facade & Roof Concept', 'Interior Architecture', 'Turnkey Construction'],
      description: 'CASA SYLVA is a contemporary tropical villa in Siolim, North Goa, composed through a five-part architectural equation: a steep charcoal Gable Roof for monsoon protection and strong identity, a natural Stone Block for anchor and solidity, a dark Vertical Screen for privacy and depth, a crisp white Floating Volume for lightness, and a Horizontal Plinth for grounding. Inside, warm teak ceilings, woven rattan lighting, a sculptural spiral staircase, and an upper-level table tennis recreation lounge celebrate effortless Goan indoor-outdoor living.',
      quote: 'Gable Roof + Stone Block + Vertical Screen + Floating Volume + Horizontal Plinth = Casa Sylva.',
      stampTagline: 'BUILT FOR LIVING, DESIGNED FOR TIMELESSNESS.',
      currentStageNote: 'Completed across exterior envelope, landscaped carport court, and bespoke teak & rattan interiors.',
      designConcept: {
        title: '5-Element Massing Equation & Monsoon Roof Concept',
        points: [
          { title: '1. Gable Roof — Strong Identity & Monsoon Protection', desc: 'A steep pitched charcoal roof with warm timber soffits channels heavy Goan rains while creating soaring vaulted interiors.' },
          { title: '2. Stone Block — Anchor & Solidity', desc: 'Hand-dressed natural stone cladding forms a tactile massing block and jali buffer against the western sun.' },
          { title: '3. Vertical Screen — Privacy & Depth', desc: 'Dark slatted louvers filter street views, promote cross-ventilation, and cast rhythmic shadows across the facade.' },
          { title: '4. Floating Volume & Horizontal Plinth', desc: 'Cantilevered white lime-plaster upper bays rest over a grounded stone plinth, sheltered carport, and sunken garden seat.' }
        ]
      },
      floorPlans: [
        {
          id: 'ground',
          label: 'Ground Floor Plan',
          sublabel: 'Carport Court, Living Pavilion & Open Kitchen-Dining',
          spaces: [
            'Glass-Canopy Carport & Sunken Outdoor Seating Pit',
            'Main Living Room with Coffered Timber Ceiling & Backlit Fluted Niche',
            'Open-Plan Dining Space & Breakfast Island Bar',
            'Cane & Teak Modular Kitchen with Garden Window',
            'Sculptural Spiral Staircase Core',
            'Lush Tropical Perimeter Garden & Planter Plinths'
          ],
          dimensionsSummary: '115 SQM Ground Plate',
          keyFeatures: ['Coffered teak beam ceiling in living room', 'Cane-webbed teak cabinetry & island bar', 'Sunken outdoor conversation court']
        },
        {
          id: 'first',
          label: 'First Floor Plan',
          sublabel: 'Vaulted Master Suites & Recreation Lounge',
          spaces: [
            'Master Bedroom Suite with Pitched Timber Ceiling & Forest Balcony',
            'Upper Level Recreation & Table Tennis Lounge with Sectional Sofa',
            'Two En-Suite Family & Guest Bedrooms',
            'Cantilevered Planter Balconies Overlooking Street & Palms'
          ],
          dimensionsSummary: '95 SQM Upper Plate',
          keyFeatures: ['Soaring pitched timber ceiling with cove lighting', 'Dedicated indoor table tennis & family lounge', 'Private forest-facing balcony under deep gable overhang']
        }
      ],
      materialPalette: [
        { name: 'Charcoal Pitched Roof & Timber Soffit', category: 'Roof & Overhangs', description: 'Steep weather-resistant dark gable roof lined with warm natural teak soffit boarding.', color: '#2C2B2A' },
        { name: 'Ashlar Natural Stone Cladding', category: 'Anchor Block & Planters', description: 'Textured multi-tonal natural stone courses anchoring the cantilevered upper volume.', color: '#8C847A' },
        { name: 'Dark Vertical Louver Screen', category: 'Facade Screening', description: 'Matte charcoal vertical & horizontal slats providing monsoon shade and street privacy.', color: '#232221' },
        { name: 'Teak Joinery & Woven Rattan', category: 'Interior Millwork', description: 'Handcrafted cane-webbed teak cabinetry, coffered ceiling beams, and artisanal rattan pendants.', color: '#966035' },
        { name: 'Warm Lime Wash Plaster', category: 'Floating Volume & Walls', description: 'Breathable off-white mineral plaster reflecting harsh tropical heat.', color: '#EDE6DB' }
      ]
    }
  },

  // 02: CASA VERDE (Karjat Villa)
  {
    id: 'casa-verde',
    title: 'CASA VERDE',
    category: 'residential',
    location: 'Karjat, Maharashtra',
    pageNumber: '02',
    catalogIndex: 2,
    highlight: 'Contemporary 4BHK Cascading Villa with Panoramic Hillside Terraces',
    hasDossier: true,
    dossierId: 'casa-verde',
    dossier: {
      statusTag: 'ONGOING — PRIVATE ESTATE',
      location: 'Karjat, Maharashtra.',
      projectType: 'Private Residence',
      configuration: '4 Bedroom Luxury Villa',
      plotArea: '323 SQM',
      builtUpArea: '357 SQM',
      timeline: '2025 - 2026',
      status: 'Structural Shell Completed',
      scopeOfWork: ['Architectural Planning', 'Interior Design', 'Turnkey Execution'],
      description: 'CASA VERDE is an ongoing four-bedroom luxury retreat designed to step down with the natural hillside topography of Karjat. Generous cantilevered roof overhangs protect large glass facades from the monsoon rains, while cascading landscaped terraces provide private outdoor sanctuaries for every bedroom.',
      quote: 'Architecture should speak of its time and place, but yearn for timelessness.',
      stampTagline: 'BUILT FOR LIVING, DESIGNED FOR TIMELESSNESS.',
      currentStageNote: 'Reinforced concrete structure completed; waterproofing and terrace gardens underway.',
      designConcept: {
        title: 'Cascading Volumes & Natural Light',
        points: [
          { title: 'High-Level Clerestory Glazing', desc: 'Brings soft ambient light into central living areas without direct heat gain.' },
          { title: 'Cantilevered Eaves for Shade', desc: 'Deep overhangs shield floor-to-ceiling glass walls from Western Ghats rain and sun.' },
          { title: 'Stepped Private Terraces', desc: 'Each level steps down naturally, creating private balconies with 360-degree mountain views.' },
          { title: 'Local Basalt Plinth', desc: 'Chiseled dark basalt rock anchors the residence into the surrounding hillside.' }
        ]
      },
      floorPlans: [
        {
          id: 'ground',
          label: 'Ground Level Plan',
          sublabel: 'Living Pavilion & Swimming Deck',
          spaces: ['Main Entrance Foyer', 'Double-Height Living Core (6.7 × 7.2m)', 'Dining Room & Modern Kitchen', 'Guest Suite with Garden Court', 'Swimming Pool & Limestone Deck'],
          dimensionsSummary: '168 SQM Ground Plate',
          keyFeatures: ['Direct walkout to infinity edge pool', 'Light well illuminating interior core']
        },
        {
          id: 'upper',
          label: 'Upper Levels Plan',
          sublabel: 'Master Suites & Penthouse Sky Deck',
          spaces: ['Master Suite with Mountain View Balcony', 'Two Additional En-suite Bedrooms', 'Family Entertainment Lounge', 'Panoramic Sky Terrace'],
          dimensionsSummary: '189 SQM Upper Plates',
          keyFeatures: ['Panoramic 360-degree mountain outlook', 'Spacious open-air entertainment terrace']
        }
      ],
      materialPalette: [
        { name: 'Basalt Stone Retaining Plinth', category: 'Base & Landscaping', description: 'Hand-chiseled local basalt anchoring the building to the slope.', color: '#4A4641' },
        { name: 'Thermowood Shading Battens', category: 'Exterior Facade', description: 'Weather-treated timber providing organic warmth and privacy screening.', color: '#8A5832' },
        { name: 'Limestone Pool Pavers', category: 'Outdoor Deck', description: 'Naturally cool non-slip stone surrounding the swimming pool.', color: '#D4CBBF' }
      ]
    }
  },

  // 03: INDUS VILLA (Lonavala Estate)
  {
    id: 'indus-villa',
    title: 'INDUS VILLA 8 & 9',
    category: 'residential',
    location: 'Lonavala, Maharashtra',
    pageNumber: '03',
    catalogIndex: 3,
    highlight: 'Tri-Level Luxury Weekend Estate with Regulation Pickleball Court, Pool Gazebo & Sky Bar Terrace',
    hasDossier: true,
    dossierId: 'indus-villa',
    imageUrl: 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/indus-villa/01-twilight-front-elevation-pickleball-court-hero.jpg',
    dossier: {
      statusTag: 'COMPLETED — PRIVATE ESTATE',
      location: 'Sadapur, Lonavala, Maharashtra.',
      projectType: 'Private Luxury Villa',
      configuration: '4 Bedroom Tri-Level Estate + AV Room & Sky Bar',
      plotArea: '505 SQM',
      builtUpArea: '436 SQM (4,690 Sq. Ft.)',
      timeline: '2025 - 2026',
      status: 'Completed & Handed Over',
      scopeOfWork: ['Architectural Design', 'Facade & Massing Concept', 'Landscape & Pickleball Court', 'Turnkey Interiors'],
      description: 'INDUS VILLA 8 & 9 is a tri-level luxury weekend retreat in Lonavala conceived through a 6-stage architectural massing evolution: starting from a clean Basic Volume, stratified into Horizontal Layers, carved with Void & Openings, articulated by Vertical Elements, enriched with Material Zoning, and crowned by a cantilevered Roof Element. The ground floor pairs a regulation Pickleball Court, Swimming Pool, and Gazebo with an open Living & Dining Pavilion, while the upper levels house private bedroom suites with a swing alcove and a second-floor AV Room, Bar Area, and panoramic Terrace 2 connected by a feature spiral staircase.',
      quote: 'Where contemporary tectonic layering meets the calm of Lonavala’s hillside.',
      stampTagline: 'BUILT FOR TODAY, DESIGNED FOR TOMORROW.',
      currentStageNote: 'Completed across architectural structure, facade cladding, pickleball court, and turnkey interiors.',
      designConcept: {
        title: '6-Stage Facade Concept & Tectonic Evolution',
        points: [
          { title: '1. Basic Volume & 2. Horizontal Layers', desc: 'Clean tri-level structural massing stratified by crisp horizontal floor-slab bands across Ground, First, and Second floors.' },
          { title: '3. Void & Openings', desc: 'Deep recessed double-height glazing bays and corner cutouts carve natural daylight and cross-ventilation into the core.' },
          { title: '4. Vertical Elements & 5. Material Zoning', desc: 'Sculptural vertical piers and louvers contrast warm terracotta/corten accents, textured stone cladding, and crisp white frames.' },
          { title: '6. Cantilevered Roof Element', desc: 'A dramatic overhanging flat roof canopy with warm timber soffits crowns the second-floor sky bar and open terrace.' }
        ]
      },
      floorPlans: [
        {
          id: 'ground',
          label: 'Ground Floor',
          sublabel: 'Pickleball Court, Swimming Pool, Gazebo & Social Living Pavilion',
          imageUrl: 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/indus-villa/06-ground-floor-plan-pickleball-pool-living.jpg',
          spaces: [
            'Regulation Pickleball Court & Landscaped Entry Court',
            'Swimming Pool with Sun Loungers & Poolside Gazebo',
            'Main Living Area & Central Lounge Pavilion',
            'Dining Area & Modular Kitchen',
            'Bedroom 1 (Ground Suite) with En-Suite WC 1 & Shower Area',
            'Lift Area, Main Staircase Core (Steps 1–21) & Powder Room'
          ],
          dimensionsSummary: '185 SQM Ground Plate + Court & Pool Deck',
          keyFeatures: ['Private regulation Pickleball Court at entry', 'Direct walkout from Living & Dining to Pool & Gazebo', 'Internal passenger lift + 21-step staircase core']
        },
        {
          id: 'first',
          label: 'First Floor',
          sublabel: 'Three En-Suite Bedrooms, Walk-In Wardrobe, Swing Alcove & Terrace 1',
          imageUrl: 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/indus-villa/07-first-floor-plan-bedroom-suites-terrace.jpg',
          spaces: [
            'Bedroom 2 with En-Suite WC 2, Shower Area & Terrace 1 Access',
            'Bedroom 3 (Master Suite) with Dressing/Study Table, Walk-In Wardrobe, Swing Alcove & En-Suite WC 3',
            'Bedroom 4 with Private Balcony 2, En-Suite WC 4 & Shower Area',
            'Common Area Family Lounge with Sofa Seating & Lift Lobby',
            'Terrace 1 — Expansive Landscaped Front Sit-Out Deck'
          ],
          dimensionsSummary: '145 SQM First Floor Plate',
          keyFeatures: ['Master Suite with dedicated Walk-In Wardrobe & Swing Alcove', 'Expansive front landscaped Terrace 1 overlooking Pickleball Court', 'Private Balcony 2 for rear suite']
        },
        {
          id: 'second',
          label: 'Second Floor',
          sublabel: 'AV Room, Sky Bar Counter, Spiral Staircase & Panoramic Terrace 2',
          imageUrl: 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/indus-villa/08-second-floor-plan-av-room-bar-sky-terrace.jpg',
          spaces: [
            'AV Room (Dedicated Home Theatre & Lounge) with Balcony 2, WC 5 & Shower Area',
            'Bar Area with High-Stool Counter Opening to Sky Deck',
            'Common Area Lobby, Lift Area & Main Staircase Core',
            'Guest WC 6 & Shower Area',
            'Terrace 2 — Panoramic Open-to-Sky Entertainment Deck with Feature Spiral Staircase'
          ],
          dimensionsSummary: '106 SQM Second Floor Plate',
          keyFeatures: ['Dedicated acoustic AV Room & Lounge with private Balcony 2', 'Indoor-outdoor Bar Area serving panoramic Terrace 2', 'Sculptural spiral staircase linking Terrace 1 and Terrace 2']
        }
      ],
      materialPalette: [
        { name: 'Terracotta & Corten Feature Frames', category: 'Material Zoning', description: 'Warm rust-toned architectural framing highlighting cantilevered upper volumes.', color: '#9E4B33' },
        { name: 'Natural Ashlar Stone Cladding', category: 'Facade Piers', description: 'Textured multi-tonal stone courses grounding the vertical piers and entry walls.', color: '#8C8275' },
        { name: 'Warm Timber Ceiling Soffits', category: 'Roof Element', description: 'Recessed wood-slat soffits with warm cove illumination across overhangs and verandas.', color: '#8A562E' }
      ]
    }
  },

  // 04: AIRANI MANE (Dharwad Courtyard Home)
  {
    id: 'airani-mane',
    title: 'AIRANI MANE',
    category: 'residential',
    location: 'Dharwad, Karnataka',
    pageNumber: '04',
    catalogIndex: 4,
    highlight: '4BHK Exposed Brick, Fair-Faced Concrete & Wooden Louver Courtyard Residence',
    hasDossier: true,
    dossierId: 'airani-mane',
    imageUrl: 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/airani-mane/01-daylight-front-elevation-street-context.jpg',
    dossier: {
      statusTag: 'COMPLETED — PRIVATE RESIDENCE',
      location: 'Dharwad, Karnataka.',
      projectType: 'Private Courtyard Home',
      configuration: '4 Bedroom Family Residence',
      plotArea: '300 SQM',
      builtUpArea: '390 SQM (4,200 Sq. Ft.)',
      timeline: 'Completed 2025 - 2026',
      status: 'Handed Over & Lived In',
      scopeOfWork: ['Architectural Design', 'Facade & Spatial Concept', 'Interior Architecture', 'Turnkey Execution'],
      description: 'Nestled in Dharwad, AIRANI MANE is a 4-bedroom courtyard residence conceived through four deliberate architectural moves: breaking and shifting basic volumes to create private zones, introducing a central landscaped courtyard as the heart for light and ventilation, carving strategic openings for daylight and framed views, and achieving street privacy through layered exposed brick, textured concrete, and vertical wooden louvres.',
      quote: 'Courtyard as heart — privacy through layering, light, and honest materials.',
      stampTagline: 'CRAFTED WITH HONEST MATERIALS.',
      currentStageNote: 'Fully completed, landscaped, and occupied.',
      designConcept: {
        title: 'Facade & Layout Concept: Courtyard as Heart',
        points: [
          { title: '1. Basic Volumes & Zoning', desc: 'Clear separation of public living, central courtyard core, and private family quarters across two levels.' },
          { title: '2. Break + Shift for Private Zones', desc: 'Stepping and shifting the primary massing blocks to articulate private bedroom suites and shaded recesses.' },
          { title: '3. Courtyard as Heart for Light + Ventilation', desc: 'A double-height central planted courtyard acts as the thermal and visual heart, drawing daylight and breezes inward.' },
          { title: '4. Privacy Through Material Layering', desc: 'Adding depth, character, and street privacy using exposed brick walls, cantilevered concrete bays, metal accents, and wooden louvres.' }
        ]
      },
      floorPlans: [
        {
          id: 'ground',
          label: 'Ground Floor Plan',
          sublabel: 'Courtyard Core, Living Pavilion & Bedroom 1',
          spaces: [
            'Covered Car Park & Timber Louver Gate',
            'Front Tropical Landscape Planter',
            'Living Room Opening to Central Courtyard',
            'Central Landscaped Courtyard (Heart of Home)',
            'Formal Dining Overlooking Courtyard',
            'Kitchen & Adjoining Utility Yard',
            'Bedroom 1 with Walk-in Closet & Attached WC/Bath',
            'Staircase Core & Guest Powder Room'
          ],
          dimensionsSummary: '195 SQM Ground Floor Plate',
          keyFeatures: ['Central open-to-sky planted courtyard', 'Direct visual axis from living & dining to greenery', 'Private ground floor suite with walk-in closet']
        },
        {
          id: 'upper',
          label: 'First Floor Plan',
          sublabel: 'Three En-Suite Family Bedrooms & Courtyard Cutout',
          spaces: [
            'Bedroom 2 with Lounge Seating, Walk-in Closet & WC/Bath',
            'Bedroom 3 with Walk-in Closet & Study Lounge',
            'Bedroom 4 with Private Sit-Out Balcony & Attached WC/Bath',
            'Double-Height Void Overlooking Courtyard Below',
            'Upper Level Powder Room & Circulation Gallery'
          ],
          dimensionsSummary: '195 SQM First Floor Plate',
          keyFeatures: ['Double-height cutout overlooking ground courtyard', 'Private street-facing balcony with planter buffer', 'Dedicated walk-in closets in master suites']
        }
      ],
      materialPalette: [
        { name: 'Exposed Brick', category: 'Primary Massing & Walls', description: 'Warm wire-cut clay brickwork laid with recessed joints for timeless texture and thermal mass.', color: '#A85A42' },
        { name: 'Textured Concrete / Stone', category: 'Cantilevered Bays & Plinth', description: 'Fair-faced architectural concrete volumes paired with dark basalt stone landscape planters.', color: '#8A8680' },
        { name: 'Metal Accents', category: 'Frames & Canopies', description: 'Crisp matte charcoal metal profiles framing recessed windows and horizontal fascia overhangs.', color: '#2B2B2B' },
        { name: 'Wooden Louvres / Slats', category: 'Screens & Entrance Gate', description: 'Vertical natural timber slats providing breathable privacy screening, shade, and warm tactility.', color: '#8D5B34' }
      ]
    }
  },

  // 05: MICHAEL’S VILLA (Goa Residence)
  {
    id: 'michaels-villa',
    title: "MICHAEL’S VILLA",
    category: 'residential',
    location: 'Mapusa, Goa',
    pageNumber: '05',
    catalogIndex: 5,
    highlight: 'Contemporary Tropical Residence with Sculptural Floating Balconies',
    hasDossier: true,
    dossierId: 'michaels-villa',
    dossier: {
      statusTag: 'COMPLETED — PRIVATE RESIDENCE',
      location: 'Mapusa, North Goa.',
      projectType: 'Private Tropical Residence',
      configuration: '3 Bedroom Villa',
      builtUpArea: '240 SQM',
      timeline: 'Completed 2025',
      status: 'Handed Over',
      scopeOfWork: ['Architecture', 'Interiors', 'Landscape'],
      description: "A contemporary tropical residence in Goa featuring sculptural floating balconies, deep sun-shading pergolas, and floor-to-ceiling glass walls that frame the surrounding coconut groves.",
      quote: 'Modern tropical architecture at its most refined.',
      stampTagline: 'DESIGNED FOR LIVING.',
      designConcept: {
        title: 'Floating Cantilevers & Tropical Light',
        points: [
          { title: 'Cantilevered Balcony Slabs', desc: 'Shade ground floor verandas while providing private upper outdoor lounges.' },
          { title: 'Glass Corner Glazing', desc: 'Seamlessly opens interior corners to garden views.' }
        ]
      },
      floorPlans: [
        {
          id: 'layout',
          label: 'Master Residence Plan',
          sublabel: '240 SQM Tropical Layout',
          spaces: ['Entrance Veranda', 'Open Living Core', 'Family Dining & Kitchen', '3 En-Suite Bedrooms', 'Shaded Garden Pool Deck'],
          dimensionsSummary: '240 SQM Total Area',
          keyFeatures: ['Double-height central living', 'Floor-to-ceiling garden sliding doors']
        }
      ],
      materialPalette: [
        { name: 'Off-White Lime Wash', category: 'Walls', description: 'Reflects tropical sun.', color: '#F0ECE1' },
        { name: 'Natural Goan Wood', category: 'Joinery', description: 'Warm regional hardwood.', color: '#885028' }
      ]
    }
  },

  // 06: MANNAT BUNGALOW (Goa Estate)
  {
    id: 'mannat-bungalow',
    title: 'MANNAT BUNGALOW',
    category: 'residential',
    location: 'Fatorda, Goa',
    pageNumber: '06',
    catalogIndex: 6,
    highlight: 'Tri-level Luxury Residence with Tropical Balconies & Garden Plinths',
    hasDossier: true,
    dossierId: 'mannat-bungalow',
    dossier: {
      statusTag: 'COMPLETED — PRIVATE BUNGALOW',
      location: 'Fatorda, South Goa.',
      projectType: 'Private Luxury Bungalow',
      configuration: '4 Bedroom Multi-Tiered Home',
      builtUpArea: '310 SQM',
      timeline: 'Completed 2025',
      status: 'Handed Over',
      scopeOfWork: ['Architecture & Turnkey Interiors'],
      description: 'A tri-level contemporary bungalow designed with expansive verandas, tropical perimeter planter boxes, and warm timber ceilings that welcome natural light into every room.',
      quote: 'Crafted for three generations of family comfort.',
      stampTagline: 'BUILT WITH PRIDE.',
      designConcept: {
        title: 'Multi-Tiered Family Living',
        points: [
          { title: 'Cascading Planters', desc: 'Native green plants integrated directly into structural balcony slabs.' },
          { title: 'Double-Height Dining Hall', desc: 'Connects all three levels visually and promotes cross-ventilation.' }
        ]
      },
      floorPlans: [
        {
          id: 'plan',
          label: 'Bungalow Layout',
          sublabel: '310 SQM Tri-Level Residence',
          spaces: ['Foyer & Living Room', 'Dining Room with Double Height Void', 'Show Kitchen & Wet Kitchen', '4 Bedrooms with Balconies', 'Rooftop Terrace Garden'],
          dimensionsSummary: '310 SQM Usable Space',
          keyFeatures: ['Wrap-around viewing balconies', 'Private family sky garden']
        }
      ],
      materialPalette: [
        { name: 'White Sandstone & Teak', category: 'Finishes', description: 'Warm, timeless combination.', color: '#D8C7B0' }
      ]
    }
  },

  // 07: THE CREST RESTO-BAR (Dining Architecture)
  {
    id: 'the-crest-restobar',
    title: 'THE CREST RESTO-BAR',
    category: 'restaurant',
    location: 'Chalisgaon, Maharashtra',
    pageNumber: '07',
    catalogIndex: 7,
    highlight: 'Contemporary Resto-Bar with Ambient Mood Lighting & Tropical Alfresco Verandas',
    hasDossier: true,
    dossierId: 'the-crest-restobar',
    dossier: {
      statusTag: 'COMPLETED — RESTAURANT & BAR',
      location: 'Chalisgaon, Maharashtra.',
      projectType: 'Boutique Resto-Bar & Lounge',
      configuration: 'Main Dining Hall + Cocktail Bar + Terrace Veranda',
      builtUpArea: '4,500 SQFT (418 SQM)',
      timeline: 'Completed 2025',
      status: 'Open & Operational',
      scopeOfWork: ['Architectural Layout', 'Interior Architecture', 'Custom Lighting & Bar Design'],
      description: 'THE CREST RESTO-BAR is designed as a destination hospitality space pairing warm fluted timber, dark terracotta masonry, and soft recessed amber lighting. Featuring an open-air landscaped terrace veranda and an intimate indoor dining lounge, the design celebrates communal dining with timeless architectural finesse.',
      quote: 'Spaces that transform dining into a memorable atmospheric ritual.',
      stampTagline: 'CRAFTED FOR HOSPITALITY & CONVERSATION.',
      designConcept: {
        title: 'Warm Mood Illumination & Material Warmth',
        points: [
          { title: 'Fluted Timber Bar Plinth', desc: 'Custom curved teak joinery and fluted paneling creating an inviting centerpiece.' },
          { title: 'Terrace Dining Veranda', desc: 'Overhead pergolas and lush green planters framing natural evening breezes.' },
          { title: 'Acoustic Sound Comfort', desc: 'Concealed acoustic wall panels ensuring lively yet comfortable dining volume.' }
        ]
      },
      floorPlans: [
        {
          id: 'restaurant-plan',
          label: 'Dining & Lounge Layout',
          sublabel: '4,500 SQFT Multi-Zone Hospitality Layout',
          spaces: ['Cocktail Bar & Lounge', 'Main Dining Hall (80 Covers)', 'Private Dining Room', 'Alfresco Garden Veranda', 'Full Commercial Kitchen'],
          dimensionsSummary: '4,500 SQFT Usable Area',
          keyFeatures: ['Curved cocktail island bar', 'Seamless indoor-outdoor garden transition']
        }
      ],
      materialPalette: [
        { name: 'Warm Fluted Teak', category: 'Bar & Feature Walls', description: 'Custom architectural millwork with matte finish.', color: '#7E4D2B' },
        { name: 'Terracotta Acoustic Tile', category: 'Acoustics & Texture', description: 'Handmade clay tiles providing acoustic warmth.', color: '#A0523C' },
        { name: 'Honed Charcoal Basalt', category: 'Bar Countertops', description: 'Deep resilient natural stone counter surfaces.', color: '#2C2B2A' }
      ]
    }
  },

  // 08: SOL COASTAL KITCHEN & BAR (Coastal Hospitality)
  {
    id: 'sol-coastal-dining',
    title: 'SOL COASTAL KITCHEN & BAR',
    category: 'restaurant',
    location: 'Siolim, North Goa',
    pageNumber: '08',
    catalogIndex: 8,
    highlight: 'Coastal Fine-Dining Pavilion with Handcrafted Cane Canopies & Water Terrace',
    hasDossier: true,
    dossierId: 'sol-coastal-dining',
    dossier: {
      statusTag: 'COMPLETED — COASTAL HOSPITALITY',
      location: 'Siolim, North Goa.',
      projectType: 'Open-Air Coastal Restaurant & Bar',
      configuration: 'Covered Pavilion + Water Deck + Private Tasting Lounge',
      builtUpArea: '5,200 SQFT (483 SQM)',
      timeline: 'Completed 2025',
      status: 'Handed Over & Serving',
      scopeOfWork: ['Concept Architecture', 'Landscape Integration', 'Turnkey Interiors'],
      description: 'SOL is a coastal dining pavilion set against Goan coconut palms and shallow reflection pools. Built with exposed local laterite, soaring bamboo and cane light domes, and porous lime-washed arches, the restaurant creates a breezy, sunlit daytime ambience and a magical candlelit evening retreat.',
      quote: 'Architecture that breathes with coastal breezes and celebrates Goan ingredients.',
      stampTagline: 'DESIGNED FOR SLOW LIVING & FINE FOOD.',
      designConcept: {
        title: 'Coastal Biophilic Dining & Tropical Shading',
        points: [
          { title: 'Handcrafted Cane Light Canopies', desc: 'Monumental organic woven light installations casting soft geometric shadow patterns.' },
          { title: 'Shallow Reflection Pools', desc: 'Water surfaces cooling coastal breezes naturally through passive evaporative cooling.' },
          { title: 'Laterite Archways', desc: 'Porous reddish stone arches creating shaded sightlines between dining pods.' }
        ]
      },
      floorPlans: [
        {
          id: 'sol-layout',
          label: 'Master Pavilion Layout',
          sublabel: '5,200 SQFT Open-Air Coastal Restaurant',
          spaces: ['Welcome Water Foyer', 'Covered Main Dining Pavilion', 'Sunset Cocktail Deck', 'Private Tasting Veranda', 'Prep & Show Kitchens'],
          dimensionsSummary: '5,200 SQFT Footprint',
          keyFeatures: ['Reflecting water feature integration', 'Naturally ventilated 18ft high ceiling']
        }
      ],
      materialPalette: [
        { name: 'Local Goan Laterite', category: 'Structural Arches', description: 'Porous regional red stone quarried locally.', color: '#883E2D' },
        { name: 'Woven Cane & Rattan', category: 'Canopies & Pendants', description: 'Artisanal coastal weaving by Goan craftsmen.', color: '#C6A373' },
        { name: 'Limestone Terrazzo', category: 'Flooring', description: 'Cool mineral floor with shell and marble inlays.', color: '#E4DFD6' }
      ]
    }
  },

  // 09: M.A.D STUDIO HEADQUARTERS (Mumbai Studio)
  {
    id: 'mad-studio-office',
    title: 'M.A.D STUDIO HEADQUARTERS',
    category: 'commercial',
    location: 'Lower Parel, Mumbai',
    pageNumber: '09',
    catalogIndex: 9,
    highlight: 'Flagship Design Studio & Architectural Material Library in Sun Mill Compound',
    hasDossier: true,
    dossierId: 'mad-studio-office',
    dossier: {
      statusTag: 'COMPLETED — FLAGSHIP STUDIO',
      location: 'Sun Mill Compound, Lower Parel, Mumbai.',
      projectType: 'Architectural Design Studio',
      configuration: 'Executive Suites + Design Pods + Material Lab',
      carpetArea: '1000 SQFT',
      timeline: '2025 - 2026',
      status: 'Active Studio Headquarters',
      scopeOfWork: ['Interior Architecture', 'Custom Joinery', 'Material Display Design'],
      description: 'M.A.D Studio’s flagship Mumbai headquarters blends high-ceiling industrial mill heritage with refined contemporary architecture. Featuring deep burgundy coffered ceilings, industrial glass partitions, and a physical material laboratory, the studio serves as a living showcase of our craft.',
      quote: 'Designing spaces that belong to their time, yet beyond trends.',
      stampTagline: 'DESIGNED TO IMPRESS. BUILT TO LAST.',
      designConcept: {
        title: 'Heritage Mill Meets Modern Precision',
        points: [
          { title: 'Coffered Burgundy Canopy', desc: 'A rich architectural coffered ceiling in deep maroon framing the principal meeting chamber.' },
          { title: 'Steel & Glass Partitions', desc: 'Black metal frames maximizing natural daylight in historic mill space.' },
          { title: 'Physical Material Library', desc: 'Physical drawer systems holding regional granites, brass samples, and handwoven textiles.' }
        ]
      },
      floorPlans: [
        {
          id: 'studio-layout',
          label: 'Studio Floor Plan',
          sublabel: '1000 SQFT Split-Level Studio',
          spaces: ['Principal Architect Suite with Wainscoting', 'Collaborative Conference Room', 'Architectural Design Workstations', 'Material & Model Library', 'Velvet Lounge Reception'],
          dimensionsSummary: '1000 SQFT Usable Area',
          keyFeatures: ['Custom open-riser timber staircase', 'Double-height steel-framed glass entry', 'Burgundy feature wall']
        }
      ],
      materialPalette: [
        { name: 'M.A.D Burgundy Coffer', category: 'Ceiling Finish', description: 'Deep architectural maroon lacquer on wooden coffered grid.', color: '#3E131A' },
        { name: 'Polished Black Stone', category: 'Flooring', description: 'Deep charcoal stone reflecting pendant lighting.', color: '#161415' },
        { name: 'Natural Oak Millwork', category: 'Desks & Shelving', description: 'Solid blonde timber custom furniture.', color: '#C8A87D' }
      ]
    }
  },

  // 10: ESPIRIT STONES (Corporate HQ)
  {
    id: 'espirit-stones',
    title: 'ESPIRIT STONES CORPORATE HQ',
    category: 'commercial',
    location: 'Mumbai, Maharashtra',
    pageNumber: '10',
    catalogIndex: 10,
    highlight: '13,000+ SQFT Luxury Corporate Headquarters & Executive Boardroom',
    hasDossier: true,
    dossierId: 'espirit-stones',
    dossier: {
      statusTag: 'COMPLETED — CORPORATE HQ',
      location: 'Goregaon, Mumbai.',
      projectType: 'Corporate Headquarters & Stone Gallery',
      configuration: 'Executive Boardroom + Workstations + Experience Center',
      carpetArea: '13,012 SQFT',
      timeline: 'Completed & Renovated 2026',
      status: 'Fully Operational',
      scopeOfWork: ['Interior Architecture', 'Turnkey Corporate Execution'],
      description: 'A 13,000+ SQFT corporate facility designed as a high-end architectural experience. Featuring monolithic bookmatched quartz slabs, an acoustic oak boardroom, and flexible collaborative team workspaces that foster creativity.',
      quote: 'Architecture rooted in context, elevated through luxury and elegance.',
      stampTagline: 'DESIGNED WITH VISION. DEFINED BY EXPERIENCE.',
      designConcept: {
        title: 'Stone as Architecture & Experience',
        points: [
          { title: 'The Living Quartz Gallery', desc: 'Over 6,000 sqft dedicated to monolithic full-slab stone installations.' },
          { title: 'Acoustic Gold-Veined Boardroom', desc: 'Bookmatched black and gold porcelain walls paired with acoustic slatted oak.' }
        ]
      },
      floorPlans: [
        {
          id: 'plan',
          label: 'Master Facility Plan',
          sublabel: '13,012 SQFT Corporate Footprint',
          spaces: ['Grand Monolithic Reception', '6,000 SQFT Experience Center', '16-Seater Executive Boardroom', 'Director Private Suites', 'Open Team Workstations', 'VIP Client Lounge'],
          dimensionsSummary: '13,012 SQFT Total Footprint',
          keyFeatures: ['Full-slab stone feature walls', 'Acoustic baffle ceilings', 'Integrated audiovisual technology']
        }
      ],
      materialPalette: [
        { name: 'Calacatta Gold Engineered Quartz', category: 'Feature Walls', description: 'Monolithic bookmatched slabs with golden veining.', color: '#F5F2EB' },
        { name: 'Smoked American Walnut', category: 'Executive Boardroom', description: 'Deep textured architectural wood paneling.', color: '#4E382A' }
      ]
    }
  }
];

// Populate real high-class aesthetic property photos and galleries for all projects
PROJECTS_DATA.forEach(p => {
  if (!p.imageUrl) {
    p.imageUrl = getProjectPhoto(p.id);
  }
  if (!p.gallery || p.gallery.length === 0) {
    p.gallery = getProjectGallery(p.id, p);
  }
});

/**
 * Ensures any cached project list in localStorage upgrades Airani Mane and Casa Sylva
 * from old Unsplash placeholders to their full categorized portfolio photos and updated dossiers.
 */
export const ensureLatestAiraniManeInProjects = (list: Project[]): Project[] => {
  let changed = false;
  const updated = list.map(proj => {
    if (proj.id === 'airani-mane' || proj.id === 'casa-sylva' || proj.id === 'casa-verde' || proj.id === 'indus-villa') {
      const defaultProj = PROJECTS_DATA.find(p => p.id === proj.id);
      if (!defaultProj) return proj;

      const expectedGallery = getProjectGallery(proj.id);
      const hasOldCover =
        !proj.imageUrl ||
        proj.imageUrl.includes('images.unsplash.com') ||
        proj.imageUrl.startsWith('/assets/aistudio/');
      const hasOldGallery =
        !proj.gallery ||
        proj.gallery.length < expectedGallery.length ||
        proj.gallery.every(g => String(g.url || '').includes('images.unsplash.com')) ||
        proj.gallery.some(g => String(g.url || '').startsWith('/assets/aistudio/'));

      if (hasOldCover || hasOldGallery) {
        changed = true;
        // Preserve any extra user-uploaded photos that aren't old Unsplash or local /assets/aistudio/ paths
        const customUploaded = (proj.gallery || []).filter(
          g =>
            g?.url &&
            !String(g.url).includes('images.unsplash.com') &&
            !String(g.url).startsWith('/assets/aistudio/') &&
            !expectedGallery.some(def => def.url === g.url)
        );
        const mergedGallery = [...expectedGallery, ...customUploaded];
        return {
          ...proj,
          highlight: defaultProj.highlight,
          imageUrl: defaultProj.imageUrl,
          gallery: mergedGallery,
          dossier: defaultProj.dossier
        };
      }
    }
    return proj;
  });

  if (changed && typeof window !== 'undefined') {
    try {
      localStorage.setItem('mad_website_projects', JSON.stringify(updated));
    } catch {}
  }

  return updated;
};

export const getProjectSqFt = (project: Project): string => {
  const sqFtMap: Record<string, string> = {
    'casa-sylva': '2,260 Sq. Ft. (210 SQM)',
    'casa-verde': '3,842 Sq. Ft. (357 SQM)',
    'indus-villa': '4,690 Sq. Ft. (436 SQM)',
    'airani-mane': '4,200 Sq. Ft. (390 SQM)',
    'michaels-villa': '4,520 Sq. Ft. (420 SQM)',
    'mannat-bungalow': '6,027 Sq. Ft. (560 SQM)',
    'the-crest-restobar': '4,500 Sq. Ft. (418 SQM)',
    'sol-coastal-dining': '5,200 Sq. Ft. (483 SQM)',
    'mad-studio-office': '2,800 Sq. Ft.',
    'espirit-stones': '13,012 Sq. Ft.'
  };
  return sqFtMap[project.id] || project.dossier?.builtUpArea || project.dossier?.carpetArea || 'Custom Size';
};

export const ALL_DOSSIERS = PROJECTS_DATA.filter(p => p.hasDossier && p.dossier);

