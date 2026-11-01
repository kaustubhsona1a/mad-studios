-- ============================================================================
-- M.A.D STUDIO — SUPABASE ARCHITECTURE DATABASE & STORAGE SCHEMA + SEED SCRIPT
-- ============================================================================
-- Run this script in your Supabase Dashboard -> SQL Editor -> New Query -> Run
--
-- What this script configures for your website:
--   1. Storage Bucket: 'project-photos' (organized project-wise: <project_id>/<photo>.webp)
--   2. Table: public.projects (all architectural specifications, area, location & narrative)
--   3. Table: public.project_photos (compressed 150-200 KB site photos linked by project_id)
--   4. Table: public.studio_settings (Founder Muddassir Haque profile, Studio Team & Reviews)
--   5. Row Level Security (RLS) policies for instant portfolio read & Bulk Uploader writes
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. STORAGE BUCKET FOR PROJECT PHOTOS ('project-photos')
-- ----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'project-photos',
  'project-photos',
  true,
  52428800, -- 50 MB max limit (compressed uploads are ~150-200 KB each)
  ARRAY['image/webp', 'image/jpeg', 'image/png', 'image/avif']
)
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 52428800,
  allowed_mime_types = ARRAY['image/webp', 'image/jpeg', 'image/png', 'image/avif'];

-- Storage RLS Policies for 'project-photos' bucket
DROP POLICY IF EXISTS "Public read access for project photos" ON storage.objects;
CREATE POLICY "Public read access for project photos"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'project-photos');

DROP POLICY IF EXISTS "Studio upload access for project photos" ON storage.objects;
CREATE POLICY "Studio upload access for project photos"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'project-photos');

DROP POLICY IF EXISTS "Studio update access for project photos" ON storage.objects;
CREATE POLICY "Studio update access for project photos"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'project-photos');

DROP POLICY IF EXISTS "Studio delete access for project photos" ON storage.objects;
CREATE POLICY "Studio delete access for project photos"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'project-photos');

-- ----------------------------------------------------------------------------
-- 2. PROJECTS TABLE (Project-Wise Complete Architectural Dossier & Specs)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('residential', 'restaurant', 'commercial')),
  location TEXT NOT NULL,
  page_number TEXT,
  catalog_index INTEGER NOT NULL DEFAULT 1,
  highlight TEXT,
  cover_image_url TEXT,
  has_dossier BOOLEAN NOT NULL DEFAULT true,
  status_tag TEXT,
  project_type TEXT,
  configuration TEXT,
  plot_area TEXT,
  built_up_area TEXT,
  unit_area TEXT,
  carpet_area TEXT,
  sqft_summary TEXT,
  timeline TEXT,
  status TEXT,
  scope_of_work JSONB NOT NULL DEFAULT '[]'::jsonb,
  description TEXT,
  quote TEXT,
  stamp_tagline TEXT,
  current_stage_note TEXT,
  design_concept JSONB NOT NULL DEFAULT '{}'::jsonb,
  floor_plans JSONB NOT NULL DEFAULT '[]'::jsonb,
  material_palette JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ----------------------------------------------------------------------------
-- 3. PROJECT_PHOTOS TABLE (Project-Wise Compressed Site Photographs 150-200 KB)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.project_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id TEXT NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  storage_path TEXT,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Site View',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_cover BOOLEAN NOT NULL DEFAULT false,
  file_size_kb INTEGER DEFAULT 175,
  width INTEGER DEFAULT 1920,
  height INTEGER DEFAULT 1280,
  mime_type TEXT DEFAULT 'image/webp',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Ensure columns exist if upgrading an earlier table
ALTER TABLE public.project_photos ADD COLUMN IF NOT EXISTS file_size_kb INTEGER DEFAULT 175;
ALTER TABLE public.project_photos ADD COLUMN IF NOT EXISTS width INTEGER DEFAULT 1920;
ALTER TABLE public.project_photos ADD COLUMN IF NOT EXISTS height INTEGER DEFAULT 1280;
ALTER TABLE public.project_photos ADD COLUMN IF NOT EXISTS mime_type TEXT DEFAULT 'image/webp';

CREATE INDEX IF NOT EXISTS idx_projects_catalog_index ON public.projects(catalog_index);
CREATE INDEX IF NOT EXISTS idx_projects_category ON public.projects(category);
CREATE INDEX IF NOT EXISTS idx_project_photos_project_id ON public.project_photos(project_id, sort_order);

-- ----------------------------------------------------------------------------
-- 4. STUDIO_SETTINGS TABLE (Founder Muddassir Haque, Studio Team & Reviews)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.studio_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ----------------------------------------------------------------------------
-- 5. ROW LEVEL SECURITY (RLS) POLICIES
-- ----------------------------------------------------------------------------
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.studio_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view all projects" ON public.projects;
CREATE POLICY "Public can view all projects"
  ON public.projects FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Studio can manage projects" ON public.projects;
CREATE POLICY "Studio can manage projects"
  ON public.projects FOR ALL
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public can view all project photos" ON public.project_photos;
CREATE POLICY "Public can view all project photos"
  ON public.project_photos FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Studio can manage project photos" ON public.project_photos;
CREATE POLICY "Studio can manage project photos"
  ON public.project_photos FOR ALL
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public can view studio settings" ON public.studio_settings;
CREATE POLICY "Public can view studio settings"
  ON public.studio_settings FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Studio can manage studio settings" ON public.studio_settings;
CREATE POLICY "Studio can manage studio settings"
  ON public.studio_settings FOR ALL
  USING (true)
  WITH CHECK (true);

-- ----------------------------------------------------------------------------
-- 6. SEED FOUNDER & TEAM PROFILE IN STUDIO_SETTINGS
-- ----------------------------------------------------------------------------
INSERT INTO public.studio_settings (key, value, updated_at)
VALUES
  ('founder_profile', '{"name":"MUDDASSIR HAQUE","role":"FOUNDER & PRINCIPAL ARCHITECT","credentials":"COUNCIL OF ARCHITECTURE REG. · EST. MUMBAI & GOA","education":"B.Arch · Principal Design Director","statement":"Architecture has always been more than the design of buildings to me. It is the opportunity to shape how people live, work, gather, and experience the world around them.","philosophy":"We do not impose foreign forms on Indian landscapes. Every villa in Goa and residence in Mumbai begins with sun paths, monsoon wind vectors, and local stone masons. When architecture respects its site, luxury feels effortless.","quote":"The strongest designs emerge when collaboration inspires creativity and excellence guides every decision.","signature":"Muddassir Haque","image":"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85","stats":[{"label":"BUILT PROJECTS","value":"45+"},{"label":"SQUARE FEET CRAFTED","value":"250K+"},{"label":"STUDIO HUBS","value":"MUMBAI & GOA"},{"label":"CLIENT RATING","value":"100%"}],"materials":[{"name":"Goan Laterite Stone","note":"Quarried in North Goa, porous & thermally insulating"},{"name":"Seasoned Burma Teak","note":"Hand-rubbed oil finish for humid coastal climates"},{"name":"Fair-Faced Concrete","note":"Textured board-formed finishes that patina over decades"}]}'::jsonb, now()),
  ('studio_team', '[{"id":"prithvi","name":"PRITHVI . KS","role":"Lead Architect & Co-Founder","category":"leadership","code":"ARCH · 01","bio":"Leads design development, spatial planning, and turnkey project coordination from initial concept sketches to final site handover.","quote":"True luxury lies in spatial proportion and how natural breezes cross a room without artificial aid.","signatureProject":"Casa Sylva · Siolim, Goa","specialties":["Tropical Planning","Joinery Systems","Turnkey Coordination"],"education":"B.Arch · Sir J.J. College of Architecture","experience":"8+ Years","image":"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85","tag":"SPATIAL PLANNING"},{"id":"yogita","name":"YOGITA TALKE","role":"Senior Design Architect","category":"design","code":"DES · 02","bio":"Crafts refined tropical structures and interior spatial experiences blending ambient daylight with tactile, functional elegance.","quote":"Interiors must breathe together with the architecture—never as an afterthought of decorations.","signatureProject":"Casa Verde · Assagao, Goa","specialties":["Interior Architecture","Lighting Design","Material Curation"],"education":"M.Arch Interior Architecture","experience":"7+ Years","image":"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=85","tag":"INTERIOR ARCHITECTURE"},{"id":"swaraj","name":"SWARAJ . KS","role":"Lead 3D Visualizer & Computational Designer","category":"visualization","code":"VIZ · 03","bio":"Transforms 2D architectural blueprints into photorealistic daylight simulations, sun-path studies, and cinematic spatial walk-throughs.","quote":"A daylight render is not just a picture—it is a scientific test of how sun enters the home throughout the seasons.","signatureProject":"Airani Mane · Dharwad","specialties":["Solar Studies","BIM Modelling","Photorealistic Lighting"],"education":"B.Des & Architectural Computational Design","experience":"6+ Years","image":"https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=85","tag":"SPATIAL RENDERING"},{"id":"musab","name":"MUSAB HAQUE","role":"Principal Structural Engineer","category":"engineering","code":"ENG · 04","bio":"Oversees structural calculations, seismic integrity, cantilever physics, and on-site engineering precision for challenging coastal sites.","quote":"The best structural engineering is invisible—making massive concrete slabs appear weightless.","signatureProject":"Indus Villa · Karjat","specialties":["Cantilever Design","Coastal Foundations","Seismic Analysis"],"education":"M.Tech Structural Engineering","experience":"9+ Years","image":"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=85","tag":"STRUCTURAL ENGINEERING"},{"id":"ramadan","name":"RAMADAN KHAN","role":"Documentation & Technical Lead","category":"visualization","code":"DOC · 05","bio":"Translates architectural visions into immaculate millimeter-precise working drawings, joinery specifications, and municipal submissions.","quote":"A flawless building is won or lost in the millimeter callouts of its working drawings.","signatureProject":"Espirit Stones HQ · Ahmedabad","specialties":["CAD Working Drawings","Joinery Details","Technical Specs"],"education":"Diploma in Architectural Drafting & BIM","experience":"7+ Years","image":"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=85","tag":"DOCUMENTATION"},{"id":"rizwan","name":"RIZWAN . S","role":"Project Manager & Site Superintendent","category":"engineering","code":"SITE · 06","bio":"Supervises daily on-site craftsmanship, stone masonry execution, vendor coordination, and strict turnkey delivery schedules.","quote":"Drawings exist on paper, but architecture happens on site through the hands of master artisans.","signatureProject":"Mannat Bungalow · Lonavala","specialties":["Site Superintendence","Artisan Quality Control","Timeline Governance"],"education":"B.E. Construction Management","experience":"8+ Years","image":"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=85","tag":"ON-SITE SUPERVISION"},{"id":"hriday","name":"HRIDAY DOSHI","role":"Studio Operations & Client Relations Lead","category":"leadership","code":"OPS · 07","bio":"Ensures seamless communication between homeowners, consultants, and the studio throughout every phase of the build journey.","quote":"Building a private villa should be an exciting and joyful milestone, completely free from stress.","signatureProject":"M.A.D Studio HQ · Lower Parel","specialties":["Client Advisory","Milestone Reporting","Consultant Synergy"],"education":"B.A. Architecture & Design Management","experience":"6+ Years","image":"https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=85","tag":"CLIENT RELATIONS"}]'::jsonb, now())
