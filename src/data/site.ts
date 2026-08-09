export const COMPANY = {
  name: "SHELIYA",
  tagline: "Engineering Digital Excellence",
  founded: 2025,
  email: "hello@sheliya.com",
  sales: "sales@sheliya.com",
  phone: "+91 85918 11232",
  altPhone: "+91 98337 93375",
  address: "Western Park, Kashimira, Mira Road (E), Thane, Maharashtra 401107, India",
   offices: [
    {
      city: "Mira Road, India",
      line: "Western Park, Kashimira, Mira Road (E), Thane — 401107",
      phone: "+91 85918 11232",
    },
  ],
  hours: "Mon – Fri, 9:30 AM – 7:00 PM IST",
};

export const STATS = [
  { value: "2025", label: "Founded" },
  { value: "10+", label: "Projects Delivered" },
  { value: "5+", label: "Digital Solutions" },
  { value: "100%", label: "Commitment to Quality" },
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: string;
  overview: string[];
  offerings: { title: string; text: string }[];
  tech: string[];
  deliverables: string[];
  engagement: string;
  faqs: { q: string; a: string }[];
};


export const SERVICES: Service[] = [
  {
    slug: "web-design",
    title: "Web Design",
    icon: "Palette",
    short:
      "Modern, responsive and conversion-focused website designs built around your brand and audience.",

    overview: [
      "We design websites that are more than visually attractive — they are structured to communicate your brand clearly, guide visitors naturally and create a strong digital first impression.",
      "From landing pages and business websites to complete digital experiences, we focus on clean interfaces, responsive layouts, intuitive navigation and a design system that stays consistent across every screen."
    ],

    offerings: [
      {
        title: "Business & Corporate Websites",
        text:
          "Professional website designs for companies, agencies, startups and growing businesses that need a strong and credible online presence."
      },
      {
        title: "Landing Page Design",
        text:
          "Focused landing pages designed around a specific goal — generating leads, promoting a service, launching a product or driving conversions."
      },
      {
        title: "UI/UX Design",
        text:
          "User-focused interfaces with clear information architecture, intuitive navigation and smooth experiences across desktop, tablet and mobile."
      },
      {
        title: "Website Redesign",
        text:
          "Modernise an outdated website with a cleaner visual system, better user experience, improved responsiveness and stronger conversion paths."
      }
    ],

    tech: [
      "Figma",
      "Adobe XD",
      "Photoshop",
      "Illustrator",
      "HTML",
      "CSS",
      "JavaScript"
    ],

    deliverables: [
      "Website wireframes",
      "High-fidelity UI designs",
      "Responsive design layouts",
      "Design system",
      "Developer-ready design files"
    ],

    engagement:
      "Fixed-scope design project, redesign engagement or ongoing design support",

    faqs: [
      {
        q: "Do you design websites for mobile as well?",
        a:
          "Yes. Every website design is planned for desktop, tablet and mobile so the experience remains consistent across different screen sizes."
      },
      {
        q: "Can you redesign my existing website?",
        a:
          "Yes. We can redesign an existing website while improving its visual appearance, structure, usability and overall user experience."
      }
    ]
  },

  {
    slug: "web-development",
    title: "Web Development",
    icon: "Globe",
    short:
      "Fast, scalable and responsive websites developed with modern technologies and clean architecture.",

    overview: [
      "We develop websites that combine strong design with reliable technology. From company websites and landing pages to complex business platforms, every project is built around performance, responsiveness and maintainability.",
      "Whether you already have a design or need us to handle both design and development, we turn ideas into production-ready digital experiences that work smoothly across devices."
    ],

    offerings: [
      {
        title: "Business Websites",
        text:
          "Fast and professional websites for businesses, agencies, startups, consultants and service providers."
      },
      {
        title: "Corporate & Brand Websites",
        text:
          "Scalable websites designed to communicate your company's services, expertise, credibility and brand identity."
      },
      {
        title: "Landing Pages",
        text:
          "High-converting landing pages built for campaigns, products, services, lead generation and marketing initiatives."
      },
      {
        title: "Custom Website Development",
        text:
          "Custom-coded websites tailored to your exact business requirements instead of relying on unnecessary templates."
      }
    ],

    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Next.js",
      "Node.js",
      "MongoDB",
      "Firebase"
    ],

    deliverables: [
      "Responsive website",
      "Clean source code",
      "Contact & lead forms",
      "SEO-ready structure",
      "Deployment & launch support"
    ],

    engagement:
      "Fixed-scope project, milestone-based development or ongoing development support",

    faqs: [
      {
        q: "Can you develop from an existing design?",
        a:
          "Yes. You can provide your Figma or other design files and we can convert them into a responsive, production-ready website."
      },
      {
        q: "Can you maintain the website after launch?",
        a:
          "Yes. We can provide ongoing maintenance, updates, improvements and technical support after the initial launch."
      }
    ]
  },

  {
    slug: "ecommerce",
    title: "E-Commerce",
    icon: "ShoppingCart",
    short:
      "Complete e-commerce solutions built to help businesses sell products online and manage their digital store.",

    overview: [
      "We build e-commerce platforms that bring your products, customers, orders and business operations together in one seamless experience.",
      "From a focused online store to a custom commerce platform, we build the storefront and supporting systems around your products, business model and operational requirements."
    ],

    offerings: [
      {
        title: "Online Stores",
        text:
          "Professional e-commerce websites with product catalogues, categories, search, cart, checkout and customer accounts."
      },
      {
        title: "Custom E-Commerce Platforms",
        text:
          "Fully customised commerce experiences designed around unique product structures, business rules and customer journeys."
      },
      {
        title: "Payment Integration",
        text:
          "Secure payment gateway integration supporting popular payment methods and transaction workflows."
      },
      {
        title: "E-Commerce Admin Panels",
        text:
          "Centralised dashboards for managing products, inventory, customers, orders, offers and other store operations."
      }
    ],

    tech: [
      "React",
      "Next.js",
      "Node.js",
      "MongoDB",
      "Firebase",
      "Razorpay",
      "Stripe",
      "Cloudinary"
    ],

    deliverables: [
      "E-commerce storefront",
      "Product management",
      "Shopping cart & checkout",
      "Payment integration",
      "Admin dashboard"
    ],

    engagement:
      "Fixed-scope e-commerce build, custom development or ongoing store support",

    faqs: [
      {
        q: "Can you build a completely custom online store?",
        a:
          "Yes. We can build the storefront, backend, database, payment flow and administration system around your specific requirements."
      },
      {
        q: "Can I manage products and orders myself?",
        a:
          "Yes. We can provide an admin panel through which your team can manage products, orders, customers, inventory and other store operations."
      }
    ]
  },

  {
    slug: "saas",
    title: "SaaS Development",
    icon: "Cloud",
    short:
      "Custom SaaS products designed, developed and structured for recurring users, subscriptions and long-term growth.",

    overview: [
      "We build SaaS products that turn business ideas into usable software platforms. From MVPs to feature-rich web products, we focus on creating a strong foundation that can evolve as your user base grows.",
      "Our SaaS development approach covers the complete product experience — authentication, user roles, dashboards, subscriptions, business logic, administration and integrations."
    ],

    offerings: [
      {
        title: "SaaS MVP Development",
        text:
          "Turn your product idea into a focused minimum viable product that can be launched, tested and improved with real users."
      },
      {
        title: "Custom SaaS Platforms",
        text:
          "Build complete web-based software products with user accounts, dashboards, workflows, permissions and business logic."
      },
      {
        title: "Subscription & Billing",
        text:
          "Subscription plans, payment flows, billing logic and account management for recurring-revenue products."
      },
      {
        title: "SaaS Admin Panels",
        text:
          "Powerful administration dashboards for managing users, subscriptions, content, analytics and platform operations."
      }
    ],

    tech: [
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "Firebase",
      "Razorpay"
    ],

    deliverables: [
      "Product architecture",
      "Authentication & user management",
      "User dashboards",
      "Admin dashboard",
      "Deployment-ready application"
    ],

    engagement:
      "MVP development, milestone-based product development or long-term product partnership",

    faqs: [
      {
        q: "Can you build a SaaS product from just an idea?",
        a:
          "Yes. We can help turn your idea into a structured product by defining the core features, user flows and technical requirements before development begins."
      },
      {
        q: "Can the SaaS product support multiple types of users?",
        a:
          "Yes. We can implement role-based access and different dashboards or permissions based on your business requirements."
      }
    ]
  },

  {
    slug: "erp",
    title: "ERP Solutions",
    icon: "Building2",
    short:
      "Custom ERP systems that connect business operations, data and workflows through one central platform.",

    overview: [
      "We develop ERP solutions that help businesses manage their core operations from a single system instead of relying on disconnected tools and spreadsheets.",
      "From sales and inventory to employees, customers, reports and internal workflows, we structure the platform around how your business actually operates."
    ],

    offerings: [
      {
        title: "Custom ERP Development",
        text:
          "ERP platforms designed around your company's specific departments, workflows, processes and reporting requirements."
      },
      {
        title: "Inventory & Stock Management",
        text:
          "Track products, stock levels, purchases, sales, movements and inventory-related operations from one system."
      },
      {
        title: "Sales & Purchase Management",
        text:
          "Manage quotations, orders, purchases, invoices and related business workflows through a central platform."
      },
      {
        title: "Reports & Admin Dashboard",
        text:
          "Centralised dashboards and reports that give management a clearer view of business activity and performance."
      }
    ],

    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "Firebase",
      "REST APIs"
    ],

    deliverables: [
      "ERP architecture",
      "Role-based access",
      "Business modules",
      "Admin dashboard",
      "Reports & data management"
    ],

    engagement:
      "Module-based development, custom ERP project or ongoing enhancement",

    faqs: [
      {
        q: "Can the ERP be customised for our business?",
        a:
          "Yes. The ERP can be structured around your company's departments, workflows, permissions, data and operational requirements."
      },
      {
        q: "Can we add more modules later?",
        a:
          "Yes. We recommend building ERP systems in a modular way so additional features and departments can be introduced as your business grows."
      }
    ]
  },

  {
    slug: "crm",
    title: "CRM Development",
    icon: "Users",
    short:
      "Custom CRM systems that help businesses manage leads, customers, sales pipelines and relationships.",

    overview: [
      "We build CRM platforms that give teams a structured way to manage leads, customer information, sales activities and follow-ups from one place.",
      "Instead of forcing your business into a generic CRM, we can create workflows and dashboards around the way your sales and customer teams actually work."
    ],

    offerings: [
      {
        title: "Lead Management",
        text:
          "Capture, organise, assign and track leads through custom stages and sales workflows."
      },
      {
        title: "Customer Management",
        text:
          "Maintain centralised customer profiles, communication history, activities and important relationship data."
      },
      {
        title: "Sales Pipeline",
        text:
          "Visualise opportunities through different stages and give your team a clearer view of active and upcoming deals."
      },
      {
        title: "CRM Dashboard & Reports",
        text:
          "Track leads, conversions, sales activity and team performance through focused dashboards and reports."
      }
    ],

    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "Firebase",
      "REST APIs"
    ],

    deliverables: [
      "CRM architecture",
      "Lead management system",
      "Customer database",
      "Sales pipeline",
      "Reports & dashboards"
    ],

    engagement:
      "Custom CRM development, module-based implementation or ongoing enhancement",

    faqs: [
      {
        q: "Can you customise the CRM to our sales process?",
        a:
          "Yes. Lead stages, user roles, fields, workflows, dashboards and other CRM features can be designed around your sales process."
      },
      {
        q: "Can we migrate existing customer data?",
        a:
          "Yes. Existing customer and lead data can be reviewed, structured and migrated into the new CRM based on the available data format."
      }
    ]
  },

  {
    slug: "web-applications",
    title: "Web Applications",
    icon: "LayoutDashboard",
    short:
      "Custom web applications built to solve specific business problems, automate workflows and simplify operations.",

    overview: [
      "We develop custom web applications for businesses that need more than a traditional website. These applications can be internal tools, customer portals, management systems, dashboards or completely custom digital products.",
      "Every application is designed around the users, workflows and business rules that make your product unique, with a focus on usability, performance and scalability."
    ],

    offerings: [
      {
        title: "Custom Business Applications",
        text:
          "Purpose-built web applications for managing specific business processes, teams, operations and workflows."
      },
      {
        title: "Customer & Partner Portals",
        text:
          "Secure portals where customers, vendors or partners can access information, submit requests and manage their activities."
      },
      {
        title: "Dashboards & Management Systems",
        text:
          "Interactive dashboards that bring important business data, operations and controls into one central interface."
      },
      {
        title: "Workflow Automation",
        text:
          "Digitise repetitive manual processes with structured workflows, role-based actions and automated business logic."
      }
    ],

    tech: [
      "React",
      "Next.js",
      "JavaScript",
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "Firebase"
    ],

    deliverables: [
      "Application architecture",
      "User authentication",
      "Custom dashboards",
      "Role-based access",
      "Deployment & handover"
    ],

    engagement:
      "Fixed-scope application, milestone-based development or dedicated development",

    faqs: [
      {
        q: "What type of web applications can you build?",
        a:
          "We build custom dashboards, portals, management systems, workflow platforms, internal tools and other browser-based applications based on your business requirements."
      },
      {
        q: "Can the application integrate with other systems?",
        a:
          "Yes. Applications can be connected with external services and APIs when integration is required for your business workflow."
      }
    ]
  }
];



