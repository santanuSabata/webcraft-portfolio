// ── Projects Data ──────────────────────────────────────────────────────────
// Each entry: { name, status ('active'|'inactive'), link (url|null), img }
// Images reference the original ./image/ folder – users drop their assets there.
export const projects = [
  { name: "Elite Sports PK",             status: "active",   link: "https://elitesportspk.com/",                  img: "./projectimg/1.webp"  },
  { name: "Fit N Meet",                  status: "active",   link: "https://fitnmeet.com/",                        img: "./projectimg/30.webp" },
  { name: "Moun3D",                      status: "active",   link: "https://muon3d.com/",                          img: "./projectimg/48.webp" },
  { name: "Cognito AI",                  status: "inactive", link: null,                                           img: "./projectimg/46.webp" },
  { name: "The Taste Of Sages",          status: "active",   link: "https://sagesinternational.com/",              img: "./projectimg/47.webp" },
  { name: "Softicera",                   status: "active",   link: "https://softicera.com/",                       img: "./projectimg/4.webp"  },
  { name: "Thumbsup Digital",            status: "active",   link: "https://thumbsupdigital.com/",                 img: "./projectimg/5.webp"  },
  { name: "Mehrmas Pret",               status: "active",   link: "https://mehrmaspret.com/",                     img: "./projectimg/2.webp"  },
  { name: "Madni Taxi",                  status: "active",   link: "https://madnitaxi.com/",                       img: "./projectimg/3.webp"  },
  { name: "Nsol BPO Ecommerce",         status: "active",   link: "https://nsolsharecenter.com/nsol-ecommerce/",  img: "./projectimg/6.webp"  },
  { name: "The Master Fabric",           status: "active",   link: "https://themasterfabric.com/",                 img: "./projectimg/7.webp"  },
  { name: "7 Star Safari",              status: "active",   link: "https://7starsafari.com/",                     img: "./projectimg/8.webp"  },
  { name: "Sky Companion",              status: "active",   link: "https://www.skycompanion.co.uk/",              img: "./projectimg/9.webp"  },
  { name: "Fitness Evolution",           status: "active",   link: "https://fitnessevo.co.uk/",                    img: "./projectimg/10.webp" },
  { name: "Humanity Care Relief",        status: "active",   link: "https://hcr.org.uk/",                          img: "./projectimg/11.webp" },
  { name: "Akram AID",                   status: "active",   link: "https://www.akramaid.org/",                    img: "./projectimg/12.webp" },
  { name: "Islamic Welfare Trust",       status: "active",   link: "https://www.islamicwelfaretrust.org/",         img: "./projectimg/13.webp" },
  { name: "Dabbagh Welfare Trust",       status: "active",   link: "https://dabbaghwelfare.org/",                  img: "./projectimg/14.webp" },
  { name: "Unite 4 Humanity",            status: "active",   link: "https://u4h.org.uk/",                          img: "./projectimg/15.webp" },
  { name: "White Field Estate Agents",   status: "active",   link: "https://www.whitefieldestateagents.co.uk/",   img: "./projectimg/16.webp" },
  { name: "DMV Mortgage Loans",          status: "active",   link: "https://dmvmortgageloans.com/",                img: "./projectimg/17.webp" },
  { name: "Stanford Insurance",          status: "active",   link: "https://stanford-insurance.com/",              img: "./projectimg/18.webp" },
  { name: "Insim Homes",                 status: "active",   link: "https://insimhomes.com/",                      img: "./projectimg/19.webp" },
  { name: "Ramos Realty",               status: "active",   link: "https://ramosrealty.pro/",                     img: "./projectimg/20.webp" },
  { name: "Sellers First Home Solutions",status: "active",   link: "https://sellersfirsthomesolutions.com/",       img: "./projectimg/21.webp" },
  { name: "Xfinite Capital",             status: "active",   link: "https://xfinitecapital.com/",                  img: "./projectimg/22.webp" },
  { name: "Danielle Eddy Olsen",         status: "active",   link: "https://danielleeddyolsen.com/",               img: "./projectimg/23.webp" },
  { name: "NV Realtyrx",                status: "active",   link: "https://nvrealtyrx.com/",                      img: "./projectimg/24.webp" },
  { name: "Passive Profit Advisors",    status: "active",   link: "https://passiveprofitadvisors.com/",           img: "./projectimg/25.webp" },
  { name: "M Raza Abbas",               status: "active",   link: "https://mrazaabbas.com/",                      img: "./projectimg/26.webp" },
  { name: "Renouveles",                  status: "active",   link: "https://renouveles.com/",                      img: "./projectimg/27.webp" },
  { name: "TNJ Tax Solutions",           status: "active",   link: "https://tnjtaxsoultions.com/",                 img: "./projectimg/28.webp" },
  { name: "Sedona Laundry",             status: "active",   link: "https://sedonalaundry.com/",                   img: "./projectimg/29.webp" },
  { name: "Infuziv",                     status: "active",   link: "https://infuziv.com/",                         img: "./projectimg/31.webp" },
  { name: "Sean Li 4 Temple City",       status: "active",   link: "http://seanli4templecity.org/",                img: "./projectimg/44.webp" },
  { name: "Anna Stophlet",              status: "active",   link: "https://annastophlet.com/",                    img: "./projectimg/49.webp" },
  { name: "806 Evict",                  status: "active",   link: "https://806evict.com/",                        img: "./projectimg/50.webp" },
  { name: "Freedom Tax Online",          status: "active",   link: "https://freedomtaxonline.com/",                img: "./projectimg/51.webp" },
  { name: "All Island Management",       status: "active",   link: "https://allislandmanagement.com/",             img: "./projectimg/52.webp" },
  // Inactive
  { name: "SAGES International",        status: "inactive", link: null, img: "./projectimg/32.webp" },
  { name: "Techeco Solutions LLC",       status: "inactive", link: null, img: "./projectimg/33.webp" },
  { name: "A Class Fencing",            status: "inactive", link: null, img: "./projectimg/34.webp" },
  { name: "Med Tech",                   status: "inactive", link: null, img: "./projectimg/45.webp" },
  { name: "Digital Sparki",             status: "inactive", link: null, img: "./projectimg/35.webp" },
  { name: "Himalayan Top Water",         status: "inactive", link: null, img: "./projectimg/36.webp" },
  { name: "Sign Zons",                  status: "inactive", link: null, img: "./projectimg/37.webp" },
  { name: "The Color Canvas",           status: "inactive", link: null, img: "./projectimg/38.webp" },
  { name: "Dream Everest Garments",     status: "inactive", link: null, img: "./projectimg/39.webp" },
  { name: "Belleza Hair Skin Care",     status: "inactive", link: null, img: "./projectimg/40.webp" },
  { name: "Daduupk",                    status: "inactive", link: null, img: "./projectimg/41.webp" },
  { name: "Fatima Textile",             status: "inactive", link: null, img: "./projectimg/42.webp" },
  { name: "MDM Security Guard Limited", status: "inactive", link: null, img: "./projectimg/43.webp" },
]

