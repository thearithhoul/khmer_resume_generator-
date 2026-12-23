import ElegantTemplate from './components/templates/ElegantTemplate.vue'
import CorporateTemplate from './components/templates/CorporateTemplate.vue'
import ProfessionalTemplate from './components/templates/ProfessionalTemplate.vue'
import ExecutiveTemplate from './components/templates/ExecutiveTemplate.vue'
import AngkorTemplate from './components/templates/AngkorTemplate.vue'
import MinimalTemplate from './components/templates/MinimalTemplate.vue'
import VioletTemplate from './components/templates/VioletTemplate.vue'
import HaloTemplate from './components/templates/HaloTemplate.vue'
import PosterTemplate from './components/templates/PosterTemplate.vue'
import StudioTemplate from './components/templates/StudioTemplate.vue'
import SignalTemplate from './components/templates/SignalTemplate.vue'
import OutlineTemplate from './components/templates/OutlineTemplate.vue'
import AmberTemplate from './components/templates/AmberTemplate.vue'
import TimelineTemplate from './components/templates/TimelineTemplate.vue'
import FrameTemplate from './components/templates/FrameTemplate.vue'
import LedgerTemplate from './components/templates/LedgerTemplate.vue'
import EditorialTemplate from './components/templates/EditorialTemplate.vue'
import CopperTemplate from './components/templates/CopperTemplate.vue'
import RoseTemplate from './components/templates/RoseTemplate.vue'
import FormalTemplate from './components/templates/FormalTemplate.vue'
import PhnomTemplate from './components/templates/PhnomTemplate.vue'
import MidnightTemplate from './components/templates/MidnightTemplate.vue'
import ScholarTemplate from './components/templates/ScholarTemplate.vue'
import HorizonTemplate from './components/templates/HorizonTemplate.vue'
import MekongTemplate from './components/templates/MekongTemplate.vue'

export const templates = {
  Elegant: ElegantTemplate,
  Halo: HaloTemplate,
  Angkor: AngkorTemplate,
  Studio: StudioTemplate,
  Minimal: MinimalTemplate,
  Poster: PosterTemplate,
  Timeline: TimelineTemplate,
  Violet: VioletTemplate,
  Frame: FrameTemplate,
  Signal: SignalTemplate,
  Phnom: PhnomTemplate,
  Copper: CopperTemplate,
  Corporate: CorporateTemplate,
  Outline: OutlineTemplate,
  Midnight: MidnightTemplate,
  Mekong: MekongTemplate,
  Editorial: EditorialTemplate,
  Amber: AmberTemplate,
  Rose: RoseTemplate,
  Professional: ProfessionalTemplate,
  Ledger: LedgerTemplate,
  Horizon: HorizonTemplate,
  Executive: ExecutiveTemplate,
  Formal: FormalTemplate,
  Scholar: ScholarTemplate,
}

export const templateInfo = {
  Elegant: 'Editorial black-framed sidebar with serif headings.',
  Halo: 'Yellow circle behind the name, with a grey side column.',
  Angkor: 'Burgundy sidebar, with Khmer and English section headings.',
  Studio: 'Navy top block with a large overlapping photo.',
  Minimal: 'Ruled rows with section labels down the left.',
  Poster: 'Beige page with your name running up the side.',
  Timeline: 'Green timeline running beside your work history.',
  Violet: 'Purple profile block with a soft lilac sidebar.',
  Frame: 'Every section in its own outlined box.',
  Signal: 'Red accents, two-tone name, and a solid profile box.',
  Phnom: 'Clean single column with Khmer and English headings.',
  Copper: 'Copper banner with your photo over the edge.',
  Corporate: 'Deep navy sidebar, pill headers, and dot ratings.',
  Outline: 'Black and white, with rounded boxes and skill pills.',
  Midnight: 'Dark page with gold accents. Best sent as a PDF.',
  Mekong: 'Soft green sidebar with a boxed contact block.',
  Editorial: 'A large opening paragraph, like a magazine page.',
  Amber: 'Tall condensed name beside an amber photo strip.',
  Rose: 'Rounded rose header card beside a photo column.',
  Professional: 'Diagonal accent header with a vertical timeline.',
  Ledger: 'Solid brown section bars in a neat bordered grid.',
  Horizon: 'Pale blue header band with your summary up top.',
  Executive: 'Charcoal banner, monogram badge, and skill bars.',
  Formal: 'Strict black and white, for traditional employers.',
  Scholar: 'Centered headings, with education first.',
}

// The only templates shown in the homepage slideshow. Keep it at four.
export const featuredTemplates = ['Studio', 'Angkor', 'Halo', 'Poster']

export const templateCount = Object.keys(templates).length

export const getTemplate = name => templates[name] || ElegantTemplate