export const INDUSTRIES = [
  {
    name: "Retail & E-Commerce",
    text: "Digital storefronts, e-commerce platforms and business systems that help retailers sell, manage and grow online.",
    points: [
      "E-Commerce Websites",
      "Online Store Management",
      "Inventory & Order Systems",
    ],
  },

  {
    name: "Education & EdTech",
    text: "Web platforms and management systems that help educational institutes manage students, courses, operations and digital learning.",
    points: [
      "Education Management Systems",
      "Learning Platforms",
      "Student & Course Portals",
    ],
  },

  {
    name: "Real Estate & Property",
    text: "Digital platforms that help property businesses manage listings, leads, customers and day-to-day operations.",
    points: [
      "Property Listing Platforms",
      "Real Estate CRM",
      "Lead & Customer Management",
    ],
  },

  {
    name: "Healthcare & Clinics",
    text: "Web-based solutions that help clinics and healthcare businesses manage appointments, customers, records and internal operations.",
    points: [
      "Clinic Management Systems",
      "Appointment Platforms",
      "Patient & Customer Portals",
    ],
  },

  {
    name: "Professional Services",
    text: "Websites, CRMs and custom business applications that help service-based companies manage leads, customers and daily workflows.",
    points: [
      "Business Websites",
      "CRM Solutions",
      "Workflow Applications",
    ],
  },

  {
    name: "Manufacturing & Distribution",
    text: "Custom ERP, inventory and business applications designed to bring operational processes into one connected platform.",
    points: [
      "ERP Solutions",
      "Inventory Management",
      "Order & Operations Systems",
    ],
  },

  {
    name: "Hospitality & Food",
    text: "Digital platforms that help restaurants, hotels and hospitality businesses improve their online presence and manage operations.",
    points: [
      "Business & Restaurant Websites",
      "Online Ordering Platforms",
      "Management Systems",
    ],
  },

  {
    name: "Startups & New Businesses",
    text: "From an initial idea to a working digital product, we help startups build websites, SaaS products and custom applications.",
    points: [
      "SaaS MVP Development",
      "Startup Websites",
      "Custom Web Applications",
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  category: string;
  summary: string;
  image: string;
  metrics: { value: string; label: string }[];
  challenge: string;
  solution: string[];
  outcome: string;
  stack: string[];
  duration: string;
};


export const PROJECTS: Project[] = [
  {
    slug: "cashmitra",
    title: "Cashmitra — Financial Web Application",
    client: "Cashmitra",
    industry: "FinTech",
    category: "Web Application",
    summary:
      "A custom web application built to deliver a structured digital experience for Cashmitra and its users.",

    image: "work-3",

    metrics: [
      { value: "Web App", label: "Project Type" },
      { value: "Custom", label: "Built for Purpose" },
      { value: "End-to-End", label: "Development" },
    ],

    challenge:
      "Cashmitra required a dedicated web-based application rather than a simple informational website. The platform needed to present its functionality through a structured, responsive and user-friendly digital experience.",

    solution: [
      "Designed and developed a responsive web application around the product's specific requirements and user journeys.",
      "Created a structured interface that makes the platform easier to navigate and interact with across different devices.",
      "Implemented the required application logic and supporting functionality to turn the product requirements into a working web platform.",
      "Focused on maintainable architecture and a foundation that can support future improvements and feature expansion.",
    ],

    outcome:
      "Delivered a dedicated web application for Cashmitra, giving the business a purpose-built digital platform instead of relying on a conventional static website.",

    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JavaScript",
    ],

    duration: "Project-based development",
  },

  {
    slug: "solar-fight-night",
    title: "Solar Fight Night — Event Platform",
    client: "Solar Fight Night",
    industry: "Renewable Energy & Events",
    category: "Web Platform",
    summary:
      "A digital platform for a renewable-energy community event connecting industry leaders, sponsors, attendees and nonprofit initiatives.",

    image: "work-2",

    metrics: [
      { value: "18+", label: "Years of Events" },
      { value: "16K+", label: "Tickets Sold" },
      { value: "$1.87M", label: "Funds Raised" },
    ],

    challenge:
      "Solar Fight Night brings together leaders and professionals from the renewable energy industry while supporting nonprofit organisations focused on clean-energy access and climate solutions. The digital experience needed to communicate the event, showcase sponsors, support ticketing and keep the community engaged.",

    solution: [
      "Developed a modern event-focused web experience that presents the Solar Fight Night brand, mission and upcoming events clearly.",
      "Structured event information so visitors can discover upcoming events, previous experiences and important event details.",
      "Integrated a digital ticketing journey that allows attendees to secure their place and complete payment through supported payment methods.",
      "Created sections for sponsors, nonprofit organisations, testimonials, event history and community engagement.",
    ],

    outcome:
      "The platform provides Solar Fight Night with a central digital destination for promoting its events, engaging the renewable-energy community, supporting ticket sales and highlighting its nonprofit mission.",

    stack: [
      "React",
      "JavaScript",
      "Node.js",
      "REST APIs",
      "Payment Integration",
    ],

    duration: "Project-based development",
  },

  {
    slug: "freal-erp",
    title: "f'real — Business ERP System",
    client: "f'real",
    industry: "Food & Beverage",
    category: "ERP",
    summary:
      "A private ERP system developed to support business operations and internal management for a large food and beverage brand.",

    image: "work-1",

    metrics: [
      { value: "ERP", label: "System Type" },
      { value: "Private", label: "Internal Platform" },
      { value: "Custom", label: "Business Workflows" },
    ],

    challenge:
      "The business required a private internal system to manage operational workflows through a centralised platform rather than depending on disconnected processes and tools.",

    solution: [
      "Designed and developed a private ERP platform around the organisation's internal business requirements.",
      "Structured the system around role-based workflows so different users can access the information and functionality relevant to their responsibilities.",
      "Built management interfaces to bring operational information into a centralised digital environment.",
      "Developed the system with flexibility in mind so additional business requirements and modules can be introduced over time.",
    ],

    outcome:
      "Delivered a private ERP platform that provides a centralised environment for managing internal business operations and workflows.",

    stack: [
      "React",
      "Node.js",
      "Express",
      "Database",
      "REST APIs",
    ],

    duration: "Project-based development",
  },

  {
    slug: "sealventures-management-system",
    title: "SealVentures — Business Management System",
    client: "SealVentures India",
    industry: "Manufacturing & Engineering",
    category: "Web Application & Management System",
    summary:
      "A complete private management system developed for a mechanical engineering and manufacturing business to centralise its operational processes.",

    image: "abstract",

    metrics: [
      { value: "Full System", label: "Management Platform" },
      { value: "Private", label: "Business Operations" },
      { value: "Custom", label: "Built Around Workflow" },
    ],

    challenge:
      "SealVentures operates across precision engineering and manufacturing, with a broad product portfolio including mechanical seals, sealing components and support systems. The business needed a dedicated management platform to bring its internal processes into one place.",

    solution: [
      "Designed and developed a custom management system around the company's business and operational requirements.",
      "Created centralised management interfaces to organise business information and day-to-day operations.",
      "Structured the platform to support product and business data relevant to a manufacturing environment.",
      "Connected the management experience with the company's broader digital presence so the system could support internal operations alongside the public-facing website.",
    ],

    outcome:
      "Delivered a complete private management platform that gives SealVentures a centralised digital environment for managing its business operations.",

    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "REST APIs",
    ],

    duration: "Project-based development",
  },

  {
    slug: "qremsia",
    title: "Qremsia — Bakery Digital Platform",
    client: "Qremsia",
    industry: "Bakery & Food",
    category: "E-Commerce & Management System",
    summary:
      "A complete digital ecosystem for a bakery combining a customer-facing website with online ordering and an internal business management system.",

    image: "hero",

    metrics: [
      { value: "Online", label: "Ordering System" },
      { value: "360°", label: "Business Management" },
      { value: "Custom", label: "Digital Platform" },
    ],

    challenge:
      "Qremsia needed more than a simple bakery website. Alongside its public digital presence, the business required a system for managing online orders, employees, stock, inventory and other day-to-day operations.",

    solution: [
      "Designed and developed the customer-facing Qremsia website to present the bakery's products and brand digitally.",
      "Built an online ordering experience that allows customers to browse products and place orders digitally.",
      "Developed a private management system for handling orders, employees, stock and inventory.",
      "Centralised operational information so the business can manage different areas of its daily workflow through one system.",
    ],

    outcome:
      "Delivered a complete digital solution that connects Qremsia's customer-facing online presence with its internal business management, ordering and inventory workflows.",

    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Firebase",
      "Payment Integration",
    ],

    duration: "Project-based development",
  },

  {
    slug: "securezone",
    title: "SecureZone — Operations Web Application",
    client: "SecureZone",
    industry: "Security Services",
    category: "Web Application & ERP",
    summary:
      "A custom web application and ERP-style system designed to support operational requirements and provide a centralised management environment.",

    image: "about",

    metrics: [
      { value: "Web App", label: "Application Type" },
      { value: "ERP", label: "Management System" },
      { value: "Custom", label: "Business Solution" },
    ],

    challenge:
      "SecureZone required a dedicated digital system that could support its operational needs when required, rather than depending entirely on separate manual processes.",

    solution: [
      "Designed and developed a dedicated web application around SecureZone's operational requirements.",
      "Built an ERP-style management environment to organise important business information and workflows.",
      "Created a structured interface that allows authorised users to access and manage the functionality required by the organisation.",
      "Kept the system modular so additional operational features can be introduced as requirements evolve.",
    ],

    outcome:
      "Delivered a purpose-built web application and management platform that provides SecureZone with a centralised digital system for its operational requirements.",

    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "REST APIs",
    ],

    duration: "Project-based development",
  },
];



