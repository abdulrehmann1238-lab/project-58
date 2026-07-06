export interface Company {
  id: string;
  name: string;
  logo: string;
  heroImage: string;
  tagline: string;
  rating: number;
  location: string;
  employees: string;
  founded: number;
  services: string[];
  description: string;
  aboutText: string;
  gallery: string[];
  awards: { year: number; title: string }[];
  timeline: { year: string; event: string }[];
  statistics: { label: string; value: string }[];
  isModerated?: boolean;
  status?: 'Approved' | 'Pending' | 'Flagged';
}

export interface Project {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  location: string;
  completionYear: string;
  budget: string;
  description: string;
  image: string;
  beforeImage: string;
  afterImage: string;
  specs: { label: string; value: string }[];
  timeline: { step: string; status: string; date: string }[];
  team: string[];
}

export interface Job {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  companyLogo: string;
  location: string;
  salary: string;
  type: string;
  experience: string;
  category: string;
  description: string;
  requirements: string[];
  postedAt: string;
  applicantsCount: number;
  applicants: { name: string; email: string; stage: 'Applied' | 'Review' | 'Interview' | 'Offered' | 'Declined'; date: string }[];
}

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  category: 'Materials' | 'BIM & Tech' | 'Economy' | 'Sustainability';
  author: { name: string; role: string; avatar: string };
  publishedAt: string;
  readTime: string;
  summary: string;
  image: string;
  content: string[];
  featured?: boolean;
}

export interface KnowledgeArticle {
  id: string;
  slug: string;
  title: string;
  category: 'Structural Codes' | 'Concrete Standards' | 'Material Safety' | 'Precast Systems';
  readTime: string;
  updatedAt: string;
  summary: string;
  toc: { id: string; label: string }[];
  sections: { id: string; title: string; content: string }[];
}

export interface ForumTopic {
  id: string;
  title: string;
  author: { name: string; role: string; avatar: string; badges: string[] };
  category: 'Concrete & Masonry' | 'Structural Design' | 'Business & Legal' | 'Green Building';
  repliesCount: number;
  viewsCount: number;
  likesCount: number;
  updatedAt: string;
  tags: string[];
  replies: {
    id: string;
    author: { name: string; role: string; avatar: string; badges: string[] };
    content: string;
    likes: number;
    timeAgo: string;
  }[];
}