// ── Skills ─────────────────────────────────────────────────────────────────
export const skills = [
"WordPress","WordPress VIP","Elementor Pro", "WooCommerce",  "Shopify", "Webflow","PHP", "MySQL", "React.js","Node.js",
 "HTML5 & CSS3", "JavaScript (ES6+)",  "UI/UX Design", "Figma", "GSAP", "Framer Motion",
 "Tailwind CSS", "Bootstrap",  "Git & GitHub", "SEO Optimization", "Google Analytics",
]

// ── Nav links ───────────────────────────────────────────────────────────────
export const navLinks = [
  { label: "About",  href: "#about"    },
  { label: "Skills", href: "#skills"   },
  { label: "Experience", href: "#experience"},
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact",  href: "#contact"  },
]



// ── Experience data ───────────────────────────────────────────────────────────────
export const experienceData = [
  {
    year: "2023 – Present",
    role: "Team Leader – WordPress",
    company: "iAmaze Consultant",
    location: "Gurugram, India",
    side: "left",
    bullets: [
      "Shipped 500+ WordPress & WooCommerce projects end-to-end, holding a 95%+ on-time delivery rate.",
      "Drove a 40–60% improvement in page load performance; average load time reduced to under 2 seconds.",
      "Engineered 50+ custom themes and plugins; zero critical post-launch defects.",
      "Executed 500+ code reviews, reducing team bug rate by 25%.",
      "Grew team capability from 4 to 12 developers; reduced onboarding time by 35%."
    ]
  },
  {
    year: "2020 – 2023",
    role: "Sr. WordPress Developer",
    company: "Mpower It Services",
    location: "Ahmedabad, India",
    side: "right",
    bullets: [
      "Delivered 15+ major product launches on schedule with a zero-overrun record.",
      "Optimised site performance by up to 30% through image pipelines and query refactoring.",
      "Reduced bugs by 25% via structured peer review and pre-deployment testing.",
      "Mentored junior developers; team productivity grew 20% within two quarters.",
      "Enhanced security posture, cutting vulnerability exposure by 20–30%."
    ]
  },
  {
    year: "2013 – 2020",
    role: "Web Developer - AML Compliance",
    company: "Online Infocom Pvt. Ltd",
    location: "Ahmedabad, India",
    side: "left",
    bullets: [
      "Developed and maintained responsive websites using WordPress, HTML, CSS, JS, and PHP.",
      "Designed and implemented custom themes and plugins based on business requirements.",
      "Optimized website performance and scalability for better UX and SEO.",
      "Ensured website security by implementing regular updates and vulnerability fixes."
    ]
  },
  {
    year: "2008 – 2013",
    role: "Senior Software Engineer",
    company: "Compaq Software Pvt. Ltd",
    location: "Surat, India",
    side: "right",
    bullets: [
      "Installed, configured, and maintained enterprise desktop applications.",
      "Resolved 98% of technical issues on first contact.",
      "Implemented system optimizations improving performance by 20%.",
      "Conducted user training sessions to improve system adoption."
    ]
  }
]