export const PROCESS = [
  { step: "01", title: "Discover", text: "Workshops, stakeholder interviews and technical audit. We map goals, constraints, users and success metrics before proposing anything.", output: "Discovery report, feature map, success metrics" },
  { step: "02", title: "Define", text: "Scope, architecture and estimate. You get a written plan with phases, assumptions, risks and a fixed commercial structure.", output: "Scope document, architecture, timeline, budget" },
  { step: "03", title: "Design", text: "Wireframes to high-fidelity screens, validated with prototype testing and delivered as a documented design system.", output: "Prototype, UI screens, design system" },
  { step: "04", title: "Build", text: "Two-week sprints with demos, staging access and a shared board. You see progress continuously, not at the end.", output: "Sprint demos, staging builds, code repository" },
  { step: "05", title: "Test", text: "Automated regression, manual QA, performance and security testing run in parallel with development, not after it.", output: "Test reports, performance benchmark, sign-off" },
  { step: "06", title: "Launch", text: "Staged rollout, monitoring, runbooks and team training. We stay hands-on through the first weeks in production.", output: "Production release, runbooks, monitoring" },
  { step: "07", title: "Scale", text: "Post-launch support, roadmap planning and iteration based on real usage data and business results.", output: "Support SLA, roadmap, monthly reporting" },
];