export const initialCompanies: Company[] = [
  {
    id: 'apex-structures',
    name: 'Apex Structural Group',
    logo: 'AS',
    heroImage: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Precision engineering and heavy concrete infrastructure.',
    rating: 4.9,
    location: 'Denver, CO',
    employees: '120-150',
    founded: 2011,
    services: ['Heavy Foundations', 'Structural Steel Prefabrication', 'Precast Concrete Installation', 'Post-Tensioned Concrete'],
    description: 'Apex Structural Group specializes in multi-million dollar structural projects across North America. Known for delivering extreme precision and adhering to strict deadlines and high-grade safety specifications.',
    aboutText: 'Apex Structural Group was founded on the principles of engineering accuracy and robust delivery. Over the past 15 years, we have built structural steel framing, precast panels, and foundation footings for some of Denver’s most recognizable commercial complexes and bridges. We combine modern BIM tech with old-school concrete craftsmanship.',
    gallery: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80'
    ],
    awards: [
      { year: 2024, title: 'AGC Outstanding Safety Performance Award' },
      { year: 2022, title: 'Concrete Institute Excellence in Precast Architecture' }
    ],
    timeline: [
      { year: '2011', event: 'Apex Structural Group established in Colorado.' },
      { year: '2015', event: 'Expanded custom prefabrication facility to 50,000 sq ft.' },
      { year: '2020', event: 'Reached milestone of 200 high-scale structural builds completed.' },
      { year: '2025', event: 'Implemented carbon-neutral curing compounds in all commercial footings.' }
    ],
    statistics: [
      { label: 'Completed Builds', value: '312' },
      { label: 'Safety Rating (EMR)', value: '0.62' },
      { label: 'Annual Capacity', value: '250k Tons' }
    ],
    status: 'Approved'
  },
  {
    id: 'vanguard-architects',
    name: 'Vanguard Architectural Lab',
    logo: 'VL',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    tagline: 'High-end minimalist modern design and structural design.',
    rating: 4.8,
    location: 'Portland, OR',
    employees: '35-50',
    founded: 2016,
    services: ['Minimalist Residential Design', 'Urban Infill Masterplanning', 'Sustainable Wood-Concrete Framing', 'BIM Architecture Modeling'],
    description: 'Vanguard Architectural Lab is a design-forward firm blending natural materials with concrete brutalism. We craft award-winning commercial offices and custom high-end estates.',
    aboutText: 'Vanguard Architectural Lab works closely with premium engineers to execute complex designs where structure is the decorative finish. We focus on exposing high-quality aggregate concrete, architectural raw steel, and warm Douglas Fir. We believe in visual clarity and spatial honesty.',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80'
    ],
    awards: [
      { year: 2023, title: 'Architectural Digest Innovator Award' },
      { year: 2021, title: 'NW Sustainable Wood & Concrete Design Prize' }
    ],
    timeline: [
      { year: '2016', event: 'Vanguard Arch Lab founded by Sarah Miller and David Vance.' },
      { year: '2019', event: 'Completed Portland Urban Ecology Office featuring green concrete.' },
      { year: '2023', event: 'Featured in Global Arch Review for minimalist residential projects.' }
    ],
    statistics: [
      { label: 'Design Awards', value: '14' },
      { label: 'Green Builds', value: '88%' },
      { label: 'Custom Residential', value: '45 Projects' }
    ],
    status: 'Approved'
  },
  {
    id: 'stone-timber',
    name: 'Stone & Timber Construction',
    logo: 'ST',
    heroImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Custom luxury timber framing and exposed masonry.',
    rating: 4.7,
    location: 'Seattle, WA',
    employees: '50-80',
    founded: 2008,
    services: ['Heavy Timber Framing', 'Architectural Masonry', 'Exposed Structural Framing', 'Custom High-End Foundations'],
    description: 'Specializing in Pacific Northwest design, Stone & Timber constructs premium estates, lodge hotels, and organic civic centers. We combine traditional joints with high-performance concrete foundations.',
    aboutText: 'Stone & Timber Construction bridges the gap between old-world carpenter guilds and state-of-the-art engineering. Our framing is designed to last generations, utilizing heavy structural timber, custom mortise-and-tenon joints, and custom aggregate foundation footings.',
    gallery: [
      'https://images.unsplash.com/photo-1464146072230-91cabc968266?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80'
    ],
    awards: [
      { year: 2025, title: 'Best Pacific Northwest Resort Construction' }
    ],
    timeline: [
      { year: '2008', event: 'Company founded with focus on premium timber framing.' },
      { year: '2014', event: 'Built Cascade Mountain Lodge, winning regional hospitality award.' }
    ],
    statistics: [
      { label: 'Heavy Timbers Cut', value: '12k' },
      { label: 'Customer Rating', value: '4.7/5' },
      { label: 'Team Size', value: '64' }
    ],
    status: 'Pending'
  }
];