// ── skillCategories data ───────────────────────────────────────────────────────────────
export const skillCategories = [
  {
    title: "WordPress & WP Dev",
    skills: [
      { name: "Custom Theme", level: 95 },
      { name: "Plugins", level: 90 },
      { name: "WooCommerce", level: 92 },
      { name: "Headless CMS", level: 98 },
      { name: "Elementor", level: 91 },
      { name: "Gutenberg", level: 93 },
      { name: "WPBakery", level: 95 },
    ]
  },
  {
    title: "Performance",
    skills: [
      { name: "WP Rocket", level: 85 },
      { name: "GTmetrix", level: 80 },
      { name: "CDN", level: 82 },
      { name: "Lazy Load", level: 86 },
      { name: "DB Optimisation", level: 89 },
      { name: "Sub-2s Load Times", level: 90 },
    ]
  },
  {
    title: "Security & Compliance",
    skills: [
      { name: "Wordfence", level: 90 },
      { name: "Role Hardening", level: 88 },
      { name: "Vulnerability Auditing", level: 85 },
      { name: "SSL", level: 89 },
      { name: "CSRF / SQL Injection", level: 95 },
      { name: "Git Version Control", level: 98 },
    ]
  },
  {
    title: "Front-End",
    skills: [
      { name: "JavaScript / TypeScript", level: 95 },
      { name: "React.js", level: 90 },
      { name: "Angular", level: 75 },
      { name: "HTML5 / CSS3", level: 91 },
      { name: "Tailwind CSS", level: 85 },
      { name: "Bootstrap", level: 82 },
    ]
  },
  {
    title: "Project / Team Mgmt.",
    skills: [
      { name: "Agile / Scrum", level: 95 },
      { name: "JIRA", level: 85 },
      { name: "Sprint Planning", level: 90 },
      { name: "Team Leadership", level: 75 },
    ]
  },
  {
    title: "AI Tools",
    skills: [
      { name: "ChatGPT / Claude", level: 95 },
      { name: "Gemini", level: 90 },
      { name: "GitHub Copilot", level: 75 },
      { name: "Loveable", level: 75 },
      { name: "Gogole Studio", level: 75 },
      { name: "Claude", level: 85 },
    ]
  }
]