export const TESTIMONIALS = [
  { name: "Ananya Mehta", role: "COO, MediSync Health", text: "SHELIYA did the unglamorous work first — they sat in our clinics for a month before proposing anything. The platform they built reflects how our staff actually work, which is why adoption was painless.", rating: 5 },
  { name: "Daniel Okafor", role: "CTO, NorthVault Finance", text: "We had been burned by two agencies before. This team documented every decision, kept the estimate honest, and shipped a regulated lending platform on schedule. Rare combination.", rating: 5 },
  { name: "Priya Raghunathan", role: "Head of Digital, UrbanRoots", text: "Our replatform handled a 14x traffic spike on day one without a single alert. Mobile conversion has more than doubled since. They earned the second and third project.", rating: 5 },
  { name: "Marcus Feld", role: "VP Operations, FleetLine Logistics", text: "The dispatcher console changed how our operations floor works. Fuel spend is down nearly a fifth and our dispatchers stopped living on the phone.", rating: 5 },
  { name: "Sarah Whitmore", role: "Founder, BrightPath Education", text: "They pushed back on features we didn't need and that saved us close to three months. Completion rates are up 41% and teachers finally stopped complaining about admin.", rating: 5 },
  { name: "Rajiv Shah", role: "Group GM, HavenStay Hotels", text: "Direct bookings nearly doubled in a year. The commercial impact paid for the project several times over, and their team still joins our monthly review.", rating: 5 },
];