export const initialProjects: Project[] = [
  {
    id: 'horizon-pavilion',
    title: 'The Horizon Pavilion',
    companyId: 'vanguard-architects',
    companyName: 'Vanguard Architectural Lab',
    location: 'Lake Oswego, OR',
    completionYear: '2024',
    budget: '$3.2M',
    description: 'A cantilevered private pavilion suspended over Lake Oswego, featuring architectural self-consolidating concrete, floor-to-ceiling structural glazing, and a custom timber roof structure.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    specs: [
      { label: 'Structural Concrete Type', value: '4500 PSI White Cement Aggregate' },
      { label: 'Glazing System', value: 'Schüco Triple-Glazed Architectural Glass' },
      { label: 'Framing Material', value: 'Exposed Glulam Spruce Beams' },
      { label: 'Total Footprint', value: '4,200 sq ft' }
    ],
    timeline: [
      { step: 'Geotechnical Excavation', status: 'Completed', date: 'April 2023' },
      { step: 'Foundation Concrete Pouring', status: 'Completed', date: 'August 2023' },
      { step: 'Steel & Timber Structural Erection', status: 'Completed', date: 'December 2023' },
      { step: 'Interior & Custom Finishings', status: 'Completed', date: 'May 2024' }
    ],
    team: ['Sarah Miller (Principal Architect)', 'David Vance (Designer)', 'Apex Structural Group (Concrete Engineering)']
  },
  {
    id: 'nexus-bridge',
    title: 'Nexus Bridge Footings',
    companyId: 'apex-structures',
    companyName: 'Apex Structural Group',
    location: 'Golden, CO',
    completionYear: '2023',
    budget: '$18.5M',
    description: 'Deep foundation caissons and post-tensioned concrete columns designed for a new highway link. Utilized low-carbon fly ash cement mix to reduce overall environmental impact.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
    specs: [
      { label: 'Concrete Volume', value: '14,000 Cubic Yards' },
      { label: 'Strength Specification', value: '8,000 PSI Post-Tensioned' },
      { label: 'Fly Ash Blend', value: '35% Replacement' },
      { label: 'Support Caisson Depth', value: '95 feet' }
    ],
    timeline: [
      { step: 'Drilling Caissons', status: 'Completed', date: 'Jan 2023' },
      { step: 'Mass Concrete Pour 1', status: 'Completed', date: 'May 2023' },
      { step: 'Post-Tension Cable Stressing', status: 'Completed', date: 'Aug 2023' },
      { step: 'Superstructure Handoff', status: 'Completed', date: 'Nov 2023' }
    ],
    team: ['Robert Chen, PE (Lead Engineer)', 'Mark Sorenson (Concrete Superintendent)']
  }
];

export const initialJobs: Job[] = [
  {
    id: 'job-1',
    title: 'Senior Structural Engineer',
    companyId: 'apex-structures',
    companyName: 'Apex Structural Group',
    companyLogo: 'AS',
    location: 'Denver, CO (Hybrid)',
    salary: '$125,000 - $145,000',
    type: 'Full-Time',
    experience: '8+ Years',
    category: 'Engineering',
    description: 'We are seeking a Senior Structural Engineer with extensive experience in commercial heavy concrete and steel structures. You will lead design reviews, oversee construction blueprint compliance, and collaborate closely with architectural designers and general contractors.',
    requirements: [
      'Licensed PE in Colorado (SE highly preferred).',
      'Proficiency in RAM Structural System, ETABS, and Revit.',
      '8+ years design experience in high-rise or large commercial structures.',
      'Experience in post-tensioned and precast concrete design.',
      'Strong leadership skills to mentor junior and mid-level engineering staff.'
    ],
    postedAt: '2 days ago',
    applicantsCount: 2,
    applicants: [
      { name: 'John Peterson', email: 'john.p@example.com', stage: 'Applied', date: '2026-07-06' },
      { name: 'Elena Rostova', email: 'elena.r@example.com', stage: 'Review', date: '2026-07-05' }
    ]
  },
  {
    id: 'job-2',
    title: 'BIM / Revit Design Specialist',
    companyId: 'vanguard-architects',
    companyName: 'Vanguard Architectural Lab',
    companyLogo: 'VL',
    location: 'Portland, OR',
    salary: '$85,000 - $100,000',
    type: 'Full-Time',
    experience: '3+ Years',
    category: 'Architecture',
    description: 'Join our design lab to build models for state-of-the-art residential and commercial works. You will own our Revit standards, build custom structural framing templates, and collaborate on sustainable materials integration.',
    requirements: [
      'Degree in Architecture, Engineering, or relevant technical modeling.',
      'Expert level with Autodesk Revit, Rhino, and Grasshopper.',
      'Solid understanding of construction drafting standards and wood-concrete hybrid joints.',
      'Detail-oriented approach to exposed architectural finishes.'
    ],
    postedAt: '5 days ago',
    applicantsCount: 1,
    applicants: [
      { name: 'Mark Wu', email: 'mark.wu@example.com', stage: 'Interview', date: '2026-07-04' }
    ]
  },
  {
    id: 'job-3',
    title: 'Concrete Framing Superintendent',
    companyId: 'stone-timber',
    companyName: 'Stone & Timber Construction',
    companyLogo: 'ST',
    location: 'Seattle, WA (On-site)',
    salary: '$95,000 - $115,000',
    type: 'Full-Time',
    experience: '5+ Years',
    category: 'Operations',
    description: 'We are seeking a superintendent to supervise exposed architectural concrete framing, formwork, and timber joints installation on custom resort projects.',
    requirements: [
      '5+ years managing commercial concrete pouring, formwork, or timber framing crews.',
      'In-depth knowledge of safety codes (OSHA-30 certified).',
      'Ability to interpret architectural blueprints and steel reinforcement drawings.'
    ],
    postedAt: '1 week ago',
    applicantsCount: 0,
    applicants: []
  }
];

