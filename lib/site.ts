import {
  BrickWall,
  CircleDollarSign,
  ClipboardCheck,
  Hammer,
  HardHat,
  Mail,
  MapPin,
  Mountain,
  Phone,
  Ruler,
  ShieldCheck,
  Shovel,
  Snowflake,
  Sparkles,
  Trees,
  Truck,
  Utensils
} from "lucide-react";

export const company = {
  name: "Averon Build",
  location: "Greater Toronto Area / Southern Ontario",
  phone: "647-978-0728",
  phoneHref: "tel:16479780728",
  email: "peizheng.shi@gmail.com",
  emailHref: "mailto:peizheng.shi@gmail.com",
  url: "https://averonbuild.ca"
};

export const serviceCities = [
  "Toronto",
  "Markham",
  "Richmond Hill",
  "Aurora",
  "Vaughan",
  "North York",
  "Scarborough",
  "Mississauga",
  "Oakville"
];

export const localSeoKeywords = [
  "Toronto interlock contractor",
  "Markham landscaping construction",
  "Richmond Hill paving contractor",
  "Aurora hardscape contractor",
  "Vaughan concrete contractor",
  "North York retaining walls",
  "Scarborough asphalt paving",
  "Mississauga commercial hardscape",
  "Oakville outdoor kitchens"
];

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Residential", href: "/residential" },
  { label: "Commercial", href: "/commercial" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" }
];

export const services = [
  {
    title: "Interlock & Paver Installation",
    slug: "interlock-paver-installation",
    icon: BrickWall,
    category: "Residential",
    description: "Driveways, patios, walkways, borders, steps, and custom paver layouts with disciplined base preparation and refined details.",
    outcome: "A crisp, durable exterior surface that raises curb appeal immediately."
  },
  {
    title: "Asphalt Paving",
    slug: "asphalt-paving",
    icon: Truck,
    category: "Commercial",
    description: "Clean asphalt surfaces for residential driveways, commercial lots, service lanes, private roads, and repair scopes.",
    outcome: "Efficient access, controlled drainage, and a professional first impression."
  },
  {
    title: "Concrete Flatwork",
    slug: "concrete-flatwork",
    icon: Hammer,
    category: "Residential",
    description: "Broom-finished, formed, and functional concrete for walkways, pads, curbs, aprons, slabs, and exterior features.",
    outcome: "A precise, long-life surface built for Ontario freeze-thaw cycles."
  },
  {
    title: "Retaining Walls",
    slug: "retaining-walls",
    icon: Mountain,
    category: "Residential",
    description: "Wall systems for grade transitions, entrances, garden structure, raised patios, and commercial landscape control.",
    outcome: "Stronger grade management with a sharp architectural finish."
  },
  {
    title: "Outdoor Kitchens",
    slug: "outdoor-kitchens",
    icon: Utensils,
    category: "Residential",
    description: "Premium outdoor cooking zones with stone surrounds, counters, utilities coordination, and entertainment-ready layouts.",
    outcome: "A backyard that functions like a private outdoor room."
  },
  {
    title: "Pergolas & Outdoor Living",
    slug: "pergolas-outdoor-living",
    icon: Trees,
    category: "Residential",
    description: "Pergolas, patio rooms, privacy features, lighting coordination, and outdoor spaces designed around daily use.",
    outcome: "Comfort, shade, structure, and a more complete outdoor lifestyle."
  },
  {
    title: "Grading & Excavation",
    slug: "grading-excavation",
    icon: Shovel,
    category: "Commercial",
    description: "Site preparation, removals, excavation, rough grading, base installation, drainage corrections, and access preparation.",
    outcome: "The right foundation before visible construction begins."
  },
  {
    title: "Commercial Hardscape Construction",
    slug: "commercial-hardscape-construction",
    icon: HardHat,
    category: "Commercial",
    description: "Exterior construction for plazas, storefronts, multi-unit properties, builders, industrial sites, and managed properties.",
    outcome: "Professional execution, clear phasing, and property-ready finishes."
  },
  {
    title: "Snow Removal",
    slug: "snow-removal",
    icon: Snowflake,
    category: "Commercial",
    description: "Dependable winter service for commercial properties, access lanes, walkways, lots, and high-priority entrances.",
    outcome: "Clearer, safer access through Southern Ontario winter conditions."
  }
];

export const trustPoints = [
  "WSIB Covered",
  "$5M Liability Insurance",
  "Residential & Commercial",
  "GTA Wide Service"
];

export const stats = [
  { value: "$5M", label: "Liability insurance" },
  { value: "GTA", label: "Wide service area" },
  { value: "9", label: "Core construction services" },
  { value: "4", label: "Season capability" }
];