export const TEAM = [
  { name: "Harsh Sheliya", role: "Founder & CEO", bio: "Started SHELIYA in 2015 after a decade building enterprise platforms. Still reviews every project proposal personally.", initials: "HS" },
  { name: "Nikita Bansal", role: "Chief Technology Officer", bio: "Leads architecture across cloud, data and platform engineering. Previously scaled a payments platform to 40M users.", initials: "NB" },
  { name: "Arjun Desai", role: "Head of Design", bio: "Runs discovery and product design. Believes research is cheaper than rework, and has the case studies to prove it.", initials: "AD" },
  { name: "Meera Iyer", role: "Delivery Director", bio: "Owns delivery governance across 30+ concurrent engagements. Obsessive about honest status reporting.", initials: "MI" },
  { name: "Kabir Malhotra", role: "Head of Engineering", bio: "Guides the web and mobile practice, code standards and the internal engineering academy.", initials: "KM" },
  { name: "Sneha Kulkarni", role: "Head of QA", bio: "Built the automation practice from two testers to a 30-person quality organisation.", initials: "SK" },
  { name: "Rohan Pillai", role: "Growth & Marketing Lead", bio: "Runs SEO, content and paid programmes tied to client pipeline rather than impressions.", initials: "RP" },
  { name: "Ayesha Khan", role: "Client Partner", bio: "First point of contact for new engagements. Translates business goals into scoped, fundable projects.", initials: "AK" },
];