export const initialNews: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'The Future of Low-Carbon Concrete in Infrastructure',
    slug: 'future-low-carbon-concrete',
    category: 'Sustainability',
    author: {
      name: 'Dr. Evelyn Carter',
      role: 'Concrete Materials Scientist',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80'
    },
    publishedAt: 'July 5, 2026',
    readTime: '6 min read',
    summary: 'Concrete production contributes approximately 8% of global CO2 emissions. Here is how fly ash, slag, and calcite carbonation are reshaping structural specifications.',
    image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80',
    content: [
      'Portland cement is the binder that holds our modern world together. However, its chemical synthesis accounts for immense carbon outputs. As strict municipal green rules roll out across major cities, the construction industry faces a pivoting challenge: replace cement without losing load-bearing strength.',
      'The primary replacement materials are fly ash (a byproduct of coal combustion) and slag (from iron blast furnaces). While these mineral admixtures improve durability and reduce permeability, they affect early-strength curing times, requiring structural calculations to adapt.',
      'A newer, highly promising technology is direct carbon injection (sequestration). Companies like CarbonCure inject recycled CO2 directly into the fresh concrete mixture, where it mineralizes into calcium carbonate. This not only traps carbon permanently but actually increases compressive strength by up to 10%, allowing engineers to reduce total cement usage by 5-8%.',
      'To implement these materials, engineering firms must collaborate with ready-mix suppliers to specify exact curing curves. As we move into 2027, low-carbon concrete is transitioning from a premium novelty to the default commercial code.'
    ],
    featured: true
  },
  {
    id: 'news-2',
    title: 'BIM Integration in Mid-Scale Commercial Projects',
    slug: 'bim-integration-commercial',
    category: 'BIM & Tech',
    author: {
      name: 'Sarah Miller',
      role: 'Principal Architect',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80'
    },
    publishedAt: 'June 28, 2026',
    readTime: '4 min read',
    summary: 'BIM is no longer reserved for skyscraper budgets. How mid-sized contractors use Revit models to cut clash detection overhead by 40%.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    content: [
      'Building Information Modeling (BIM) has long been standard in high-rise commercial structures. But the tools are scaling down. Today, mid-scale projects ($2M to $15M) are seeing massive returns on investment by applying rigorous Revit designs prior to excavation.',
      'One major area of benefit is clash detection. In traditional 2D drafting, checking whether a post-tension cable path conflicts with HVAC trunk lines is a frequent site error, leading to expensive field revisions (RFIs). In a unified BIM 3D file, software highlights clashes automatically.',
      'Our team recently oversaw a wood-concrete hybrid commercial office. By mapping rebar layouts, timber pockets, and plumbing routing in Revit, we eliminated over 30 structural modifications, translating into a savings of $85,000 and 12 project days.'
    ]
  },
  {
    id: 'news-3',
    title: 'Navigating Supply Chain Volatility in 2026',
    slug: 'navigating-supply-chain-2026',
    category: 'Economy',
    author: {
      name: 'Marcus Vance',
      role: 'Director of Procurement',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80'
    },
    publishedAt: 'June 15, 2026',
    readTime: '5 min read',
    summary: 'From steel tariffs to timber supply delays, here are three logistics strategies premium contractors are using to buffer material risks.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    content: [
      'In today’s construction market, supply chain predictability is a relic of the past. Steel prices fluctuate monthly, and specialty finishes suffer from long transit backlogs.',
      'To mitigate this, progressive firms are shifting from "Just-in-Time" delivery to structured warehousing. Acquiring key steel members and storing them months in advance locks in prices and eliminates labor downtime.',
      'Additionally, architects are standardizing specifications. Instead of requesting highly bespoke concrete panels, selecting standard modular precast designs ensures local suppliers can source and deliver materials reliably.'
    ]
  }
];

