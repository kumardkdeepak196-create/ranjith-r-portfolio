export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface HeroStat {
  id: string;
  numericValue: number;
  suffix?: string;
  prefixZero?: boolean;
  label: string;
  tooltip?: string;
}

export interface ExpertiseItem {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
  iconName:
    | "search"
    | "trending-up"
    | "share-2"
    | "shopping-bag"
    | "globe"
    | "workflow";
}

export interface SkillGroup {
  id: string;
  title: string;
  eyebrow: string;
  summary: string;
  skills: string[];
  iconName: "search" | "bar-chart-3" | "layers" | "sparkles";
}

export interface ToolItem {
  name: string;
  role: string;
  monogram: string;
}

export interface ToolCategory {
  id: string;
  title: string;
  description: string;
  tools: ToolItem[];
}

export interface WebsiteProject {
  id: string;
  number: string;
  name: string;
  displayUrl: string;
  url: string;
  category: string;
  region: string;
  context: string;
  availabilityNote: string;
  verifiedSummary: string;
  palette: {
    bg: string;
    accent: string;
    chip: string;
  };
}

export interface BrandCollaboration {
  name: string;
  employer: string;
  period: string;
  scope: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  period: string;
  durationNote?: string;
  role: string;
  projects?: string[];
  responsibilities: string[];
  highlightMetric?: {
    value: string;
    label: string;
    detail: string;
  };
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  completed: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface TechnicalProjectItem {
  title: string;
  year: string;
  detail: string;
}

export interface LanguageItem {
  language: string;
  proficiency: string;
}

export const portfolioData = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://ranjithr.example.com",
  person: {
    name: "Ranjith R",
    brandMark: "Ranjith R.",
    monogram: "RR",
    title: "Digital Marketing & Growth Specialist",
    subtitle:
      "Digital Marketing Executive | SEO, SEM & SMM Specialist | Performance Marketing | E-Commerce",
    resumeUrl: "/Ranjith-R-Resume.pdf",
    resumeFileName: "Ranjith-R-Resume.pdf",
    // Set portraitUrl to an authentic portrait path when ready (e.g. "/ranjith-portrait.webp").
    // Leave empty to display the editorial growth workspace visual.
    portraitUrl: "/profile.jpeg",
    editorialWorkspaceImage: "/editorial-workspace.jpg",
  },
  contact: {
    email: "dmranjithvic@gmail.com",
    phone: "+91 9095854864",
    // Toggle showPhone to false before public deployment if you want to keep your mobile number private.
    showPhone: true,
    linkedinUrl: "https://in.linkedin.com/in/ranjith-r-882518172",
    linkedinLabel: "linkedin.com/in/ranjith-r-882518172",
    location: "India · Working across India, Australia & US Teams",
  },
  navigation: [
    { id: "home", label: "Home", href: "#home" },
    { id: "expertise", label: "Expertise", href: "#expertise" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "about", label: "About", href: "#about" },
  ] satisfies NavItem[],
  hero: {
    eyebrow: "DIGITAL MARKETING • STRATEGY • GROWTH",
    headlineLine1: "Digital Marketer &",
    headlineHighlight: "Growth Specialist.",
    description:
      "I help businesses strengthen their digital presence, generate qualified leads and achieve meaningful growth through data-driven marketing, performance advertising and strategic website experiences.",
    primaryCta: "Explore My Work",
    secondaryCta: "Download Résumé",
    stats: [
      {
        id: "years",
        numericValue: 5,
        suffix: "+",
        label: "Years of Experience",
      },
      {
        id: "traffic",
        numericValue: 40,
        suffix: "%",
        label: "Website Traffic Growth",
        tooltip:
          "Achieved during the Digiskilltech & CADD Centre, Synergy role through content marketing and link-building strategies.",
      },
      {
        id: "websites",
        numericValue: 4,
        prefixZero: true,
        label: "Website Development Projects",
      },
    ] satisfies HeroStat[],
  },
  expertise: {
    eyebrow: "WHAT I DO",
    heading: "Full-Funnel Strategy & Execution.",
    description:
      "Combining strategic marketing, performance advertising, organic growth and digital experiences to support measurable business objectives.",
    items: [
      {
        id: "seo",
        number: "01",
        title: "Search Engine Optimization",
        description:
          "Improve online visibility through technical SEO, keyword research, content optimization and sustainable organic growth strategies.",
        tags: [
          "On-Page SEO",
          "Technical SEO",
          "Keyword Research",
          "Link Building",
        ],
        iconName: "search",
      },
      {
        id: "paid-media",
        number: "02",
        title: "Performance & Paid Media",
        description:
          "Plan, execute and optimize advertising campaigns focused on audience targeting, qualified leads and conversion performance.",
        tags: [
          "Google Ads",
          "Meta Ads",
          "PPC",
          "Retargeting",
          "A/B Testing",
        ],
        iconName: "trending-up",
      },
      {
        id: "smm",
        number: "03",
        title: "Social Media Marketing",
        description:
          "Develop consistent digital brand experiences through content planning, social media advertising and audience engagement.",
        tags: ["Facebook", "Instagram", "LinkedIn", "Influencer Marketing"],
        iconName: "share-2",
      },
      {
        id: "ecommerce",
        number: "04",
        title: "E-Commerce & Marketplaces",
        description:
          "Improve product visibility and marketplace performance through optimized listings, inventory management and e-commerce marketing strategies.",
        tags: ["Amazon", "Flipkart", "Meesho", "JioMart"],
        iconName: "shopping-bag",
      },
      {
        id: "web-dev",
        number: "05",
        title: "Website Development",
        description:
          "Build and optimize WordPress websites, landing pages and digital experiences aligned with business objectives.",
        tags: ["WordPress", "Landing Pages", "Website Optimization"],
        iconName: "globe",
      },
      {
        id: "automation",
        number: "06",
        title: "Automation & Lead Nurturing",
        description:
          "Support marketing workflows using email campaigns, WhatsApp marketing, AI-assisted tools, analytics and automation.",
        tags: [
          "Email Marketing",
          "CRM",
          "WhatsApp Marketing",
          "AI Automation",
        ],
        iconName: "workflow",
      },
    ] satisfies ExpertiseItem[],
  },
  skills: {
    eyebrow: "MY CAPABILITIES",
    heading: "Disciplines & Competencies.",
    description:
      "Verified core skills spanning search optimization, paid advertising, digital web experiences, creative production, and AI-assisted workflows.",
    groups: [
      {
        id: "search-organic",
        title: "Search & Organic Growth",
        eyebrow: "Organic Visibility",
        summary:
          "Foundational search architecture, keyword strategy, technical audits, and authority building.",
        iconName: "search",
        skills: [
          "On-page SEO",
          "Off-page SEO",
          "Technical SEO",
          "Keyword research",
          "Link building",
          "Site audits",
          "Google Search Console",
        ],
      },
      {
        id: "paid-analytics",
        title: "Paid Advertising & Analytics",
        eyebrow: "Performance & Attribution",
        summary:
          "Full-funnel campaign planning, conversion tracking, experimentation, and audience retargeting.",
        iconName: "bar-chart-3",
        skills: [
          "Google Ads",
          "Meta Ads",
          "Search, Display and Video campaigns",
          "Performance Max campaigns",
          "Conversion rate optimization",
          "Google Analytics",
          "Google Tag Manager",
          "Retargeting",
          "A/B testing",
        ],
      },
      {
        id: "digital-marketing",
        title: "Digital Experiences & Marketing",
        eyebrow: "Channels & Retention",
        summary:
          "Web builds, e-commerce marketplaces, lifecycle messaging, and lead nurturing systems.",
        iconName: "layers",
        skills: [
          "WordPress development",
          "Landing pages",
          "E-commerce marketing",
          "Social media marketing",
          "Email marketing",
          "WhatsApp marketing",
          "Lead generation",
          "CRM tools",
        ],
      },
      {
        id: "creative-ai",
        title: "Creative & AI Capabilities",
        eyebrow: "Production & Research",
        summary:
          "Visual campaign assets, short-form video editing, competitive research, and AI workflow automation.",
        iconName: "sparkles",
        skills: [
          "Canva",
          "Adobe Photoshop",
          "KineMaster",
          "VN Editor",
          "AI-assisted content creation",
          "Competitor analysis",
          "Marketing research",
          "Workflow automation",
        ],
      },
    ] satisfies SkillGroup[],
  },
  tools: {
    eyebrow: "MY DIGITAL TOOLKIT",
    heading: "Platforms I Work With Daily.",
    description:
      "Advertising managers, analytics instrumentation, SEO intelligence suites, creative editors, AI assistants, and e-commerce marketplaces.",
    categories: [
      {
        id: "advertising",
        title: "Advertising",
        description: "Paid search, social, display & Performance Max",
        tools: [
          { name: "Google Ads", role: "Search, Display, Video & PMax", monogram: "GA" },
          { name: "Meta Ads", role: "Facebook & Instagram Campaigns", monogram: "MA" },
        ],
      },
      {
        id: "analytics",
        title: "Analytics",
        description: "Measurement, tag deployment & search health",
        tools: [
          { name: "Google Analytics", role: "Traffic & Conversion Tracking", monogram: "AN" },
          { name: "Google Tag Manager", role: "Event & Tag Management", monogram: "TM" },
          { name: "Google Search Console", role: "Indexing & Search Queries", monogram: "SC" },
        ],
      },
      {
        id: "seo",
        title: "SEO",
        description: "Keyword research, backlinks & technical crawls",
        tools: [
          { name: "Semrush", role: "Keyword & Competitor Research", monogram: "SR" },
          { name: "Ahrefs", role: "Backlinks & Content Audits", monogram: "AH" },
          { name: "Moz", role: "Domain & SERP Analysis", monogram: "MZ" },
          { name: "Screaming Frog", role: "Technical Site Crawling", monogram: "SF" },
        ],
      },
      {
        id: "website-creative",
        title: "Website and Creative",
        description: "CMS builds, static graphics & video editing",
        tools: [
          { name: "WordPress", role: "Websites & Landing Pages", monogram: "WP" },
          { name: "Canva", role: "Carousels & Campaign Graphics", monogram: "CV" },
          { name: "Adobe Photoshop", role: "Visual Design & Retouching", monogram: "Ps" },
          { name: "KineMaster", role: "Mobile Video Editing", monogram: "KM" },
          { name: "VN Editor", role: "Social Reels & Video Cuts", monogram: "VN" },
        ],
      },
      {
        id: "ai-productivity",
        title: "AI & Productivity",
        description: "AI-assisted copy, research & workflow speed",
        tools: [
          { name: "ChatGPT", role: "Content & Campaign Ideation", monogram: "CG" },
          { name: "Google Gemini", role: "Research & Copy Synthesis", monogram: "GM" },
          { name: "Microsoft Copilot", role: "Productivity & Drafting", monogram: "CP" },
          { name: "Grammarly", role: "Editorial Clarity & Tone", monogram: "GR" },
          { name: "Canva Magic Studio", role: "AI Creative Acceleration", monogram: "MS" },
        ],
      },
      {
        id: "ecommerce",
        title: "E-Commerce",
        description: "Marketplace listings, SEO & inventory uploads",
        tools: [
          { name: "Amazon", role: "Product Listing & Store SEO", monogram: "AZ" },
          { name: "Flipkart", role: "Catalog & Visibility Growth", monogram: "FK" },
          { name: "Meesho", role: "Marketplace Merchandising", monogram: "MH" },
          { name: "JioMart", role: "Inventory & Product Feeds", monogram: "JM" },
        ],
      },
    ] satisfies ToolCategory[],
  },
  projects: {
    eyebrow: "SELECTED WORK",
    heading: "Real Client Websites.",
    description:
      "A selection of website development projects from my professional experience.",
    items: [
      {
        id: "reupgrades",
        number: "01",
        name: "Reupgrades",
        displayUrl: "www.reupgrades.com.au",
        url: "https://www.reupgrades.com.au",
        category: "Website Development",
        region: "Australia",
        context: "Listed under Website Development Projects in résumé",
        availabilityNote: "External domain (verify availability on visit)",
        verifiedSummary:
          "Website development project delivered for an Australian business domain as part of professional WordPress and digital marketing work.",
        palette: {
          bg: "#EFF4F1",
          accent: "#123D32",
          chip: "#DCE8E0",
        },
      },
      {
        id: "ampio-concetto",
        number: "02",
        name: "Ampio Concetto",
        displayUrl: "www.ampioconcetto.in",
        url: "https://www.ampioconcetto.in",
        category: "Website Development",
        region: "India",
        context: "Listed under Website Development Projects in résumé",
        availabilityNote: "External domain (may restrict automated requests)",
        verifiedSummary:
          "Website development project created for Ampio Concetto, included in Ranjith R's documented portfolio of business websites.",
        palette: {
          bg: "#F4F1EA",
          accent: "#5A4A35",
          chip: "#EAE2D3",
        },
      },
      {
        id: "dr-van-bud",
        number: "03",
        name: "Dr Van Bud",
        displayUrl: "www.drvanbud.com.au",
        url: "https://www.drvanbud.com.au",
        category: "Website Development",
        region: "Australia",
        context: "Listed under Website Development Projects in résumé",
        availabilityNote: "Live domain (currently showing placeholder/test state)",
        verifiedSummary:
          "Australian website development project listed in Ranjith R's résumé, built during agency/client website delivery.",
        palette: {
          bg: "#EDF2F4",
          accent: "#214955",
          chip: "#D7E3E7",
        },
      },
      {
        id: "dk-sports",
        number: "04",
        name: "DK Sports Charitable Trust",
        displayUrl: "www.dksportscharitabletrust.com",
        url: "https://www.dksportscharitabletrust.com",
        category: "Website Development",
        region: "India",
        context: "Listed under Website Development Projects in résumé",
        availabilityNote: "External domain (verify availability on visit)",
        verifiedSummary:
          "Website development project built for DK Sports Charitable Trust, documented in Ranjith R's résumé.",
        palette: {
          bg: "#F1F3EE",
          accent: "#244C3C",
          chip: "#DFEAD9",
        },
      },
    ] satisfies WebsiteProject[],
  },
  brands: {
    eyebrow: "PROFESSIONAL COLLABORATIONS",
    heading: "Experience Across Diverse Businesses.",
    description:
      "Brands and internal initiatives supported across full-time digital marketing roles in IT services, healthcare, wellness, retail, and energy.",
    items: [
      {
        name: "Manchala Foundation",
        employer: "Smart Data IT Solution Pvt. Ltd.",
        period: "2025 – Present",
        scope: "Campaign Creatives, SEO & Social Content",
      },
      {
        name: "Smartdata Global Center",
        employer: "Smart Data IT Solution Pvt. Ltd.",
        period: "2025 – Present",
        scope: "Recruitment Marketing, Paid Ads & LinkedIn",
      },
      {
        name: "PujaNPujari",
        employer: "Dalvkot Utility Enterprises — Vydehi Hospital",
        period: "2023 – 2025",
        scope: "SEO Strategy, Paid Campaigns & Marketplaces",
      },
      {
        name: "Vindoos",
        employer: "Dalvkot Utility Enterprises — Vydehi Hospital",
        period: "2023 – 2025",
        scope: "Performance Ads & Social Media Marketing",
      },
      {
        name: "SBSKM",
        employer: "Dalvkot Utility Enterprises — Vydehi Hospital",
        period: "2023 – 2025",
        scope: "Multi-Brand Social & Paid Media Support",
      },
      {
        name: "DVT Pharma",
        employer: "Dalvkot Utility Enterprises — Vydehi Hospital",
        period: "2023 – 2025",
        scope: "Google Ads & Brand Digital Marketing",
      },
      {
        name: "DVT Biofuel",
        employer: "Dalvkot Utility Enterprises — Vydehi Hospital",
        period: "2023 – 2025",
        scope: "Digital Campaigns & Brand Consistency",
      },
      {
        name: "Vymak",
        employer: "Dalvkot Utility Enterprises — Vydehi Hospital",
        period: "2023 – 2025",
        scope: "Keyword Research & Organic SEO Strategy",
      },
    ] satisfies BrandCollaboration[],
  },
  experience: {
    eyebrow: "MY PROFESSIONAL JOURNEY",
    heading: "Experience & Impact.",
    description:
      "Over five years of progressive hands-on experience executing SEO, paid advertising, marketplace growth, and website projects.",
    items: [
      {
        id: "smart-data",
        company: "Smart Data IT Solution Pvt. Ltd.",
        location: "Hyderabad — Remote",
        period: "2025 – Present",
        role: "Digital Marketing Executive",
        projects: ["Manchala Foundation", "Smartdata Global Center"],
        responsibilities: [
          "Collaborate with US onsite and offshore stakeholders to define project scopes, incorporate feedback, and deliver multiple design requests on time.",
          "Contribute creative concepts for Meta Ads, Google Ads and recruitment marketing campaigns to increase brand awareness and attract qualified leads.",
          "Develop high-engagement social media creatives, LinkedIn carousels and marketing materials in Canva while maintaining consistent brand messaging.",
          "Support online visibility through blog content, website updates and on-page SEO best practices.",
          "Use ChatGPT, Google Gemini and AI-assisted content creation and marketing tools.",
        ],
      },
      {
        id: "dalvkot",
        company: "Dalvkot Utility Enterprises Private Limited — Vydehi Hospital",
        location: "Bangalore",
        period: "July 2023 – 2025",
        durationNote: "2 Yr 3 Months",
        role: "Digital Marketing Executive",
        projects: [
          "PujaNPujari",
          "Vindoos",
          "SBSKM",
          "DVT Pharma",
          "DVT Biofuel",
          "Vymak",
        ],
        responsibilities: [
          "Manage Google Search, Display, Video and Performance Max advertising campaigns alongside Facebook and Instagram advertising initiatives.",
          "Develop and implement SEO strategies for brands including Vymak and PujaNPujari, covering keyword research and optimization.",
          "Manage e-commerce product listings, SEO optimization, and inventory uploads across Meesho, JioMart, Flipkart and Amazon.",
          "Coordinate social media marketing across multiple brands, ensuring consistent branding and growth.",
        ],
      },
      {
        id: "digiskilltech",
        company: "Digiskilltech & CADD Centre, Synergy",
        location: "Bangalore",
        period: "March 2022 – June 2023",
        durationNote: "1 Year 4 Months",
        role: "Digital Marketing Specialist",
        responsibilities: [
          "Manage end-to-end Google Ads, SEO, social media marketing and lead-generation campaigns.",
          "Create WordPress websites for Australian and local clients.",
          "Increase website traffic by 40% through content marketing and link-building strategies.",
          "Conduct A/B testing, audience targeting, campaign planning and ad creative optimization across Meta and Google Ads.",
          "Manage SMS, WhatsApp and email marketing while assisting clients in growing their businesses online.",
        ],
        highlightMetric: {
          value: "+40%",
          label: "Verified Website Traffic Growth",
          detail:
            "Achieved through sustained content marketing and link-building strategies for client web properties.",
        },
      },
      {
        id: "fairdinkum",
        company: "Fairdinkum Business Services Private Limited",
        location: "Bangalore",
        period: "September 2021 – February 2022",
        durationNote: "6 Months",
        role: "Digital Marketing Executive",
        responsibilities: [
          "Conduct competitor analysis and keyword research aligned with business objectives.",
          "Implement SEO and digital marketing strategies to drive organic business growth.",
          "Manage social media creatives and advertising campaigns for Australian clients.",
          "Support company website development and strategic marketing efforts.",
          "Manage Google Ads campaigns and lead-generation initiatives.",
        ],
      },
    ] satisfies ExperienceItem[],
  },
  about: {
    eyebrow: "BEHIND THE STRATEGY",
    heading: "Curiosity. Strategy. Continuous Growth.",
    paragraphs: [
      "I'm Ranjith R, a digital marketing professional with over five years of experience across performance marketing, SEO, social media, e-commerce and website development.",
      "With an engineering background and professional training in digital marketing, I combine analytical thinking, creative problem-solving and practical marketing expertise to help businesses strengthen their online presence.",
      "My experience includes collaborating with international stakeholders, supporting diverse brands and developing marketing strategies aligned with business objectives.",
      "I believe effective digital marketing is built on understanding audiences, making informed decisions and continuously improving the customer experience.",
    ],
  },
  education: {
    eyebrow: "LEARNING & DEVELOPMENT",
    heading: "Academic & Professional Foundation.",
    degrees: [
      {
        degree: "Bachelor of Engineering — Electronics & Communication Engineering",
        institution: "Gnynanamani College of Engineering",
        location: "Namakkal, Tamil Nadu",
        completed: "2021",
      },
      {
        degree: "Professional Diploma in Digital Marketing (PDDM)",
        institution: "IPCS Global",
        location: "Salem, Tamil Nadu",
        completed: "2021",
      },
    ] satisfies EducationItem[],
    certifications: [
      {
        title: "First Aid & CPR Certification",
        issuer: "Vydehi Hospital, Bangalore",
      },
      {
        title: "District & Divisional Sports Certificate",
        issuer: "Government of Tamil Nadu",
      },
    ] satisfies CertificationItem[],
    technicalProjects: [
      {
        title: "Smart India Hackathon",
        year: "2019",
        detail:
          "Developed a self-charging energy recycling system (Govt. of India, sponsored by Bajaj).",
      },
      {
        title: "DC Generator Project",
        year: "2019",
        detail: "Implemented and presented at Gnynanamani College.",
      },
    ] satisfies TechnicalProjectItem[],
    languages: [
      { language: "Tamil", proficiency: "Native proficiency" },
      { language: "English", proficiency: "Professional proficiency" },
      { language: "Kannada", proficiency: "Basic understanding" },
      { language: "Hindi", proficiency: "Basic understanding" },
    ] satisfies LanguageItem[],
  },
  contactSection: {
    eyebrow: "LET'S CREATE SOMETHING MEANINGFUL",
    headingLine1: "Ready to grow your",
    headingLine2: "digital presence?",
    supportingText:
      "Let's connect and explore how digital strategy, creative marketing and performance-driven solutions can support your business goals.",
    ctaLabel: "Let's Connect",
  },
};