export const PACKAGES = [
  {
    name: "Starter",
    price: "₹1,45,000",
    priceNote: "one-time, from",
    best: "New businesses and focused launches",
    features: ["Up to 8 pages or screens", "Custom UI design", "Responsive build", "Basic SEO setup", "CMS for content edits", "30 days post-launch support"],
    timeline: "3–5 weeks",
    highlight: false,
  },
  {
    name: "Growth",
    price: "₹4,80,000",
    priceNote: "one-time, from",
    best: "Scaling companies with real product needs",
    features: ["Up to 25 pages or screens", "Discovery & UX research", "Custom design system", "API & third-party integrations", "Admin dashboard", "Analytics & SEO foundation", "QA automation on key flows", "90 days support"],
    timeline: "8–14 weeks",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    priceNote: "scoped after discovery",
    best: "Complex platforms and regulated industries",
    features: ["Unlimited scope, phased delivery", "Dedicated cross-functional pod", "Solution architecture & security review", "Cloud & DevOps setup", "Load and penetration testing", "Named delivery manager", "SLA-backed support"],
    timeline: "16+ weeks",
    highlight: false,
  },
];

export const RETAINERS = [
  { name: "Support Retainer", price: "₹65,000/mo", text: "Bug fixes, security patches, uptime monitoring and up to 20 hours of small changes." },
  { name: "Growth Retainer", price: "₹1,85,000/mo", text: "A part-time pod for continuous feature delivery, roughly 80 engineering hours a month." },
  { name: "Dedicated Team", price: "From ₹3,20,000/mo", text: "Full-time engineers, designers and QA working only on your roadmap, managed by us." },
];

export const CLIENTS = [
  "MediSync Health", "NorthVault Finance", "UrbanRoots Living", "FleetLine Logistics", "BrightPath Education",
  "HavenStay Hotels", "Corevance", "Altura Retail", "Nimbus Labs", "Vertex Manufacturing", "Solara Energy", "Kinetic Sports",
];