export const initialKnowledgeBase: KnowledgeArticle[] = [
  {
    id: 'kb-1',
    slug: 'concrete-sub-freezing-climates',
    title: 'Standards for Concrete Pouring in Sub-Freezing Climates',
    category: 'Concrete Standards',
    readTime: '8 min read',
    updatedAt: 'May 12, 2026',
    summary: 'Detailed instructions on mixing, heating, placing, and curing structural concrete when ambient temperatures fall below 40°F (4°C).',
    toc: [
      { id: 'sec-1', label: '1. Defining Cold Weather Conditions' },
      { id: 'sec-2', label: '2. Mixing & Admixtures' },
      { id: 'sec-3', label: '3. Placement Preparations' },
      { id: 'sec-4', label: '4. Thermal Curing Management' }
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Defining Cold Weather Conditions',
        content: 'According to ACI 306R, cold weather construction conditions exist when the ambient temperature has fallen below or is expected to fall below 40°F (4°C) during the protection period. At these temperatures, the hydration process of cement slows significantly. If the water inside the fresh concrete freezes before sufficient strength is reached, the concrete’s structural capacity can be permanently reduced by up to 50%.'
      },
      {
        id: 'sec-2',
        title: '2. Mixing & Admixtures',
        content: 'To prevent freezing and accelerate strength development, concrete mixes poured in sub-freezing climates must contain appropriate admixtures: \n- **Accelerating Admixtures:** Calcium chloride or non-chloride accelerators speed up hydration.\n- **Air-Entraining Admixtures:** Introduce millions of micro-bubbles, protecting cured concrete from freeze-thaw cracking.\n- **Water Reducers:** Enable a lower water-cement ratio, reducing the volume of free-freezing water.'
      },
      {
        id: 'sec-3',
        title: '3. Placement Preparations',
        content: 'Never pour concrete directly onto frozen ground, snow, or ice. Frozen subgrade absorbs heat from the wet mix, causing it to freeze at the contact interface. Ground heaters, insulating blankets, or steam lines must be used to preheat the soil and formwork to at least 35°F (2°C) prior to discharge.'
      },
      {
        id: 'sec-4',
        title: '4. Thermal Curing Management',
        content: 'Once placed, concrete must be insulated to retain its own chemical hydration heat. Insulating blankets (R-value of 2 to 4) should remain tightly sealed for at least 72 hours. For structural slabs, test cylinders cured alongside the main slab must reach a compressive strength of at least 500 PSI before insulation is removed.'
      }
    ]
  },
  {
    id: 'kb-2',
    slug: 'rebar-spacing-safety-codes',
    title: 'A Guide to Rebar Spacing and Structural Safety Codes',
    category: 'Structural Codes',
    readTime: '6 min read',
    updatedAt: 'April 20, 2026',
    summary: 'Understanding minimum and maximum rebar spacing requirements for beam, column, and foundation reinforcement according to ACI 318.',
    toc: [
      { id: 'code-1', label: '1. Purpose of Spacing Limits' },
      { id: 'code-2', label: '2. ACI 318 Spacing Requirements' }
    ],
    sections: [
      {
        id: 'code-1',
        title: '1. Purpose of Spacing Limits',
        content: 'Rebar spacing rules ensure two critical conditions: first, that aggregate particles in the concrete mix can flow freely between reinforcement bars without forming voids (honeycombing); second, that structural forces are transferred cleanly between the steel and surrounding concrete.'
      },
      {
        id: 'code-2',
        title: '2. ACI 318 Spacing Requirements',
        content: 'According to ACI 318, the minimum clear spacing between parallel reinforcement bars in a layer must not be less than:\n- 1 inch (25mm),\n- The nominal diameter of the rebar (d_b),\n- 4/3 the maximum size of the coarse aggregate.\n\nFor example, if using #8 rebar (1-inch diameter) with a 3/4-inch aggregate, the spacing must be at least 1 inch.'
      }
    ]
  }
];