ON CONFLICT (key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = now();

-- ----------------------------------------------------------------------------
-- 7. PROJECT-WISE SEED DATA (All Projects + Multi-Angle Site Photographs)
-- ----------------------------------------------------------------------------
-- ============================================================================
-- PROJECT 01: CASA SYLVA (Siolim, North Goa)
-- ============================================================================
INSERT INTO public.projects (
  id, title, category, location, page_number, catalog_index,
  highlight, cover_image_url, has_dossier, status_tag, project_type,
  configuration, plot_area, built_up_area, unit_area, carpet_area,
  sqft_summary, timeline, status, scope_of_work, description,
  quote, stamp_tagline, current_stage_note, design_concept,
  floor_plans, material_palette
) VALUES (
  'casa-sylva',
  'CASA SYLVA',
  'residential',
  'Siolim, North Goa',
  '01',
  1,
  'Signature 3BHK Tropical Villa with Steep Charcoal Gable Roof, Stone Block & Vertical Louver Screen',
  'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/01-twilight-front-elevation-carport-hero-view.jpg',
  true,
  'COMPLETED — PRIVATE ESTATE',
  'Private Holiday Villa',
  '3 Bedroom Luxury Villa + Recreation Lounge',
  '200 SQM',
  '210 SQM (2,260 Sq. Ft.)',
  NULL,
  NULL,
  '2,260 Sq. Ft. (210 SQM)',
  '2025 - 2026',
  'Completed & Handed Over',
  '["Architectural Design","Facade & Roof Concept","Interior Architecture","Turnkey Construction"]'::jsonb,
  'CASA SYLVA is a contemporary tropical villa in Siolim, North Goa, composed through a five-part architectural equation: a steep charcoal Gable Roof for monsoon protection and strong identity, a natural Stone Block for anchor and solidity, a dark Vertical Screen for privacy and depth, a crisp white Floating Volume for lightness, and a Horizontal Plinth for grounding. Inside, warm teak ceilings, woven rattan lighting, a sculptural spiral staircase, and an upper-level table tennis recreation lounge celebrate effortless Goan indoor-outdoor living.',
  'Gable Roof + Stone Block + Vertical Screen + Floating Volume + Horizontal Plinth = Casa Sylva.',
  'BUILT FOR LIVING, DESIGNED FOR TIMELESSNESS.',
  'Completed across exterior envelope, landscaped carport court, and bespoke teak & rattan interiors.',
  '{"title":"5-Element Massing Equation & Monsoon Roof Concept","points":[{"title":"1. Gable Roof — Strong Identity & Monsoon Protection","desc":"A steep pitched charcoal roof with warm timber soffits channels heavy Goan rains while creating soaring vaulted interiors."},{"title":"2. Stone Block — Anchor & Solidity","desc":"Hand-dressed natural stone cladding forms a tactile massing block and jali buffer against the western sun."},{"title":"3. Vertical Screen — Privacy & Depth","desc":"Dark slatted louvers filter street views, promote cross-ventilation, and cast rhythmic shadows across the facade."},{"title":"4. Floating Volume & Horizontal Plinth","desc":"Cantilevered white lime-plaster upper bays rest over a grounded stone plinth, sheltered carport, and sunken garden seat."}]}'::jsonb,
  '[{"id":"ground","label":"Ground Floor Plan","sublabel":"Carport Court, Living Pavilion & Open Kitchen-Dining","spaces":["Glass-Canopy Carport & Sunken Outdoor Seating Pit","Main Living Room with Coffered Timber Ceiling & Backlit Fluted Niche","Open-Plan Dining Space & Breakfast Island Bar","Cane & Teak Modular Kitchen with Garden Window","Sculptural Spiral Staircase Core","Lush Tropical Perimeter Garden & Planter Plinths"],"dimensionsSummary":"115 SQM Ground Plate","keyFeatures":["Coffered teak beam ceiling in living room","Cane-webbed teak cabinetry & island bar","Sunken outdoor conversation court"]},{"id":"first","label":"First Floor Plan","sublabel":"Vaulted Master Suites & Recreation Lounge","spaces":["Master Bedroom Suite with Pitched Timber Ceiling & Forest Balcony","Upper Level Recreation & Table Tennis Lounge with Sectional Sofa","Two En-Suite Family & Guest Bedrooms","Cantilevered Planter Balconies Overlooking Street & Palms"],"dimensionsSummary":"95 SQM Upper Plate","keyFeatures":["Soaring pitched timber ceiling with cove lighting","Dedicated indoor table tennis & family lounge","Private forest-facing balcony under deep gable overhang"]}]'::jsonb,
  '[{"name":"Charcoal Pitched Roof & Timber Soffit","category":"Roof & Overhangs","description":"Steep weather-resistant dark gable roof lined with warm natural teak soffit boarding.","color":"#2C2B2A"},{"name":"Ashlar Natural Stone Cladding","category":"Anchor Block & Planters","description":"Textured multi-tonal natural stone courses anchoring the cantilevered upper volume.","color":"#8C847A"},{"name":"Dark Vertical Louver Screen","category":"Facade Screening","description":"Matte charcoal vertical & horizontal slats providing monsoon shade and street privacy.","color":"#232221"},{"name":"Teak Joinery & Woven Rattan","category":"Interior Millwork","description":"Handcrafted cane-webbed teak cabinetry, coffered ceiling beams, and artisanal rattan pendants.","color":"#966035"},{"name":"Warm Lime Wash Plaster","category":"Floating Volume & Walls","description":"Breathable off-white mineral plaster reflecting harsh tropical heat.","color":"#EDE6DB"}]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  location = EXCLUDED.location,
  page_number = EXCLUDED.page_number,
  catalog_index = EXCLUDED.catalog_index,
  highlight = EXCLUDED.highlight,
  cover_image_url = EXCLUDED.cover_image_url,
  has_dossier = EXCLUDED.has_dossier,
  status_tag = EXCLUDED.status_tag,
  project_type = EXCLUDED.project_type,
  configuration = EXCLUDED.configuration,
  plot_area = EXCLUDED.plot_area,
  built_up_area = EXCLUDED.built_up_area,
  unit_area = EXCLUDED.unit_area,
  carpet_area = EXCLUDED.carpet_area,
  sqft_summary = EXCLUDED.sqft_summary,
  timeline = EXCLUDED.timeline,
  status = EXCLUDED.status,
  scope_of_work = EXCLUDED.scope_of_work,
  description = EXCLUDED.description,
  quote = EXCLUDED.quote,
  stamp_tagline = EXCLUDED.stamp_tagline,
  current_stage_note = EXCLUDED.current_stage_note,
  design_concept = EXCLUDED.design_concept,
  floor_plans = EXCLUDED.floor_plans,
  material_palette = EXCLUDED.material_palette,
  updated_at = now();

-- Clear & re-seed project-wise photos for casa-sylva
DELETE FROM public.project_photos WHERE project_id = 'casa-sylva';
INSERT INTO public.project_photos (
  project_id, image_url, storage_path, title, category, sort_order, is_cover, file_size_kb, width, height, mime_type
) VALUES
  ('casa-sylva', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/01-twilight-front-elevation-carport-hero-view.jpg', 'casa-sylva/01-twilight-front-elevation-carport-hero-view.jpg', 'Twilight Front Elevation & Carport — Hero View', 'Exterior', 0, true, 186, 1600, 800, 'image/jpeg'),
  ('casa-sylva', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/02-completed-daylight-front-elevation-stone-volume.jpg', 'casa-sylva/02-completed-daylight-front-elevation-stone-volume.jpg', 'Completed Daylight Front Elevation & Stone Volume', 'Exterior', 1, false, 176, 1024, 1280, 'image/jpeg'),
  ('casa-sylva', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/03-golden-hour-southwest-corner-perspective.jpg', 'casa-sylva/03-golden-hour-southwest-corner-perspective.jpg', 'Golden Hour Southwest Corner Perspective', 'Exterior', 2, false, 179, 1024, 1280, 'image/jpeg'),
  ('casa-sylva', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/04-dusk-street-perspective-cantilevered-gable.jpg', 'casa-sylva/04-dusk-street-perspective-cantilevered-gable.jpg', 'Dusk Street Perspective & Cantilevered Gable', 'Exterior', 3, false, 177, 1024, 1280, 'image/jpeg'),
  ('casa-sylva', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/05-aerial-street-corner-view-sunken-garden-court.jpg', 'casa-sylva/05-aerial-street-corner-view-sunken-garden-court.jpg', 'Aerial Street Corner View & Sunken Garden Court', 'Twilight & Night', 4, false, 138, 1024, 1024, 'image/jpeg'),
  ('casa-sylva', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/06-monsoon-dusk-vertical-perspective-reflections.jpg', 'casa-sylva/06-monsoon-dusk-vertical-perspective-reflections.jpg', 'Monsoon Dusk Vertical Perspective & Reflections', 'Twilight & Night', 5, false, 180, 960, 1280, 'image/jpeg'),
  ('casa-sylva', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/07-facade-materiality-stone-cladding-lighting-details.jpg', 'casa-sylva/07-facade-materiality-stone-cladding-lighting-details.jpg', 'Facade Materiality, Stone Cladding & Lighting Details', 'Architectural Details', 6, false, 190, 1600, 800, 'image/jpeg'),
  ('casa-sylva', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/08-main-living-room-with-coffered-timber-ceiling-fluted-niche.jpg', 'casa-sylva/08-main-living-room-with-coffered-timber-ceiling-fluted-niche.jpg', 'Main Living Room with Coffered Timber Ceiling & Fluted Niche', 'Living Room', 7, false, 181, 1536, 1024, 'image/jpeg'),
  ('casa-sylva', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/09-daylight-living-lounge-tropical-garden-view.jpg', 'casa-sylva/09-daylight-living-lounge-tropical-garden-view.jpg', 'Daylight Living Lounge & Tropical Garden View', 'Living Room', 8, false, 178, 1536, 1024, 'image/jpeg'),
  ('casa-sylva', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/10-open-plan-kitchen-island-bar-dining-space-in-warm-sunlight.jpg', 'casa-sylva/10-open-plan-kitchen-island-bar-dining-space-in-warm-sunlight.jpg', 'Open-Plan Kitchen, Island Bar & Dining Space in Warm Sunlight', 'Dining & Lounge', 9, false, 183, 1536, 1024, 'image/jpeg'),
  ('casa-sylva', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/11-open-plan-dining-kitchen-spiral-staircase-view.jpg', 'casa-sylva/11-open-plan-dining-kitchen-spiral-staircase-view.jpg', 'Open-Plan Dining, Kitchen & Spiral Staircase View', 'Dining & Lounge', 10, false, 180, 1536, 1024, 'image/jpeg'),
  ('casa-sylva', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/12-cane-teak-kitchen-cabinetry-and-dining-detail.jpg', 'casa-sylva/12-cane-teak-kitchen-cabinetry-and-dining-detail.jpg', 'Cane & Teak Kitchen Cabinetry and Dining Detail', 'Dining & Lounge', 11, false, 175, 1536, 1024, 'image/jpeg'),
  ('casa-sylva', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/13-master-bedroom-suite-with-pitched-timber-ceiling-forest-balcony.jpg', 'casa-sylva/13-master-bedroom-suite-with-pitched-timber-ceiling-forest-balcony.jpg', 'Master Bedroom Suite with Pitched Timber Ceiling & Forest Balcony', 'Bedroom Suite', 12, false, 176, 1536, 1024, 'image/jpeg'),
  ('casa-sylva', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/14-upper-level-recreation-table-tennis-lounge-daylight.jpg', 'casa-sylva/14-upper-level-recreation-table-tennis-lounge-daylight.jpg', 'Upper Level Recreation & Table Tennis Lounge — Daylight', 'Recreation & Lounge', 13, false, 174, 1536, 960, 'image/jpeg'),
  ('casa-sylva', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/15-upper-level-recreation-table-tennis-lounge-evening.jpg', 'casa-sylva/15-upper-level-recreation-table-tennis-lounge-evening.jpg', 'Upper Level Recreation & Table Tennis Lounge — Evening', 'Recreation & Lounge', 14, false, 179, 1536, 1024, 'image/jpeg'),
  ('casa-sylva', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/16-casa-sylva-isometric-architectural-presentation-sketch.jpg', 'casa-sylva/16-casa-sylva-isometric-architectural-presentation-sketch.jpg', 'Casa Sylva — Isometric Architectural Presentation Sketch', 'Architectural Sketch', 15, false, 168, 1600, 1024, 'image/jpeg'),
  ('casa-sylva', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/17-casa-sylva-hand-rendered-elevation-sketch.jpg', 'casa-sylva/17-casa-sylva-hand-rendered-elevation-sketch.jpg', 'Casa Sylva — Hand-Rendered Elevation Sketch', 'Architectural Sketch', 16, false, 165, 1024, 1280, 'image/jpeg'),
  ('casa-sylva', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/18-roof-facade-concept-monsoon-protection-stone-jali-deep-overhangs.jpg', 'casa-sylva/18-roof-facade-concept-monsoon-protection-stone-jali-deep-overhangs.jpg', 'Roof & Facade Concept — Monsoon Protection, Stone Jali & Deep Overhangs', 'Facade Concept', 17, false, 158, 1400, 900, 'image/jpeg'),
  ('casa-sylva', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-sylva/19-architectural-language-5-element-massing-equation.png', 'casa-sylva/19-architectural-language-5-element-massing-equation.png', 'Architectural Language — 5-Element Massing Equation', 'Facade Concept', 18, false, 155, 1600, 360, 'image/png');

-- ============================================================================
-- PROJECT 02: CASA VERDE (Karjat, Maharashtra)
-- ============================================================================
INSERT INTO public.projects (
  id, title, category, location, page_number, catalog_index,
  highlight, cover_image_url, has_dossier, status_tag, project_type,
  configuration, plot_area, built_up_area, unit_area, carpet_area,
  sqft_summary, timeline, status, scope_of_work, description,
  quote, stamp_tagline, current_stage_note, design_concept,
  floor_plans, material_palette
) VALUES (
  'casa-verde',
  'CASA VERDE',
  'residential',
  'Karjat, Maharashtra',
  '02',
  2,
  'Contemporary 4BHK Cascading Villa with Panoramic Hillside Terraces',
  'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-verde/01-daylight-front-corner-hero-elevation-cascading-terraces.jpg',
  true,
  'ONGOING — PRIVATE ESTATE',
  'Private Residence',
  '4 Bedroom Luxury Villa',
  '323 SQM',
  '357 SQM',
  NULL,
  NULL,
  '3,842 Sq. Ft. (357 SQM)',
  '2025 - 2026',
  'Structural Shell Completed',
  '["Architectural Planning","Interior Design","Turnkey Execution"]'::jsonb,
  'CASA VERDE is an ongoing four-bedroom luxury retreat designed to step down with the natural hillside topography of Karjat. Generous cantilevered roof overhangs protect large glass facades from the monsoon rains, while cascading landscaped terraces provide private outdoor sanctuaries for every bedroom.',
  'Architecture should speak of its time and place, but yearn for timelessness.',
  'BUILT FOR LIVING, DESIGNED FOR TIMELESSNESS.',
  'Reinforced concrete structure completed; waterproofing and terrace gardens underway.',
  '{"title":"Cascading Volumes & Natural Light","points":[{"title":"High-Level Clerestory Glazing","desc":"Brings soft ambient light into central living areas without direct heat gain."},{"title":"Cantilevered Eaves for Shade","desc":"Deep overhangs shield floor-to-ceiling glass walls from Western Ghats rain and sun."},{"title":"Stepped Private Terraces","desc":"Each level steps down naturally, creating private balconies with 360-degree mountain views."},{"title":"Local Basalt Plinth","desc":"Chiseled dark basalt rock anchors the residence into the surrounding hillside."}]}'::jsonb,
  '[{"id":"ground","label":"Ground Level Plan","sublabel":"Living Pavilion & Swimming Deck","spaces":["Main Entrance Foyer","Double-Height Living Core (6.7 × 7.2m)","Dining Room & Modern Kitchen","Guest Suite with Garden Court","Swimming Pool & Limestone Deck"],"dimensionsSummary":"168 SQM Ground Plate","keyFeatures":["Direct walkout to infinity edge pool","Light well illuminating interior core"]},{"id":"upper","label":"Upper Levels Plan","sublabel":"Master Suites & Penthouse Sky Deck","spaces":["Master Suite with Mountain View Balcony","Two Additional En-suite Bedrooms","Family Entertainment Lounge","Panoramic Sky Terrace"],"dimensionsSummary":"189 SQM Upper Plates","keyFeatures":["Panoramic 360-degree mountain outlook","Spacious open-air entertainment terrace"]}]'::jsonb,
  '[{"name":"Basalt Stone Retaining Plinth","category":"Base & Landscaping","description":"Hand-chiseled local basalt anchoring the building to the slope.","color":"#4A4641"},{"name":"Thermowood Shading Battens","category":"Exterior Facade","description":"Weather-treated timber providing organic warmth and privacy screening.","color":"#8A5832"},{"name":"Limestone Pool Pavers","category":"Outdoor Deck","description":"Naturally cool non-slip stone surrounding the swimming pool.","color":"#D4CBBF"}]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  location = EXCLUDED.location,
  page_number = EXCLUDED.page_number,
  catalog_index = EXCLUDED.catalog_index,
  highlight = EXCLUDED.highlight,
  cover_image_url = EXCLUDED.cover_image_url,
  has_dossier = EXCLUDED.has_dossier,
  status_tag = EXCLUDED.status_tag,
  project_type = EXCLUDED.project_type,
  configuration = EXCLUDED.configuration,
  plot_area = EXCLUDED.plot_area,
  built_up_area = EXCLUDED.built_up_area,
  unit_area = EXCLUDED.unit_area,
  carpet_area = EXCLUDED.carpet_area,
  sqft_summary = EXCLUDED.sqft_summary,
  timeline = EXCLUDED.timeline,
  status = EXCLUDED.status,
  scope_of_work = EXCLUDED.scope_of_work,
  description = EXCLUDED.description,
  quote = EXCLUDED.quote,
  stamp_tagline = EXCLUDED.stamp_tagline,
  current_stage_note = EXCLUDED.current_stage_note,
  design_concept = EXCLUDED.design_concept,
  floor_plans = EXCLUDED.floor_plans,
  material_palette = EXCLUDED.material_palette,
  updated_at = now();

-- Clear & re-seed project-wise photos for casa-verde
DELETE FROM public.project_photos WHERE project_id = 'casa-verde';
INSERT INTO public.project_photos (
  project_id, image_url, storage_path, title, category, sort_order, is_cover, file_size_kb, width, height, mime_type
) VALUES
  ('casa-verde', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-verde/01-daylight-front-corner-hero-elevation-cascading-terraces.jpg', 'casa-verde/01-daylight-front-corner-hero-elevation-cascading-terraces.jpg', 'Daylight Front-Corner Hero Elevation & Cascading Terraces', 'Exterior', 0, true, 234, 1408, 768, 'image/jpeg'),
  ('casa-verde', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-verde/02-golden-hour-perspective-double-height-glazing-stone-wall.jpg', 'casa-verde/02-golden-hour-perspective-double-height-glazing-stone-wall.jpg', 'Golden Hour Perspective — Double-Height Glazing & Natural Stone Wall', 'Twilight & Night', 1, false, 236, 1368, 768, 'image/jpeg'),
  ('casa-verde', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-verde/03-daylight-side-elevation-stepped-green-terraces-stone-piers.jpg', 'casa-verde/03-daylight-side-elevation-stepped-green-terraces-stone-piers.jpg', 'Daylight Side Elevation — Stepped Green Terraces & Stone Piers', 'Exterior', 2, false, 244, 1408, 768, 'image/jpeg'),
  ('casa-verde', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-verde/04-casa-verde-annotated-architectural-concept-sketch.jpg', 'casa-verde/04-casa-verde-annotated-architectural-concept-sketch.jpg', 'Casa Verde — Annotated Architectural Concept & Facade Callouts Sketch', 'Architectural Sketch', 3, false, 5818, 1600, 1131, 'image/jpeg'),
  ('casa-verde', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-verde/05-site-construction-plinth-slab-rebar-hillside-context.jpg', 'casa-verde/05-site-construction-plinth-slab-rebar-hillside-context.jpg', 'Site Construction — RCC Plinth Slab & Western Ghats Hillside Context', 'Site Construction', 4, false, 494, 1080, 706, 'image/jpeg'),
  ('casa-verde', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-verde/06-site-construction-monsoon-plinth-foundation-work.jpg', 'casa-verde/06-site-construction-monsoon-plinth-foundation-work.jpg', 'Site Construction — Monsoon Plinth & Foundation Execution', 'Site Construction', 5, false, 831, 1179, 822, 'image/jpeg'),
  ('casa-verde', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-verde/07-site-construction-rcc-plinth-beams-basalt-infill.jpg', 'casa-verde/07-site-construction-rcc-plinth-beams-basalt-infill.jpg', 'Site Construction — RCC Plinth Beams, Shuttering & Basalt Rubble Infill', 'Site Construction', 6, false, 1049, 828, 1472, 'image/jpeg'),
  ('casa-verde', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/casa-verde/08-site-construction-elevated-plinth-monsoon-progress.jpg', 'casa-verde/08-site-construction-elevated-plinth-monsoon-progress.jpg', 'Site Construction — Elevated Plinth & Column Reinforcement Progress', 'Site Construction', 7, false, 153, 414, 552, 'image/jpeg');

-- ============================================================================
-- PROJECT 03: INDUS VILLA 8 & 9 (Lonavala, Maharashtra)
-- ============================================================================
INSERT INTO public.projects (
  id, title, category, location, page_number, catalog_index,
  highlight, cover_image_url, has_dossier, status_tag, project_type,
  configuration, plot_area, built_up_area, unit_area, carpet_area,
  sqft_summary, timeline, status, scope_of_work, description,
  quote, stamp_tagline, current_stage_note, design_concept,
  floor_plans, material_palette
) VALUES (
  'indus-villa',
  'INDUS VILLA 8 & 9',
  'residential',
  'Lonavala, Maharashtra',
  '03',
  3,
  'Tri-Level Luxury Weekend Estate with Regulation Pickleball Court, Pool Gazebo & Sky Bar Terrace',
  'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/indus-villa/01-twilight-front-elevation-pickleball-court-hero.jpg',
  true,
  'COMPLETED — PRIVATE ESTATE',
  'Private Luxury Villa',
  '4 Bedroom Tri-Level Estate + AV Room & Sky Bar',
  '505 SQM',
  '436 SQM (4,690 Sq. Ft.)',
  NULL,
  NULL,
  '4,690 Sq. Ft. (436 SQM)',
  '2025 - 2026',
  'Completed & Handed Over',
  '["Architectural Design","Facade & Massing Concept","Landscape & Pickleball Court","Turnkey Interiors"]'::jsonb,
  'INDUS VILLA 8 & 9 is a tri-level luxury weekend retreat in Lonavala conceived through a 6-stage architectural massing evolution: starting from a clean Basic Volume, stratified into Horizontal Layers, carved with Void & Openings, articulated by Vertical Elements, enriched with Material Zoning, and crowned by a cantilevered Roof Element. The ground floor pairs a regulation Pickleball Court, Swimming Pool, and Gazebo with an open Living & Dining Pavilion, while the upper levels house private bedroom suites with a swing alcove and a second-floor AV Room, Bar Area, and panoramic Terrace 2 connected by a feature spiral staircase.',
  'Where contemporary tectonic layering meets the calm of Lonavala’s hillside.',
  'BUILT FOR TODAY, DESIGNED FOR TOMORROW.',
  'Completed across architectural structure, facade cladding, pickleball court, and turnkey interiors.',
  '{"title":"6-Stage Facade Concept & Tectonic Evolution","points":[{"title":"1. Basic Volume & 2. Horizontal Layers","desc":"Clean tri-level structural massing stratified by crisp horizontal floor-slab bands across Ground, First, and Second floors."},{"title":"3. Void & Openings","desc":"Deep recessed double-height glazing bays and corner cutouts carve natural daylight and cross-ventilation into the core."},{"title":"4. Vertical Elements & 5. Material Zoning","desc":"Sculptural vertical piers and louvers contrast warm terracotta/corten accents, textured stone cladding, and crisp white frames."},{"title":"6. Cantilevered Roof Element","desc":"A dramatic overhanging flat roof canopy with warm timber soffits crowns the second-floor sky bar and open terrace."}]}'::jsonb,
  '[{"id":"ground","label":"Ground Floor","sublabel":"Pickleball Court, Swimming Pool, Gazebo & Social Living Pavilion","imageUrl":"https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/indus-villa/06-ground-floor-plan-pickleball-pool-living.jpg","spaces":["Regulation Pickleball Court & Landscaped Entry Court","Swimming Pool with Sun Loungers & Poolside Gazebo","Main Living Area & Central Lounge Pavilion","Dining Area & Modular Kitchen","Bedroom 1 (Ground Suite) with En-Suite WC 1 & Shower Area","Lift Area, Main Staircase Core (Steps 1–21) & Powder Room"],"dimensionsSummary":"185 SQM Ground Plate + Court & Pool Deck","keyFeatures":["Private regulation Pickleball Court at entry","Direct walkout from Living & Dining to Pool & Gazebo","Internal passenger lift + 21-step staircase core"]},{"id":"first","label":"First Floor","sublabel":"Three En-Suite Bedrooms, Walk-In Wardrobe, Swing Alcove & Terrace 1","imageUrl":"https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/indus-villa/07-first-floor-plan-bedroom-suites-terrace.jpg","spaces":["Bedroom 2 with En-Suite WC 2, Shower Area & Terrace 1 Access","Bedroom 3 (Master Suite) with Dressing/Study Table, Walk-In Wardrobe, Swing Alcove & En-Suite WC 3","Bedroom 4 with Private Balcony 2, En-Suite WC 4 & Shower Area","Common Area Family Lounge with Sofa Seating & Lift Lobby","Terrace 1 — Expansive Landscaped Front Sit-Out Deck"],"dimensionsSummary":"145 SQM First Floor Plate","keyFeatures":["Master Suite with dedicated Walk-In Wardrobe & Swing Alcove","Expansive front landscaped Terrace 1 overlooking Pickleball Court","Private Balcony 2 for rear suite"]},{"id":"second","label":"Second Floor","sublabel":"AV Room, Sky Bar Counter, Spiral Staircase & Panoramic Terrace 2","imageUrl":"https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/indus-villa/08-second-floor-plan-av-room-bar-sky-terrace.jpg","spaces":["AV Room (Dedicated Home Theatre & Lounge) with Balcony 2, WC 5 & Shower Area","Bar Area with High-Stool Counter Opening to Sky Deck","Common Area Lobby, Lift Area & Main Staircase Core","Guest WC 6 & Shower Area","Terrace 2 — Panoramic Open-to-Sky Entertainment Deck with Feature Spiral Staircase"],"dimensionsSummary":"106 SQM Second Floor Plate","keyFeatures":["Dedicated acoustic AV Room & Lounge with private Balcony 2","Indoor-outdoor Bar Area serving panoramic Terrace 2","Sculptural spiral staircase linking Terrace 1 and Terrace 2"]}]'::jsonb,
  '[{"name":"Terracotta & Corten Feature Frames","category":"Material Zoning","description":"Warm rust-toned architectural framing highlighting cantilevered upper volumes.","color":"#9E4B33"},{"name":"Natural Ashlar Stone Cladding","category":"Facade Piers","description":"Textured multi-tonal stone courses grounding the vertical piers and entry walls.","color":"#8C8275"},{"name":"Warm Timber Ceiling Soffits","category":"Roof Element","description":"Recessed wood-slat soffits with warm cove illumination across overhangs and verandas.","color":"#8A562E"}]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  location = EXCLUDED.location,
  page_number = EXCLUDED.page_number,
  catalog_index = EXCLUDED.catalog_index,
  highlight = EXCLUDED.highlight,
  cover_image_url = EXCLUDED.cover_image_url,
  has_dossier = EXCLUDED.has_dossier,
  status_tag = EXCLUDED.status_tag,
  project_type = EXCLUDED.project_type,
  configuration = EXCLUDED.configuration,
  plot_area = EXCLUDED.plot_area,
  built_up_area = EXCLUDED.built_up_area,
  unit_area = EXCLUDED.unit_area,
  carpet_area = EXCLUDED.carpet_area,
  sqft_summary = EXCLUDED.sqft_summary,
  timeline = EXCLUDED.timeline,
  status = EXCLUDED.status,
  scope_of_work = EXCLUDED.scope_of_work,
  description = EXCLUDED.description,
  quote = EXCLUDED.quote,
  stamp_tagline = EXCLUDED.stamp_tagline,
  current_stage_note = EXCLUDED.current_stage_note,
  design_concept = EXCLUDED.design_concept,
  floor_plans = EXCLUDED.floor_plans,
  material_palette = EXCLUDED.material_palette,
  updated_at = now();

-- Clear & re-seed project-wise photos for indus-villa
DELETE FROM public.project_photos WHERE project_id = 'indus-villa';
INSERT INTO public.project_photos (
  project_id, image_url, storage_path, title, category, sort_order, is_cover, file_size_kb, width, height, mime_type
) VALUES
  ('indus-villa', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/indus-villa/01-twilight-front-elevation-pickleball-court-hero.jpg', 'indus-villa/01-twilight-front-elevation-pickleball-court-hero.jpg', 'Twilight Front Elevation, Pickleball Court & Illuminated Facade — Hero View', 'Exterior', 0, true, 4098, 1600, 1131, 'image/jpeg'),
  ('indus-villa', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/indus-villa/02-indus-villa-hand-rendered-elevation-sketch.jpg', 'indus-villa/02-indus-villa-hand-rendered-elevation-sketch.jpg', 'Indus Villa — Hand-Rendered Architectural Elevation Sketch', 'Architectural Sketch', 1, false, 4846, 1600, 1131, 'image/jpeg'),
  ('indus-villa', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/indus-villa/03-facade-concept-6-stage-massing-evolution.jpg', 'indus-villa/03-facade-concept-6-stage-massing-evolution.jpg', 'Facade Concept — 6-Stage Massing & Tectonic Evolution Diagram', 'Facade Concept', 2, false, 1171, 800, 1280, 'image/jpeg'),
  ('indus-villa', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/indus-villa/04-complete-architectural-sheet-massing-and-floor-plans.jpg', 'indus-villa/04-complete-architectural-sheet-massing-and-floor-plans.jpg', 'Complete Architectural Presentation Sheet — Massing Evolution & Master Plans', 'Concept & Material Sheet', 3, false, 3719, 1600, 1131, 'image/jpeg'),
  ('indus-villa', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/indus-villa/05-site-construction-monsoon-structure-scaffolding.jpg', 'indus-villa/05-site-construction-monsoon-structure-scaffolding.jpg', 'Site Construction — Monsoon Structural Frame & Facade Plastering Progress', 'Site Construction', 4, false, 1393, 1200, 1600, 'image/jpeg'),
  ('indus-villa', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/indus-villa/06-ground-floor-plan-pickleball-pool-living.jpg', 'indus-villa/06-ground-floor-plan-pickleball-pool-living.jpg', 'Ground Floor Plan — Pickleball Court, Swimming Pool, Gazebo & Living Pavilion', 'Floor Plans', 5, false, 1190, 1131, 1600, 'image/jpeg'),
  ('indus-villa', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/indus-villa/07-first-floor-plan-bedroom-suites-terrace.jpg', 'indus-villa/07-first-floor-plan-bedroom-suites-terrace.jpg', 'First Floor Plan — Bedrooms 2, 3 & 4, Walk-In Wardrobe, Swing Alcove & Terrace 1', 'Floor Plans', 6, false, 420, 896, 1280, 'image/jpeg'),
  ('indus-villa', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/indus-villa/08-second-floor-plan-av-room-bar-sky-terrace.jpg', 'indus-villa/08-second-floor-plan-av-room-bar-sky-terrace.jpg', 'Second Floor Plan — AV Room, Sky Bar Area, Spiral Staircase & Panoramic Terrace 2', 'Floor Plans', 7, false, 456, 1004, 1280, 'image/jpeg');

-- ============================================================================
-- PROJECT 04: AIRANI MANE (Dharwad, Karnataka)
-- ============================================================================
INSERT INTO public.projects (
  id, title, category, location, page_number, catalog_index,
  highlight, cover_image_url, has_dossier, status_tag, project_type,
  configuration, plot_area, built_up_area, unit_area, carpet_area,
  sqft_summary, timeline, status, scope_of_work, description,
  quote, stamp_tagline, current_stage_note, design_concept,
  floor_plans, material_palette
) VALUES (
  'airani-mane',
  'AIRANI MANE',
  'residential',
  'Dharwad, Karnataka',
  '04',
  4,
  '4BHK Exposed Brick, Fair-Faced Concrete & Wooden Louver Courtyard Residence',
  'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/airani-mane/01-daylight-front-elevation-street-context.jpg',
  true,
  'COMPLETED — PRIVATE RESIDENCE',
  'Private Courtyard Home',
  '4 Bedroom Family Residence',
  '300 SQM',
  '390 SQM (4,200 Sq. Ft.)',
  NULL,
  NULL,
  '4,200 Sq. Ft. (390 SQM)',
  'Completed 2025 - 2026',
  'Handed Over & Lived In',
  '["Architectural Design","Facade & Spatial Concept","Interior Architecture","Turnkey Execution"]'::jsonb,
  'Nestled in Dharwad, AIRANI MANE is a 4-bedroom courtyard residence conceived through four deliberate architectural moves: breaking and shifting basic volumes to create private zones, introducing a central landscaped courtyard as the heart for light and ventilation, carving strategic openings for daylight and framed views, and achieving street privacy through layered exposed brick, textured concrete, and vertical wooden louvres.',
  'Courtyard as heart — privacy through layering, light, and honest materials.',
  'CRAFTED WITH HONEST MATERIALS.',
  'Fully completed, landscaped, and occupied.',
  '{"title":"Facade & Layout Concept: Courtyard as Heart","points":[{"title":"1. Basic Volumes & Zoning","desc":"Clear separation of public living, central courtyard core, and private family quarters across two levels."},{"title":"2. Break + Shift for Private Zones","desc":"Stepping and shifting the primary massing blocks to articulate private bedroom suites and shaded recesses."},{"title":"3. Courtyard as Heart for Light + Ventilation","desc":"A double-height central planted courtyard acts as the thermal and visual heart, drawing daylight and breezes inward."},{"title":"4. Privacy Through Material Layering","desc":"Adding depth, character, and street privacy using exposed brick walls, cantilevered concrete bays, metal accents, and wooden louvres."}]}'::jsonb,
  '[{"id":"ground","label":"Ground Floor Plan","sublabel":"Courtyard Core, Living Pavilion & Bedroom 1","spaces":["Covered Car Park & Timber Louver Gate","Front Tropical Landscape Planter","Living Room Opening to Central Courtyard","Central Landscaped Courtyard (Heart of Home)","Formal Dining Overlooking Courtyard","Kitchen & Adjoining Utility Yard","Bedroom 1 with Walk-in Closet & Attached WC/Bath","Staircase Core & Guest Powder Room"],"dimensionsSummary":"195 SQM Ground Floor Plate","keyFeatures":["Central open-to-sky planted courtyard","Direct visual axis from living & dining to greenery","Private ground floor suite with walk-in closet"]},{"id":"upper","label":"First Floor Plan","sublabel":"Three En-Suite Family Bedrooms & Courtyard Cutout","spaces":["Bedroom 2 with Lounge Seating, Walk-in Closet & WC/Bath","Bedroom 3 with Walk-in Closet & Study Lounge","Bedroom 4 with Private Sit-Out Balcony & Attached WC/Bath","Double-Height Void Overlooking Courtyard Below","Upper Level Powder Room & Circulation Gallery"],"dimensionsSummary":"195 SQM First Floor Plate","keyFeatures":["Double-height cutout overlooking ground courtyard","Private street-facing balcony with planter buffer","Dedicated walk-in closets in master suites"]}]'::jsonb,
  '[{"name":"Exposed Brick","category":"Primary Massing & Walls","description":"Warm wire-cut clay brickwork laid with recessed joints for timeless texture and thermal mass.","color":"#A85A42"},{"name":"Textured Concrete / Stone","category":"Cantilevered Bays & Plinth","description":"Fair-faced architectural concrete volumes paired with dark basalt stone landscape planters.","color":"#8A8680"},{"name":"Metal Accents","category":"Frames & Canopies","description":"Crisp matte charcoal metal profiles framing recessed windows and horizontal fascia overhangs.","color":"#2B2B2B"},{"name":"Wooden Louvres / Slats","category":"Screens & Entrance Gate","description":"Vertical natural timber slats providing breathable privacy screening, shade, and warm tactility.","color":"#8D5B34"}]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  location = EXCLUDED.location,
  page_number = EXCLUDED.page_number,
  catalog_index = EXCLUDED.catalog_index,
  highlight = EXCLUDED.highlight,
  cover_image_url = EXCLUDED.cover_image_url,
  has_dossier = EXCLUDED.has_dossier,
  status_tag = EXCLUDED.status_tag,
  project_type = EXCLUDED.project_type,
  configuration = EXCLUDED.configuration,
  plot_area = EXCLUDED.plot_area,
  built_up_area = EXCLUDED.built_up_area,
  unit_area = EXCLUDED.unit_area,
  carpet_area = EXCLUDED.carpet_area,
  sqft_summary = EXCLUDED.sqft_summary,
  timeline = EXCLUDED.timeline,
  status = EXCLUDED.status,
  scope_of_work = EXCLUDED.scope_of_work,
  description = EXCLUDED.description,
  quote = EXCLUDED.quote,
  stamp_tagline = EXCLUDED.stamp_tagline,
  current_stage_note = EXCLUDED.current_stage_note,
  design_concept = EXCLUDED.design_concept,
  floor_plans = EXCLUDED.floor_plans,
  material_palette = EXCLUDED.material_palette,
  updated_at = now();

-- Clear & re-seed project-wise photos for airani-mane
DELETE FROM public.project_photos WHERE project_id = 'airani-mane';
INSERT INTO public.project_photos (
  project_id, image_url, storage_path, title, category, sort_order, is_cover, file_size_kb, width, height, mime_type
) VALUES
  ('airani-mane', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/airani-mane/01-daylight-front-elevation-street-context.jpg', 'airani-mane/01-daylight-front-elevation-street-context.jpg', 'Daylight Front Elevation & Street Context', 'Exterior', 0, true, 184, 1280, 853, 'image/jpeg'),
  ('airani-mane', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/airani-mane/02-twilight-front-elevation-warm-illumination.jpg', 'airani-mane/02-twilight-front-elevation-warm-illumination.jpg', 'Twilight Front Elevation & Warm Illumination', 'Twilight & Night', 1, false, 192, 1280, 700, 'image/jpeg'),
  ('airani-mane', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/airani-mane/03-exposed-wire-cut-brick-massing-concrete-bay.jpg', 'airani-mane/03-exposed-wire-cut-brick-massing-concrete-bay.jpg', 'Exposed Wire-Cut Brick Massing & Concrete Bay', 'Exterior', 2, false, 176, 1280, 1024, 'image/jpeg'),
  ('airani-mane', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/airani-mane/04-southwest-corner-perspective-brick-envelope.jpg', 'airani-mane/04-southwest-corner-perspective-brick-envelope.jpg', 'Southwest Corner Perspective & Brick Envelope', 'Exterior', 3, false, 179, 1280, 920, 'image/jpeg'),
  ('airani-mane', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/airani-mane/05-southeast-street-perspective-entry-portal.jpg', 'airani-mane/05-southeast-street-perspective-entry-portal.jpg', 'Southeast Street Perspective & Entry Portal', 'Exterior', 4, false, 181, 1280, 615, 'image/jpeg'),
  ('airani-mane', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/airani-mane/06-entrance-planter-basalt-plinth-timber-louvers-detail.jpg', 'airani-mane/06-entrance-planter-basalt-plinth-timber-louvers-detail.jpg', 'Entrance Planter, Basalt Plinth & Timber Louvers Detail', 'Architectural Details', 5, false, 172, 1200, 1280, 'image/jpeg'),
  ('airani-mane', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/airani-mane/07-airani-mane-hand-rendered-architectural-sketch.jpg', 'airani-mane/07-airani-mane-hand-rendered-architectural-sketch.jpg', 'Airani Mane — Hand-Rendered Architectural Sketch', 'Architectural Sketch', 6, false, 188, 1280, 820, 'image/jpeg'),
  ('airani-mane', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/airani-mane/08-complete-architectural-sheet-concepts-plans-material-palette.jpg', 'airani-mane/08-complete-architectural-sheet-concepts-plans-material-palette.jpg', 'Complete Architectural Sheet — Concepts, Plans & Material Palette', 'Concept & Material Sheet', 7, false, 194, 1200, 1280, 'image/jpeg'),
  ('airani-mane', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/airani-mane/09-floor-plans-ground-floor-first-floor.jpg', 'airani-mane/09-floor-plans-ground-floor-first-floor.jpg', 'Floor Plans — Ground Floor & First Floor', 'Floor Plans', 8, false, 164, 800, 1280, 'image/jpeg'),
  ('airani-mane', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/airani-mane/10-detailed-ground-first-floor-furniture-layout-plans.jpg', 'airani-mane/10-detailed-ground-first-floor-furniture-layout-plans.jpg', 'Detailed Ground & First Floor Furniture Layout Plans', 'Floor Plans', 9, false, 162, 800, 1280, 'image/jpeg'),
  ('airani-mane', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/airani-mane/11-facade-concept-4-stage-massing-courtyard-evolution.jpg', 'airani-mane/11-facade-concept-4-stage-massing-courtyard-evolution.jpg', 'Facade Concept — 4-Stage Massing & Courtyard Evolution', 'Facade Concept', 10, false, 148, 600, 1280, 'image/jpeg'),
  ('airani-mane', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/airani-mane/12-layout-concept-zoning-courtyard-as-heart-privacy-layering.jpg', 'airani-mane/12-layout-concept-zoning-courtyard-as-heart-privacy-layering.jpg', 'Layout Concept — Zoning, Courtyard as Heart & Privacy Layering', 'Layout Concept', 11, false, 145, 560, 1280, 'image/jpeg'),
  ('airani-mane', 'https://vnesshqdktkncysdwtfa.supabase.co/storage/v1/object/public/project-photos/airani-mane/13-spatial-diagrams-courtyard-light-ventilation-flow.jpg', 'airani-mane/13-spatial-diagrams-courtyard-light-ventilation-flow.jpg', 'Spatial Diagrams — Courtyard Light & Ventilation Flow', 'Layout Concept', 12, false, 142, 540, 1280, 'image/jpeg');

-- ============================================================================
-- PROJECT 05: MICHAEL’S VILLA (Mapusa, Goa)
-- ============================================================================
INSERT INTO public.projects (
  id, title, category, location, page_number, catalog_index,
  highlight, cover_image_url, has_dossier, status_tag, project_type,
  configuration, plot_area, built_up_area, unit_area, carpet_area,
  sqft_summary, timeline, status, scope_of_work, description,
  quote, stamp_tagline, current_stage_note, design_concept,
  floor_plans, material_palette
) VALUES (
  'michaels-villa',
  'MICHAEL’S VILLA',
  'residential',
  'Mapusa, Goa',
  '05',
  5,
  'Contemporary Tropical Residence with Sculptural Floating Balconies',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85',
  true,
  'COMPLETED — PRIVATE RESIDENCE',
  'Private Tropical Residence',
  '3 Bedroom Villa',
  NULL,
  '240 SQM',
  NULL,
  NULL,
  '4,520 Sq. Ft. (420 SQM)',
  'Completed 2025',
  'Handed Over',
  '["Architecture","Interiors","Landscape"]'::jsonb,
  'A contemporary tropical residence in Goa featuring sculptural floating balconies, deep sun-shading pergolas, and floor-to-ceiling glass walls that frame the surrounding coconut groves.',
  'Modern tropical architecture at its most refined.',
  'DESIGNED FOR LIVING.',
  NULL,
  '{"title":"Floating Cantilevers & Tropical Light","points":[{"title":"Cantilevered Balcony Slabs","desc":"Shade ground floor verandas while providing private upper outdoor lounges."},{"title":"Glass Corner Glazing","desc":"Seamlessly opens interior corners to garden views."}]}'::jsonb,
  '[{"id":"layout","label":"Master Residence Plan","sublabel":"240 SQM Tropical Layout","spaces":["Entrance Veranda","Open Living Core","Family Dining & Kitchen","3 En-Suite Bedrooms","Shaded Garden Pool Deck"],"dimensionsSummary":"240 SQM Total Area","keyFeatures":["Double-height central living","Floor-to-ceiling garden sliding doors"]}]'::jsonb,
  '[{"name":"Off-White Lime Wash","category":"Walls","description":"Reflects tropical sun.","color":"#F0ECE1"},{"name":"Natural Goan Wood","category":"Joinery","description":"Warm regional hardwood.","color":"#885028"}]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  location = EXCLUDED.location,
  page_number = EXCLUDED.page_number,
  catalog_index = EXCLUDED.catalog_index,
  highlight = EXCLUDED.highlight,
  cover_image_url = EXCLUDED.cover_image_url,
  has_dossier = EXCLUDED.has_dossier,
  status_tag = EXCLUDED.status_tag,
  project_type = EXCLUDED.project_type,
  configuration = EXCLUDED.configuration,
  plot_area = EXCLUDED.plot_area,
  built_up_area = EXCLUDED.built_up_area,
  unit_area = EXCLUDED.unit_area,
  carpet_area = EXCLUDED.carpet_area,
  sqft_summary = EXCLUDED.sqft_summary,
  timeline = EXCLUDED.timeline,
  status = EXCLUDED.status,
  scope_of_work = EXCLUDED.scope_of_work,
  description = EXCLUDED.description,
  quote = EXCLUDED.quote,
  stamp_tagline = EXCLUDED.stamp_tagline,
  current_stage_note = EXCLUDED.current_stage_note,
  design_concept = EXCLUDED.design_concept,
  floor_plans = EXCLUDED.floor_plans,
  material_palette = EXCLUDED.material_palette,
  updated_at = now();

-- Clear & re-seed project-wise photos for michaels-villa
DELETE FROM public.project_photos WHERE project_id = 'michaels-villa';
INSERT INTO public.project_photos (
  project_id, image_url, storage_path, title, category, sort_order, is_cover, file_size_kb, width, height, mime_type
) VALUES
  ('michaels-villa', 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85', 'michaels-villa/01-sculptural-floating-balconies.webp', 'Sculptural Floating Balconies', 'Exterior', 0, true, 175, 1920, 1280, 'image/webp'),
  ('michaels-villa', 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85', 'michaels-villa/02-double-height-living-core.webp', 'Double-Height Living Core', 'Living Room', 1, false, 175, 1920, 1280, 'image/webp'),
  ('michaels-villa', 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85', 'michaels-villa/03-pool-veranda-in-palm-grove.webp', 'Pool Veranda in Palm Grove', 'Outdoor & Pool', 2, false, 175, 1920, 1280, 'image/webp'),
  ('michaels-villa', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85', 'michaels-villa/04-upper-floor-bedroom-suite.webp', 'Upper Floor Bedroom Suite', 'Bedroom Suite', 3, false, 175, 1920, 1280, 'image/webp');

-- ============================================================================
-- PROJECT 06: MANNAT BUNGALOW (Fatorda, Goa)
-- ============================================================================
INSERT INTO public.projects (
  id, title, category, location, page_number, catalog_index,
  highlight, cover_image_url, has_dossier, status_tag, project_type,
  configuration, plot_area, built_up_area, unit_area, carpet_area,
  sqft_summary, timeline, status, scope_of_work, description,
  quote, stamp_tagline, current_stage_note, design_concept,
  floor_plans, material_palette
) VALUES (
  'mannat-bungalow',
  'MANNAT BUNGALOW',
  'residential',
  'Fatorda, Goa',
  '06',
  6,
  'Tri-level Luxury Residence with Tropical Balconies & Garden Plinths',
  'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=85',
  true,
  'COMPLETED — PRIVATE BUNGALOW',
  'Private Luxury Bungalow',
  '4 Bedroom Multi-Tiered Home',
  NULL,
  '310 SQM',
  NULL,
  NULL,
  '6,027 Sq. Ft. (560 SQM)',
  'Completed 2025',
  'Handed Over',
  '["Architecture & Turnkey Interiors"]'::jsonb,
  'A tri-level contemporary bungalow designed with expansive verandas, tropical perimeter planter boxes, and warm timber ceilings that welcome natural light into every room.',
  'Crafted for three generations of family comfort.',
  'BUILT WITH PRIDE.',
  NULL,
  '{"title":"Multi-Tiered Family Living","points":[{"title":"Cascading Planters","desc":"Native green plants integrated directly into structural balcony slabs."},{"title":"Double-Height Dining Hall","desc":"Connects all three levels visually and promotes cross-ventilation."}]}'::jsonb,
  '[{"id":"plan","label":"Bungalow Layout","sublabel":"310 SQM Tri-Level Residence","spaces":["Foyer & Living Room","Dining Room with Double Height Void","Show Kitchen & Wet Kitchen","4 Bedrooms with Balconies","Rooftop Terrace Garden"],"dimensionsSummary":"310 SQM Usable Space","keyFeatures":["Wrap-around viewing balconies","Private family sky garden"]}]'::jsonb,
  '[{"name":"White Sandstone & Teak","category":"Finishes","description":"Warm, timeless combination.","color":"#D8C7B0"}]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  location = EXCLUDED.location,
  page_number = EXCLUDED.page_number,
  catalog_index = EXCLUDED.catalog_index,
  highlight = EXCLUDED.highlight,
  cover_image_url = EXCLUDED.cover_image_url,
  has_dossier = EXCLUDED.has_dossier,
  status_tag = EXCLUDED.status_tag,
  project_type = EXCLUDED.project_type,
  configuration = EXCLUDED.configuration,
  plot_area = EXCLUDED.plot_area,
  built_up_area = EXCLUDED.built_up_area,
  unit_area = EXCLUDED.unit_area,
  carpet_area = EXCLUDED.carpet_area,
  sqft_summary = EXCLUDED.sqft_summary,
  timeline = EXCLUDED.timeline,
  status = EXCLUDED.status,
  scope_of_work = EXCLUDED.scope_of_work,
  description = EXCLUDED.description,
  quote = EXCLUDED.quote,
  stamp_tagline = EXCLUDED.stamp_tagline,
  current_stage_note = EXCLUDED.current_stage_note,
  design_concept = EXCLUDED.design_concept,
  floor_plans = EXCLUDED.floor_plans,
  material_palette = EXCLUDED.material_palette,
  updated_at = now();

-- Clear & re-seed project-wise photos for mannat-bungalow
DELETE FROM public.project_photos WHERE project_id = 'mannat-bungalow';
INSERT INTO public.project_photos (
  project_id, image_url, storage_path, title, category, sort_order, is_cover, file_size_kb, width, height, mime_type
) VALUES
  ('mannat-bungalow', 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=85', 'mannat-bungalow/01-tri-level-residence-facade.webp', 'Tri-Level Residence Facade', 'Exterior', 0, true, 175, 1920, 1280, 'image/webp'),
  ('mannat-bungalow', 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=85', 'mannat-bungalow/02-double-height-dining-void.webp', 'Double-Height Dining Void', 'Dining & Lounge', 1, false, 175, 1920, 1280, 'image/webp'),
  ('mannat-bungalow', 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=85', 'mannat-bungalow/03-balcony-planters-terraces.webp', 'Balcony Planters & Terraces', 'Outdoor & Pool', 2, false, 175, 1920, 1280, 'image/webp');

-- ============================================================================
-- PROJECT 07: THE CREST RESTO-BAR (Chalisgaon, Maharashtra)
-- ============================================================================
INSERT INTO public.projects (
  id, title, category, location, page_number, catalog_index,
  highlight, cover_image_url, has_dossier, status_tag, project_type,
  configuration, plot_area, built_up_area, unit_area, carpet_area,
  sqft_summary, timeline, status, scope_of_work, description,
  quote, stamp_tagline, current_stage_note, design_concept,
  floor_plans, material_palette
) VALUES (
  'the-crest-restobar',
  'THE CREST RESTO-BAR',
  'restaurant',
  'Chalisgaon, Maharashtra',
  '07',
  7,
  'Contemporary Resto-Bar with Ambient Mood Lighting & Tropical Alfresco Verandas',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=85',
  true,
  'COMPLETED — RESTAURANT & BAR',
  'Boutique Resto-Bar & Lounge',
  'Main Dining Hall + Cocktail Bar + Terrace Veranda',
  NULL,
  '4,500 SQFT (418 SQM)',
  NULL,
  NULL,
  '4,500 Sq. Ft. (418 SQM)',
  'Completed 2025',
  'Open & Operational',
  '["Architectural Layout","Interior Architecture","Custom Lighting & Bar Design"]'::jsonb,
  'THE CREST RESTO-BAR is designed as a destination hospitality space pairing warm fluted timber, dark terracotta masonry, and soft recessed amber lighting. Featuring an open-air landscaped terrace veranda and an intimate indoor dining lounge, the design celebrates communal dining with timeless architectural finesse.',
  'Spaces that transform dining into a memorable atmospheric ritual.',
  'CRAFTED FOR HOSPITALITY & CONVERSATION.',
  NULL,
  '{"title":"Warm Mood Illumination & Material Warmth","points":[{"title":"Fluted Timber Bar Plinth","desc":"Custom curved teak joinery and fluted paneling creating an inviting centerpiece."},{"title":"Terrace Dining Veranda","desc":"Overhead pergolas and lush green planters framing natural evening breezes."},{"title":"Acoustic Sound Comfort","desc":"Concealed acoustic wall panels ensuring lively yet comfortable dining volume."}]}'::jsonb,
  '[{"id":"restaurant-plan","label":"Dining & Lounge Layout","sublabel":"4,500 SQFT Multi-Zone Hospitality Layout","spaces":["Cocktail Bar & Lounge","Main Dining Hall (80 Covers)","Private Dining Room","Alfresco Garden Veranda","Full Commercial Kitchen"],"dimensionsSummary":"4,500 SQFT Usable Area","keyFeatures":["Curved cocktail island bar","Seamless indoor-outdoor garden transition"]}]'::jsonb,
  '[{"name":"Warm Fluted Teak","category":"Bar & Feature Walls","description":"Custom architectural millwork with matte finish.","color":"#7E4D2B"},{"name":"Terracotta Acoustic Tile","category":"Acoustics & Texture","description":"Handmade clay tiles providing acoustic warmth.","color":"#A0523C"},{"name":"Honed Charcoal Basalt","category":"Bar Countertops","description":"Deep resilient natural stone counter surfaces.","color":"#2C2B2A"}]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  location = EXCLUDED.location,
  page_number = EXCLUDED.page_number,
  catalog_index = EXCLUDED.catalog_index,
  highlight = EXCLUDED.highlight,
  cover_image_url = EXCLUDED.cover_image_url,
  has_dossier = EXCLUDED.has_dossier,
  status_tag = EXCLUDED.status_tag,
  project_type = EXCLUDED.project_type,
  configuration = EXCLUDED.configuration,
  plot_area = EXCLUDED.plot_area,
  built_up_area = EXCLUDED.built_up_area,
  unit_area = EXCLUDED.unit_area,
  carpet_area = EXCLUDED.carpet_area,
  sqft_summary = EXCLUDED.sqft_summary,
  timeline = EXCLUDED.timeline,
  status = EXCLUDED.status,
  scope_of_work = EXCLUDED.scope_of_work,
  description = EXCLUDED.description,
  quote = EXCLUDED.quote,
  stamp_tagline = EXCLUDED.stamp_tagline,
  current_stage_note = EXCLUDED.current_stage_note,
  design_concept = EXCLUDED.design_concept,
  floor_plans = EXCLUDED.floor_plans,
  material_palette = EXCLUDED.material_palette,
  updated_at = now();

-- Clear & re-seed project-wise photos for the-crest-restobar
DELETE FROM public.project_photos WHERE project_id = 'the-crest-restobar';
INSERT INTO public.project_photos (
  project_id, image_url, storage_path, title, category, sort_order, is_cover, file_size_kb, width, height, mime_type
) VALUES
  ('the-crest-restobar', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=85', 'the-crest-restobar/01-main-dining-hall-ambient-bar.webp', 'Main Dining Hall & Ambient Bar', 'Dining & Lounge', 0, true, 175, 1920, 1280, 'image/webp'),
  ('the-crest-restobar', 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1600&q=85', 'the-crest-restobar/02-terrace-garden-alfresco-seating.webp', 'Terrace Garden Alfresco Seating', 'Outdoor & Pool', 1, false, 175, 1920, 1280, 'image/webp'),
  ('the-crest-restobar', 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=1600&q=85', 'the-crest-restobar/03-fluted-wood-cocktail-bar-counter.webp', 'Fluted Wood Cocktail Bar Counter', 'Dining & Lounge', 2, false, 175, 1920, 1280, 'image/webp'),
  ('the-crest-restobar', 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1600&q=85', 'the-crest-restobar/04-private-dining-booth-lighting.webp', 'Private Dining Booth & Lighting', 'Dining & Lounge', 3, false, 175, 1920, 1280, 'image/webp');

-- ============================================================================
-- PROJECT 08: SOL COASTAL KITCHEN & BAR (Siolim, North Goa)
-- ============================================================================
INSERT INTO public.projects (
  id, title, category, location, page_number, catalog_index,
  highlight, cover_image_url, has_dossier, status_tag, project_type,
  configuration, plot_area, built_up_area, unit_area, carpet_area,
  sqft_summary, timeline, status, scope_of_work, description,
  quote, stamp_tagline, current_stage_note, design_concept,
  floor_plans, material_palette
) VALUES (
  'sol-coastal-dining',
  'SOL COASTAL KITCHEN & BAR',
  'restaurant',
  'Siolim, North Goa',
  '08',
  8,
  'Coastal Fine-Dining Pavilion with Handcrafted Cane Canopies & Water Terrace',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=85',
  true,
  'COMPLETED — COASTAL HOSPITALITY',
  'Open-Air Coastal Restaurant & Bar',
  'Covered Pavilion + Water Deck + Private Tasting Lounge',
  NULL,
  '5,200 SQFT (483 SQM)',
  NULL,
  NULL,
  '5,200 Sq. Ft. (483 SQM)',
  'Completed 2025',
  'Handed Over & Serving',
  '["Concept Architecture","Landscape Integration","Turnkey Interiors"]'::jsonb,
  'SOL is a coastal dining pavilion set against Goan coconut palms and shallow reflection pools. Built with exposed local laterite, soaring bamboo and cane light domes, and porous lime-washed arches, the restaurant creates a breezy, sunlit daytime ambience and a magical candlelit evening retreat.',
  'Architecture that breathes with coastal breezes and celebrates Goan ingredients.',
  'DESIGNED FOR SLOW LIVING & FINE FOOD.',
  NULL,
  '{"title":"Coastal Biophilic Dining & Tropical Shading","points":[{"title":"Handcrafted Cane Light Canopies","desc":"Monumental organic woven light installations casting soft geometric shadow patterns."},{"title":"Shallow Reflection Pools","desc":"Water surfaces cooling coastal breezes naturally through passive evaporative cooling."},{"title":"Laterite Archways","desc":"Porous reddish stone arches creating shaded sightlines between dining pods."}]}'::jsonb,
  '[{"id":"sol-layout","label":"Master Pavilion Layout","sublabel":"5,200 SQFT Open-Air Coastal Restaurant","spaces":["Welcome Water Foyer","Covered Main Dining Pavilion","Sunset Cocktail Deck","Private Tasting Veranda","Prep & Show Kitchens"],"dimensionsSummary":"5,200 SQFT Footprint","keyFeatures":["Reflecting water feature integration","Naturally ventilated 18ft high ceiling"]}]'::jsonb,
  '[{"name":"Local Goan Laterite","category":"Structural Arches","description":"Porous regional red stone quarried locally.","color":"#883E2D"},{"name":"Woven Cane & Rattan","category":"Canopies & Pendants","description":"Artisanal coastal weaving by Goan craftsmen.","color":"#C6A373"},{"name":"Limestone Terrazzo","category":"Flooring","description":"Cool mineral floor with shell and marble inlays.","color":"#E4DFD6"}]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  location = EXCLUDED.location,
  page_number = EXCLUDED.page_number,
  catalog_index = EXCLUDED.catalog_index,
  highlight = EXCLUDED.highlight,
  cover_image_url = EXCLUDED.cover_image_url,
  has_dossier = EXCLUDED.has_dossier,
  status_tag = EXCLUDED.status_tag,
  project_type = EXCLUDED.project_type,
  configuration = EXCLUDED.configuration,
  plot_area = EXCLUDED.plot_area,
  built_up_area = EXCLUDED.built_up_area,
  unit_area = EXCLUDED.unit_area,
  carpet_area = EXCLUDED.carpet_area,
  sqft_summary = EXCLUDED.sqft_summary,
  timeline = EXCLUDED.timeline,
  status = EXCLUDED.status,
  scope_of_work = EXCLUDED.scope_of_work,
  description = EXCLUDED.description,
  quote = EXCLUDED.quote,
  stamp_tagline = EXCLUDED.stamp_tagline,
  current_stage_note = EXCLUDED.current_stage_note,
  design_concept = EXCLUDED.design_concept,
  floor_plans = EXCLUDED.floor_plans,
  material_palette = EXCLUDED.material_palette,
  updated_at = now();

-- Clear & re-seed project-wise photos for sol-coastal-dining
DELETE FROM public.project_photos WHERE project_id = 'sol-coastal-dining';
INSERT INTO public.project_photos (
  project_id, image_url, storage_path, title, category, sort_order, is_cover, file_size_kb, width, height, mime_type
) VALUES
  ('sol-coastal-dining', 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=85', 'sol-coastal-dining/01-coastal-dining-veranda-cane-lamps.webp', 'Coastal Dining Veranda & Cane Lamps', 'Dining & Lounge', 0, true, 175, 1920, 1280, 'image/webp'),
  ('sol-coastal-dining', 'https://images.unsplash.com/photo-1525610553991-2bede1a236e2?auto=format&fit=crop&w=1600&q=85', 'sol-coastal-dining/02-reflecting-water-pool-bar-plinth.webp', 'Reflecting Water Pool & Bar Plinth', 'Courtyard', 1, false, 175, 1920, 1280, 'image/webp'),
  ('sol-coastal-dining', 'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&w=1600&q=85', 'sol-coastal-dining/03-handcrafted-brick-arches-booths.webp', 'Handcrafted Brick Arches & Booths', 'Architectural Details', 2, false, 175, 1920, 1280, 'image/webp'),
  ('sol-coastal-dining', 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1600&q=85', 'sol-coastal-dining/04-evening-mood-illumination.webp', 'Evening Mood Illumination', 'Twilight & Night', 3, false, 175, 1920, 1280, 'image/webp');

-- ============================================================================
-- PROJECT 09: M.A.D STUDIO HEADQUARTERS (Lower Parel, Mumbai)
-- ============================================================================
INSERT INTO public.projects (
  id, title, category, location, page_number, catalog_index,
  highlight, cover_image_url, has_dossier, status_tag, project_type,
  configuration, plot_area, built_up_area, unit_area, carpet_area,
  sqft_summary, timeline, status, scope_of_work, description,
  quote, stamp_tagline, current_stage_note, design_concept,
  floor_plans, material_palette
) VALUES (
  'mad-studio-office',
  'M.A.D STUDIO HEADQUARTERS',
  'commercial',
  'Lower Parel, Mumbai',
  '09',
  9,
  'Flagship Design Studio & Architectural Material Library in Sun Mill Compound',
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85',
  true,
  'COMPLETED — FLAGSHIP STUDIO',
  'Architectural Design Studio',
  'Executive Suites + Design Pods + Material Lab',
  NULL,
  NULL,
  NULL,
  '1000 SQFT',
  '2,800 Sq. Ft.',
  '2025 - 2026',
  'Active Studio Headquarters',
  '["Interior Architecture","Custom Joinery","Material Display Design"]'::jsonb,
  'M.A.D Studio’s flagship Mumbai headquarters blends high-ceiling industrial mill heritage with refined contemporary architecture. Featuring deep burgundy coffered ceilings, industrial glass partitions, and a physical material laboratory, the studio serves as a living showcase of our craft.',
  'Designing spaces that belong to their time, yet beyond trends.',
  'DESIGNED TO IMPRESS. BUILT TO LAST.',
  NULL,
  '{"title":"Heritage Mill Meets Modern Precision","points":[{"title":"Coffered Burgundy Canopy","desc":"A rich architectural coffered ceiling in deep maroon framing the principal meeting chamber."},{"title":"Steel & Glass Partitions","desc":"Black metal frames maximizing natural daylight in historic mill space."},{"title":"Physical Material Library","desc":"Physical drawer systems holding regional granites, brass samples, and handwoven textiles."}]}'::jsonb,
  '[{"id":"studio-layout","label":"Studio Floor Plan","sublabel":"1000 SQFT Split-Level Studio","spaces":["Principal Architect Suite with Wainscoting","Collaborative Conference Room","Architectural Design Workstations","Material & Model Library","Velvet Lounge Reception"],"dimensionsSummary":"1000 SQFT Usable Area","keyFeatures":["Custom open-riser timber staircase","Double-height steel-framed glass entry","Burgundy feature wall"]}]'::jsonb,
  '[{"name":"M.A.D Burgundy Coffer","category":"Ceiling Finish","description":"Deep architectural maroon lacquer on wooden coffered grid.","color":"#3E131A"},{"name":"Polished Black Stone","category":"Flooring","description":"Deep charcoal stone reflecting pendant lighting.","color":"#161415"},{"name":"Natural Oak Millwork","category":"Desks & Shelving","description":"Solid blonde timber custom furniture.","color":"#C8A87D"}]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  location = EXCLUDED.location,
  page_number = EXCLUDED.page_number,
  catalog_index = EXCLUDED.catalog_index,
  highlight = EXCLUDED.highlight,
  cover_image_url = EXCLUDED.cover_image_url,
  has_dossier = EXCLUDED.has_dossier,
  status_tag = EXCLUDED.status_tag,
  project_type = EXCLUDED.project_type,
  configuration = EXCLUDED.configuration,
  plot_area = EXCLUDED.plot_area,
  built_up_area = EXCLUDED.built_up_area,
  unit_area = EXCLUDED.unit_area,
  carpet_area = EXCLUDED.carpet_area,
  sqft_summary = EXCLUDED.sqft_summary,
  timeline = EXCLUDED.timeline,
  status = EXCLUDED.status,
  scope_of_work = EXCLUDED.scope_of_work,
  description = EXCLUDED.description,
  quote = EXCLUDED.quote,
  stamp_tagline = EXCLUDED.stamp_tagline,
  current_stage_note = EXCLUDED.current_stage_note,
  design_concept = EXCLUDED.design_concept,
  floor_plans = EXCLUDED.floor_plans,
  material_palette = EXCLUDED.material_palette,
  updated_at = now();

-- Clear & re-seed project-wise photos for mad-studio-office
DELETE FROM public.project_photos WHERE project_id = 'mad-studio-office';
INSERT INTO public.project_photos (
  project_id, image_url, storage_path, title, category, sort_order, is_cover, file_size_kb, width, height, mime_type
) VALUES
  ('mad-studio-office', 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85', 'mad-studio-office/01-principal-meeting-chamber.webp', 'Principal Meeting Chamber', 'Workspace & Studio', 0, true, 175, 1920, 1280, 'image/webp'),
  ('mad-studio-office', 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85', 'mad-studio-office/02-conference-collaboration-space.webp', 'Conference & Collaboration Space', 'Workspace & Studio', 1, false, 175, 1920, 1280, 'image/webp'),
  ('mad-studio-office', 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1600&q=85', 'mad-studio-office/03-material-library-design-pods.webp', 'Material Library & Design Pods', 'Workspace & Studio', 2, false, 175, 1920, 1280, 'image/webp');

-- ============================================================================
-- PROJECT 10: ESPIRIT STONES CORPORATE HQ (Mumbai, Maharashtra)
-- ============================================================================
INSERT INTO public.projects (
  id, title, category, location, page_number, catalog_index,
  highlight, cover_image_url, has_dossier, status_tag, project_type,
  configuration, plot_area, built_up_area, unit_area, carpet_area,
  sqft_summary, timeline, status, scope_of_work, description,
  quote, stamp_tagline, current_stage_note, design_concept,
  floor_plans, material_palette
) VALUES (
  'espirit-stones',
  'ESPIRIT STONES CORPORATE HQ',
  'commercial',
  'Mumbai, Maharashtra',
  '10',
  10,
  '13,000+ SQFT Luxury Corporate Headquarters & Executive Boardroom',
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85',
  true,
  'COMPLETED — CORPORATE HQ',
  'Corporate Headquarters & Stone Gallery',
  'Executive Boardroom + Workstations + Experience Center',
  NULL,
  NULL,
  NULL,
  '13,012 SQFT',
  '13,012 Sq. Ft.',
  'Completed & Renovated 2026',
  'Fully Operational',
  '["Interior Architecture","Turnkey Corporate Execution"]'::jsonb,
  'A 13,000+ SQFT corporate facility designed as a high-end architectural experience. Featuring monolithic bookmatched quartz slabs, an acoustic oak boardroom, and flexible collaborative team workspaces that foster creativity.',
  'Architecture rooted in context, elevated through luxury and elegance.',
  'DESIGNED WITH VISION. DEFINED BY EXPERIENCE.',
  NULL,
  '{"title":"Stone as Architecture & Experience","points":[{"title":"The Living Quartz Gallery","desc":"Over 6,000 sqft dedicated to monolithic full-slab stone installations."},{"title":"Acoustic Gold-Veined Boardroom","desc":"Bookmatched black and gold porcelain walls paired with acoustic slatted oak."}]}'::jsonb,
  '[{"id":"plan","label":"Master Facility Plan","sublabel":"13,012 SQFT Corporate Footprint","spaces":["Grand Monolithic Reception","6,000 SQFT Experience Center","16-Seater Executive Boardroom","Director Private Suites","Open Team Workstations","VIP Client Lounge"],"dimensionsSummary":"13,012 SQFT Total Footprint","keyFeatures":["Full-slab stone feature walls","Acoustic baffle ceilings","Integrated audiovisual technology"]}]'::jsonb,
  '[{"name":"Calacatta Gold Engineered Quartz","category":"Feature Walls","description":"Monolithic bookmatched slabs with golden veining.","color":"#F5F2EB"},{"name":"Smoked American Walnut","category":"Executive Boardroom","description":"Deep textured architectural wood paneling.","color":"#4E382A"}]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  location = EXCLUDED.location,
  page_number = EXCLUDED.page_number,
  catalog_index = EXCLUDED.catalog_index,
  highlight = EXCLUDED.highlight,
  cover_image_url = EXCLUDED.cover_image_url,
  has_dossier = EXCLUDED.has_dossier,
  status_tag = EXCLUDED.status_tag,
  project_type = EXCLUDED.project_type,
  configuration = EXCLUDED.configuration,
  plot_area = EXCLUDED.plot_area,
  built_up_area = EXCLUDED.built_up_area,
  unit_area = EXCLUDED.unit_area,
  carpet_area = EXCLUDED.carpet_area,
  sqft_summary = EXCLUDED.sqft_summary,
  timeline = EXCLUDED.timeline,
  status = EXCLUDED.status,
  scope_of_work = EXCLUDED.scope_of_work,
  description = EXCLUDED.description,
  quote = EXCLUDED.quote,
  stamp_tagline = EXCLUDED.stamp_tagline,
  current_stage_note = EXCLUDED.current_stage_note,
  design_concept = EXCLUDED.design_concept,
  floor_plans = EXCLUDED.floor_plans,
  material_palette = EXCLUDED.material_palette,
  updated_at = now();

-- Clear & re-seed project-wise photos for espirit-stones
DELETE FROM public.project_photos WHERE project_id = 'espirit-stones';
INSERT INTO public.project_photos (
  project_id, image_url, storage_path, title, category, sort_order, is_cover, file_size_kb, width, height, mime_type
) VALUES
  ('espirit-stones', 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85', 'espirit-stones/01-monolithic-stone-reception.webp', 'Monolithic Stone Reception', 'Workspace & Studio', 0, true, 175, 1920, 1280, 'image/webp'),
  ('espirit-stones', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85', 'espirit-stones/02-acoustic-wood-boardroom.webp', 'Acoustic Wood Boardroom', 'Workspace & Studio', 1, false, 175, 1920, 1280, 'image/webp'),
  ('espirit-stones', 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=85', 'espirit-stones/03-stone-experience-center.webp', 'Stone Experience Center', 'Workspace & Studio', 2, false, 175, 1920, 1280, 'image/webp');

-- ============================================================================
-- VERIFICATION VIEW: Project-Wise Portfolio & Storage Summary
-- ============================================================================
CREATE OR REPLACE VIEW public.project_portfolio_summary AS
SELECT
  p.catalog_index,
  p.id AS project_id,
  p.title,
  p.category,
  p.location,
  p.sqft_summary,
  p.timeline,
  p.status,
  COUNT(ph.id) AS total_photos,
  COALESCE(ROUND(AVG(ph.file_size_kb)), 0) AS avg_photo_kb,
  p.cover_image_url
FROM public.projects p
LEFT JOIN public.project_photos ph ON ph.project_id = p.id
GROUP BY p.id
ORDER BY p.catalog_index ASC;