// ── Services data ───────────────────────────────────────────────────────────────
export const servicesData = [
  {
    title: "Custom WordPress Theme Development",
    description: "UI/UX Optimization for WordPress Sites, Landing Page Design & Development, Website Redesign & Revamp.",
    icon: '<Rocket className="w-7 h-7 text-white" />',
  },
  {
    title: "Custom Plugin Development",
    description: "Leading organization-wide digital initiatives that modernize processes, enhance customer experience, and drive efficiency.",
    icon: '<RefreshCw className="w-7 h-7 text-white" />',
  },
  {
    title: "WordPress Website Development",
    description: "Strategic planning and execution of cloud migration programs on AWS and Azure, ensuring minimal disruption and maximum ROI.",
    icon: '<Cloud className="w-7 h-7 text-white" />',
  },
  {
    title: "Headless WordPress (React / API)",
    description: "Establishing robust GRC frameworks including ISO 27001, CISM compliance, and enterprise risk management strategies.",
    icon: '<ShieldCheck className="w-7 h-7 text-white" />',
  }
]



// ── Certifications data ───────────────────────────────────────────────────────────────
export const certifications = [
  { title: "WDC – WordPress Developer Certification", issuer: "Udemy", highlighted: true },
  { title: "WATD – Advanced WordPress Theme Development", issuer: "Udemy", highlighted: true },
  { title: "WDC WooCommerce Development Certification", issuer: "Udemy", highlighted: false },
  { title: "WSPO WordPress Security & Performance Optimization", issuer: "Udemy", highlighted: true },
  { title: "Advanced WordPress Debugging Certificate", issuer: "W VIP Learn", highlighted: true },
  { title: "Enterprise WordPress Security Certificate", issuer: "W VIP Learn", highlighted: true },
];

export const achievements = [
  "Delivered 500+ WordPress and WooCommerce projects for global clients, maintaining a 95%+ on-time delivery rate.",
  "Improved website performance by 40–60%, reducing average page load time to under 2 seconds.",
  "Increased eCommerce conversion rates by 20–30% through UX optimization and performance enhancements.",
  "Led and mentored a team of 5–10 developers, improving productivity and code quality by 30%.",
  "Successfully handled multiple concurrent projects (5–8 at a time) without compromising quality.",
  "Reduced website security vulnerabilities, resulting in zero major security incidents."
];


// ── Testmonials data ───────────────────────────────────────────────────────────────

export const testimonialsData = [
  {
    name: "James Chen",
    role: "CTO, Tech Corporation",
    quote: "Santanu's leadership in our cloud migration project was exceptional. He managed a complex multi-phase program with clarity and precision, delivering ahead of schedule.",
    rating: 5
  },
  {
    name: "Priya Sharma",
    role: "Director of IT, Government Agency",
    quote: "Working with Santanu on the e-Governance platform was a game-changer. His ability to navigate stakeholder dynamics while maintaining technical excellence is remarkable.",
    rating: 5
  },
  {
    name: "Michael Brooks",
    role: "VP Engineering, FinTech Startup",
    quote: "Santanu brought order to chaos. His structured approach to program management transformed our delivery capabilities and improved our team's velocity by 30%.",
    rating: 5
  },
  {
    name: "Levi Bondec",
    role: "CEO Engineering, FinTech Startup",
    quote: "Santanu brought order to chaos. His structured approach to program management transformed our delivery capabilities and improved our team's velocity by 30%.",
    rating: 5
  }
]