export const POSTS = [
  {
    slug: "choosing-tech-stack-2026",
    title: "How to Choose a Tech Stack You Won't Regret in Three Years",
    excerpt: "Most stack decisions fail on hiring and maintenance, not performance. A practical framework for choosing technology that ages well.",
    category: "Engineering",
    date: "12 July 2026",
    read: "8 min read",
    author: "Nikita Bansal",
    body: [
      "Teams usually pick a stack by benchmarking frameworks. Three years later, the regret is almost never about milliseconds — it's about not being able to hire, an abandoned library, or a build nobody understands.",
      "Start with hiring reality. If you cannot hire three competent developers for a technology in your city or timezone within a month, treat it as a risk regardless of technical merit. Popularity is a proxy for documentation, library support and answered questions.",
      "Next, evaluate the maintenance surface. Every dependency is a future upgrade. A framework with a predictable release cadence and clear migration guides costs less over five years than a faster one that breaks between minor versions.",
      "Then consider your actual load profile. Most business applications never approach the scale where framework performance is the bottleneck — database design, N+1 queries and unindexed columns are. Optimise the layer that will actually hurt you.",
      "Finally, write the decision down. A one-page record of what you chose, what you rejected and why saves the next team from re-litigating the same argument without context.",
    ],
  },
  {
    slug: "mvp-scope-discipline",
    title: "The MVP Scope Conversation Nobody Wants to Have",
    excerpt: "Cutting scope is not cutting quality. Here is how we decide what ships in version one and what deliberately waits.",
    category: "Product",
    date: "28 June 2026",
    read: "6 min read",
    author: "Arjun Desai",
    body: [
      "Every MVP starts lean and ends bloated. The drift happens one reasonable request at a time, and no single addition feels unreasonable.",
      "We use a simple test: does this feature change whether a user can complete the core job? If the answer is no, it moves to phase two — not the bin, phase two. Naming the parking lot matters, because people fight less when nothing is being thrown away.",
      "The second test is evidence. If a feature exists because someone in a meeting felt strongly, it waits. If it exists because five interviewed users described the same pain, it ships.",
      "Cut features, not craft. A small product built well earns trust. A large product built carelessly burns it, and rebuilding trust costs more than rebuilding software.",
      "The hardest part is saying no to the person paying. We handle it by showing the timeline and cost of each addition rather than debating merit — decisions get much faster when the trade-off is visible.",
    ],
  },
  {
    slug: "core-web-vitals-revenue",
    title: "What Core Web Vitals Actually Cost You in Revenue",
    excerpt: "We measured load time against conversion across six client stores. The relationship is steeper than most teams assume.",
    category: "Performance",
    date: "9 June 2026",
    read: "7 min read",
    author: "Rohan Pillai",
    body: [
      "Performance work is hard to fund because it has no visible feature. So we did the arithmetic across six e-commerce clients over eighteen months.",
      "The pattern held consistently: every additional second of largest contentful paint on mobile correlated with a 7–12% drop in completed checkouts. On a store doing modest monthly revenue, that single second is a substantial annual number.",
      "The wins were rarely exotic. Oversized hero images, render-blocking third-party tags, unbatched font loading and client-side rendering of content that could have been static accounted for most of the damage.",
      "Third-party scripts deserve special attention. In one audit, marketing tags added 1.8 seconds to interaction readiness. Removing four unused tags recovered most of it in an afternoon.",
      "Treat performance as a budget, not a project. Set a threshold, fail the build when a pull request exceeds it, and the problem stops recurring.",
    ],
  },
  {
    slug: "ai-features-that-earn-their-place",
    title: "AI Features That Earn Their Place in a Product",
    excerpt: "Not every product needs a chatbot. A candid look at where language models create measurable value — and where they don't.",
    category: "AI",
    date: "22 May 2026",
    read: "9 min read",
    author: "Nikita Bansal",
    body: [
      "The pressure to add AI is commercial, not technical. Boards ask about it, competitors announce it, and suddenly a chatbot appears in a product nobody asked to chat with.",
      "The features that work share a trait: they remove tedious human effort with tolerance for imperfection. Document extraction, first-draft writing, ticket triage, semantic search. A wrong suggestion costs a click to reject.",
      "The features that fail are the ones where an error is expensive and invisible — automatic financial calculations, irreversible actions, compliance decisions. Use models to draft in those areas, never to decide.",
      "Evaluation is where most projects quietly break. Without a labelled test set and a scoring method, you cannot tell whether a prompt change improved anything. Build the harness before the feature.",
      "Cost modelling matters too. A feature that costs eight rupees per invocation is fine for enterprise onboarding and ruinous inside a free-tier search box. Model the unit economics before you ship.",
    ],
  },
  {
    slug: "working-with-offshore-teams",
    title: "Making Offshore Development Actually Work",
    excerpt: "Timezone is rarely the real problem. The failures we see come from ambiguous ownership and thin documentation.",
    category: "Delivery",
    date: "4 May 2026",
    read: "6 min read",
    author: "Meera Iyer",
    body: [
      "Companies blame timezones when offshore engagements fail. In our experience the actual failure is upstream: nobody on the client side owns decisions, so the team stalls waiting for answers.",
      "Assign one decision-maker with authority to approve scope changes. A four-hour overlap works fine when questions get answered inside it. A twelve-hour overlap fails when they don't.",
      "Write things down. Async collaboration is documentation collaboration. A decision made verbally at 11pm your time is a decision that never happened for half the team.",
      "Demo every two weeks without exception, even when the sprint went badly. Especially then. Visibility into problems early is worth more than a polished demo a month late.",
      "Finally, treat the team as a team, not a vendor queue. The engagements that produce the best work are the ones where the offshore engineers understand the business, not just the ticket.",
    ],
  },
  {
    slug: "design-systems-that-survive",
    title: "Design Systems That Survive Contact With Engineering",
    excerpt: "A beautiful Figma library nobody uses is a cost, not an asset. What separates systems that stick from ones that rot.",
    category: "Design",
    date: "17 April 2026",
    read: "7 min read",
    author: "Arjun Desai",
    body: [
      "Most design systems die within a year. The library exists, the code drifts, and eventually designers start detaching components because reality no longer matches.",
      "The root cause is usually a missing contract. If a Figma component and a code component can change independently, they will, and the gap widens every sprint.",
      "Fix it with shared tokens. Colour, spacing, radius and type scale should live in one source that generates both the design library and the CSS variables. Nobody hand-syncs values.",
      "Keep the component count small at the start. Twelve well-documented components used everywhere beat sixty that half the team doesn't know exist.",
      "Assign an owner. Systems without a named maintainer decay by default — not through neglect, but because nobody has permission to say no to one-off variants.",
    ],
  },
];

export const FAQS = [
  { q: "What kind of companies do you work with?", a: "We work with funded startups, mid-market companies and enterprise teams. Typical engagements start at ₹1.5 lakh for focused builds and run into multi-year platform programmes. Industry matters less than clarity of goals." },
  { q: "How do you price projects?", a: "Fixed price for well-defined scope, time-and-materials for evolving products, and monthly rates for dedicated teams. We share a written estimate with assumptions after discovery, and we do not bill for scoping calls." },
  { q: "How long does a project take?", a: "A marketing website runs 3–6 weeks. A mobile app MVP runs 10–16 weeks. Enterprise platforms are delivered in phases, with the first usable release typically inside four months." },
  { q: "Who owns the code and IP?", a: "You do, completely, from the first commit. Code lives in your repository where possible, and full ownership transfers on final payment with no licensing strings." },
  { q: "Do you sign NDAs?", a: "Yes, before any detailed discussion. We can work with your NDA template or provide ours, usually turned around within a business day." },
  { q: "What happens after launch?", a: "Every project includes a warranty period covering defects. Most clients then move to a support or growth retainer for ongoing fixes, monitoring and feature work." },
  { q: "Can you take over an existing project?", a: "Frequently. We begin with a paid two-week audit covering code quality, security, infrastructure and risk, then propose either a takeover plan or a phased rebuild." },
  { q: "How do you handle communication?", a: "A named project manager, a shared Slack channel, a live board, and a demo every two weeks. You get staging access from sprint one." },
  { q: "Do you work with our in-house team?", a: "Yes. Roughly a third of our engagements are blended teams where our engineers work inside your process, standups and repositories." },
  { q: "What if we're not happy with the work?", a: "Sprint demos exist precisely so problems surface early. If direction is wrong, we correct it in the next sprint at no cost. Our refund policy covers unstarted work in full." },
  { q: "Which time zones do you cover?", a: "Our teams overlap with IST, GST, CET and EST business hours. US west coast clients typically get a 3–4 hour daily overlap plus async updates." },
  { q: "Do you provide hosting?", a: "We set up and manage infrastructure in your cloud account so you retain ownership and billing transparency. Managed hosting is available as a retainer add-on." },
];

