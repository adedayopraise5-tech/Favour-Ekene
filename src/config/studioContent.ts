export type PortfolioCategory =
  | 'All Projects'
  | '3D Modeling'
  | '3D Animation'
  | 'Product Design'
  | 'Jewelry Design'
  | 'Architecture';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  slug: string;
  summary: string;
  description: string[];
  problemSolved: string;
  idealFor: string;
  expertise: string[];
  deliverables: string[];
  ctaLabel: string;
  image: string;
  imageAlt: string;
  aspectClass?: string;
}

export interface PortfolioImage {
  url: string;
  alt: string;
  caption: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All Projects'>;
  year: string;
  sampleNotice: string;
  shortDescription: string;
  fullDescription: string;
  objective: string;
  creativeProcess: string;
  toolsUsed: string[];
  deliverables: string[];
  thumbnail: string;
  thumbnailAlt: string;
  featured: boolean;
  layoutSize: 'wide' | 'standard';
  gallery: PortfolioImage[];
}

export interface ContactChannel {
  id: 'fiverr' | 'upwork' | 'whatsapp' | 'email' | 'telegram';
  label: string;
  handle: string;
  description: string;
  href: string;
  isPlaceholder: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const STUDIO_CONFIG = {
  brand: {
    name: 'Fave.A.E',
    shortName: 'Fave.A.E',
    tagline: 'Creative 3D Modeling, Animation & Visualization Studio',
    footerStatement:
      'Creating exceptional 3D experiences through creativity, precision and innovation.',
    copyrightYear: '2026',
    accentColor: '#E87A3E',
    backgroundColor: '#09090B',
  },

  // Configurable Contact Channels — replace placeholder handles/URLs with live studio accounts
  contact: {
    email: 'studio@faveae.example',
    whatsappNumber: '15550192834',
    whatsappPrefillMessage:
      'Hello, I am interested in your 3D design services and would like to discuss a project.',
    telegramUsername: 'faveae_studio',
    fiverrUrl: 'https://www.fiverr.com/your-studio-profile',
    upworkUrl: 'https://www.upwork.com/freelancers/your-studio-profile',
    formEndpointNote:
      'Contact form operates in interactive preview mode. Connect a backend route (/api/contact) or provider such as Formspree or Resend in src/pages/ContactPage.tsx to enable live server email delivery.',
  },

  socialLinks: [
    { label: 'Behance', href: 'https://www.behance.net' },
    { label: 'ArtStation', href: 'https://www.artstation.com' },
    { label: 'Instagram', href: 'https://www.instagram.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  ] as SocialLink[],

  hero: {
    kicker: '3D Modeling · Animation · Visualization',
    headline: 'Transforming Ideas Into Extraordinary 3D Experiences.',
    supportingText:
      'We create detailed 3D models, cinematic animations, product visuals, jewelry designs and architectural experiences that bring ideas to life.',
    primaryCta: 'Explore Our Work',
    secondaryCta: 'Start a Project',
  },

  intro: {
    eyebrow: 'The Studio',
    headline: 'Precision Craft Meets Cinematic Visual Storytelling.',
    body: 'We are a creative 3D studio dedicated to transforming concepts, ideas and visions into captivating digital experiences. From precise modeling and product visualization to cinematic animation and architectural imagery, we combine creativity, detail and technical expertise to deliver exceptional results.',
    ctaLabel: 'Explore All Services',
  },

  whyChooseUs: {
    eyebrow: 'Studio Standards',
    headline: 'Built for Technical Accuracy and Creative Clarity.',
    strengths: [
      {
        title: 'High-quality craftsmanship',
        description:
          'Clean topology, balanced silhouettes, and physically calibrated materials across every asset.',
      },
      {
        title: 'Attention to detail',
        description:
          'Micro-bevels, realistic surface imperfections, and disciplined lighting proportions.',
      },
      {
        title: 'Creative problem-solving',
        description:
          'Translating rough sketches, CAD blueprints, or abstract briefs into cohesive 3D forms.',
      },
      {
        title: 'Professional communication',
        description:
          'Structured milestones, transparent progress previews, and responsive client updates.',
      },
      {
        title: 'Client-focused workflow',
        description:
          'Every pipeline is tailored to your end target—real-time engines, print, or 4K broadcast.',
      },
      {
        title: 'Flexible project customization',
        description:
          'Modular scopes ranging from single printable prototypes to full product launch suites.',
      },
      {
        title: 'Quality-focused delivery',
        description:
          'Rigorous mesh checks, UV integrity verification, and color-managed final renders.',
      },
      {
        title: 'Reliable project collaboration',
        description:
          'Dependable schedules and organized asset handoffs designed for seamless team integration.',
      },
    ],
  },

  workflow: {
    eyebrow: 'Creative Process',
    headline: 'From Initial Brief to Production-Ready Delivery.',
    steps: [
      {
        number: '01',
        title: 'Discovery & Brief',
        description:
          'Understanding the client’s vision, requirements, references and objectives.',
      },
      {
        number: '02',
        title: 'Concept & Creation',
        description:
          'Developing the concepts and executing the project using the appropriate 3D techniques.',
      },
      {
        number: '03',
        title: 'Review & Refinement',
        description:
          'Receiving feedback, making revisions and refining the work to align with project expectations.',
      },
      {
        number: '04',
        title: 'Final Delivery',
        description:
          'Delivering the completed project in the requested formats and specifications.',
      },
    ],
  },

  homeFinalCta: {
    headline: 'Have an idea worth bringing to life?',
    supportingText:
      'Let’s turn your concept into a stunning 3D experience. Tell us about your project and let’s create something exceptional.',
    buttonLabel: 'Start Your Project',
  },

  servicesClosingCta: {
    headline: 'Your vision. Our creativity. Exceptional 3D execution.',
    buttonLabel: 'Start a Project',
  },

  contactPage: {
    headline: 'Let’s Create Something Extraordinary.',
    supportingText:
      'Whether you have a fully developed project, a simple idea or a creative concept, we would love to hear from you. Reach out and let’s discuss how we can bring your vision to life.',
    directCta: 'Let’s discuss your next project.',
    budgetRanges: [
      'Prefer not to specify',
      'Under $500',
      '$500 – $1,500',
      '$1,500 – $3,500',
      '$3,500 – $7,500',
      '$7,500+',
    ],
    projectTypes: [
      '3D Modeling',
      '3D Animation',
      '3D Product Design',
      '3D Jewelry Design',
      '3D Architecture',
      'Other',
    ],
  },
};

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'fiverr',
    label: 'Fiverr',
    handle: 'Fave.A.E Studio',
    description: 'Order scoped packages and milestone commissions directly through Fiverr.',
    href: STUDIO_CONFIG.contact.fiverrUrl,
    isPlaceholder: true,
  },
  {
    id: 'upwork',
    label: 'Upwork',
    handle: 'Dedicated Studio Profile',
    description: 'Contract hourly or fixed-milestone 3D production via Upwork.',
    href: STUDIO_CONFIG.contact.upworkUrl,
    isPlaceholder: true,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: '+1 (555) 019-2834',
    description: 'Start a direct conversation with a pre-filled project inquiry message.',
    href: `https://wa.me/${STUDIO_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
      STUDIO_CONFIG.contact.whatsappPrefillMessage,
    )}`,
    isPlaceholder: true,
  },
  {
    id: 'email',
    label: 'Email',
    handle: STUDIO_CONFIG.contact.email,
    description: 'Send briefs, CAD files, moodboards, and formal RFP inquiries.',
    href: `mailto:${STUDIO_CONFIG.contact.email}?subject=${encodeURIComponent(
      '3D Project Inquiry — Fave.A.E',
    )}`,
    isPlaceholder: true,
  },
  {
    id: 'telegram',
    label: 'Telegram',
    handle: `@${STUDIO_CONFIG.contact.telegramUsername}`,
    description: 'Fast async feedback loops and reference sharing on Telegram.',
    href: `https://t.me/${STUDIO_CONFIG.contact.telegramUsername}`,
    isPlaceholder: true,
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: '3d-modeling',
    number: '01',
    title: '3D Modeling',
    shortTitle: '3D Modeling',
    slug: '3D Modeling',
    summary:
      'Production-ready digital sculptures, hard-surface assets, game models, and watertight 3D printable geometry.',
    description: [
      'We create high-quality 3D models for a wide range of applications, from conceptual designs and digital assets to production-ready models, visual presentations and physical fabrication.',
      'Our modeling process focuses on accuracy, clean geometry, detail, proportion, functionality and the intended use of the final model. Models can be developed for rendering, games, animation, 3D printing, product presentation and other applications depending on client requirements.',
    ],
    problemSolved:
      'Eliminates messy, non-manifold meshes and inconsistent proportions by delivering clean topology tailored to your exact downstream pipeline—whether real-time rendering, animation, or additive manufacturing.',
    idealFor:
      'Game studios, collectible creators, product engineers, character designers, cosplay fabricators, and creative agencies.',
    expertise: [
      'Character modeling',
      'Creature modeling',
      'Hard-surface modeling',
      'Organic modeling',
      'Sculpting',
      'Low-poly modeling',
      'High-poly modeling',
      'Game-ready models',
      '3D printable models',
      'Props and accessories',
      'Collectibles and figurines',
      'Cosplay assets',
      'Mechanical modeling',
      'Retopology',
      'Mesh optimization',
      'STL preparation',
      'OBJ, FBX and other supported formats',
    ],
    deliverables: [
      'Watertight STL / 3MF for SLA & FDM 3D printing',
      'Clean quad-topology FBX, OBJ & glTF assets',
      'PBR texture sets (Albedo, Roughness, Normal, Metallic)',
      'Turntable clay & wireframe verification renders',
    ],
    ctaLabel: 'Request a 3D Model',
    image: '/src/assets/images/cgi_modeling_sculpture_1795696910338.jpg',
    imageAlt:
      '3D modeling studio render displaying half digital clay sculpt and half brushed titanium hard-surface plating',
  },
  {
    id: '3d-animation',
    number: '02',
    title: '3D Animation',
    shortTitle: '3D Animation',
    slug: '3D Animation',
    summary:
      'Cinematic product motion, mechanical exploded sequences, character movement, and compelling 3D storytelling.',
    description: [
      'We transform static 3D assets into engaging visual experiences through animation, movement, storytelling and cinematic presentation.',
      'Our animation services help brands, creators, businesses and individuals present ideas, characters, products and environments in a visually engaging way—tailored for advertisements, product showcases, social media, promotional videos, storytelling and digital content.',
    ],
    problemSolved:
      'Communicates complex internal mechanisms, assembly sequences, and brand narratives in seconds where static photography cannot show motion or function.',
    idealFor:
      'Commercial campaigns, hardware launch films, social media reels, explainer videos, and interactive digital showcases.',
    expertise: [
      'Product animation',
      'Character animation',
      'Object animation',
      'Motion graphics',
      'Cinematic animations',
      '3D promotional videos',
      'Explainer animations',
      'Mechanical animations',
      'Turntable animations',
      'Animation-ready models',
      'Basic rigging and animation preparation',
      'Visual storytelling',
    ],
    deliverables: [
      '4K / 1080p ProRes & MP4 mastered video sequences',
      'Seamless 360-degree product turntable loops',
      'Rigged skeletal hierarchies & keyframe source files',
      'Multi-aspect cuts formatted for web and social campaigns',
    ],
    ctaLabel: 'Request an Animation',
    image: '/src/assets/images/cgi_animation_kinetic_1795696910752.jpg',
    imageAlt:
      'Exploded kinetic 3D animation frame showing suspended optical camera lens assemblies and studio caustics',
  },
  {
    id: '3d-product-design',
    number: '03',
    title: '3D Product Design & Visualization',
    shortTitle: '3D Product Design',
    slug: '3D Product Design',
    summary:
      'Photorealistic industrial product visuals, packaging concepts, and launch imagery engineered before tooling begins.',
    description: [
      'We design, model and visualize products in 3D, allowing businesses, inventors, manufacturers and brands to communicate product concepts before manufacturing or marketing.',
      'We transform sketches, references, ideas and existing products into detailed 3D representations—delivering decisive visual value for marketing, concept presentation, product development, advertising, e-commerce and manufacturing discussions.',
    ],
    problemSolved:
      'Replaces expensive physical prototypes and studio reshoots by letting teams validate materials, ergonomics, and market appeal before committing to production.',
    idealFor:
      'Consumer electronics brands, industrial inventors, packaging designers, furniture makers, and e-commerce storefronts.',
    expertise: [
      'Product modeling',
      'Product concept development',
      'Product visualization',
      'Product rendering',
      'Packaging visualization',
      'Consumer product modeling',
      'Electronics modeling',
      'Furniture visualization',
      'Accessories and gadgets',
      'Product animation',
      'Photorealistic product renders',
      'Design presentation imagery',
    ],
    deliverables: [
      'High-resolution hero studio renders & lifestyle compositions',
      'Colorway, finish & material variation matrices',
      'Exploded component callout frames for investor decks',
      'Clean 3D source models & CAD-aligned geometry',
    ],
    ctaLabel: 'Create Your Product',
    image: '/src/assets/images/cgi_product_hardware_1795696911528.jpg',
    imageAlt:
      'Photorealistic 3D product render of brushed gunmetal wireless headphones with copper accents on dark basalt',
  },
  {
    id: '3d-jewelry-design',
    number: '04',
    title: '3D Jewelry Design',
    shortTitle: '3D Jewelry Design',
    slug: '3D Jewelry Design',
    summary:
      'Bespoke jewelry CAD sculpting, gemstone refraction renders, and precision wax/resin-printable model preparation.',
    description: [
      'We create detailed and visually appealing 3D jewelry designs, combining artistic creativity, precision and technical considerations to transform jewelry ideas into digital models.',
      'Our jewelry modeling services support concept visualization, design presentation and, where appropriately prepared, manufacturing or 3D printing workflows. Designs can be developed from sketches, photographs, descriptions or reference images, subject to the design requirements.',
    ],
    problemSolved:
      'Enables jewelers and bespoke clients to inspect exact prong proportions, stone seating, and real optical dispersion prior to costly casting.',
    idealFor:
      'Independent jewelers, luxury houses, bespoke engagement commissions, and fine jewelry e-commerce catalogs.',
    expertise: [
      'Rings',
      'Engagement rings',
      'Wedding bands',
      'Pendants',
      'Necklaces',
      'Earrings',
      'Bracelets',
      'Custom jewelry',
      'Jewelry concept development',
      'Gemstone placement visualization',
      'Jewelry rendering',
      'Jewelry model preparation',
      'Jewelry design customization',
      'Wax or resin-printable model preparation, where suitable',
    ],
    deliverables: [
      'Precision-scaled STL / 3DM meshes with wall-thickness checks',
      'Photorealistic macro renders in gold, platinum & rose gold',
      'Gemstone cut & pavé seating verification views',
      '360-degree sparkle & turntable presentation clips',
    ],
    ctaLabel: 'Design Your Jewelry',
    image: '/src/assets/images/cgi_jewelry_ring_1795696912451.jpg',
    imageAlt:
      'Macro 3D jewelry CAD render of a platinum emerald-cut diamond engagement ring on dark slate',
  },
  {
    id: '3d-architectural-visualization',
    number: '05',
    title: '3D Architectural Visualization',
    shortTitle: '3D Architectural Visualization',
    slug: '3D Architecture',
    summary:
      'Atmospheric exterior and interior environments, 3D floor plans, and walkthroughs that bring unbuilt spaces to life.',
    description: [
      'We transform architectural concepts, floor plans, sketches and design references into immersive 3D environments and compelling architectural visuals.',
      'Our architectural visualization services help architects, property developers, designers and clients understand and communicate spaces before construction or renovation—driving confident design presentation, property marketing, planning, interior design and client communication.',
    ],
    problemSolved:
      'Bridges the gap between 2D CAD blueprints and human spatial intuition, allowing stakeholders to experience daylighting, materiality, and scale long before groundbreak.',
    idealFor:
      'Architectural practices, real estate developers, interior designers, hospitality groups, and residential builders.',
    expertise: [
      'Exterior architectural visualization',
      'Interior visualization',
      'Residential modeling',
      'Commercial architecture',
      'Building visualization',
      'Interior furniture modeling',
      'Landscape visualization',
      '3D floor plans',
      'Architectural rendering',
      'Real estate visualization',
      'Architectural walkthroughs',
      'Environment modeling',
      'Lighting and material visualization',
    ],
    deliverables: [
      '4K interior & exterior stills across golden-hour and dusk lighting',
      'Perspective-matched architectural site integrations',
      'Cutaway 3D floor plans & bespoke interior furniture models',
      'Animated camera walkthrough sequences',
    ],
    ctaLabel: 'Visualize Your Space',
    image: '/src/assets/images/cgi_arch_pavilion_1795696912582.jpg',
    imageAlt:
      'Twilight architectural 3D visualization of a cantilevered concrete and glass residence overlooking alpine cliffs',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All Projects',
  '3D Modeling',
  '3D Animation',
  'Product Design',
  'Jewelry Design',
  'Architecture',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'chronos-calibre-09',
    title: 'Calibre 09 Skeleton Tourbillon',
    category: 'Product Design',
    year: '2026',
    sampleNotice: 'Sample Studio Showcase',
    shortDescription:
      'Macro horology study exploring exposed titanium bridges, sapphire refraction, and brushed rose-gold bevels.',
    fullDescription:
      'A full mechanical visualization study demonstrating sub-millimeter gear tolerances, anisotropic metal brushing, and realistic sapphire dome caustics for luxury product marketing.',
    objective:
      'Demonstrate how complex multi-material assemblies can be communicated at macro scale without physical watchmaking prototypes.',
    creativeProcess:
      'Modeled each bridge, jewel bearing, and escapement wheel to mechanical tolerances, built procedural brushed titanium roughness maps, and lit the dial with soft overhead studio diffusers.',
    toolsUsed: ['Blender', 'Cinema 4D', 'Octane Render', 'Substance 3D Painter'],
    deliverables: [
      '4K Macro Hero Stills',
      'Material & Finish Library',
      'Turntable Camera Rig',
      'Exploded Movement Breakdown',
    ],
    thumbnail: '/src/assets/images/cgi_portfolio_chronograph_1795696912830.jpg',
    thumbnailAlt:
      'Macro 3D product render of a skeletonized mechanical chronograph watch with exposed tourbillon gears',
    featured: true,
    layoutSize: 'wide',
    gallery: [
      {
        url: '/src/assets/images/cgi_portfolio_chronograph_1795696912830.jpg',
        alt: 'Three-quarter macro render of skeleton chronograph dial and tourbillon cage',
        caption: 'Primary Hero Render — Brushed Grade-5 Titanium & Rose-Gold Indices',
      },
      {
        url: '/src/assets/images/cgi_animation_kinetic_1795696910752.jpg',
        alt: 'Exploded precision optical and mechanical assembly study',
        caption: 'Companion Mechanical Breakdown — Exploded Ring & Tolerance Study',
      },
    ],
  },
  {
    id: 'kestrel-alpine-pavilion',
    title: 'Kestrel Cantilever Residence',
    category: 'Architecture',
    year: '2026',
    sampleNotice: 'Sample Studio Showcase',
    shortDescription:
      'Blue-hour exterior architectural study pairing board-formed concrete with cantilevered glass over alpine terrain.',
    fullDescription:
      'An atmospheric residential visualization created to demonstrate dusk lighting balance, water surface reflections, and realistic interior-to-exterior warmth across expansive curtain-wall glazing.',
    objective:
      'Translate minimalist structural blueprints into an emotionally resonant twilight architectural presentation for pre-construction review.',
    creativeProcess:
      'Constructed the cantilevered concrete shell from architectural elevations, populated custom interior lighting fixtures, and sculpted procedural cliff terrain with layered atmospheric mist.',
    toolsUsed: ['3ds Max', 'Corona Renderer', 'Forest Pack', 'Photoshop'],
    deliverables: [
      'Twilight Exterior Hero',
      'Daylight Elevation Study',
      'Interior Material Palette',
      'Landscape Integration Scene',
    ],
    thumbnail: '/src/assets/images/cgi_arch_pavilion_1795696912582.jpg',
    thumbnailAlt:
      'Twilight 3D architectural render of cantilevered concrete and glass alpine house with infinity pool',
    featured: true,
    layoutSize: 'wide',
    gallery: [
      {
        url: '/src/assets/images/cgi_arch_pavilion_1795696912582.jpg',
        alt: 'Cantilevered alpine concrete residence at dusk reflecting in infinity pool',
        caption: 'Exterior Blue-Hour Study — Cantilevered Terrace & Infinity Pool',
      },
      {
        url: '/src/assets/images/cgi_portfolio_interior_1795696913675.jpg',
        alt: 'Double-height concrete and smoked oak gallery living room interior',
        caption: 'Interior Spatial Study — Double-Height Gallery & Smoked Oak Stair',
      },
    ],
  },
  {
    id: 'automaton-duality-bust',
    title: 'Automaton Duality Bust',
    category: '3D Modeling',
    year: '2026',
    sampleNotice: 'Sample Studio Showcase',
    shortDescription:
      'Split organic clay sculpting and hard-surface mechanical assembly built for collectibles and high-res lookdev.',
    fullDescription:
      'A character and hard-surface modeling showcase contrasting organic ZBrush anatomical sculpting against interlocking titanium armor plates, exposed clockwork gears, and hydraulic conduits.',
    objective:
      'Illustrate versatility across organic sculpting, clean hard-surface bevel workflows, and printable sculpture engineering.',
    creativeProcess:
      'Blocked primary anatomy in ZBrush, executed sub-D hard-surface paneling and mechanical linkages, and composed a dramatic split-material turntable lighting rig.',
    toolsUsed: ['ZBrush', 'Blender', 'Maya', 'Marmoset Toolbag'],
    deliverables: [
      'High-Poly Sculpt Master',
      'Keyed STL Collectible Prep',
      'Clean Quad Retopology',
      'Clay & Metallic Lookdev Stills',
    ],
    thumbnail: '/src/assets/images/cgi_modeling_sculpture_1795696910338.jpg',
    thumbnailAlt:
      'Split 3D sculpt bust showing dark matte digital clay on the left and brushed titanium plating on the right',
    featured: true,
    layoutSize: 'standard',
    gallery: [
      {
        url: '/src/assets/images/cgi_modeling_sculpture_1795696910338.jpg',
        alt: 'Front studio render contrasting matte clay sculpt and titanium mechanical assembly',
        caption: 'Split Material Lookdev — Organic Clay vs. Hard-Surface Titanium',
      },
    ],
  },
  {
    id: 'solaris-emerald-solitaire',
    title: 'Architectural Emerald Solitaire',
    category: 'Jewelry Design',
    year: '2026',
    sampleNotice: 'Sample Studio Showcase',
    shortDescription:
      'Platinum cathedral setting with micro-pavé shoulders engineered for both optical rendering and resin casting.',
    fullDescription:
      'A precision jewelry CAD concept featuring an emerald-cut center stone suspended in tapered platinum prongs, flanked by dual channels of micro-pavé melee diamonds.',
    objective:
      'Showcase fine prong geometry, realistic spectral fire inside step-cut facets, and production-conscious metal thicknesses.',
    creativeProcess:
      'Built parametric ring curves and stone seats to exact millimeter tolerances, calibrated diamond dispersion IOR shaders, and staged on dark honed slate for clean highlight contrast.',
    toolsUsed: ['Rhino 3D', 'MatrixGold', 'KeyShot', 'Octane Render'],
    deliverables: [
      'Watertight Wax/Resin STL',
      'CAD Proportion Blueprint',
      'Macro Diamond Caustic Stills',
      '360° Turntable Sequence',
    ],
    thumbnail: '/src/assets/images/cgi_jewelry_ring_1795696912451.jpg',
    thumbnailAlt:
      'Macro 3D CAD render of platinum emerald-cut diamond ring with pave shoulders',
    featured: true,
    layoutSize: 'standard',
    gallery: [
      {
        url: '/src/assets/images/cgi_jewelry_ring_1795696912451.jpg',
        alt: 'Platinum solitaire engagement ring with emerald-cut diamond',
        caption: 'Primary Macro Angle — Prong Architecture & Pavé Channel Detail',
      },
      {
        url: '/src/assets/images/cgi_portfolio_pendant_1795696913974.jpg',
        alt: 'Brushed 18k gold and emerald-cut sapphire pendant render',
        caption: 'Companion Collection Piece — 18k Brushed Gold & Sapphire Pendant',
      },
    ],
  },
  {
    id: 'aperture-prime-exploded',
    title: 'Anamorphic Prime Lens Kinetic Study',
    category: '3D Animation',
    year: '2026',
    sampleNotice: 'Sample Studio Showcase',
    shortDescription:
      'Exploded optical motion study illustrating multi-element glass refraction and anodized aperture mechanics.',
    fullDescription:
      'Designed as an animated commercial launch sequence, this study suspends 18 precision-machined optical barrel rings, iris blades, and coated glass elements in choreographed axial motion.',
    objective:
      'Demonstrate smooth mechanical animation choreography, caustic light transmission through layered glass, and crisp motion-graphics pacing.',
    creativeProcess:
      'Modeled internal iris blade kinematics and helical focus threads, rigged axial separation curves with ease-in-out timing, and rendered refractive caustics in Cinema 4D.',
    toolsUsed: ['Cinema 4D', 'Redshift', 'After Effects', 'X-Particles'],
    deliverables: [
      '15s 4K Kinetic Sequence',
      'Exploded Keyframe Stills',
      'Optical Glass Shader Library',
      'Rigged Barrel Assembly',
    ],
    thumbnail: '/src/assets/images/cgi_animation_kinetic_1795696910752.jpg',
    thumbnailAlt:
      'Exploded 3D animation frame of a precision camera lens with floating metal rings and glowing glass elements',
    featured: false,
    layoutSize: 'wide',
    gallery: [
      {
        url: '/src/assets/images/cgi_animation_kinetic_1795696910752.jpg',
        alt: 'Exploded camera lens assembly suspended in dark studio lighting',
        caption: 'Frame 144 — Peak Axial Separation & Optical Glass Caustics',
      },
      {
        url: '/src/assets/images/cgi_portfolio_chronograph_1795696912830.jpg',
        alt: 'Close-up mechanical movement visualization',
        caption: 'Related Mechanical Precision Lookdev Study',
      },
    ],
  },
  {
    id: 'aether-acoustic-headphones',
    title: 'Aether Reference Studio Headphones',
    category: 'Product Design',
    year: '2026',
    sampleNotice: 'Sample Studio Showcase',
    shortDescription:
      'Industrial consumer audio visualization showcasing perforated leather, brushed aluminum yokes, and copper trim.',
    fullDescription:
      'A commercial product design and e-commerce render suite exploring tactile surface contrasts between soft micro-perforated earpads, CNC-machined gunmetal yokes, and warm copper acoustic rings.',
    objective:
      'Create launch-ready product imagery capable of replacing physical studio photography across web, print, and packaging.',
    creativeProcess:
      'Sculpted ergonomic headband cushions with realistic seam stitching, authored custom micro-perforation normal maps, and composed an editorial dark-stone plinth scene.',
    toolsUsed: ['Blender', 'Substance 3D Painter', 'Octane Render'],
    deliverables: [
      'E-Commerce Packshots',
      'Hero Plinth Composition',
      'Material & Colorway Variants',
      '3D Web Viewer Export',
    ],
    thumbnail: '/src/assets/images/cgi_product_hardware_1795696911528.jpg',
    thumbnailAlt:
      'Photorealistic 3D product render of gunmetal and copper over-ear studio headphones',
    featured: false,
    layoutSize: 'standard',
    gallery: [
      {
        url: '/src/assets/images/cgi_product_hardware_1795696911528.jpg',
        alt: 'Studio headphones resting on dark volcanic stone plinth',
        caption: 'Hero Studio Plinth — Brushed Gunmetal & Anodized Copper',
      },
    ],
  },
  {
    id: 'monolith-gallery-interior',
    title: 'Monolith Concrete Gallery Living',
    category: 'Architecture',
    year: '2026',
    sampleNotice: 'Sample Studio Showcase',
    shortDescription:
      'Double-height architectural interior featuring board-formed concrete, smoked oak joinery, and natural sun shafts.',
    fullDescription:
      'An interior architectural visualization focused on tactile honesty—capturing late-afternoon sun geometry sweeping across raw concrete walls, travertine stone, and bespoke linen upholstery.',
    objective:
      'Present spatial volume, acoustic warmth, and natural daylighting behavior to guide residential interior material selection.',
    creativeProcess:
      'Detailed custom furniture pieces, calibrated physical sky sun angles for crisp shadow diagonals, and balanced warm indirect bounce illumination.',
    toolsUsed: ['3ds Max', 'Corona Renderer', 'Marvelous Designer'],
    deliverables: [
      '4K Interior Hero Stills',
      'Daylight Progression Set',
      'Custom Furniture Assets',
      'Material Board Reference',
    ],
    thumbnail: '/src/assets/images/cgi_portfolio_interior_1795696913675.jpg',
    thumbnailAlt:
      'Photorealistic 3D interior visualization of a concrete and smoked oak double-height gallery living space',
    featured: false,
    layoutSize: 'standard',
    gallery: [
      {
        url: '/src/assets/images/cgi_portfolio_interior_1795696913675.jpg',
        alt: 'Double-height gallery living room with afternoon sun shadows',
        caption: 'Afternoon Daylight Study — Board-Formed Concrete & Smoked Oak',
      },
      {
        url: '/src/assets/images/cgi_arch_pavilion_1795696912582.jpg',
        alt: 'Exterior architectural counterpart',
        caption: 'Exterior Envelope Context',
      },
    ],
  },
  {
    id: 'azure-sapphire-medallion',
    title: 'Sculpted Gold & Sapphire Medallion',
    category: 'Jewelry Design',
    year: '2026',
    sampleNotice: 'Sample Studio Showcase',
    shortDescription:
      'Hand-textured 18k brushed gold architectural bezel cradling an emerald-cut royal sapphire.',
    fullDescription:
      'A bespoke pendant visualization uniting geometric negative-space goldsmithing with deep optical sapphire absorption and subtle brushed-metal surface grain.',
    objective:
      'Demonstrate custom pendant proportions, articulated chain links, and high-contrast luxury campaign lighting.',
    creativeProcess:
      'Built articulated geometric link geometry, applied subtle micro-scratch satin gold maps, and rendered dispersive caustic pools across dark obsidian.',
    toolsUsed: ['Rhino 3D', 'ZBrush', 'Octane Render'],
    deliverables: [
      'Campaign Macro Stills',
      'Articulated Chain CAD',
      'Cast-Ready STL Geometry',
    ],
    thumbnail: '/src/assets/images/cgi_portfolio_pendant_1795696913974.jpg',
    thumbnailAlt:
      'Macro 3D jewelry render of a brushed 18k gold pendant with an emerald-cut blue sapphire',
    featured: false,
    layoutSize: 'standard',
    gallery: [
      {
        url: '/src/assets/images/cgi_portfolio_pendant_1795696913974.jpg',
        alt: 'Brushed 18k gold pendant with deep blue sapphire on dark stone',
        caption: 'Studio Macro — Satin 18k Gold & Emerald-Cut Sapphire',
      },
      {
        url: '/src/assets/images/cgi_jewelry_ring_1795696912451.jpg',
        alt: 'Platinum solitaire companion render',
        caption: 'Companion Fine Jewelry CAD Study',
      },
    ],
  },
];