export const projects = [
  {
    title: "Private Outdoor Living Estate",
    location: "Vaughan",
    category: "Residential",
    image: "/images/residential-outdoor-living.png",
    detail: "Large-format paver field, pergola, outdoor kitchen, integrated lighting, retaining planters, and a refined entertainment layout.",
    tags: ["Interlock", "Outdoor Kitchen", "Pergola"]
  },
  {
    title: "Commercial Entrance & Paving Upgrade",
    location: "Mississauga",
    category: "Commercial",
    image: "/images/commercial-hardscape.png",
    detail: "Asphalt access lanes, concrete curbs, paver plaza, grading corrections, and clean phasing for a high-traffic commercial property.",
    tags: ["Asphalt", "Concrete", "Commercial"]
  },
  {
    title: "Modern Interlock Driveway",
    location: "North York",
    category: "Residential",
    image: "/images/averon-hardscape-hero.png",
    detail: "Charcoal border, upgraded base preparation, precision cuts, clean transitions, and a stronger front entrance sequence.",
    tags: ["Interlock", "Driveway", "Steps"]
  },
  {
    title: "Backyard Transformation",
    location: "Richmond Hill",
    category: "Residential",
    image: "/images/backyard-after.png",
    detail: "A dated yard rebuilt with new grades, paver patio, retaining planters, outdoor cooking zone, and a structured pergola.",
    tags: ["Before / After", "Patio", "Retaining Wall"]
  }
];

export const processSteps = [
  { title: "Consultation", icon: Phone, text: "We learn the property, the desired finish, the use case, budget expectations, and timing." },
  { title: "Site Visit", icon: MapPin, text: "We review access, drainage, elevations, existing surfaces, removals, and construction constraints." },
  { title: "Design & Estimate", icon: Ruler, text: "You receive a clear scope with materials, sequence, and the details that influence longevity." },
  { title: "Construction", icon: HardHat, text: "Crews complete removals, base preparation, installation, cleanup, and quality checks." },
  { title: "Final Walkthrough", icon: ClipboardCheck, text: "We review the finished work, discuss care, and confirm the details are complete." }
];

export const materialBrands = ["Techo-Bloc", "Unilock", "Best Way Stone", "Permacon"];

export const testimonials = [
  {
    quote: "Averon Build approached our driveway and front walkway like a design-build project, not a quick install. The result feels sharp, intentional, and solid.",
    name: "Homeowner",
    area: "Richmond Hill"
  },
  {
    quote: "The team handled our paving and hardscape scope professionally, kept the property operational, and communicated clearly through every phase.",
    name: "Property Manager",
    area: "Mississauga"
  },
  {
    quote: "Our backyard now feels like an extension of the house. The patio, retaining wall, kitchen, and pergola all work together beautifully.",
    name: "Residential Client",
    area: "Vaughan"
  }
];

export const faqItems = [
  {
    question: "Do you service Toronto and the wider GTA?",
    answer: "Yes. Averon Build serves Toronto, Markham, Richmond Hill, Aurora, Vaughan, North York, Scarborough, Mississauga, Oakville, and nearby Southern Ontario communities."
  },
  {
    question: "Are you insured and WSIB covered?",
    answer: "Yes. Averon Build is WSIB covered and carries $5M liability insurance for professional residential and commercial project protection."
  },
  {
    question: "What type of residential projects do you take on?",
    answer: "We build premium interlock driveways, patios, walkways, outdoor kitchens, pergolas, retaining walls, concrete flatwork, grading, and complete outdoor living spaces."
  },
  {
    question: "Can you handle commercial hardscape and paving?",
    answer: "Yes. We support commercial hardscape construction, asphalt paving, concrete, grading, excavation, snow removal, and site improvements for managed properties, storefronts, builders, and multi-unit sites."
  },
  {
    question: "Do you work with Techo-Bloc, Unilock, Best Way Stone, and Permacon?",
    answer: "Yes. We can quote projects using premium paver and wall products from leading Ontario hardscape brands, depending on the design, availability, and project requirements."
  },
  {
    question: "How do I request a quote?",
    answer: "Call 647-978-0728, email peizheng.shi@gmail.com, or send the quote form with your project address, service type, rough timing, and any photos or notes you have available."
  }
];

export const quickContact = [
  { label: company.phone, href: company.phoneHref, icon: Phone },
  { label: company.email, href: company.emailHref, icon: Mail },
  { label: company.location, href: "/contact", icon: MapPin },
  { label: "WSIB + $5M insured", href: "/about", icon: ShieldCheck },
  { label: "Premium exterior construction", href: "/services", icon: Sparkles },
  { label: "Clear project planning", href: "/contact", icon: CircleDollarSign }
];

export function pageDescription(page: string) {
  return `${page} for Averon Build, a premium GTA and Southern Ontario contractor for interlock, asphalt paving, concrete flatwork, retaining walls, outdoor kitchens, pergolas, grading, excavation, commercial hardscape construction, and snow removal.`;
}