export const JOBS = [
  { title: "Senior React Engineer", team: "Engineering", location: "Ahmedabad / Hybrid", type: "Full-time", exp: "5–8 years", desc: "Lead front-end architecture on enterprise web platforms and mentor mid-level engineers." },
  { title: "React Native Developer", team: "Mobile", location: "Remote (India)", type: "Full-time", exp: "3–6 years", desc: "Build and ship cross-platform apps used by hundreds of thousands of people." },
  { title: "Product Designer", team: "Design", location: "Ahmedabad", type: "Full-time", exp: "3–5 years", desc: "Run discovery, design end-to-end product flows and contribute to our design system." },
  { title: "DevOps Engineer", team: "Cloud", location: "Remote (India)", type: "Full-time", exp: "4–7 years", desc: "Own infrastructure-as-code, CI/CD and observability across client environments." },
  { title: "QA Automation Engineer", team: "Quality", location: "Ahmedabad / Hybrid", type: "Full-time", exp: "2–5 years", desc: "Build Playwright suites and embed quality practices inside delivery pods." },
  { title: "SEO Strategist", team: "Growth", location: "Remote (India)", type: "Full-time", exp: "3–6 years", desc: "Own technical SEO and content programmes for B2B and e-commerce clients." },
  { title: "Business Analyst", team: "Delivery", location: "Ahmedabad", type: "Full-time", exp: "2–4 years", desc: "Translate client goals into requirements, user stories and acceptance criteria." },
  { title: "Engineering Intern", team: "Engineering", location: "Ahmedabad", type: "Internship (6 months)", exp: "0–1 years", desc: "Join our academy programme with mentorship and real project exposure from month two." },
];

export const PERKS = [
  { title: "Learning budget", text: "₹40,000 per year for courses, certifications and conferences, plus paid exam time." },
  { title: "Hybrid by default", text: "Three days in office, two remote, with fully-remote roles for senior engineering positions." },
  { title: "Health cover", text: "Family medical insurance, annual health checks and confidential counselling support." },
  { title: "Real ownership", text: "Engineers talk to clients, present demos and influence architecture from year one." },
  { title: "Time that's yours", text: "24 paid leave days, birthday off, and no-meeting Wednesday afternoons across the company." },
  { title: "Internal academy", text: "Structured mentorship, quarterly tech talks and a clear promotion rubric published to everyone." },
];

export const RESOURCES = [
  { title: "Software Project Estimation Template", type: "Template", text: "A spreadsheet we use internally to break scope into phases, estimate ranges and buffer for risk.", cta: "Download XLSX" },
  { title: "Pre-Launch QA Checklist", type: "Checklist", text: "142 checks across functionality, performance, SEO, accessibility, security and analytics.", cta: "Download PDF" },
  { title: "Digital Transformation Playbook", type: "Guide", text: "A 38-page guide on sequencing modernisation without stopping the business.", cta: "Read guide" },
  { title: "Mobile App Cost Calculator", type: "Tool", text: "Estimate an app budget by feature set, platform and complexity in about three minutes.", cta: "Open calculator" },
  { title: "Technical Due Diligence Framework", type: "Guide", text: "What investors and acquirers examine in a codebase, and how to prepare for it.", cta: "Read guide" },
  { title: "Design System Starter Kit", type: "Template", text: "Figma tokens and a matching CSS variable set to bootstrap a consistent product UI.", cta: "Get the kit" },
  { title: "SEO Technical Audit Sheet", type: "Checklist", text: "The exact 60-point audit our growth team runs before proposing any SEO engagement.", cta: "Download PDF" },
  { title: "Cloud Cost Reduction Guide", type: "Guide", text: "Twelve levers that typically cut AWS and Azure bills by 20–40% without downtime.", cta: "Read guide" },
];

export const WHY_US = [
  { title: "Senior people, not sales people", text: "The architect who scopes your project is the architect who builds it. No bait-and-switch after signing." },
  { title: "Written estimates with assumptions", text: "Every number comes with what it includes, what it excludes and what could change it. No surprise invoices." },
  { title: "Demos every two weeks", text: "You see working software on a schedule, with staging access from the first sprint onward." },
  { title: "You own everything", text: "Code, designs, infrastructure and accounts are yours from day one. Leaving is always possible, which is why clients stay." },
  { title: "Documentation as a deliverable", text: "Architecture notes, runbooks and handover sessions ship with the project, not as an afterthought." },
  { title: "Long engagements, by choice", text: "Our average client relationship runs past three years. Most new work comes from referrals." },
];