export const initialForumTopics: ForumTopic[] = [
  {
    id: 'forum-1',
    title: 'How are you dealing with the new green building tax credits?',
    author: {
      name: 'Sarah Miller',
      role: 'Principal Architect',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80',
      badges: ['Architect', 'Top Contributor']
    },
    category: 'Green Building',
    repliesCount: 2,
    viewsCount: 245,
    likesCount: 18,
    updatedAt: '3 hours ago',
    tags: ['Tax Credits', 'Sustainability', 'Green Cement'],
    replies: [
      {
        id: 'r-1',
        author: {
          name: 'Robert Chen, PE',
          role: 'Structural Engineer',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80',
          badges: ['Engineer']
        },
        content: 'We are locking in suppliers who utilize fly ash and carbon curing. In Denver, the tax credit offsets the material surcharge, resulting in a net-zero cost increase for commercial foundations. Highly recommend documenting concrete mix tickets early.',
        likes: 8,
        timeAgo: '2 hours ago'
      },
      {
        id: 'r-2',
        author: {
          name: 'Marcus Vance',
          role: 'Procurement Director',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
          badges: ['Procurement']
        },
        content: 'Our challenge is finding local suppliers who can produce carbon-injected mixes reliably. Some regional ready-mix plants do not have the equipment yet. We have had to pay a freight premium to ship from larger centers.',
        likes: 3,
        timeAgo: '1 hour ago'
      }
    ]
  },
  {
    id: 'forum-2',
    title: 'Rebar spacing issues on a retaining wall',
    author: {
      name: 'Robert Chen, PE',
      role: 'Structural Engineer',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80',
      badges: ['Engineer', 'Pro Creator']
    },
    category: 'Structural Design',
    repliesCount: 1,
    viewsCount: 112,
    likesCount: 5,
    updatedAt: '1 day ago',
    tags: ['Rebar', 'Retaining Wall', 'ACI 318'],
    replies: [
      {
        id: 'r-3',
        author: {
          name: 'Dave Morrison',
          role: 'Concrete Contractor',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
          badges: ['Builder']
        },
        content: 'Are you using #5 or #6 bars? If spacing is tight, we sometimes swap to a higher yield steel (Gr 80) to reduce total bar count, opening up the clear space for aggregate flow. Check if your engineer will sign off on a Gr 80 swap.',
        likes: 4,
        timeAgo: '18 hours ago'
      }
    ]
  }
];
