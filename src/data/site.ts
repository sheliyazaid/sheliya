export const COMPANY = {
  name: "SHELIYA",
  tagline: "Digital Product Engineering & Growth Agency",
  founded: 2015,
  email: "hello@sheliya.com",
  sales: "sales@sheliya.com",
  phone: "+91 98250 12345",
  altPhone: "+1 (415) 555 0188",
  address: "402, Titanium Square, Thaltej, Ahmedabad, Gujarat 380059, India",
  offices: [
    { city: "Ahmedabad, India", line: "402, Titanium Square, Thaltej — 380059", phone: "+91 98250 12345" },
    { city: "Dubai, UAE", line: "Office 1206, Business Bay Tower, Dubai", phone: "+971 50 123 4567" },
    { city: "San Francisco, USA", line: "545 Mission Street, Suite 300, CA 94105", phone: "+1 (415) 555 0188" },
  ],
  hours: "Mon – Fri, 9:30 AM – 7:00 PM IST",
};

export const STATS = [
  { value: "10+", label: "Years in business" },
  { value: "650+", label: "Projects delivered" },
  { value: "180+", label: "Engineers & designers" },
  { value: "38", label: "Countries served" },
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
    slug: "web-development",
    title: "Web Development",
    icon: "Globe",
    short: "High-performance websites, portals and web apps built on modern stacks.",
    overview: [
      "We build web platforms that hold up under real traffic — marketing sites, customer portals, internal dashboards and complex SaaS products. Every build starts with an architecture review and ends with measurable Core Web Vitals.",
      "Our web team works in two-week sprints with staging demos, so you always see working software instead of status reports.",
    ],
    offerings: [
      { title: "Corporate & marketing websites", text: "SEO-first, CMS-driven sites with 90+ Lighthouse scores and structured data built in." },
      { title: "SaaS & web applications", text: "Multi-tenant products with role-based access, billing, analytics and admin tooling." },
      { title: "Progressive web apps", text: "Offline-capable, installable experiences that behave like native on any device." },
      { title: "Headless commerce", text: "Storefronts on Shopify Hydrogen, Medusa or custom APIs with sub-second navigation." },
    ],
    tech: ["React", "Next.js", "TypeScript", "Node.js", "Laravel", "PostgreSQL", "AWS", "Tailwind CSS"],
    deliverables: ["Technical architecture document", "UI component library", "Automated test suite", "CI/CD pipeline", "90-day warranty support"],
    engagement: "Fixed-scope, sprint-based or dedicated team",
    faqs: [
      { q: "How long does a typical website take?", a: "A marketing website runs 4–6 weeks. A web application with authentication, dashboards and integrations typically runs 10–16 weeks." },
      { q: "Do you work with our existing codebase?", a: "Yes. We start with a two-week audit, document the risks, and then take over feature delivery or run alongside your in-house team." },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    icon: "Smartphone",
    short: "Native and cross-platform apps for iOS and Android with store-ready quality.",
    overview: [
      "From MVP to millions of installs, we design, build and maintain mobile products. We handle store submission, crash monitoring, phased rollouts and version support so your team can focus on the roadmap.",
      "Cross-platform when speed matters, native when the hardware matters — we recommend honestly based on your use case.",
    ],
    offerings: [
      { title: "React Native & Flutter apps", text: "One codebase, two platforms, near-native performance and shared design systems." },
      { title: "Native iOS & Android", text: "Swift and Kotlin builds for camera, Bluetooth, AR, background location and heavy graphics." },
      { title: "App modernisation", text: "Rewriting legacy apps with clean architecture, without losing users during migration." },
      { title: "Release & growth support", text: "Store optimisation, staged rollouts, crash triage and monthly feature drops." },
    ],
    tech: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "GraphQL", "Fastlane"],
    deliverables: ["Clickable prototype", "Signed builds for QA", "Store listing assets", "Crash & analytics dashboard", "Source code handover"],
    engagement: "Dedicated pod of 4–8 people",
    faqs: [
      { q: "Do you handle App Store submission?", a: "Yes — we manage developer accounts, certificates, review responses and phased releases as part of delivery." },
      { q: "What about post-launch support?", a: "Most clients move to a monthly retainer covering OS updates, bug fixes and a fixed pool of feature hours." },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    icon: "PenTool",
    short: "Research-led product design, design systems and conversion-focused interfaces.",
    overview: [
      "Design at SHELIYA starts with users, not screens. We run interviews, map journeys, and validate with clickable prototypes before a single line of code is written.",
      "Every project ships with a documented design system so your product stays consistent as it grows.",
    ],
    offerings: [
      { title: "Product discovery & research", text: "Stakeholder workshops, user interviews, competitor teardown and a prioritised feature map." },
      { title: "Interface & interaction design", text: "High-fidelity screens, motion specs and accessible components at WCAG AA." },
      { title: "Design systems", text: "Tokenised libraries in Figma mapped one-to-one with your code components." },
      { title: "Usability testing & CRO", text: "Moderated tests, heatmap analysis and A/B experiments tied to revenue metrics." },
    ],
    tech: ["Figma", "FigJam", "Maze", "Hotjar", "Storybook", "Framer"],
    deliverables: ["Research report", "Information architecture", "Interactive prototype", "Design system file", "Developer handoff kit"],
    engagement: "Discovery sprint or embedded designer",
    faqs: [
      { q: "Can you redesign without rebuilding?", a: "Often yes. We can re-skin an existing front end incrementally, screen by screen, with no backend changes." },
      { q: "Do you test with real users?", a: "Yes — we recruit 5–8 participants per round and share recorded sessions with a prioritised fix list." },
    ],
  },
  {
    slug: "ecommerce-solutions",
    title: "E-Commerce Solutions",
    icon: "ShoppingCart",
    short: "Storefronts, marketplaces and B2B commerce that convert and scale.",
    overview: [
      "We build commerce experiences that survive sale-day traffic: fast catalogue browsing, frictionless checkout, and back-office tooling your operations team actually likes using.",
      "Whether you sell 20 SKUs or 200,000, we architect for catalogue size, tax complexity and multi-warehouse fulfilment from day one.",
    ],
    offerings: [
      { title: "Shopify & Shopify Plus", text: "Custom themes, apps, subscriptions and headless storefronts." },
      { title: "Custom marketplaces", text: "Multi-vendor platforms with split payments, seller dashboards and dispute flows." },
      { title: "B2B commerce portals", text: "Contract pricing, quote workflows, credit limits and ERP synchronisation." },
      { title: "Checkout & conversion tuning", text: "Payment routing, one-page checkout and abandoned-cart recovery." },
    ],
    tech: ["Shopify", "Hydrogen", "Medusa", "WooCommerce", "Stripe", "Razorpay", "Algolia"],
    deliverables: ["Catalogue migration plan", "Payment & tax configuration", "Storefront build", "Ops training session", "Peak-traffic load test"],
    engagement: "Fixed-scope build plus growth retainer",
    faqs: [
      { q: "Can you migrate our existing store?", a: "Yes — products, customers, orders, reviews and SEO redirects are all mapped and verified before go-live." },
      { q: "Do you support multi-currency?", a: "We configure multi-currency, multi-language and region-specific tax rules as standard for global stores." },
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing & SEO",
    icon: "TrendingUp",
    short: "Search, content and paid campaigns measured against pipeline, not vanity metrics.",
    overview: [
      "Traffic is not the goal — qualified pipeline is. We run technical SEO, content programmes and paid acquisition as one system, with a single dashboard tying spend to revenue.",
      "You get a named strategist, a monthly review call, and full access to every account we manage on your behalf.",
    ],
    offerings: [
      { title: "Technical & on-page SEO", text: "Crawl audits, schema, internal linking, Core Web Vitals and index hygiene." },
      { title: "Content strategy", text: "Keyword clusters, editorial calendar and long-form content written by domain writers." },
      { title: "Paid media", text: "Google, Meta and LinkedIn campaigns with creative testing and offline conversion import." },
      { title: "Analytics & attribution", text: "GA4, server-side tagging and Looker Studio dashboards you can actually read." },
    ],
    tech: ["GA4", "Google Ads", "Meta Ads", "Ahrefs", "Semrush", "Looker Studio", "HubSpot"],
    deliverables: ["Audit & opportunity map", "12-month roadmap", "Monthly performance report", "Content calendar", "Attribution dashboard"],
    engagement: "Monthly retainer, 6-month minimum",
    faqs: [
      { q: "When will we see results?", a: "Paid campaigns produce data in weeks. Organic search compounding typically becomes visible between months 4 and 7." },
      { q: "Do we own the ad accounts?", a: "Always. We work inside your accounts and hand over admin access on day one." },
    ],
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    icon: "Cloud",
    short: "Infrastructure, automation and cost control across AWS, Azure and GCP.",
    overview: [
      "We take teams from manual deploys to reliable, observable, automated infrastructure — usually while cutting cloud spend by 20–40%.",
      "Everything is codified: no snowflake servers, no undocumented consoles, no single person holding the keys.",
    ],
    offerings: [
      { title: "Cloud migration", text: "Lift-and-shift or re-architecture with rollback plans and zero-downtime cutovers." },
      { title: "CI/CD automation", text: "Pipelines with automated tests, preview environments and one-click rollback." },
      { title: "Observability", text: "Centralised logs, metrics, tracing and on-call alerting that reduces noise." },
      { title: "FinOps & cost optimisation", text: "Right-sizing, reserved capacity planning and per-team cost visibility." },
    ],
    tech: ["AWS", "Azure", "GCP", "Kubernetes", "Terraform", "Docker", "GitHub Actions", "Grafana"],
    deliverables: ["Infrastructure-as-code repo", "Runbooks", "Monitoring dashboards", "Disaster recovery plan", "Cost baseline report"],
    engagement: "Project engagement or fractional DevOps",
    faqs: [
      { q: "Can you work with our existing cloud account?", a: "Yes. We audit first, document findings, and change nothing in production without an approved plan." },
      { q: "Do you provide 24/7 support?", a: "We offer follow-the-sun on-call coverage as an add-on with defined response SLAs." },
    ],
  },
  {
    slug: "ai-data",
    title: "AI & Data Engineering",
    icon: "Sparkles",
    short: "Practical AI features, data pipelines and dashboards that inform decisions.",
    overview: [
      "We build AI into products where it earns its place: support automation, document extraction, search, forecasting and recommendations — with clear evaluation and guardrails.",
      "Before models, we fix data. Clean pipelines and a warehouse your analysts trust come first.",
    ],
    offerings: [
      { title: "LLM product features", text: "Retrieval-augmented assistants, summarisation and classification with evaluation harnesses." },
      { title: "Data platform engineering", text: "ELT pipelines, warehouse modelling and data quality monitoring." },
      { title: "Predictive analytics", text: "Demand forecasting, churn scoring and pricing models deployed to production." },
      { title: "BI & reporting", text: "Self-serve dashboards with defined metrics and a single source of truth." },
    ],
    tech: ["Python", "OpenAI", "LangChain", "dbt", "Snowflake", "BigQuery", "Airflow", "pgvector"],
    deliverables: ["Feasibility assessment", "Data model documentation", "Evaluation report", "Deployed pipeline", "Cost-per-query analysis"],
    engagement: "Pilot first, then scale",
    faqs: [
      { q: "Is our data used to train models?", a: "No. We use enterprise endpoints with training disabled, and can deploy fully self-hosted models where required." },
      { q: "How do you avoid hallucinations?", a: "Retrieval grounding, strict output schemas, confidence thresholds and human review on high-risk actions." },
    ],
  },
  {
    slug: "software-testing",
    title: "QA & Software Testing",
    icon: "ShieldCheck",
    short: "Manual and automated QA, performance testing and security assurance.",
    overview: [
      "Our QA practice plugs into your sprint from day one — not as a gate at the end. Test cases are written alongside stories and automation grows with the product.",
      "We report in plain language: what is broken, how severe it is, and what it blocks.",
    ],
    offerings: [
      { title: "Test automation", text: "End-to-end suites in Playwright and Cypress running on every pull request." },
      { title: "Manual & exploratory QA", text: "Device-lab coverage, regression packs and structured exploratory sessions." },
      { title: "Performance testing", text: "Load, stress and soak testing with bottleneck analysis and tuning recommendations." },
      { title: "Security testing", text: "OWASP Top 10 assessment, dependency scanning and remediation support." },
    ],
    tech: ["Playwright", "Cypress", "JMeter", "k6", "Appium", "BrowserStack", "OWASP ZAP"],
    deliverables: ["Test strategy", "Automated regression suite", "Defect reports", "Performance benchmark", "Release sign-off checklist"],
    engagement: "Embedded QA or independent audit",
    faqs: [
      { q: "Can you test a product you didn't build?", a: "Yes — independent QA is a large part of our work and often uncovers issues internal teams stop noticing." },
      { q: "What coverage should we aim for?", a: "We target automation on critical user journeys first, typically reaching 70–80% of release-blocking risk within a quarter." },
    ],
  },
];

export const INDUSTRIES = [
  { name: "Healthcare & MedTech", text: "HIPAA-aligned patient portals, telehealth platforms, clinic management and claims automation.", points: ["Patient engagement apps", "EHR & HL7/FHIR integration", "Teleconsultation platforms"] },
  { name: "FinTech & Banking", text: "Secure lending, payments and wealth platforms built for audit trails and regulatory review.", points: ["KYC & onboarding flows", "Payment orchestration", "Risk & fraud dashboards"] },
  { name: "Retail & E-Commerce", text: "Omnichannel storefronts, loyalty programmes and inventory systems that stay in sync.", points: ["Headless storefronts", "Loyalty & subscriptions", "Warehouse integrations"] },
  { name: "Education & EdTech", text: "Learning platforms, assessment engines and school administration tools used at scale.", points: ["LMS platforms", "Live class & proctoring", "Student analytics"] },
  { name: "Logistics & Supply Chain", text: "Fleet tracking, route optimisation and warehouse visibility for operations teams.", points: ["Live tracking", "Route optimisation", "Driver & partner apps"] },
  { name: "Real Estate & PropTech", text: "Listing portals, CRM for brokers, virtual tours and tenant management systems.", points: ["Property portals", "Broker CRM", "Tenant & maintenance apps"] },
  { name: "Travel & Hospitality", text: "Booking engines, channel managers and guest experience apps for hotels and operators.", points: ["Booking engines", "Channel manager sync", "Guest experience apps"] },
  { name: "Manufacturing & IoT", text: "Shop-floor dashboards, device telemetry and predictive maintenance systems.", points: ["Device telemetry", "Production dashboards", "Predictive maintenance"] },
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
    slug: "medisync-patient-platform",
    title: "MediSync — Patient Care Platform",
    client: "MediSync Health",
    industry: "Healthcare",
    category: "Web & Mobile App",
    summary: "A unified patient portal and clinician app replacing four disconnected legacy systems across 42 clinics.",
    image: "work-3",
    metrics: [
      { value: "42", label: "Clinics onboarded" },
      { value: "-63%", label: "Appointment no-shows" },
      { value: "4.8★", label: "Patient app rating" },
    ],
    challenge:
      "MediSync ran scheduling, records, billing and messaging on four separate tools. Staff re-keyed data between systems, patients called reception for everything, and no-show rates were above 20%.",
    solution: [
      "Ran a four-week discovery across three clinics, shadowing front-desk staff and clinicians to map every real workflow.",
      "Built a single patient portal with booking, records, prescriptions and secure messaging, plus a clinician app for rounds and notes.",
      "Integrated the existing EHR over HL7/FHIR so historical data stayed authoritative during the transition.",
      "Rolled out clinic by clinic with on-site training and a two-week parallel-run before each cutover.",
    ],
    outcome:
      "Within eight months all 42 clinics were live. Automated reminders and self-service rescheduling cut no-shows by 63%, and front-desk call volume dropped by nearly half.",
    stack: ["React", "React Native", "Node.js", "PostgreSQL", "AWS", "FHIR"],
    duration: "11 months",
  },
  {
    slug: "northvault-lending",
    title: "NorthVault — Digital Lending Suite",
    client: "NorthVault Finance",
    industry: "FinTech",
    category: "Web Application",
    summary: "An end-to-end loan origination system that took approval times from days to minutes.",
    image: "work-2",
    metrics: [
      { value: "9 min", label: "Median approval time" },
      { value: "3.2x", label: "Applications processed" },
      { value: "99.97%", label: "Platform uptime" },
    ],
    challenge:
      "Loan applications arrived by email and spreadsheet. Underwriters chased documents manually, and average approval took four working days — losing deals to faster competitors.",
    solution: [
      "Designed a guided application flow with document capture, OCR extraction and automated KYC verification.",
      "Built a rules engine so low-risk applications auto-approve while edge cases route to human underwriters with full context.",
      "Added an audit trail on every decision to satisfy regulatory review without manual report building.",
      "Deployed on a hardened AWS setup with encryption at rest, role-based access and quarterly penetration testing.",
    ],
    outcome:
      "Median approval dropped to nine minutes for standard applications. The same underwriting team now handles 3.2x the volume with fewer escalations.",
    stack: ["Next.js", "TypeScript", "Python", "PostgreSQL", "AWS", "Terraform"],
    duration: "9 months",
  },
  {
    slug: "urbanroots-commerce",
    title: "UrbanRoots — Headless Commerce",
    client: "UrbanRoots Living",
    industry: "Retail",
    category: "E-Commerce",
    summary: "A replatform to headless commerce that survived a 14x traffic spike on launch weekend.",
    image: "work-1",
    metrics: [
      { value: "+118%", label: "Conversion rate" },
      { value: "0.9s", label: "Largest contentful paint" },
      { value: "14x", label: "Peak traffic handled" },
    ],
    challenge:
      "A heavily customised legacy store took six seconds to load on mobile. Sale events regularly took the site offline, and merchandising changes required developer time.",
    solution: [
      "Migrated 24,000 SKUs to a headless architecture with a React storefront and CDN-cached catalogue pages.",
      "Rebuilt search and filtering on Algolia, cutting time-to-first-result to under 100ms.",
      "Gave the merchandising team a visual editor for landing pages, removing developers from the campaign loop.",
      "Load-tested to 14x historical peak before launch, with autoscaling and a static fallback storefront.",
    ],
    outcome:
      "Mobile conversion more than doubled. The first sale event after launch drove record revenue with zero downtime and no engineering escalation.",
    stack: ["Shopify Hydrogen", "React", "Algolia", "Cloudflare", "GraphQL"],
    duration: "6 months",
  },
  {
    slug: "fleetline-logistics",
    title: "FleetLine — Fleet Operations Console",
    client: "FleetLine Logistics",
    industry: "Logistics",
    category: "Web & IoT",
    summary: "Live tracking and route optimisation across a 1,400-vehicle fleet in seven states.",
    image: "abstract",
    metrics: [
      { value: "1,400", label: "Vehicles tracked" },
      { value: "-19%", label: "Fuel cost per trip" },
      { value: "6M+", label: "Daily telemetry events" },
    ],
    challenge:
      "Dispatchers planned routes on paper and phoned drivers for updates. Customers had no delivery visibility, and fuel costs were rising without explanation.",
    solution: [
      "Built an ingestion pipeline handling six million telemetry events a day from on-board devices.",
      "Created a dispatcher console with live map, exception alerts and drag-to-reassign scheduling.",
      "Added a route optimisation service accounting for load, traffic windows and driver hours.",
      "Shipped a driver app with offline support for low-coverage highway routes.",
    ],
    outcome:
      "Fuel cost per trip fell 19% within two quarters. Customer delivery-status calls dropped sharply after a public tracking link was introduced.",
    stack: ["React", "Node.js", "Kafka", "TimescaleDB", "Flutter", "Kubernetes"],
    duration: "13 months",
  },
  {
    slug: "brightpath-learning",
    title: "BrightPath — Learning Platform",
    client: "BrightPath Education",
    industry: "EdTech",
    category: "Platform",
    summary: "A live-class and assessment platform serving 120,000 students across three countries.",
    image: "hero",
    metrics: [
      { value: "120k", label: "Active students" },
      { value: "+41%", label: "Course completion" },
      { value: "12k", label: "Concurrent live seats" },
    ],
    challenge:
      "BrightPath stitched together video calls, spreadsheets and a basic CMS. Teachers spent hours on admin and dropout rates climbed after week three of every cohort.",
    solution: [
      "Unified live classes, recordings, assignments and grading into one platform with a single student timeline.",
      "Built an assessment engine with question banks, auto-grading and plagiarism checks.",
      "Added progress nudges and teacher-facing risk flags for students trending toward dropout.",
      "Scaled live video to 12,000 concurrent seats with adaptive bitrate and regional edge routing.",
    ],
    outcome:
      "Course completion improved 41% year on year, and teacher admin time fell by roughly six hours a week per cohort.",
    stack: ["Next.js", "WebRTC", "Node.js", "Redis", "PostgreSQL", "GCP"],
    duration: "10 months",
  },
  {
    slug: "havenstay-booking",
    title: "HavenStay — Booking Engine",
    client: "HavenStay Hotels",
    industry: "Hospitality",
    category: "Web Application",
    summary: "A direct booking engine that cut third-party commission dependency across 31 properties.",
    image: "about",
    metrics: [
      { value: "+87%", label: "Direct bookings" },
      { value: "31", label: "Properties live" },
      { value: "-₹4.1cr", label: "Annual commission saved" },
    ],
    challenge:
      "Over 70% of bookings came through OTAs at 18–22% commission. The group's own website converted poorly and rates fell out of sync across channels.",
    solution: [
      "Rebuilt the booking flow to three steps with transparent pricing and instant confirmation.",
      "Connected a channel manager so rates and inventory stay synchronised across every distribution partner.",
      "Introduced a member rate programme with a loyalty wallet to reward direct booking.",
      "Localised the experience in four languages and three currencies for key source markets.",
    ],
    outcome:
      "Direct bookings grew 87% in the first year, meaningfully reducing commission outflow while keeping occupancy stable.",
    stack: ["React", "Laravel", "MySQL", "Stripe", "Redis", "AWS"],
    duration: "7 months",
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
