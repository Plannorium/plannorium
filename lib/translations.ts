export const translations = {
  en: {
    // Labels for ProductStatus in components/premium/infographics/products.ts.
    productStatus: { available: "Available now", december: "December 2026", q1_2027: "Q1 2027", development: "In development" },
    refresh: {
      "flowTitle": "The work, connected.",
      "flowBody": "Messages, documents, agreements and shared knowledge. A clearer path from information to action.",
      "flowLabels": [
            "Care coordination",
            "Conversations",
            "Documents",
            "Agreements",
            "Identity",
            "Team knowledge",
            "Scheduling",
            "Commerce"
      ],
      "more": "Explore how we work",
      "journey": "Explore Plannorium",
      "journeyBody": "The people, principles and plans behind the products.",
      "roadmap": "Roadmap",
      "team": "Team",
      "industries": "Industries",
      "brand": "Design and brand story",
      "company": "Company",
      "roadmapTitle": "What we have built. What comes next.",
      "roadmapBody": "Our full timeline, from the foundation to the products taking shape.",
      "built": "Built",
      "progress": "In progress",
      "next": "Next",
      "teamTitle": "The people behind the work.",
      "industriesTitle": "Built around the work itself.",
      "industriesBody": "Healthcare is where we begin. The same approach extends to agreements, team knowledge and commerce.",
      "visionTitle": "Less noise. More meaningful work.",
      "brandTitle": "Clarity is part of the design.",
      "brandBody": "Our identity follows the same idea as our software: make complex work feel simple.",
      "brandPrinciples": [
            {
                  "title": "The mark",
                  "body": "The P is part of the Plannorium name. Its repeated bars give the identity a shared rhythm."
            },
            {
                  "title": "Room to think",
                  "body": "Warm neutral surfaces, clear typography and generous space put the work first."
            },
            {
                  "title": "A clear next step",
                  "body": "Emerald draws attention to the next action. A straight leading edge and rounded end give our buttons their shape."
            }
      ],
      "latest": "Latest from our blog",
      "viewBlog": "View blog",
      "readBlog": "Read article",
      "articleLanguage": "Articles in English",
      "blogTitles": {
            "best-hipaa-compliant-embedded-e-signature-api-healthcare-saas": "Choosing an embedded e-signature API for healthcare",
            "plannorium-sign-vs-docusign-vs-dropbox-sign-vs-pandadoc-2026-comparison": "Comparing e-signature platforms in 2026",
            "why-hospitals-stuck-fragmented-systems-2026": "Why hospitals still struggle with fragmented systems"
      },
      "contactTitle": "What would you like to discuss?",
      "contactBody": "Choose the kind of inquiry, then tell us a little about what you need.",
      "topics": [
            {
                  "id": "product",
                  "title": "Products",
                  "desc": "Ask about a product or see it working."
            },
            {
                  "id": "partnership",
                  "title": "Partnerships",
                  "desc": "Explore working with Plannorium."
            },
            {
                  "id": "support",
                  "title": "Support",
                  "desc": "Get help with an account or product."
            },
            {
                  "id": "careers",
                  "title": "Careers",
                  "desc": "Share your work and introduction."
            },
            {
                  "id": "general",
                  "title": "General inquiry",
                  "desc": "Ask us anything else."
            }
      ],
      "name": "Your name",
      "firstName": "First name",
      "lastName": "Last name",
      "email": "Your email",
      "organization": "Organization",
      "organizationOptional": "Organization (optional)",
      "message": "How can we help?",
      "prepare": "Prepare email",
      "openEmail": "Open email draft",
      "edit": "Edit details",
      "emailNotice": "This opens your email app with your inquiry ready to review. Nothing is sent from this page.",
      "ready": "Your inquiry is ready to review.",
      "topic": "Inquiry",
      "back": "Back to home",
      "teamLink": "Meet the team"
},
    homeDraft: {
      heroStory: {
        index: "Curenium in",
        industries: ["Hospitals", "Pharmacies", "Clinics", "Labs", "Dialysis"],
        live: "Curenium, our first product, is live.",
        cardsNote: "Sample Curenium screens with made-up patients.",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        cards: {
          med: { area: "Medication round", title: "Layla Haddad", meta: "Bed 2 · Ward 4B", line: "Amoxicillin 500 mg capsules", chips: ["500 mg", "Oral", "TDS"], pill: "Due 08:00", action: "Administer" },
          handover: { area: "Handover", title: "Thomas Reid", meta: "Night to day shift", rows: [["Situation", "Mild hypotension overnight."], ["Recommendation", "Recheck BP every 2 hours."]] },
          chat: { area: "Ward 4", avatar: "KH", title: "Karim Haddad", meta: "07:42", line: "On my way. Please repeat obs in 30 min.", chips: ["Layla Haddad"] },
          shift: { area: "Shift progress", title: "Day shift", meta: "07:00 to 19:00", pill: "On shift", foot: "7 of 11 tasks done" },
          who: { area: "Surgical safety", title: "James Whitaker", meta: "Theatre 2", checks: ["Sign in", "Time out", "Sign out"], foot: "Patient, site and procedure confirmed" },
          receipt: { area: "Sale complete", rows: [["Paracetamol 500 mg × 2", "£3.20"], ["Amoxicillin 500 mg", "£8.50"], ["Total", "£11.70"]], foot: "Served by Chloé Martin" },
          stock: { area: "Stock", title: "Amoxicillin 500 mg capsules", pill: "20 left", foot: "Reorder at 25" },
          rx: { area: "Prescription", title: "Amira Saleh", line: "Metformin 500 mg, 56 tablets", pill: "Ready to collect" },
          expiry: { area: "Expiring soon", title: "Insulin glargine", meta: "Batch AX2291, expires 29/12/2026", pill: "21 days", foot: "4 packs on the shelf" },
          appt: { area: "Next patient", title: "Emily Carter", meta: "10:30 · General check", pill: "Arrived", foot: "Waiting 6 min" },
          week: { area: "This week", foot: "9 appointments today" },
          dental: { area: "Dental", title: "Sofia Romano", meta: "Patient chart", foot: "Tap a tooth to chart it." },
          note: { area: "Consultation note", title: "Emily Carter", rows: [["Complaint", "Cough for 5 days."], ["Assessment", "Viral infection likely."], ["Plan", "Fluids. Review in 1 week."]] },
          result: { area: "Labs", title: "Full blood count", meta: "Layla Haddad", pill: "Result ready", rows: [["Hb", "12.8 g/dL"], ["WBC", "7.2 × 10⁹/L"]] },
          sample: { area: "Sample collected", title: "Urea and electrolytes", meta: "Thomas Reid · 07:58", foot: "Tube 3 of 3" },
          critical: { area: "Critical value", title: "Potassium 6.1 mmol/L", meta: "Amira Saleh", pill: "Critical", foot: "Dr Omar Rahman informed at 08:12" },
          queue: { area: "Requests", rows: [["Waiting for sample", "4"], ["In analysis", "7"], ["Ready to report", "3"]] },
          station: { area: "Station 01", title: "Thomas Reid", meta: "In progress since 07:30", pill: "In use", foot: "Next check in 12 min" },
          quality: { area: "Quality", rows: [["URR", "71%"], ["Kt/V", "1.42"]], foot: "Calculated from urea results" },
          session: { area: "Today's sessions", rows: [["Completed", "12"], ["Missed", "1"], ["Total", "14"]] },
          limits: { area: "For review", title: "Amira Saleh", line: "Outside the prescription's limits", pill: "Systolic below the limit" },
        },
      },
      hero: "Software for the complex, unglamorous work that keeps industries running.",
      support: "We build one focused product for each kind of work, starting with Curenium for healthcare.",
      productsAction: "See all products",
      learnMore: "Learn more",
      stage: {
        curenium: {
          name: "Curenium",
          action: "Visit Curenium",
        },
        sign: {
          name: "Plannorium Sign",
          action: "Read about Sign",
        },
        aenex: {
          name: "Aenex",
          action: "Read about Aenex",
        },
        fabrin: {
          name: "Fabrin",
          action: "Read about Fabrin",
        },
      },
      connectsTitle: "One account. Across the family.",
      connectsLine1: "Plannorium Identity is the shared account across our products.",
      connectsLine2: "One place to manage your sign-in and access as the family grows.",
      connectsDiagram: "Plannorium Identity connects Curenium, Sign, Aenex and Fabrin",
      whyTitle: "Less to manage. More room to work.",
      whyCopy: "Scattered tools make important work harder than it needs to be. We build connected software that reduces complexity, so teams can focus on the work that matters.",
      visionAction: "Read our vision",
      contact: "Talk to us",
      navigation: "Main navigation",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      skip: "Skip to content",
      light: "Switch to light theme",
      dark: "Switch to dark theme",
      language: "العربية",
      family: "The product family",
    },
    navigation: {
      brand: "Plannorium",
      links: {
        about: "About",
        philosophy: "Philosophy",
        products: "Products",
        protocol: "How It Connects",
        industries: "Industries",
        howItWorks: "How It Works",
        roadmap: "Roadmap",
        team: "Team",
        blog: "Blog"
      },
      cta: "View Products",
    },


    products: {
      title: "Our Products",
      subtitle:
        "A focused collection of software products designed to solve real operational challenges for modern businesses.",
      active: "Active Module",
      learnMore: "Learn more about",
      ctaExploreMore: "Explore Full Ecosystem",

      items: [
        {
          title: "Fabrin",
          subtitle:
            "A fashion operations platform connecting brands, vendors, and tailors through real-time collaboration and practical production workflows.",
          cta: "Try Fabrin Free",
        },
        {
          title: "Curenium",
          subtitle:
            "Clinical software shaped to each care provider: care and operations in one platform for hospitals, clinics, pharmacies and specialty facilities.",
          cta: "Explore Curenium",
        },
      ],
    },
    why: {
      title: "We build software that lasts.",
      pillars: [
        "Precision Engineering",
        "Culture-first Design",
        "Scalable Infrastructure",
      ],
      descriptions: [
        "Every line of code is crafted with meticulous attention to detail, ensuring reliability and performance at scale.",
        "Our design philosophy centers on user experience and company culture, creating products that feel intuitive and human.",
        "Built from the ground up to grow with your business, our infrastructure adapts and scales seamlessly.",
      ],
    },
    roadmap: {
      tagline: "The Roadmap",
      title: "What Comes",
      titleAccent: "Next.",
      description: "What we have built, what is in progress, and what comes next, engineering infrastructure that makes complex work feel simple.",
      items: [
        { when: "2025", text: "Plannorium established, building the foundation for simpler, connected infrastructure." },
        { product: "curenium", text: "Curenium, clinical software shaped to each care provider: hospitals, clinics, pharmacies and specialty facilities." },
        { product: "sign", text: "Plannorium Sign, for agreements and consent." },
        { product: "aenex", text: "Aenex, an organised workspace for team knowledge." },
        { when: "Beyond", text: "Connected tools for more industries that run on complex work, with less noise and more of what matters." },
      ],
      phase: "Phase",
      completed: "Completed",
      active: "Active",
      researching: "Researching",
      upcoming: "Upcoming"

    },

    team: {
      title: "Our Leadership",
      titleAccent: "complex work simple.",
      headline: "The people making",
      tagline: "Team",
      leadershipHeading: "Leadership",
      engineeringHeading: "Engineering",
      productHeading: "Product, Content & Socials",
      qaHeading: "Quality & Support",
      supportHeading: "Support Engineering",
      crewHeading: "Quality & Support",
      leadership: [
        { 
          name: "Mustapha Shuaibu", 
          role: "Founder & Chief Executive Officer",
          image: "/team-mustapha.png",
          social: {
            linkedin: "https://www.linkedin.com/in/mustapha-shuaibu-91037a1b7/",
            // twitter: "https://x.com/_mussan_planner?s=21",
            instagram: "https://www.instagram.com/m_planner_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
          }
        },
        {
          name: "Asif Muhammad",
          role: "Co-Founder & Chief Marketing Officer",
          image: "/asif.png",
          social: {
            linkedin: "https://www.linkedin.com/in/asif-muhammad-6288781/"
          }
        },
        {
          name: "Usman Abbasi",
          role: "Co-Founder & Chief Operating Officer",
          image: "/usman.png",
          social: {
            linkedin: "https://www.linkedin.com/in/muhammad-usman-abbasi/"
          }
        },
      ],
      engineering: [
        {
          name: "Bello Abdulsamad",
          role: "Head of Engineering",
          image: "/bello.png",
        },
      ],
      product: [
        {
          name: "Martyna Kostrowicka",
          role: "Product Manager",
          image: "/martyna-kostrowicka.png",
          social: {
            linkedin: "https://www.linkedin.com/in/martynakostrowicka/"
          }
        },
        {
          name: "Wisdom Odeh",
          role: "Content Manager",
          image: "/wisdom-odeh.png",
          social: {
            linkedin: "https://www.linkedin.com/in/wisdom-odeh/"
          }
        },
        {
          name: "Muhammad Humyal Awan",
          role: "Head of Socials",
          image: "/humayl.png",
          social: {
            linkedin: "https://www.linkedin.com/in/humyal-awan-7449a61a5/"
          }
        },
      ],
      qa: [
        {
          name: "Ahmed Guettaf",
          role: "QA Tester",
          image: "/Ahmed-guettaf-upscaled.png",
          social: {
            linkedin: "https://www.linkedin.com/in/ahmed-guettaf-919135248/"
          }
        },
        {
          name: "Gavin Duffy",
          role: "QA Tester & Support Engineer",
          image: "/gavin-duffy.png",
          social: {
            linkedin: "https://www.linkedin.com/in/gavin-duffy/"
          }
        },
      ],
      support: [
        {
          name: "Gavin Duffy",
          role: "QA Tester & Support Engineer",
          image: "/gavin-duffy.png",
          social: {
            linkedin: "https://www.linkedin.com/in/gavin-duffy/"
          }
        },
      ],
      supporting:
        "Leadership and specialists shaping Plannorium's product vision, engineering, and quality.",
    },
    footer: {
      brand: "Plannorium",
      legalName: "Plannorium Ltd",
      tagline: "Making complex work simple, for every team that does it.",
      linksTitle: "Links",
      contactTitle: "Connect",
      email: "support@plannorium.com",
      infoEmail: "info@plannorium.com",
      supportEmail: "support@plannorium.com",
      registeredOffice: "Registered Office",
      address: "71-75 Shelton Street, Covent Garden, London, WC2H 9JQ, United Kingdom",
      offices: [
        { city: "London", country: "United Kingdom", address: "71-75 Shelton Street, Covent Garden, WC2H 9JQ" },
        { city: "Riyadh", country: "Saudi Arabia", address: "" },
        { city: "Abuja", country: "Nigeria", address: "Central Business District" }
      ],
      phone: "Phone",
      newTab: "opens in a new tab",
      copyright: "© 2026 Plannorium Ltd",
      status: "System Operational",
      globalReach: "Global Reach",
      sections: {
        products: "Products",
        company: "Company",
        more: "More",
        legal: "Legal"
      },
      companyLinks: {
        about: "About",
        vision: "Vision",
        manifesto: "Manifesto",
        ecosystem: "Ecosystem",
        careers: "Careers",
        blog: "Blog"
      },
      legalLinks: {
        privacy: "Privacy",
        terms: "Terms",
        compliance: "Compliance",
        security: "Security"
      }
    },

    about: {
      backToHome: "Return Home",
      tagline: "Brand Story",
      hero: {
        title: "We believe technology should make",
        titleAccent: "complex work feel simple.",
        subtext: "Plannorium exists to build the infrastructure that makes important work simpler, more connected, and more intelligent. We are building for industries where complexity is unavoidable, but the experience of working through that complexity doesn't have to be."
      },
      stats: [
        { value: "01 Standard", label: "Reduce the noise, don't add to it" },
        { value: "05 Products", label: "Connected through one unified suite" },
        { value: "100%", label: "Human agency and transparent control" }
      ],
      problem: {
        number: "01",
        title: "The Problem",
        headline: "The world has more software than ever. Yet important work still feels fragmented.",
        desc1: "People move between different systems. Information gets buried. Communication gets noisy. Teams spend time managing technology instead of doing the work that matters.",
        desc2: "In regulated and high-stakes environments, this becomes even more consequential. The problem isn't a lack of technology. It's that technology often creates more complexity than it removes.",
        points: [
          { title: "Fragmented Workflows", desc: "Critical knowledge isolated across siloed applications and disconnected tabs." },
          { title: "Communication Noise", desc: "Conversations, alerts, and decisions separated from the actual operational context." },
          { title: "Cognitive Overhead", desc: "Teams spending precious hours managing software instead of doing the work that truly matters." }
        ]
      },
      belief: {
        number: "02",
        title: "What We Believe",
        headline: "At Plannorium, we believe there should be a better way.",
        desc: "Technology should reduce complexity, not add to it. It should feel clear. It should feel connected. It should work quietly in the background while people focus on what actually matters.",
        standard: "That's the standard we're building towards."
      },
      healthcare: {
        number: "03",
        title: "Where It Begins: Healthcare",
        headline: "Proving the philosophy where the stakes are highest.",
        desc1: "Healthcare is one of the clearest examples of this problem. Doctors, nurses, administrators, laboratories, pharmacies, and patients all depend on information moving between people and systems.",
        desc2: "Too often, that information is scattered across disconnected workflows. More systems don't necessarily mean better care. What healthcare needs is better infrastructure. And that's where Curenium begins."
      },
      curenium: {
        number: "04",
        title: "Meet Curenium",
        headline: "Reduce the noise. Don't add to it.",
        subtext: "Curenium is our first major step towards a simpler clinical infrastructure: one platform that brings communication, collaboration and care workflows together, configured for each care provider. AI assists the work; people stay in control.",
        callout: "The goal isn't to make healthcare workers learn another complicated system. The goal is to make the work itself feel simpler.",
        items: [
          "Clinical communication",
          "Patient information",
          "Care coordination",
          "Appointments & scheduling",
          "Operational workflows",
          "AI-assisted work"
        ]
      },
      ai: {
        number: "05",
        title: "AI That Works With You",
        headline: "AI should assist the work, not become the work.",
        subtext: "AI shouldn't exist simply because it's possible. It should exist because it makes someone's work better.",
        items: [
          { title: "Surfacing Insights", desc: "Surfaces information and assists documentation right when decisions are made, without overwhelming the user." },
          { title: "Supporting Decisions", desc: "Provides actionable suggestions while keeping human experts firmly in control." },
          { title: "Transparency & Governance", desc: "Transparency, accountability, and appropriate human oversight are part of the product from the beginning." }
        ]
      },
      ecosystem: {
        number: "06 & 07",
        title: "One Company. One Philosophy.",
        headline: "Curenium is the beginning, not the whole story.",
        subtext: "Healthcare is where we're proving the philosophy. The same thinking extends into other complex workflows:",
        products: [
          { key: "curenium", name: "Curenium", desc: "Clinical and healthcare infrastructure", tag: "Healthcare" },
          { key: "sign", name: "Plannorium Sign", desc: "Agreements, signatures, and verified consent", tag: "Agreements" },
          { key: "id", name: "Plannorium Identity", desc: "Trusted, sovereign identity infrastructure", tag: "Identity" },
          { key: "aenex", name: "Aenex", desc: "Intelligent infrastructure for organisations and teams", tag: "Operations" },
          { key: "fabrin", name: "Fabrin", desc: "Connected end-to-end commerce, supply, and production flow", tag: "Commerce" }
        ],
        filterTitle: "The Plannorium Filter",
        filterDesc: "Plannorium isn't a collection of unrelated software products. We're building an ecosystem around a common idea: Make complex work feel simple. Every product must answer four questions:",
        questions: [
          "Is it simpler?",
          "Is it more connected?",
          "Does it remove friction?",
          "Does it help people do meaningful work better?"
        ],
        filterVerdict: "If the answer is no, we shouldn't build it."
      },
      commitments: {
        number: "08",
        title: "The Plannorium Way",
        items: [
          { rule: "Value Immediately", desc: "We don't want to overwhelm people with features. We want them to understand the value immediately." },
          { rule: "Show, Don't Tell", desc: "We don't want to tell people that our technology is revolutionary. We want to show them." },
          { rule: "Purposeful Intelligence", desc: "We don't want AI everywhere. We want intelligence where it actually matters." },
          { rule: "Better Infrastructure", desc: "We don't want more software. We want better infrastructure." }
        ]
      },
      threeActs: {
        number: "09",
        title: "The Story in Three Acts",
        acts: [
          {
            act: "01",
            title: "The World Is Too Complex",
            titleLine1: "The World Is",
            titleLine2: "Too Complex",
            desc: "Important work is buried beneath fragmented systems, disconnected data, and friction."
          },
          {
            act: "02",
            title: "We Believe It Can Be Simpler",
            titleLine1: "We Believe It",
            titleLine2: "Can Be Simpler",
            desc: "Technology should connect the pieces, reduce the noise, and help people focus on what matters."
          },
          {
            act: "03",
            title: "We're Building That Infrastructure",
            titleLine1: "We're Building",
            titleLine2: "That Infrastructure",
            desc: "Plannorium is building that infrastructure, and Curenium is where the story begins."
          }
        ]
      },
      closing: {
        number: "10",
        tagline: "The Closing",
        headline: "Build less noise. Build what matters.",
        subtext: "Plannorium is building infrastructure for a simpler way to work. It starts with healthcare. It starts with Curenium. But it doesn't end there. Because whether we're helping a clinician coordinate care, a business execute an agreement, or an organisation manage its knowledge and identity, the ambition remains the same:",
        pillars: [
          "Less complexity.",
          "More clarity.",
          "Better work."
        ],
        ctaEcosystem: "Explore Ecosystem",
        ctaRoadmap: "View Roadmap",
        ctaManifesto: "Read Manifesto"
      }
    },

    ecosystem: {
      title: "One philosophy.",
      titleAccent: "Five connected products.",
      tagline: "The Ecosystem",
      description: "Each Plannorium product makes one kind of complex work simple, and all of them share a single account. Curenium comes first, in healthcare, and the others follow.",
      jumpTo: "Jump to a product",
      today: "Today",
      withPlannorium: "With Plannorium",
      incomingModules: "More industries, same philosophy.",
      incomingModulesDesc: "We only build a new product when it makes a kind of complex work clearly simpler. Follow the roadmap to see what comes next.",
      ctaRoadmap: "View Roadmap",
      ctaContact: "Talk to Us",

      backToHome: "Return Home",
      visionTitle: "The Vision",
      visionText: "Building software that works well together."
    },
    vision: {
      backToEcosystem: "Home",
      tagline: "Our Vision",
      title: "Building",
      titleAccent: "Connected Infrastructure",
      titleSuffix: "where Complexity is Unavoidable.",
      description: "Plannorium exists to build the infrastructure that makes important work simpler, more connected, and more intelligent. We are proving the philosophy in healthcare and expanding across complex workflows.",
      northStar: {
        title: "Our Direction",
        text1: "The problem isn't a lack of software; it's that software often creates more complexity than it removes. We build for environments where people shouldn't spend their day managing fragmented systems.",
        text2: "When infrastructure works quietly in the background, professionals can focus their full attention on what actually matters."
      },
      pillars: [
        { title: "Infrastructure Over Noise", desc: "We don't want more software. We build cohesive, reliable infrastructure that connects fragmented systems." },
        { title: "AI That Assists The Work", desc: "AI shouldn't exist simply because it's possible. It exists to assist documentation and surface insights while keeping humans in control." },
        { title: "User-Controlled Identity", desc: "A secure Plannorium ID gives each person consistent control over access to their data and workflows." }
      ],
      roadmapTitle: "2030 Roadmap",
      milestones: [
        { year: "2026", goal: "Connect Curenium, Fabrin, Aenex, and Plannorium Sign through shared identity and data." },
        { year: "2028", goal: "Support secure clinical and commercial exchange across more markets." },
        { year: "2030", goal: "Give organizations a dependable set of connected tools for everyday operations." }
      ]
    },
    manifesto: {
      backToEcosystem: "Home",
      title: "The",
      titleAccent: "Manifesto.",
      quote: "Build less noise. Build what matters.",
      text1: "The world has more software than ever, yet important work still feels fragmented. Teams spend precious hours managing technology instead of doing the work that matters.",
      text2: "At Plannorium, we believe technology should reduce complexity, not add to it. We build infrastructure that connects the pieces, works quietly in the background, and makes complex work feel simple.",
      values: [
        { title: "Reduce the Noise", desc: "We don't overwhelm people with features. Technology should be clear, intuitive, and get out of the way." },
        { title: "AI That Assists, Not Replaces", desc: "AI should assist the work, not become the work. Transparency, accountability, and appropriate human oversight are built in." },
        { title: "Connected Infrastructure", desc: "Not a collection of unrelated apps, but a unified ecosystem where information flows without friction." }
      ],
      footerQuote: "Less complexity. More clarity. Better work."
    },
    compliance: {
      backToEcosystem: "Home",
      tagline: "Regulatory Framework",
      title: "Trust by",
      titleAccent: "Design.",
      description: "Plannorium builds its products around the data-protection and electronic-signature rules of the regions we operate in.",
      globalReach: "Global Reach",
      items: [
        {
          title: "Primary Jurisdiction",
          org: "GDPR, United Kingdom",
          desc: "Our core data governance is rooted in the United Kingdom and follows the UK GDPR framework for primary account services.",
          status: "Primary framework"
        },
        {
          title: "Data Location",
          org: "Regional requirements",
          desc: "Data is hosted in the EU and UK. Before going live in a new region, we review its data-residency and electronic-transaction rules with the customer.",
          status: "Reviewed per region"
        },
        {
          title: "Clinical Governance",
          org: "Health authority rules",
          desc: "Curenium records who viewed or changed each patient record, and when, so care providers can meet the privacy rules of their health authorities.",
          status: "Built in"
        },
        {
          title: "Contractual Validity",
          org: "Electronic Transaction Laws",
          desc: "Plannorium Sign is designed to meet the electronic-signature laws of the regions we operate in. It verifies each signer and keeps a record of every step.",
          status: "By design"
        }
      ],
      protocols: [
        { title: "Where Data Lives", desc: "Customer data is hosted in the EU and UK, and customers receive the full list of providers that process it." },
        { title: "Audit Readiness", desc: "Plannorium keeps audit records and reports that help your organisation answer regulators and auditors." },
        { title: "One Sign-in", desc: "One Plannorium ID across products, with roles that control who can see what." }
      ],
      footerText: "Request formal compliance documentation",
      footerEmail: "support@plannorium.com"
    },
    careers: {
      backToEcosystem: "Home",
      tagline: "Work at Plannorium",
      title: "Build Useful",
      titleAccent: "Products With Us.",
      description: "We are looking for thoughtful engineers, designers, and operators who care about solving real problems well.",
      culture: {
        brain: {
          title: "First-Principles Thinking",
          text: "We don't solve problems by looking at what others did. We break them down to their basic truths and rebuild from there."
        },
        rocket: {
          title: "Ownership With Support",
          text: "People have room to make decisions, clear responsibilities, and support when they need it."
        }
      },
      pipeline: {
        tagline: "Future Openings",
        title: "Role Openings",
        titleAccent: "Coming Soon",
        description: "We do not have public openings today, but we are happy to hear from people whose work fits what we are building.",
        cta: "Send us your work and a short introduction."
      },
      footerText: "Send your portfolio to:",
      footerEmail: "team@plannorium.com"
    },
    security: {
      backToEcosystem: "Home",
      tagline: "Security",
      title: "Protection",
      titleAccent: "at Every Layer.",
      description: "Plannorium uses encryption, access controls, audit records, and monitoring to protect data across its products.",
      features: [
        { title: "AES-256 Encryption", desc: "Sensitive data is encrypted at rest, with secure transport protection while it moves between systems." },
        { title: "Passkey sign-in", desc: "Passkey sign-in protects access across Plannorium products." },
        { title: "Least-Privilege Access", desc: "Access is limited by role, so people only see the data their work needs." },
        { title: "Monitoring and Alerts", desc: "Errors and outages raise alerts for our team, day and night." },
        { title: "Resilient Hosting", desc: "Redundant infrastructure helps services remain available when individual systems fail." },
        { title: "Encrypted Connections", desc: "All traffic travels over HTTPS with modern TLS." }
      ],
      infrastructure: {
        title: "Hardened Infrastructure",
        logsTitle: "Audit Logs",
        logsDesc: "Administrative actions are recorded to support security review and incident investigation.",
        permsTitle: "Granular Permissions",
        permsDesc: "RBAC (Role-Based Access Control) ensures that staff only see the data they need, precisely when they need it."
      },
      footer: {
        monitoring: "Continuous Monitoring",
        systemsStatus: "Uptime and errors are monitored around the clock."
      }
    },
    privacy: {
      backToEcosystem: "Home",
      title: "Privacy",
      titleAccent: "Policy.",
      lastUpdated: "Last updated: February 26, 2026",
      introduction: {
        title: "01. Introduction",
        text1: "When you use our services, you’re trusting us with your information. We understand this is a big responsibility and work hard to protect your information and put you in control.",
        text2: "This Privacy Policy is meant to help you understand what information we collect, why we collect it, and how you can update, manage, export, and delete your information. This policy applies to all **Plannorium** services, including **Curenium**, **Fabrin**, and **Plannorium ID**."
      },
      collection: {
        title: "Information We Collect",
        createsTitle: "Things you create or provide",
        createsDesc: "When you create a Plannorium ID, you provide us with personal information that includes your name and a password.",
        createsItems: ["Account Information", "Payment Data", "User Content"],
        usageTitle: "Usage & Device Insights",
        usageDesc: "We collect information about the apps, browsers, and devices you use to access Plannorium services.",
        usageItems: ["Unique Identifiers", "Browser Settings", "OS & IP Address"]
      },
      whyCollect: {
        title: "Why We Collect Data",
        text: "We use the information we collect from our services for the purposes described below:",
        items: [
          { title: "Service Delivery", desc: "Processing records and project files." },
          { title: "Improvement", desc: "Troubleshooting and performance optimization." },
          { title: "Product Development", desc: "Developing and improving product capabilities." },
          { title: "Security", desc: "2FA and anomaly detection protocols." }
        ]
      },
      controls: {
        title: "Your Privacy Controls",
        text: "You have choices regarding the information we collect. Review and adjust important settings in your Account Dashboard.",
        items: [
          { title: "Managing info", text: "Review and update information in real-time." },
          { title: "Export & Deleting", text: "Port your data to any external service." }
        ]
      },
      compliance: {
        title: "Regional Compliance Protocols",
        subtitle: "Primary Jurisdiction & Global Alignment",
        text: "Plannorium is registered and primarily governed by the laws of the United Kingdom (UK GDPR), serving as our global base, while also strictly respecting and complying with data sovereignty requirements and clinical governance standards across the MEA/MENA region (including NDPR in Nigeria, local health data residency and privacy mandates in Saudi Arabia, UAE, and beyond). As we scale globally, we ensure robust compliance aligned to the highest international data protection benchmarks.",
        globalReach: "Global Reach"
      },
      footer: "© 2026 Plannorium Ltd. Data Governance Unit."
    },
    terms: {
      backToEcosystem: "Home",
      title: "Terms of",
      titleAccent: "Service.",
      effectiveDate: "Effective: February 26, 2026",
      covered: {
        title: "What’s covered in these terms",
        text1: "We know it’s tempting to skip these Terms of Service, but it’s important to establish what you can expect from us as you use Plannorium services, and what we expect from you.",
        text2: "These terms reflect the way Plannorium’s business works, the laws that apply to our company, and certain things we’ve always believed to be true.",
        commitmentTitle: "Our Commitment",
        commitmentDesc: "Describes how we provide and develop Plannorium services, including Curenium and Fabrin.",
        responsibilityTitle: "Your Responsibility",
        responsibilityDesc: "Establishes certain rules for using our services, ensuring a safe environment for all parties."
      },
      commitment: {
        title: "Our Commitment",
        reliabilityTitle: "Service Reliability",
        reliabilityDesc: "We work to maintain the reliability and integrity of Plannorium services. This includes regular updates to Curenium’s clinical workflows and Fabrin’s commerce workflows as industry standards evolve.",
        innovationTitle: "Innovation & Continuity",
        innovationDesc: "Plannorium continues to develop capabilities such as clinical workflow support and supply-chain automation, and will notify you of significant changes to existing services."
      },
      responsibility: {
        title: "Your Responsibility",
        text: "To maintain the safety and performance of the Plannorium ecosystem, we expect all users to:",
        rules: [
          "Maintain the security of your Plannorium ID and 2FA credentials.",
          "Ensure all patient data uploaded to Curenium is accurate and lawful.",
          "Refrain from attempting to reverse-engineer or disrupt the platform or its services.",
          "Comply with local digital laws in your respective territory."
        ]
      },
      provider: {
        title: "Service Provider",
        text1: "Plannorium services are provided by, and you’re contracting with:",
        company: "Plannorium Ltd",
        jurisdiction: "Primary Jurisdiction: United Kingdom.",
        text2: "While our principal legal base is in the United Kingdom, Plannorium serves customers across markets, with an initial focus on the MEA and MENA regions. We respect applicable local business laws, data sovereignty requirements, and regulations in each territory where our services are offered.",
        address: "71-75 Shelton Street, Covent Garden, London, WC2H 9JQ, United Kingdom",
        reg: "Data hosted in the EU and UK; UK GDPR is our primary framework",
        globalReach: "Global Reach"
      },
      content: {
        title: "Your Content in our services",
        text1: "Some of our services allow you to upload, submit, store, send, receive, or share your own content. You have no obligation to provide any content to our services and you’re free to choose.",
        licenseTitle: "Intellectual Property License",
        licenseDesc: "Your content remains yours. You retain any intellectual property rights that you have in your content. For example, you have IP rights in the patient records you manage in Curenium or the business configurations you deploy via Fabrin."
      },
      liabilities: {
        title: "Liabilities",
        text: "Both the law and these terms try to strike a balance as to what you or Plannorium can claim from the other.",
        items: [
          "Fraud or fraudulent misrepresentation",
          "Personal injury caused by negligence",
          "Gross negligence & Willful misconduct",
          "Statutory rights that cannot be excluded"
        ]
      },
      footer: {
        text: "Need more information on our legal framework?",
        button: "Contact Legal Team"
      }
    },

    blog: {
      backToEcosystem: "Home",
      title: "Blogs",
      titleAccent: "Hub.",
      description: "Deep dives into clinical safety, data compliance, and technical engineering inside the healthcare and commerce sectors.",
      all: "All",
      curenium: "Curenium",
      aenex: "Aenex",
      fabrin: "Fabrin",
      sign: "Plannorium Sign",
      id: "Plannorium ID",
      readMore: "Read Article",
      writtenBy: "By",
      publishedOn: "Published on"
    },

    story: {
      brand: {
        heroEyebrow: "Built around the work that matters",
        closingTitle: "Less complexity.",
        closingAccent: "Better work.",
        eyebrow: "One company. One philosophy.",
        note: "The pieces, connected.",
        title: "Important work is complex.",
        titleAccent: "Using technology shouldn't be.",
        body: "We build the infrastructure that connects the pieces, reduces the noise and gives people more room to do meaningful work. Healthcare is where we begin.",
        principles: [
          { title: "Clear by design", body: "Less to navigate. A clearer next step." },
          { title: "Connected at the core", body: "People, information and work in context." },
          { title: "Intelligent with purpose", body: "Useful assistance. People in control." }
        ]
      },

      problem: {
        tagline: "The Problem",
        title: "More software.",
        titleAccent: "Still too much friction.",
        body: "Teams doing complex work juggle email, spreadsheets, chat and a dozen specialist systems. Each one solves a piece. None of them make the work simpler, and the know-how stays in a few experts' heads.",
        symptoms: [
          "Information typed in twice",
          "Steps only experts understand",
          "Hours lost between tools"
        ],
        tools: ["Email", "Spreadsheets", "Group chats", "Paper forms", "Legacy systems", "Shared drives"]
      },
      pillars: {
        tagline: "How Plannorium Helps",
        title: "One system.",
        titleAccent: "Simple for everyone.",
        items: [
          {
            title: "From fragmented tools to one connected system",
            desc: "We're bringing messages, documents, chats and sheets into one place, so information is captured once and used everywhere."
          },
          {
            title: "Built around the work itself",
            desc: "Healthcare, agreements, identity and shared knowledge. Each workflow has its own context, with the same care for clarity."
          },
          {
            title: "Intelligent tools that reduce complexity",
            desc: "Smart automation takes on the busywork: repeating steps, organising information and guiding new users through what to do next."
          },
          {
            title: "More time for what matters",
            desc: "Less time chasing updates and switching apps. More time for the people you serve and the work itself."
          }
        ],
        ui: {
          sources: ["Email", "Documents", "Conversations", "Sheets"],
          connected: "in context",
          steps: ["Connect", "Apply", "Assist", "Focus"],
          explore: "Select a source, a workflow or a step to see how the pieces fit together.",
          workflows: [
            { name: "Healthcare", detail: "Keep care coordination and the next action in view." },
            { name: "Agreements", detail: "Bring signatures, consent and agreement records together." },
            { name: "Identity", detail: "Manage access with one passkey-protected account." },
            { name: "Team knowledge", detail: "Give documents, processes and shared knowledge a home." }
          ],
          actionStates: ["Information captured once.", "Related context, organised.", "Ready for people to review.", "A clear next action, with people in control."],
          progress: "Turn work into progress",
          actions: ["Capture", "Organise", "Review", "Act"],
          days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
          focus: "Focus on what matters"
        }
      },
      industries: {
        tagline: "Where We're Starting",
        title: "Starting with healthcare.",
        titleAccent: "Built to go further.",
        subtitle: "Healthcare is the first industry we're simplifying. The tools we build along the way, for agreements, team knowledge and commerce, are designed to carry into every industry that runs on complex work.",
        today: "Today",
        withPlannorium: "With Plannorium",
        visit: "Visit",
      },
      products: {
        curenium: {
          label: "Healthcare",
          product: "Curenium",
          audience: "For hospitals, clinics and care teams",
          headline: "Calmer wards, clearer care.",
          problem: "Care teams switch between records, rosters, pagers and paperwork while patients wait.",
          solution: "Curenium puts team updates, patient notes, beds and bookings in one view, so every nurse and doctor knows what needs attention next.",
          items: [
            "Keeps your team in sync",
            "Cuts documentation time",
            "Streamlines hospital operations",
            "Makes care easier to reach for patients"
          ],
          ui: {
            messages: ["Patient in 4B moved to recovery", "Lab results are back for Bed 2", "Handover notes updated"],
            noteTabs: ["Notes", "Vitals", "Labs", "Medications"],
            noteStatus: "Note saved to record",
            patient: "Amina Yusuf · 54",
            bed: "Bed 3A",
            available: "Available",
            depts: ["Lab", "Pharmacy", "Billing"],
            book: "Book a consultation",
            chooseDate: "Choose a date",
            chooseDoctor: "Select a doctor",
            bookNow: "Book now",
            confirmed: "Confirmed"
          }
        },
        id: {
          label: "Identity",
          product: "Plannorium ID",
          audience: "For everyone who uses Plannorium",
          headline: "One secure account for everything.",
          problem: "Every new tool means another password to remember, another login to manage and another place your data lives.",
          solution: "Plannorium ID gives each person one passkey-protected account that works across every Plannorium product, with full control over sessions and access.",
          items: [
            "One login for every product",
            "Passkeys instead of passwords",
            "See every active session",
            "Decide who gets access"
          ],
          ui: {
            continueWith: "Continue with Plannorium ID",
            passkey: "Passkey verified",
            useBiometrics: "Use your fingerprint or face",
            sessions: ["MacBook Pro · London", "iPhone · Abuja", "Windows · Riyadh"],
            thisDevice: "This device",
            signOut: "Sign out",
            apps: ["Curenium", "Plannorium Sign", "Aenex"],
            access: "Access"
          }
        },
        sign: {
          label: "Agreements",
          product: "Plannorium Sign",
          audience: "For any team that signs contracts and consent forms",
          headline: "Agreements, signed and settled.",
          problem: "Contracts wait on printers, scanners and long email chains, with no clear record of who signed what.",
          solution: "Plannorium Sign verifies every signer, collects signatures in minutes and keeps a clear record of each step.",
          items: [
            "Verify every signer",
            "Sign in minutes, on any device",
            "Everyone signs in the right order",
            "A clear record of every step"
          ],
          ui: {
            verified: "Identity verified",
            checks: ["Email", "Phone", "ID document"],
            document: "Service Agreement.pdf",
            signHere: "Sign here",
            signers: ["You", "Legal team", "Client"],
            done: "Signed",
            waiting: "Waiting",
            trail: ["Sent", "Viewed", "Signed", "Completed"]
          }
        },
        aenex: {
          label: "Team Knowledge",
          product: "Aenex",
          audience: "For teams whose know-how lives in too many places",
          headline: "Your team's knowledge, organised.",
          problem: "Docs, notes and processes live in too many places, and new hires don't know where to start.",
          solution: "Aenex will bring documents, tables and workflows into one structured workspace anyone can find their way around.",
          items: [
            "Docs, tables and notes together",
            "Find anything in seconds",
            "Turn processes into checklists",
            "New hires know where to start"
          ],
          ui: {
            workspace: "Team workspace",
            pages: ["Onboarding", "Policies", "Procedures", "Meeting notes"],
            search: "leave policy",
            results: ["Leave and time off policy", "Requesting leave: checklist"],
            checklist: "Monthly stock check",
            tasks: ["Count inventory", "Log differences", "Send report"],
            startHere: "Start here",
            welcome: ["Read the team handbook", "Set up your accounts", "Meet your buddy"]
          }
        },
        fabrin: {
          label: "Commerce",
          product: "Fabrin",
          audience: "For brands, makers, wholesalers and retailers",
          headline: "From producer to buyer, in one flow.",
          problem: "Orders, catalogs and production updates are scattered across chat threads, notebooks and spreadsheets.",
          solution: "Fabrin will connect brands, producers, distributors and retailers, so every order is tracked from the first message to final delivery.",
          items: [
            "Orders captured from the first message",
            "Share your catalog in one tap",
            "Track production stage by stage",
            "Every party in one flow"
          ],
          ui: {
            message: "Can I get 40 pieces by Friday?",
            order: "Order #1042 · 40 pcs",
            catalog: "Spring catalog",
            sent: "Sent",
            stages: ["Cutting", "Sewing", "Finishing", "Delivery"],
            parties: ["Brand", "Maker", "Distributor", "Retailer"]
          }
        }
      },
      connected: {
        tagline: "One Account",
        title: "One login.",
        titleAccent: "Every tool.",
        subtitle: "Plannorium ID ties everything together. Sign in once, and your identity, permissions and data move with you across every product.",
        points: [
          "Sign in once with a passkey",
          "Enter information once, use it everywhere",
          "See and control who has access"
        ],
        cta: "Get your Plannorium ID",
        nodes: ["Healthcare", "Commerce", "Knowledge", "Agreements"]
      },
      closing: {
        title: "Complex work,",
        titleAccent: "made simple.",
        subtitle: "Start with the tool your team needs today. Everything else connects when you're ready.",
        ctaPrimary: "Explore Products",
        ctaSecondary: "Talk to Us"
      }
    },
    landing: {
      curenium: {
        tagline: "AI-Orchestrated Clinical Infrastructure",
        description: "A unified healthcare operations platform for faster, safer, and more coordinated care through real-time communication and clear operational insight."
      },
      esign: {
        productName: "Plannorium Sign",
        verifyTitle: "Identity Verification",
        verifyDesc: "Secure multi-factor proofing before document access.",
        drawTitle: "Visual Signature",
        drawDesc: "Draw or upload your signature with a clear record of each step.",
        statusSigning: "Signing...",
        statusVerified: "Verified",
        completed: "Contract Executed",
        drawPlaceholder: "Draw Signature Here"
      },
      aenex: {
        workspaceTitle: "Structured Workspace",
        workspaceDesc: "Organize documents, tables, and workflows in real time.",
        canvasTitle: "Document Canvas",
        canvasDesc: "Write with rich markdown, nested pages, and shared workspace context.",
        editorPlaceholder: "Type '/' for commands..."
      },
      dashboardCanvas: {
        overview: "Overview",
        securityProfile: "Security Profile",
        accessKeys: "Access Keys",
        developerTools: "Developer Tools",
        globalIdentity: "Global Identity",
        securityScore: "Security Score",
        passkeyProtection: "Passkey Protection",
        passkeyDesc: "Protect your digital identity with passkey sign-in.",
        activeSessions: "Active Sessions",
        verifiedDevices: "Verified Devices",
        oauthApps: "OAuth Apps",
        connectedSites: "Connected Sites",
        ipProtection: "IP Protection",
        militaryEncryption: "256-bit Encryption",
        authTraffic: "Authentication Traffic",
        liveFeedback: "Live Feedback"
      },
      howItWorks: {
        step1: "Real-time Coordination",
        step1Desc: "Coordinate complex operations with split-second precision across your entire clinical facility.",
        step2: "Visual Logic",
        step2Desc: "Our intuitive drag-and-drop interfaces turn complex data into manageable, visual workflows.",
        step3: "Automated Resourcing",
        step3Desc: "Live operational data helps teams allocate resources before bottlenecks occur.",
        bedDemo: {
          title: "Resource Roster",
          ward: "Clinical Ward A",
          occupied: "In Consultation",
          available: "Available",
          dropHere: "Assign Specialist",
          cleaning: "Sanitizing"
        },
        aiAssistant: {
          title: "Cura",
          suggestion: "Review needed: Ward B vitals are 2 hours overdue.",
          action: "Review Care Plan",
          referral: "Request Specialist Review",
          status: "Reviewing Live Vitals...",
          prescriptions: "Medication Review Pending"
        }
      },
      identity: {
        portableTitle: "Portable Identity",
        portableDesc: "Your secure credentials travel with you across all Plannorium ecosystem products.",
        securityTitle: "Strong Protection",
        securityDesc: "Encrypted in transit and at rest. Passkey sign-in."
      },
      fabrin: {
        title: "Commerce Ecosystem",
        tagline: "Connected SCM & Distribution",
        description: "From brand ownership to retail distribution. Connecting tailors, food vendors, and retailers in a single flow.",
        whatsapp: "Chat Automation",
        crm: "Unified CRM",
        whatsappStatus: "Order received from Brand X",
        whatsappConnecting: "Connecting Production Circle...",
        whatsappCatalog: "Catalog sent to Retailer Y",
        crmStatus: "CRM Status",
        crmCycles: "Cycles",
        partiesLinked: "Parties Linked",
        activityStatus: "Recent Activity",
        circles: {
          brand: "Brand Owner",
          production: "Production",
          distribution: "Distribution",
          retail: "Retailer",
          customer: "Customer"
        }
      },
      philosophy: {
        tagline: "Our Philosophy",
        line1: "Technology should reduce complexity,",
        line1Accent: "NOT ADD TO IT.",
        line2: "We build the infrastructure",
        line2Accent: "THAT MAKES WORK SIMPLE.",
        line3: "Less noise, more clarity,",
        line3Accent: "BETTER WORK.",
        subtext: "Our mission: put the expertise behind complex work within reach of every team, everywhere, so it is shared by everyone instead of held by a few."
      },
      protocol: {
        tagline: "How It Connects",
        title: "One Connected",
        titleAccent: "Workflow.",
        items: [
          {
            title: "Clinical Operations",
            product: "Curenium",
            desc: "Care teams can capture information once and use it across day-to-day clinical operations.",
            feature: "Automated EHR Sync"
          },
          {
            title: "Digital Signing",
            product: "Plannorium Sign",
            desc: "Teams can verify signers, execute contracts, and keep a clear record of every step.",
            feature: "Recorded signatures"
          },
          {
            title: "Shared Knowledge",
            product: "Aenex",
            desc: "Documents, notes, tables, and team knowledge live together in one structured workspace.",
            feature: "Structured Workspace"
          },
          {
            title: "Unified Identity",
            product: "Plannorium ID",
            desc: "One secure identity gives users consistent access across the Plannorium product suite.",
            feature: "Single Sign-On"
          },
          {
            title: "Market Flow",
            product: "Fabrin",
            desc: "Connects the entire market flow from producer to final buyer, unifying wholesalers, distributors, tailors, and retailers in one end to end tool.",
            feature: "End to End Market Flow"
          }
        ]
      }
    }
  },
  ar: {
    productStatus: { available: "متاح الآن", december: "ديسمبر 2026", q1_2027: "الربع الأول من 2027", development: "قيد التطوير" },
    refresh: {
      "flowTitle": "العمل، مترابطاً.",
      "flowBody": "رسائل ومستندات واتفاقيات ومعرفة مشتركة. مسار أوضح من المعلومة إلى الإجراء.",
      "flowLabels": [
            "تنسيق الرعاية",
            "المحادثات",
            "المستندات",
            "الاتفاقيات",
            "الهوية",
            "معرفة الفريق",
            "المواعيد",
            "التجارة"
      ],
      "more": "اكتشف كيف نعمل",
      "journey": "اكتشف بلانوريوم",
      "journeyBody": "الأشخاص والمبادئ والخطط وراء المنتجات.",
      "roadmap": "خارطة الطريق",
      "team": "الفريق",
      "industries": "القطاعات",
      "brand": "التصميم وقصة العلامة",
      "company": "الشركة",
      "roadmapTitle": "ما بنيناه. وما يأتي لاحقاً.",
      "roadmapBody": "مسارنا الكامل، من التأسيس إلى المنتجات التي تتبلور.",
      "built": "أُنجز",
      "progress": "قيد التنفيذ",
      "next": "لاحقاً",
      "teamTitle": "الأشخاص وراء العمل.",
      "industriesTitle": "مصمّم حول العمل نفسه.",
      "industriesBody": "نبدأ بالرعاية الصحية. ويمتد النهج نفسه إلى الاتفاقيات ومعرفة الفريق والتجارة.",
      "visionTitle": "ضجيج أقل. وعمل أكثر قيمة.",
      "brandTitle": "الوضوح جزء من التصميم.",
      "brandBody": "تتبع هويتنا فكرة برمجياتنا نفسها: جعل العمل المعقّد بسيطاً.",
      "brandPrinciples": [
            {
                  "title": "العلامة",
                  "body": "حرف P جزء من اسم بلانوريوم. وتمنح أعمدته المتكررة الهوية إيقاعاً مشتركاً."
            },
            {
                  "title": "مساحة للتفكير",
                  "body": "أسطح محايدة دافئة وخطوط واضحة ومساحات واسعة تضع العمل أولاً."
            },
            {
                  "title": "خطوة تالية واضحة",
                  "body": "يوجّه الأخضر الزمردي الانتباه إلى الإجراء التالي. وتمنح البداية المستقيمة والنهاية المستديرة أزرارنا شكلها."
            }
      ],
      "latest": "أحدث مقالاتنا",
      "viewBlog": "عرض المدونة",
      "readBlog": "اقرأ المقال",
      "articleLanguage": "المقالات باللغة الإنجليزية",
      "blogTitles": {
            "best-hipaa-compliant-embedded-e-signature-api-healthcare-saas": "اختيار واجهة توقيع إلكتروني مضمّنة للرعاية الصحية",
            "plannorium-sign-vs-docusign-vs-dropbox-sign-vs-pandadoc-2026-comparison": "مقارنة منصات التوقيع الإلكتروني في 2026",
            "why-hospitals-stuck-fragmented-systems-2026": "لماذا لا تزال المستشفيات تعاني من الأنظمة المتفرقة"
      },
      "contactTitle": "ما الذي تودّ مناقشته؟",
      "contactBody": "اختر نوع الاستفسار، ثم أخبرنا قليلاً عمّا تحتاجه.",
      "topics": [
            {
                  "id": "product",
                  "title": "المنتجات",
                  "desc": "اسأل عن منتج أو شاهده أثناء العمل."
            },
            {
                  "id": "partnership",
                  "title": "الشراكات",
                  "desc": "استكشف فرص العمل مع بلانوريوم."
            },
            {
                  "id": "support",
                  "title": "الدعم",
                  "desc": "احصل على مساعدة لحساب أو منتج."
            },
            {
                  "id": "careers",
                  "title": "العمل معنا",
                  "desc": "شارك أعمالك ونبذة عنك."
            },
            {
                  "id": "general",
                  "title": "استفسار عام",
                  "desc": "اطرح أي سؤال آخر."
            }
      ],
      "name": "اسمك",
      "firstName": "الاسم الأول",
      "lastName": "اسم العائلة",
      "email": "بريدك الإلكتروني",
      "organization": "المؤسسة",
      "organizationOptional": "المؤسسة (اختياري)",
      "message": "كيف يمكننا مساعدتك؟",
      "prepare": "تجهيز البريد",
      "openEmail": "فتح مسودة البريد",
      "edit": "تعديل التفاصيل",
      "emailNotice": "يفتح هذا تطبيق البريد مع استفسارك جاهزاً للمراجعة. لا يُرسل شيء من هذه الصفحة.",
      "ready": "استفسارك جاهز للمراجعة.",
      "topic": "الاستفسار",
      "back": "العودة للرئيسية",
      "teamLink": "تعرّف على الفريق"
},
    homeDraft: {
      heroStory: {
        index: "كورينيوم في",
        industries: ["المستشفيات", "الصيدليات", "العيادات", "المختبرات", "غسيل الكلى"],
        live: "كورينيوم، أول منتجاتنا، متاح الآن.",
        cardsNote: "نماذج من شاشات كورينيوم بأسماء مرضى غير حقيقية.",
        days: ["إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة"],
        cards: {
          med: { area: "جولة الأدوية", title: "ليلى حداد", meta: "سرير 2 · جناح 4B", line: "أموكسيسيلين 500 ملغ كبسولات", chips: ["500 ملغ", "فموي", "3 مرات يومياً"], pill: "موعدها 08:00", action: "إعطاء الجرعة" },
          handover: { area: "التسليم", title: "توماس ريد", meta: "من المناوبة الليلية إلى النهارية", rows: [["الوضع", "انخفاض خفيف في الضغط ليلاً."], ["التوصية", "إعادة قياس الضغط كل ساعتين."]] },
          chat: { area: "الجناح 4", avatar: "كح", title: "كريم حداد", meta: "07:42", line: "في الطريق. يرجى إعادة قياس العلامات الحيوية بعد 30 دقيقة.", chips: ["ليلى حداد"] },
          shift: { area: "تقدم المناوبة", title: "المناوبة النهارية", meta: "من 07:00 إلى 19:00", pill: "في المناوبة", foot: "أُنجزت 7 من 11 مهمة" },
          who: { area: "السلامة الجراحية", title: "جيمس ويتاكر", meta: "غرفة العمليات 2", checks: ["تسجيل الدخول", "الوقفة الجراحية", "تسجيل الخروج"], foot: "تم تأكيد هوية المريض والموضع والإجراء" },
          receipt: { area: "اكتملت عملية البيع", rows: [["باراسيتامول 500 ملغ × 2", "£3.20"], ["أموكسيسيلين 500 ملغ", "£8.50"], ["المجموع", "£11.70"]], foot: "البائع: كلوي مارتن" },
          stock: { area: "المخزون", title: "أموكسيسيلين 500 ملغ كبسولات", pill: "متبقٍ 20", foot: "إعادة الطلب عند 25" },
          rx: { area: "وصفة طبية", title: "أميرة صالح", line: "ميتفورمين 500 ملغ، 56 قرصاً", pill: "جاهزة للاستلام" },
          expiry: { area: "قريب الانتهاء", title: "إنسولين غلارجين", meta: "التشغيلة AX2291، تنتهي في 29/12/2026", pill: "21 يوماً", foot: "4 عبوات على الرف" },
          appt: { area: "المريض التالي", title: "إميلي كارتر", meta: "10:30 · فحص عام", pill: "وصل", foot: "ينتظر منذ 6 دقائق" },
          week: { area: "هذا الأسبوع", foot: "9 مواعيد اليوم" },
          dental: { area: "الأسنان", title: "صوفيا رومانو", meta: "مخطط المريض", foot: "اضغط على سن لتسجيله." },
          note: { area: "ملاحظة الاستشارة", title: "إميلي كارتر", rows: [["الشكوى", "سعال منذ 5 أيام."], ["التقييم", "عدوى فيروسية على الأرجح."], ["الخطة", "سوائل. مراجعة بعد أسبوع."]] },
          result: { area: "المختبر", title: "تعداد الدم الكامل", meta: "ليلى حداد", pill: "النتيجة جاهزة", rows: [["الهيموغلوبين", "12.8 g/dL"], ["كريات الدم البيضاء", "7.2 × 10⁹/L"]] },
          sample: { area: "تم سحب العينة", title: "اليوريا والأملاح", meta: "توماس ريد · 07:58", foot: "الأنبوب 3 من 3" },
          critical: { area: "قيمة حرجة", title: "البوتاسيوم 6.1 mmol/L", meta: "أميرة صالح", pill: "حرجة", foot: "أُبلغ د. عمر رحمن الساعة 08:12" },
          queue: { area: "الطلبات", rows: [["بانتظار العينة", "4"], ["قيد التحليل", "7"], ["جاهزة للتقرير", "3"]] },
          station: { area: "المحطة 01", title: "توماس ريد", meta: "قيد التنفيذ منذ 07:30", pill: "قيد الاستخدام", foot: "الفحص التالي بعد 12 دقيقة" },
          quality: { area: "الجودة", rows: [["URR", "71%"], ["Kt/V", "1.42"]], foot: "محسوبة من نتائج اليوريا" },
          session: { area: "جلسات اليوم", rows: [["مكتملة", "12"], ["فائتة", "1"], ["المجموع", "14"]] },
          limits: { area: "للمراجعة", title: "أميرة صالح", line: "خارج حدود الوصفة", pill: "الضغط الانقباضي دون الحد" },
        },
      },
      hero: "برمجيات للعمل المعقّد البعيد عن الأضواء الذي يُبقي القطاعات مستمرة.",
      support: "نبني منتجاً متخصصاً لكل نوع من العمل، ونبدأ بكورينيوم للرعاية الصحية.",
      productsAction: "كل المنتجات",
      learnMore: "اعرف المزيد",
      stage: {
        curenium: {
          name: "كورينيوم",
          action: "زيارة كورينيوم",
        },
        sign: {
          name: "بلانوريوم ساين",
          action: "اقرأ عن ساين",
        },
        aenex: {
          name: "أينكس",
          action: "اقرأ عن أينكس",
        },
        fabrin: {
          name: "فابرين",
          action: "اقرأ عن فابرين",
        },
      },
      connectsTitle: "حساب واحد. لكل العائلة.",
      connectsLine1: "بلانوريوم آيدنتيتي هو الحساب المشترك عبر منتجاتنا.",
      connectsLine2: "مكان واحد لإدارة تسجيل الدخول والوصول مع نمو عائلة المنتجات.",
      connectsDiagram: "بلانوريوم آيدنتيتي يربط كورينيوم وساين وأينكس وفابرين",
      whyTitle: "إدارة أقل. ومساحة أكبر للعمل.",
      whyCopy: "تجعل الأدوات المتفرقة العمل المهم أصعب مما ينبغي. نبني برمجيات مترابطة تقلل التعقيد، لتركّز الفرق على العمل الذي يهمها.",
      visionAction: "اقرأ رؤيتنا",
      contact: "تواصل معنا",
      navigation: "التنقل الرئيسي",
      openMenu: "فتح القائمة",
      closeMenu: "إغلاق القائمة",
      skip: "انتقل إلى المحتوى",
      light: "التبديل إلى المظهر الفاتح",
      dark: "التبديل إلى المظهر الداكن",
      language: "English",
      family: "عائلة المنتجات",
    },
    navigation: {
      brand: "بلانوريوم",
      links: {
        about: "من نحن",
        philosophy: "فلسفتنا",
        products: "منتجاتنا",
        protocol: "كيف تترابط",
        industries: "القطاعات",
        howItWorks: "كيف نعمل",
        roadmap: "خارطة الطريق",
        team: "الفريق",
        blog: "المدونة"
      },
      cta: "عرض المنتجات",
    },

    products: {
      title: "منتجاتنا",
      subtitle:
        "مجموعة مركزة من المنتجات البرمجية المصممة لحل تحديات تشغيلية حقيقية للشركات الحديثة.",
      active: "وحدة نشطة",
      learnMore: "تعرف أكثر على",
      ctaExploreMore: "استكشاف المنظومة الكاملة",

      items: [
        {
          title: "فابرين",
          subtitle:
            "منصة لعمليات الأزياء تربط العلامات التجارية والبائعين والخياطين من خلال التعاون الفوري وسير عمل إنتاجي عملي.",
          cta: "جرب فابرين مجاناً",
        },
        {
          title: "كورينيوم",
          subtitle:
            "برمجيات سريرية مصممة لكل مقدم رعاية: الرعاية والعمليات في منصة واحدة للمستشفيات والعيادات والصيدليات والمرافق المتخصصة.",
          cta: "استكشف كورينيوم",
        },
      ],
    },
    why: {
      title: "نبني برمجيات تدوم.",
      pillars: [
        "الهندسة الدقيقة",
        "التصميم الأول للثقافة",
        "البنية التحتية القابلة للتوسع",
      ],
      descriptions: [
        "يتم صياغة كل سطر من الكود بعناية فائقة، مما يضمن الموثوقية والأداء على نطاق واسع.",
        "تركز فلسفتنا التصميمية على تجربة المستخدم وثقافة الشركة، مما يخلق منتجات تبدو بديهية وبشرية.",
        "مبنية من الأساس لتنمو مع عملك، تتكيف بنيتنا التحتية وتتوسع بسلاسة.",
      ],
    },
    roadmap: {
      tagline: "خارطة الطريق",
      title: "ما يأتي",
      titleAccent: "بعد ذلك.",
      description: "ما أنجزناه، وما نعمل عليه الآن، وما يأتي بعد ذلك، لهندسة بنية تحتية تجعل العمل المعقد يبدو بسيطاً.",
      items: [
        { when: "2025", text: "تأسيس بلانوريوم، ووضع الأساس لبنية تحتية أبسط وأكثر ترابطاً." },
        { product: "curenium", text: "كورينيوم، برمجيات سريرية مصممة لكل مقدم رعاية: المستشفيات والعيادات والصيدليات والمرافق المتخصصة." },
        { product: "sign", text: "بلانوريوم ساين، للاتفاقيات والموافقات." },
        { product: "aenex", text: "أينكس، مساحة عمل منظمة لمعرفة الفريق." },
        { when: "المستقبل", text: "أدوات مترابطة لمزيد من القطاعات التي تقوم على عمل معقّد، بضجيج أقل وتركيز أكبر على ما يهم." },
      ],

      phase: "مرحلة",
      completed: "مكتمل",
      active: "نشط",
      researching: "جاري البحث",
      upcoming: "قادم"

    },
    team: {
      title: "القيادة",
      titleAccent: "العمل المعقّد بسيطاً.",
      headline: "الفريق الذي يجعل",
      tagline: "الفريق",
      leadershipHeading: "القيادة",
      engineeringHeading: "الهندسة",
      productHeading: "المنتج والمحتوى والتواصل",
      qaHeading: "الجودة والدعم",
      supportHeading: "هندسة الدعم",
      crewHeading: "الجودة والدعم",
      leadership: [
        { 
          name: "مصطفى شعيبو", 
          role: "المؤسس والرئيس التنفيذي",
          image: "/team-mustapha.png",
          social: {
            linkedin: "https://www.linkedin.com/in/mustapha-shuaibu-91037a1b7/",
            // twitter: "https://x.com/_mussan_planner?s=21",
            instagram: "https://www.instagram.com/m_planner_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
          }
        },
        {
          name: "آصف محمد",
          role: "شريك مؤسس والرئيس التنفيذي للتسويق",
          image: "/asif.png",
          social: {
            linkedin: "https://www.linkedin.com/in/asif-muhammad-6288781/"
          }
        },
        {
          name: "عثمان عباسي",
          role: "شريك مؤسس والرئيس التنفيذي للعمليات",
          image: "/usman.png",
          social: {
            linkedin: "https://www.linkedin.com/in/muhammad-usman-abbasi/"
          }
        },
      ],
      engineering: [
        {
          name: "بيلو عبد الصمد",
          role: "رئيس قسم الهندسة",
          image: "/bello.png",
        },
      ],
      product: [
        {
          name: "مارتينا كوستروفيكا",
          role: "مديرة منتج",
          image: "/martyna-kostrowicka.png",
          social: {
            linkedin: "https://www.linkedin.com/in/martynakostrowicka/"
          }
        },
        {
          name: "ويزدوم أوده",
          role: "مدير محتوى",
          image: "/wisdom-odeh.png",
          social: {
            linkedin: "https://www.linkedin.com/in/wisdom-odeh/"
          }
        },
        {
          name: "محمد هميل أوان",
          role: "رئيس وسائل التواصل الاجتماعي",
          image: "/humayl.png",
          social: {
            linkedin: "https://www.linkedin.com/in/humyal-awan-7449a61a5/"
          }
        },
      ],
      qa: [
        {
          name: "أحمد قيطاف",
          role: "مختبر جودة البرمجيات",
          image: "/Ahmed-guettaf-upscaled.png",
          social: {
            linkedin: "https://www.linkedin.com/in/ahmed-guettaf-919135248/"
          }
        },
        {
          name: "غافن دافي",
          role: "مختبر جودة ومهندس دعم",
          image: "/gavin-duffy.png",
          social: {
            linkedin: "https://www.linkedin.com/in/gavin-duffy/"
          }
        },
      ],
      support: [
        {
          name: "غافن دافي",
          role: "مختبر جودة ومهندس دعم",
          image: "/gavin-duffy.png",
          social: {
            linkedin: "https://www.linkedin.com/in/gavin-duffy/"
          }
        },
      ],
      supporting:
        "القيادة والمتخصصون الذين يشكلون رؤية منتجات بلانوريوم وهندستها وجودتها.",
    },
    footer: {
      brand: "بلانوريوم",
      legalName: "شركة بلانوريوم المحدودة (Plannorium Ltd)",
      tagline: "نجعل العمل المعقّد بسيطاً، لكل فريق يقوم به.",
      linksTitle: "روابط",
      contactTitle: "اتصل بنا",
      email: "support@plannorium.com",
      infoEmail: "info@plannorium.com",
      supportEmail: "support@plannorium.com",
      registeredOffice: "المقر المسجل",
      address: "71-75 شارع شيلتون، كوفنت غاردن، لندن، WC2H 9JQ، المملكة المتحدة",
      offices: [
        { city: "لندن", country: "المملكة المتحدة", address: "71-75 شارع شيلتون، كوفنت غاردن، WC2H 9JQ" },
        { city: "الرياض", country: "المملكة العربية السعودية", address: "" },
        { city: "أبوجا", country: "نيجيريا", address: "منطقة الأعمال المركزية" }
      ],
      phone: "الهاتف",
      newTab: "يفتح في علامة تبويب جديدة",
      copyright: "© 2026 شركة بلانوريوم المحدودة",
      status: "النظام يعمل",
      globalReach: "تغطية عالمية",
      sections: {
        products: "منتجاتنا",
        company: "الشركة",
        more: "المزيد",
        legal: "قانوني"
      },
      companyLinks: {
        about: "من نحن",
        vision: "الرؤية",
        manifesto: "البيان",
        ecosystem: "المنظومة",
        careers: "الوظائف",
        blog: "المدونة"
      },
      legalLinks: {
        privacy: "الخصوصية",
        terms: "الشروط",
        compliance: "الامتثال",
        security: "الأمان"
      }
    },

    about: {
      backToHome: "العودة للرئيسية",
      tagline: "قصة علامتنا التجارية",
      hero: {
        title: "نؤمن بأن التكنولوجيا يجب أن تجعل",
        titleAccent: "العمل المعقد يبدو بسيطاً.",
        subtext: "توجد بلانوريوم لبناء البنية التحتية التي تجعل العمل المهم أكثر بساطة وترابطاً وذكاءً. نحن نبني لقطاعات يكون فيها التعقيد أمراً لا مفر منه، لكن تجربة إدارة ذلك التعقيد لا يجب أن تكون كذلك."
      },
      stats: [
        { value: "01 معيار", label: "تقليل الضجيج، لا الإضافة إليه" },
        { value: "05 منتجات", label: "مترابطة عبر منظومة رقمية موحدة" },
        { value: "100%", label: "إشراف بشري كامل وشفافية مطلقة" }
      ],
      problem: {
        number: "01",
        title: "المشكلة",
        headline: "يمتلك العالم برمجيات أكثر من أي وقت مضى. ومع ذلك، لا يزال العمل المهم يبدو مجزأً.",
        desc1: "يتنقل الناس بين أنظمة مختلفة. تدفن المعلومات. تصبح الاتصالات مشوشة ومزعجة. تقضي الفرق وقتاً في إدارة التكنولوجيا بدلاً من إنجاز العمل الحقيقي المهم.",
        desc2: "في البيئات الحساسة والمنظمة، يصبح هذا الأمر أكثر خطورة وتأثيراً. المشكلة ليست نقصاً في التكنولوجيا؛ بل أن التكنولوجيا غالباً ما تخلق تعقيداً يفوق ما تزيله.",
        points: [
          { title: "سير عمل مجزأ", desc: "معرفة حيوية محاصرة داخل تطبيقات معزولة وعلامات تبويب غير مترابطة." },
          { title: "ضجيج الاتصال", desc: "محادثات وتنبيهات وقرارات منفصلة تماماً عن السياق التشغيلي الفعلي." },
          { title: "الإرهاق الإدراكي", desc: "قضاء ساعات طويلة في إدارة الأدوات بدلاً من خدمة المرضى أو العملاء أو المنظمات." }
        ]
      },
      belief: {
        number: "02",
        title: "ما نؤمن به",
        headline: "في بلانوريوم، نؤمن بأنه يجب أن تكون هناك طريقة أفضل.",
        desc: "يجب أن تقلل التكنولوجيا من التعقيد، لا أن تضيف إليه. يجب أن تبدو واضحة ومترابطة، وأن تعمل بهدوء في الخلفية بينما يركز الناس على ما يهم حقاً.",
        standard: "هذا هو المعيار الذي نبني من أجله."
      },
      healthcare: {
        number: "03",
        title: "من أين نبدأ: الرعاية الصحية",
        headline: "إثبات فلسفتنا حيث تكون الرهانات في أعلى مستوياتها.",
        desc1: "تعد الرعاية الصحية أحد أوضح الأمثلة على هذه المشكلة. يعتمد الأطباء والممرضون والإداريون والمختبرات والصيدليات والمرضى جميعاً على انتقال المعلومات بين الأشخاص والأنظمة.",
        desc2: "في كثير من الأحيان، تتشتت هذه المعلومات عبر مسارات عمل مفككة. كثرة الأنظمة لا تعني بالضرورة رعاية أفضل؛ ما تحتاجه الرعاية الصحية حقاً هو بنية تحتية أفضل. وهنا تبدأ كورينيوم."
      },
      curenium: {
        number: "04",
        title: "تعرف على كورينيوم",
        headline: "تقليل الضجيج. لا الإضافة إليه.",
        subtext: "كورينيوم هي خطوتنا الكبرى الأولى نحو بنية تحتية سريرية أكثر بساطة: منصة واحدة تجمع الاتصال والتعاون ومسارات الرعاية، مهيأة لكل مقدم رعاية. الذكاء الاصطناعي يساعد في العمل، ويبقى القرار للناس.",
        callout: "الهدف ليس إجبار ممارسي الرعاية الصحية على تعلم نظام معقد آخر، بل جعل العمل نفسه يبدو أبسط وأوضح.",
        items: [
          "الاتصال السريري",
          "معلومات المريض",
          "تنسيق الرعاية",
          "المواعيد والجداول",
          "سير العمليات التشغيلية",
          "العمل المدعوم بالذكاء الاصطناعي"
        ]
      },
      ai: {
        number: "05",
        title: "ذكاء اصطناعي يعمل معك",
        headline: "يجب أن يساعد الذكاء الاصطناعي العمل، لا أن يتحول هو إلى العمل.",
        subtext: "لا ينبغي للذكاء الاصطناعي أن يوجد لمجرد أنه ممكن، بل يجب أن يوجد لأنه يجعل عمل شخص ما أفضل وأكثر دقة.",
        items: [
          { title: "إظهار الرؤى بدقة", desc: "استخراج المعلومات السريرية والتشغيلية ذات الصلة في اللحظة التي يتم فيها اتخاذ القرارات دون إغراق المستخدم." },
          { title: "دعم القرارات العملية", desc: "تقديم اقتراحات قابلة للتنفيذ مع إبقاء الخبراء البشريين مسيطرين تماماً على القرارات." },
          { title: "الشفافية والمساءلة", desc: "مبني مع إسناد واضح ومساءلة دقيقة وإشراف بشري ملائم كجزء أصيل من المنتج منذ البداية." }
        ]
      },
      ecosystem: {
        number: "06 & 07",
        title: "شركة واحدة. فلسفة واحدة.",
        headline: "كورينيوم هي البداية، وليست القصة بأكملها.",
        subtext: "الرعاية الصحية هي المكان الذي نثبت فيه فلسفتنا، والتفكير ذاته يمتد إلى بيئات أخرى معقدة عبر منظومتنا:",
        products: [
          { key: "curenium", name: "كورينيوم", desc: "البنية التحتية السريرية والرعاية الصحية", tag: "رعاية صحية" },
          { key: "sign", name: "بلانوريوم ساين", desc: "الاتفاقيات والتوقيعات والموافقات القانونية الموثوقة", tag: "الموافقات" },
          { key: "id", name: "بلانوريوم آيدنتيتي", desc: "بنية تحتية موثوقة للهوية الرقمية والخصوصية السيادية", tag: "الهوية" },
          { key: "aenex", name: "أينكس", desc: "مساحة عمل ذكية ومعرفة المؤسسات والفرق", tag: "العمليات" },
          { key: "fabrin", name: "فابرين", desc: "تدفق التجارة والإنتاج وسلسلة التوريد المتكاملة", tag: "التجارة" }
        ],
        filterTitle: "معيار بلانوريوم",
        filterDesc: "بلانوريوم ليست مجموعة عشوائية من منتجات البرمجيات غير المترابطة. نحن نبني منظومة متكاملة حول فكرة واحدة: جعل العمل المعقد بسيطاً. يجب على كل منتج نبنيه أن يجيب على أربعة أسئلة:",
        questions: [
          "هل هو أبسط؟",
          "هل هو أكثر ترابطاً؟",
          "هل يزيل الاحتكاك والتعقيد؟",
          "هل يساعد الناس على أداء عمل ذي معنى بشكل أفضل؟"
        ],
        filterVerdict: "إذا كانت الإجابة لا، فلن نقوم ببنائه."
      },
      commitments: {
        number: "08",
        title: "طريقة بلانوريوم",
        items: [
          { rule: "قيمة فورية", desc: "لا نريد إرباك الناس بالميزات الكثيرة؛ نريدهم أن يدركوا القيمة الحقيقية فوراً." },
          { rule: "إثبات بالفعل لا القول", desc: "لا نريد أن نخبر الناس بأن تقنيتنا ثورية، بل نريد أن نثبت ذلك لهم عملياً." },
          { rule: "ذكاء هادف حيث يهم", desc: "لا نريد الذكاء الاصطناعي في كل زاوية، بل نريد الذكاء حيث يحدث فرقاً جوهرياً." },
          { rule: "بنية تحتية أفضل", desc: "لا نريد المزيد من البرمجيات؛ بل نريد بنية تحتية أفضل وأكثر متانة." }
        ]
      },
      threeActs: {
        number: "09",
        title: "القصة في ثلاثة فصول",
        acts: [
          {
            act: "01",
            title: "العالم أصبح شديد التعقيد",
            titleLine1: "العالم أصبح",
            titleLine2: "شديد التعقيد",
            desc: "العمل المهم مدفون تحت أنظمة مجزأة، ومعلومات مفككة، واحتكاكات غير ضرورية."
          },
          {
            act: "02",
            title: "نؤمن بأنه يمكن أن يكون أبسط",
            titleLine1: "نؤمن بأنه",
            titleLine2: "يمكن أن يكون أبسط",
            desc: "يجب على التكنولوجيا ربط الأجزاء، وتقليل الضوضاء، ومساعدة الناس على التركيز على ما يهم."
          },
          {
            act: "03",
            title: "نحن نبني تلك البنية التحتية",
            titleLine1: "نحن نبني",
            titleLine2: "تلك البنية التحتية",
            desc: "تبني بلانوريوم تلك البنية التحتية، ومنصة كورينيوم هي حيث تبدأ القصة."
          }
        ]
      },
      closing: {
        number: "10",
        tagline: "الختام",
        headline: "ابنِ ضجيجاً أقل. ابنِ ما يهم حقاً.",
        subtext: "تبني بلانوريوم بنية تحتية لطريقة أبسط في العمل. يبدأ الأمر بالرعاية الصحية وبكورينيوم، ولكن سواء كنا نساعد طبيباً في تنسيق الرعاية، أو شركة في توقيع اتفاقية، أو مؤسسة في إدارة معرفتها وهويتها، فإن طموحنا يظل ثابتاً:",
        pillars: [
          "تعقيد أقل.",
          "وضوح أكبر.",
          "عمل أفضل وأكثر إتقاناً."
        ],
        ctaEcosystem: "استكشاف المنظومة",
        ctaRoadmap: "عرض خارطة الطريق",
        ctaManifesto: "قراءة البيان"
      }
    },

    ecosystem: {
      title: "فلسفة واحدة.",
      titleAccent: "خمسة منتجات مترابطة.",
      tagline: "المنظومة",
      description: "يبسّط كل منتج من منتجات بلانوريوم نوعاً من العمل المعقّد، وتتشارك جميعها حساباً واحداً. يأتي كورينيوم أولاً في الرعاية الصحية، ثم تتبعه بقية المنتجات.",
      jumpTo: "انتقل إلى منتج",
      today: "اليوم",
      withPlannorium: "مع بلانوريوم",
      incomingModules: "قطاعات أكثر، والفلسفة نفسها.",
      incomingModulesDesc: "لا نبني منتجاً جديداً إلا إذا جعل نوعاً من العمل المعقّد أبسط بوضوح. تابع خارطة الطريق لترى ما يأتي لاحقاً.",
      ctaRoadmap: "عرض خارطة الطريق",
      ctaContact: "تواصل معنا",

      backToHome: "العودة للرئيسية",
      visionTitle: "الرؤية",
      visionText: "بناء برمجيات تعمل جيداً معاً."
    },
    vision: {
      backToEcosystem: "الرئيسية",
      tagline: "رؤيتنا",
      title: "نبني",
      titleAccent: "بنية تحتية مترابطة",
      titleSuffix: "حيث يكون التعقيد حتمياً.",
      description: "توجد بلانوريوم لبناء البنية التحتية التي تجعل العمل المهم أكثر بساطة وترابطاً وذكاءً. نثبت فلسفتنا في الرعاية الصحية ونتوسع عبر كل سير عمل معقد.",
      northStar: {
        title: "اتجاهنا",
        text1: "المشكلة ليست نقصاً في البرمجيات، بل أن البرمجيات غالباً ما تخلق تعقيداً أكثر مما تزيله. نحن نبني لبيئات لا ينبغي أن يقضي فيها الناس يومهم في إدارة أنظمة مجزأة.",
        text2: "عندما تعمل البنية التحتية بهدوء في الخلفية، يمكن للمحترفين تركيز كامل اهتمامهم على ما يهم حقاً."
      },
      pillars: [
        { title: "بنية تحتية تفوق الضجيج", desc: "لا نريد المزيد من البرمجيات؛ نحن نبني بنية تحتية متماسكة وموثوقة تربط الأنظمة المجزأة بسلاسة." },
        { title: "ذكاء اصطناعي يساعد العمل", desc: "لا ينبغي للذكاء الاصطناعي أن يوجد لمجرد أنه ممكن، بل ليساعد في التوثيق واستخراج الرؤى مع إبقاء التحكم الكامل بيد الإنسان." },
        { title: "هوية يتحكم بها المستخدم", desc: "تمنح هوية بلانوريوم الآمنة كل شخص تحكماً ثابتاً في الوصول إلى بياناته وسير عمله." }
      ],
      roadmapTitle: "خارطة طريق 2030",
      milestones: [
        { year: "2026", goal: "ربط كورينيوم وفابرين وأينكس وPlannorium Sign عبر هوية وبيانات مشتركة." },
        { year: "2028", goal: "دعم التبادل السريري والتجاري الآمن في أسواق أكثر." },
        { year: "2030", goal: "توفير مجموعة موثوقة من الأدوات المترابطة للعمليات اليومية." }
      ]
    },
    manifesto: {
      backToEcosystem: "الرئيسية",
      title: "البيان",
      titleAccent: "بيان.",
      quote: "ابنِ ضجيجاً أقل. ابنِ ما يهم حقاً.",
      text1: "يمتلك العالم برمجيات أكثر من أي وقت مضى، ومع ذلك لا يزال العمل المهم يبدو مجزأً. تقضي الفرق ساعات ثمينة في إدارة التكنولوجيا بدلاً من إنجاز العمل الحقيقي المهم.",
      text2: "في بلانوريوم، نؤمن بأن التكنولوجيا يجب أن تقلل التعقيد لا أن تزيد منه. نبني بنية تحتية تربط الأجزاء، وتعمل بهدوء في الخلفية، وتجعل العمل المعقد يبدو بسيطاً.",
      values: [
        { title: "تقليل الضجيج", desc: "لا نربك الناس بالميزات الكثيرة؛ يجب أن تكون التكنولوجيا واضحة وبديهية وتفسح المجال للإنجاز." },
        { title: "ذكاء اصطناعي يعاون ولا يستبدل", desc: "يجب أن يساعد الذكاء الاصطناعي العمل لا أن يتحول هو إلى العمل. الشفافية والمساءلة والإشراف البشري أمور متأصلة من البداية." },
        { title: "بنية تحتية مترابطة", desc: "ليست مجموعة من التطبيقات المنفصلة، بل منظومة موحدة تتدفق فيها المعلومات بسلاسة تامة." }
      ],
      footerQuote: "تعقيد أقل. وضوح أكبر. عمل أفضل وأكثر إتقاناً."
    },
    compliance: {
      backToEcosystem: "الرئيسية",
      tagline: "الإطار التنظيمي",
      title: "الثقة عبر",
      titleAccent: "التصميم.",
      description: "تبني بلانوريوم منتجاتها وفق قواعد حماية البيانات والتوقيع الإلكتروني في المناطق التي نعمل فيها.",
      globalReach: "التوافق العالمي",
      items: [
        { 
          title: "الولاية القضائية الأساسية", 
          org: "GDPR، المملكة المتحدة", 
          desc: "حوكمة البيانات الأساسية لدينا متجذرة في المملكة المتحدة، مع الالتزام الصارم بإطار UK GDPR لجميع عمليات تنسيق الحسابات الأساسية.",
          status: "الإطار الأساسي"
        },
        { 
          title: "موقع البيانات", 
          org: "المتطلبات الإقليمية", 
          desc: "تُستضاف البيانات في الاتحاد الأوروبي والمملكة المتحدة. وقبل الإطلاق في أي منطقة جديدة، نراجع مع العميل قواعد إقامة البيانات والمعاملات الإلكترونية فيها.",
          status: "مراجعة لكل منطقة"
        },
        { 
          title: "الحوكمة السريرية", 
          org: "قواعد السلطات الصحية", 
          desc: "يسجّل كورينيوم من اطّلع على كل سجل مريض أو عدّله ومتى، ليتمكن مقدمو الرعاية من الالتزام بقواعد الخصوصية لدى سلطاتهم الصحية.",
          status: "مدمج"
        },
        { 
          title: "الصلاحية التعاقدية", 
          org: "قوانين المعاملات الإلكترونية", 
          desc: "صُمّم Plannorium Sign ليتوافق مع قوانين التوقيع الإلكتروني في المناطق التي نعمل فيها، فهو يتحقق من هوية كل موقّع ويحتفظ بسجل لكل خطوة.",
          status: "بالتصميم"
        }
      ],
      protocols: [
        { title: "أين تُحفظ البيانات", desc: "تُستضاف بيانات العملاء في الاتحاد الأوروبي والمملكة المتحدة، ويحصل العملاء على القائمة الكاملة بمزودي الخدمات الذين يعالجونها." },
        { title: "جاهزية التدقيق", desc: "تحتفظ بلانوريوم بسجلات تدقيق وتقارير تساعد مؤسستك على الرد على الجهات التنظيمية والمدققين." },
        { title: "تسجيل دخول موحّد", desc: "حساب Plannorium ID واحد عبر جميع المنتجات، مع أدوار تحدد من يمكنه الاطلاع على ماذا." }
      ],
      footerText: "اطلب وثائق الامتثال الرسمية",
      footerEmail: "support@plannorium.com"
    },
    careers: {
      backToEcosystem: "الرئيسية",
      tagline: "العمل في بلانوريوم",
      title: "ابنِ معنا",
      titleAccent: "منتجات مفيدة.",
      description: "نبحث عن مهندسين ومصممين ومشغلين يهتمون بحل المشكلات الحقيقية بإتقان.",
      culture: {
        brain: {
          title: "التفكير بالمبادئ الأولى",
          text: "نحن لا نحل المشكلات من خلال النظر فيما فعله الآخرون. نحن نفككها إلى حقائقها الأساسية ونعيد البناء من هناك."
        },
        rocket: {
          title: "مسؤولية مع دعم",
          text: "يملك كل شخص مساحة لاتخاذ القرار ومسؤوليات واضحة ودعماً عند الحاجة."
        }
      },
      pipeline: {
        tagline: "فرص مستقبلية",
        title: "فرص العمل",
        titleAccent: "قريباً",
        description: "لا توجد وظائف معلنة اليوم، لكن يسعدنا التواصل مع من يناسب عملهم ما نبنيه.",
        cta: "أرسل لنا أعمالك ونبذة قصيرة عنك."
      },
      footerText: "أرسل ملفك الشخصي إلى:",
      footerEmail: "team@plannorium.com"
    },
    security: {
      backToEcosystem: "الرئيسية",
      tagline: "الأمان",
      title: "حماية",
      titleAccent: "في كل طبقة.",
      description: "تستخدم بلانوريوم التشفير وضوابط الوصول وسجلات التدقيق والمراقبة لحماية البيانات عبر منتجاتها.",
      features: [
        { title: "تشفير AES-256", desc: "تُشفَّر البيانات الحساسة أثناء التخزين، وتُحمى أثناء انتقالها بين الأنظمة." },
        { title: "تسجيل الدخول بمفتاح مرور", desc: "تحمي مفاتيح المرور الوصول إلى منتجات بلانوريوم." },
        { title: "أقل قدر من الصلاحيات", desc: "يُقيَّد الوصول حسب الدور، فلا يرى كل شخص إلا البيانات التي يحتاجها عمله." },
        { title: "المراقبة والتنبيهات", desc: "تُطلق الأخطاء والأعطال تنبيهات لفريقنا ليلاً ونهاراً." },
        { title: "استضافة مرنة", desc: "تساعد البنية التحتية الاحتياطية في استمرار الخدمات عند تعطل نظام منفرد." },
        { title: "اتصالات مشفّرة", desc: "تنتقل جميع البيانات عبر HTTPS باستخدام بروتوكول TLS حديث." }
      ],
      infrastructure: {
        title: "بنية تحتية محصنة",
        logsTitle: "سجلات التدقيق",
        logsDesc: "تسجل الإجراءات الإدارية لدعم مراجعات الأمان والتحقيق في الحوادث.",
        permsTitle: "أذونات دقيقة",
        permsDesc: "تضمن ميزة RBAC (الكم في الوصول القائم على الأدوار) أن يرى الموظفون البيانات التي يحتاجونها فقط، وبالضبط عندما يحتاجون إليها."
      },
      footer: {
        monitoring: "مراقبة مستمرة",
        systemsStatus: "تتم مراقبة توفر الخدمة والأخطاء على مدار الساعة."
      }
    },
    privacy: {
      backToEcosystem: "الرئيسية",
      title: "الخصوصية",
      titleAccent: "الخصوصية.",
      lastUpdated: "آخر تحديث: 26 فبراير 2026",
      introduction: {
        title: "01. مقدمة",
        text1: "عندما تستخدم خدماتنا، فإنك تأتمننا على معلوماتك. نحن ندرك أن هذه مسؤولية كبيرة ونعمل بجد لحماية معلوماتك ووضعك في موقع السيطرة.",
        text2: "تهدف سياسة الخصوصية هذه لمساعدتك في فهم المعلومات التي نجمعها، ولماذا نجمعها، وكيف يمكنك تحديث معلوماتك وإدارتها وتصديرها وحذفها. تنطبق هذه السياسة على جميع خدمات **بلانوريوم**، بما في ذلك **كورينيوم** و**فابرين** و**هوية بلانوريوم**."
      },
      collection: {
        title: "المعلومات التي نجمعها",
        createsTitle: "الأشياء التي تنشئها أو تقدمها",
        createsDesc: "عندما تنشئ هوية بلانوريوم، فإنك تزودنا بمعلومات شخصية تتضمن اسمك وكلمة مرور.",
        createsItems: ["معلومات الحساب", "بيانات الدفع", "محتوى المستخدم"],
        usageTitle: "رؤى الاستخدام والجهاز",
        usageDesc: "نجمع معلومات حول التطبيقات والمتصفحات والأجهزة التي تستخدمها للوصول إلى خدمات بلانوريوم.",
        usageItems: ["المعرفات الفريدة", "إعدادات المتصفح", "نظام التشغيل وعنوان IP"]
      },
      whyCollect: {
        title: "لماذا نجمع البيانات",
        text: "نستخدم المعلومات التي نجمعها من خدماتنا للأغراض الموضحة أدناه:",
        items: [
          { title: "تقديم الخدمة", desc: "معالجة السجلات وملفات المشاريع." },
          { title: "التحسين", desc: "استكشاف الأخطاء وإصلاحها وتحسين الأداء." },
          { title: "تطوير المنتجات", desc: "تطوير قدرات المنتجات وتحسينها." },
          { title: "الأمان", desc: "بروتوكولات المصادقة الثنائية وكشف الشذوذ." }
        ]
      },
      controls: {
        title: "عناصر التحكم في خصوصيتك",
        text: "لديك خيارات فيما يتعلق بالمعلومات التي نجمعها. راجع واضبط الإعدادات المهمة في لوحة تحكم حسابك.",
        items: [
          { title: "إدارة المعلومات", text: "مراجعة وتحديث المعلومات في الوقت الفعلي." },
          { title: "التصدير والحذف", text: "نقل بياناتك إلى أي خدمة خارجية." }
        ]
      },
      compliance: {
        title: "بروتوكولات الامتثال الإقليمية",
        subtitle: "الولاية القضائية الأساسية والتوافق العالمي",
        text: "بلانوريوم مسجلة وتخضع أساساً لقوانين المملكة المتحدة (UK GDPR)، كقاعدتنا العالمية، مع احترامها الكامل والتزامها التام بمتطلبات سيادة البيانات ومعايير الحوكمة السريرية في منطقة الشرق الأوسط وأفريقيا (بما في ذلك NDPR في نيجيريا، وإقامة البيانات الصحية المحلية وتفويضات الخصوصية في المملكة العربية السعودية والإمارات العربية المتحدة وما وراءها). ومع توسعنا العالمي، نضمن الامتثال القوي المتوافق مع أعلى المعايير الدولية لحماية البيانات.",
        globalReach: "التوافق العالمي"
      },
      footer: "© 2026 شركة بلانوريوم المحدودة. وحدة حوكمة البيانات."
    },
    terms: {
      backToEcosystem: "الرئيسية",
      title: "شروط",
      titleAccent: "الخدمة.",
      effectiveDate: "تاريخ السريان: 26 فبراير 2026",
      covered: {
        title: "ما تغطيه هذه الشروط",
        text1: "نحن نعلم أنه من المغري تخطي شروط الخدمة هذه، ولكن من المهم تحديد ما يمكنك توقعه منا أثناء استخدامك لخدمات بلانوريوم، وما نتوقعه منك.",
        text2: "تعكس هذه الشروط الطريقة التي تعمل بها أعمال بلانوريوم، والقوانين التي تنطبق على شركتنا، وأشياء معينة آمنا دائماً بأنها صحيحة.",
        commitmentTitle: "التزامنا",
        commitmentDesc: "يصف كيف نقدم ونطور خدمات التنسيق لدينا (كورينيوم، فابرين، إلخ).",
        responsibilityTitle: "مسؤوليتك",
        responsibilityDesc: "يحدد قواعد معينة لاستخدام خدماتنا، مما يضمن بيئة آمنة لجميع الأطراف."
      },
      commitment: {
        title: "التزامنا",
        reliabilityTitle: "موثوقية الخدمة",
        reliabilityDesc: "نعمل على الحفاظ على موثوقية خدمات بلانوريوم وسلامتها. ويشمل ذلك تحديثات منتظمة لسير العمل السريري في كورينيوم وسير العمل التجاري في فابرين مع تطور معايير الصناعة.",
        innovationTitle: "الابتكار والاستمرارية",
        innovationDesc: "تواصل بلانوريوم تطوير قدرات مثل دعم سير العمل السريري وأتمتة سلسلة التوريد، وستبلغك بالتغييرات الجوهرية في الخدمات الحالية."
      },
      responsibility: {
        title: "مسؤوليتك",
        text: "للحفاظ على سلامة وأداء منظومة بلانوريوم، نتوقع من جميع المستخدمين:",
        rules: [
          "الحفاظ على أمان هوية بلانوريوم وبيانات المصادقة الثنائية الخاصة بك.",
          "التأكد من أن جميع بيانات المرضى التي يتم رفعها إلى كورينيوم دقيقة وقانونية.",
          "الامتناع عن محاولة الهندسة العكسية أو تعطيل المنصة أو خدماتها.",
          "الالتزام بالقوانين الرقمية المحلية في منطقتك الجغرافية."
        ]
      },
      provider: {
        title: "مزود الخدمة",
        text1: "يتم تقديم خدمات بلانوريوم من قبل، وأنت تتعاقد مع:",
        company: "شركة بلانوريوم المحدودة (Plannorium Ltd)",
        jurisdiction: "الولاية القضائية الأساسية: المملكة المتحدة.",
        text2: "بينما تقع قاعدتنا القانونية الرئيسية في المملكة المتحدة، تعمل بلانوريوم كطبقة تنسيق موزعة عالمياً، مع التركيز بشكل أساسي على منطقتي الشرق الأوسط وأفريقيا. نحن نحترم ونلتزم بدقة بقوانين الأعمال المحلية، وتفويضات سيادة البيانات، واللوائح الصناعية لكل منطقة يتم فيها نشر خدماتنا.",
        address: "71-75 شارع شيلتون، كوفنت غاردن، لندن، WC2H 9JQ، المملكة المتحدة",
        reg: "تُستضاف البيانات في الاتحاد الأوروبي والمملكة المتحدة؛ وإطارنا الأساسي هو UK GDPR",
        globalReach: "التوافق العالمي"
      },
      content: {
        title: "محتواك في خدماتنا",
        text1: "تتيح لك بعض خدماتنا رفع محتواك الخاص أو تقديمه أو تخزينه أو إرساله أو استقباله أو مشاركته. ليس عليك أي التزام بتقديم أي محتوى لخدماتنا وأنت حر في الاختيار.",
        licenseTitle: "ترخيص الملكية الفكرية",
        licenseDesc: "محتواك يظل لك. أنت تحتفظ بأي حقوق ملكية فكرية تمتلكها في محتواك. على سبيل المثال، لديك حقوق ملكية فكرية في سجلات المرضى التي تديرها في كورينيوم أو تكوينات الأعمال التي تنشرها عبر فابرين."
      },
      liabilities: {
        title: "المسؤوليات",
        text: "يحاول كل من القانون وهذه الشروط تحقيق توازن فيما يتعلق بما يمكنك أنت أو بلانوريوم المطالبة به من الآخر.",
        items: [
          "الاحتيال أو التدليس",
          "الإصابة الشخصية الناتجة عن الإهمال",
          "الإهمال الجسيم وسوء السلوك المتعمد",
          "الحقوق القانونية التي لا يمكن استبعادها"
        ]
      },
      footer: {
        text: "هل تحتاج إلى مزيد من المعلومات حول إطارنا القانوني؟",
        button: "اتصل بالفريق القانوني"
      }
    },

    blog: {
      backToEcosystem: "الرئيسية",
      title: "مدونات",
      titleAccent: "المعرفة.",
      description: "تحليلات متعمقة حول السلامة السريرية، وامتثال البيانات، والهندسة التقنية في قطاعي الرعاية الصحية والتجارة.",
      all: "الكل",
      curenium: "كيورا",
      aenex: "أينكس",
      fabrin: "فابرين",
      sign: "بلانوريوم ساين",
      id: "بلانوريوم آي دي",
      readMore: "اقرأ المقال",
      writtenBy: "بواسطة",
      publishedOn: "نُشر في"
    },

    story: {
      brand: {
        heroEyebrow: "نصمّم التقنية حول العمل المهم",
        closingTitle: "تعقيد أقل.",
        closingAccent: "وعمل أفضل.",
        eyebrow: "شركة واحدة. فلسفة واحدة.",
        note: "الأجزاء، مترابطة.",
        title: "العمل المهم معقّد.",
        titleAccent: "والتقنية يجب أن تجعله أبسط.",
        body: "نبني البنية التي تربط الأجزاء وتقلّل الضجيج وتمنح الناس مساحة أكبر للعمل الهادف. والرعاية الصحية هي نقطة البداية.",
        principles: [
          { title: "وضوح في التصميم", body: "تنقّل أقل. وخطوة تالية أوضح." },
          { title: "ترابط من الأساس", body: "الأشخاص والمعلومات والعمل في سياق واحد." },
          { title: "ذكاء له غاية", body: "مساعدة مفيدة. والقرار بيد الناس." }
        ]
      },

      problem: {
        tagline: "المشكلة",
        title: "برامج أكثر.",
        titleAccent: "وعوائق لا تزال كثيرة.",
        body: "تتنقّل الفرق التي تؤدي عملاً معقّداً بين البريد الإلكتروني وجداول البيانات والمحادثات وعشرات الأنظمة المتخصصة. كل أداة تحل جزءاً واحداً، ولا تجعل أيٌّ منها العمل أبسط، وتبقى المعرفة في أذهان قلة من الخبراء.",
        symptoms: [
          "معلومات تُدخل مرتين",
          "خطوات لا يفهمها إلا الخبراء",
          "ساعات تضيع بين الأدوات"
        ],
        tools: ["البريد الإلكتروني", "جداول البيانات", "المحادثات الجماعية", "النماذج الورقية", "الأنظمة القديمة", "المجلدات المشتركة"]
      },
      pillars: {
        tagline: "كيف تساعد بلانوريوم",
        title: "نظام واحد.",
        titleAccent: "بسيط للجميع.",
        items: [
          {
            title: "من أدوات متفرقة إلى نظام واحد مترابط",
            desc: "نعمل على جمع الرسائل والمستندات والمحادثات والجداول في مكان واحد، لتُسجَّل المعلومة مرة واحدة وتُستخدم في كل مكان."
          },
          {
            title: "مصمّمة حول العمل نفسه",
            desc: "الرعاية الصحية والاتفاقيات والهوية والمعرفة المشتركة. لكل مسار عمل سياقه، والوضوح هو الأساس في جميعها."
          },
          {
            title: "أدوات ذكية تقلّل التعقيد",
            desc: "تتولى الأتمتة الذكية المهام الروتينية: تكرار الخطوات وتنظيم المعلومات وإرشاد المستخدمين الجدد إلى الخطوة التالية."
          },
          {
            title: "وقت أكثر لما يهم",
            desc: "وقت أقل في ملاحقة التحديثات والتنقل بين التطبيقات، ووقت أكثر لمن تخدمهم وللعمل نفسه."
          }
        ],
        ui: {
          sources: ["البريد", "المستندات", "المحادثات", "الجداول"],
          connected: "في سياق واحد",
          steps: ["ربط", "تطبيق", "مساعدة", "تركيز"],
          explore: "اختر مصدراً أو مسار عمل أو خطوة لترى كيف تترابط الأجزاء.",
          workflows: [
            { name: "الرعاية الصحية", detail: "تنسيق الرعاية والخطوة التالية في صورة واضحة." },
            { name: "الاتفاقيات", detail: "التواقيع والموافقات وسجلات الاتفاقيات معاً." },
            { name: "الهوية", detail: "إدارة الوصول بحساب واحد محمي بمفتاح مرور." },
            { name: "معرفة الفريق", detail: "مكان يجمع المستندات والإجراءات والمعرفة المشتركة." }
          ],
          actionStates: ["تسجيل المعلومة مرة واحدة.", "تنظيم المعلومات المرتبطة بسياقها.", "جاهزة للمراجعة البشرية.", "خطوة تالية واضحة، والقرار بيد الناس."],
          progress: "حوّل العمل إلى تقدّم",
          actions: ["تسجيل", "تنظيم", "مراجعة", "إجراء"],
          days: ["الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"],
          focus: "ركّز على ما يهم"
        }
      },
      industries: {
        tagline: "من أين نبدأ",
        title: "نبدأ بالرعاية الصحية.",
        titleAccent: "ونمضي أبعد.",
        subtitle: "الرعاية الصحية هي أول قطاع نعمل على تبسيطه. والأدوات التي نبنيها في الطريق، للاتفاقيات ومعرفة الفرق والتجارة، مصممة لتمتد إلى كل قطاع يقوم على عمل معقّد.",
        today: "اليوم",
        withPlannorium: "مع بلانوريوم",
        visit: "زيارة",
      },
      products: {
        curenium: {
          label: "الرعاية الصحية",
          product: "كورينيوم",
          audience: "للمستشفيات والعيادات وفرق الرعاية",
          headline: "أجنحة أهدأ، ورعاية أوضح.",
          problem: "تتنقل فرق الرعاية بين السجلات وجداول المناوبات وأجهزة النداء والأوراق بينما ينتظر المرضى.",
          solution: "يجمع كورينيوم تحديثات الفريق وملاحظات المرضى والأسرّة والحجوزات في واجهة واحدة، ليعرف كل طبيب وممرض ما يحتاج إلى اهتمامه تالياً.",
          items: [
            "يُبقي فريقك على تواصل",
            "يختصر وقت التوثيق",
            "ينظّم عمليات المستشفى",
            "يجعل الرعاية أقرب إلى المرضى"
          ],
          ui: {
            messages: ["نُقل مريض الغرفة 4B إلى الإفاقة", "نتائج المختبر جاهزة للسرير 2", "تم تحديث ملاحظات التسليم"],
            noteTabs: ["الملاحظات", "العلامات الحيوية", "المختبر", "الأدوية"],
            noteStatus: "حُفظت الملاحظة في السجل",
            patient: "أمينة يوسف · 54",
            bed: "السرير 3A",
            available: "متاح",
            depts: ["المختبر", "الصيدلية", "الفوترة"],
            book: "احجز استشارة",
            chooseDate: "اختر موعداً",
            chooseDoctor: "اختر طبيباً",
            bookNow: "احجز الآن",
            confirmed: "تم التأكيد"
          }
        },
        id: {
          label: "الهوية",
          product: "بلانوريوم ID",
          audience: "لكل من يستخدم بلانوريوم",
          headline: "حساب آمن واحد لكل شيء.",
          problem: "كل أداة جديدة تعني كلمة مرور أخرى تتذكرها، وتسجيل دخول آخر تديره، ومكاناً آخر تُحفظ فيه بياناتك.",
          solution: "تمنح بلانوريوم ID كل شخص حساباً واحداً محمياً بمفتاح مرور يعمل عبر جميع منتجات بلانوريوم، مع تحكم كامل في الجلسات والصلاحيات.",
          items: [
            "تسجيل دخول واحد لكل المنتجات",
            "مفاتيح مرور بدلاً من كلمات المرور",
            "اطّلع على كل جلسة نشطة",
            "قرّر من يملك الوصول"
          ],
          ui: {
            continueWith: "المتابعة باستخدام بلانوريوم ID",
            passkey: "تم التحقق بمفتاح المرور",
            useBiometrics: "استخدم بصمتك أو وجهك",
            sessions: ["MacBook Pro · لندن", "iPhone · أبوجا", "Windows · الرياض"],
            thisDevice: "هذا الجهاز",
            signOut: "تسجيل الخروج",
            apps: ["كورينيوم", "Plannorium Sign", "أينكس"],
            access: "الوصول"
          }
        },
        sign: {
          label: "الاتفاقيات",
          product: "Plannorium Sign",
          audience: "لأي فريق يوقّع العقود ونماذج الموافقة",
          headline: "اتفاقيات موقَّعة ومنجزة.",
          problem: "تنتظر العقود الطابعات والماسحات وسلاسل البريد الطويلة، دون سجل واضح لمن وقّع على ماذا.",
          solution: "يتحقق Plannorium Sign من كل موقّع، ويجمع التواقيع خلال دقائق، ويحتفظ بسجل واضح لكل خطوة.",
          items: [
            "تحقّق من كل موقّع",
            "وقّع خلال دقائق، من أي جهاز",
            "يوقّع الجميع بالترتيب الصحيح",
            "سجل واضح لكل خطوة"
          ],
          ui: {
            verified: "تم التحقق من الهوية",
            checks: ["البريد الإلكتروني", "الهاتف", "وثيقة الهوية"],
            document: "اتفاقية الخدمة.pdf",
            signHere: "وقّع هنا",
            signers: ["أنت", "الفريق القانوني", "العميل"],
            done: "تم التوقيع",
            waiting: "بانتظار التوقيع",
            trail: ["أُرسل", "شوهد", "وُقّع", "اكتمل"]
          }
        },
        aenex: {
          label: "معرفة الفريق",
          product: "أينكس",
          audience: "للفرق التي تتوزع خبرتها في أماكن كثيرة",
          headline: "معرفة فريقك، منظَّمة.",
          problem: "تتوزع المستندات والملاحظات والإجراءات في أماكن كثيرة، ولا يعرف الموظفون الجدد من أين يبدؤون.",
          solution: "سيجمع أينكس المستندات والجداول وسير العمل في مساحة عمل منظمة يسهل على أي شخص التنقل فيها.",
          items: [
            "المستندات والجداول والملاحظات معاً",
            "اعثر على أي شيء في ثوانٍ",
            "حوّل الإجراءات إلى قوائم مهام",
            "يعرف الموظفون الجدد من أين يبدؤون"
          ],
          ui: {
            workspace: "مساحة عمل الفريق",
            pages: ["التهيئة", "السياسات", "الإجراءات", "ملاحظات الاجتماعات"],
            search: "سياسة الإجازات",
            results: ["سياسة الإجازات والغياب", "طلب إجازة: قائمة المهام"],
            checklist: "جرد المخزون الشهري",
            tasks: ["عدّ المخزون", "تسجيل الفروقات", "إرسال التقرير"],
            startHere: "ابدأ من هنا",
            welcome: ["اقرأ دليل الفريق", "جهّز حساباتك", "تعرّف على زميلك المرشد"]
          }
        },
        fabrin: {
          label: "التجارة",
          product: "فابرين",
          audience: "للعلامات التجارية والصنّاع وتجار الجملة والتجزئة",
          headline: "من المنتج إلى المشتري، في مسار واحد.",
          problem: "تتبعثر الطلبات والكتالوجات وتحديثات الإنتاج بين المحادثات والدفاتر وجداول البيانات.",
          solution: "سيربط فابرين العلامات التجارية والمنتجين والموزعين وتجار التجزئة، ليُتابَع كل طلب من الرسالة الأولى حتى التسليم النهائي.",
          items: [
            "تُسجَّل الطلبات من الرسالة الأولى",
            "شارك الكتالوج بلمسة واحدة",
            "تابع الإنتاج مرحلة بمرحلة",
            "كل الأطراف في مسار واحد"
          ],
          ui: {
            message: "هل يمكنني الحصول على 40 قطعة بحلول الجمعة؟",
            order: "طلب #1042 · 40 قطعة",
            catalog: "كتالوج الربيع",
            sent: "أُرسل",
            stages: ["القص", "الخياطة", "التشطيب", "التسليم"],
            parties: ["العلامة التجارية", "الصانع", "الموزع", "تاجر التجزئة"]
          }
        }
      },
      connected: {
        tagline: "حساب واحد",
        title: "تسجيل دخول واحد.",
        titleAccent: "لكل الأدوات.",
        subtitle: "تربط بلانوريوم ID كل شيء معاً. سجّل الدخول مرة واحدة، وتنتقل هويتك وصلاحياتك وبياناتك معك عبر جميع المنتجات.",
        points: [
          "سجّل الدخول مرة واحدة بمفتاح مرور",
          "أدخل المعلومة مرة واحدة واستخدمها في كل مكان",
          "اطّلع على من يملك الوصول وتحكّم فيه"
        ],
        cta: "احصل على بلانوريوم ID",
        nodes: ["الرعاية الصحية", "التجارة", "المعرفة", "الاتفاقيات"]
      },
      closing: {
        title: "العمل المعقّد،",
        titleAccent: "أصبح بسيطاً.",
        subtitle: "ابدأ بالأداة التي يحتاجها فريقك اليوم، وكل ما عداها يترابط عندما تكون مستعداً.",
        ctaPrimary: "استكشاف المنتجات",
        ctaSecondary: "تواصل معنا"
      }
    },
    landing: {
      curenium: {
        tagline: "بنية تحتية سريرية موجهة بالذكاء الاصطناعي",
        description: "منصة موحدة لعمليات الرعاية الصحية من أجل رعاية أسرع وأكثر أماناً وتنسيقاً عبر التواصل الفوري والرؤى التشغيلية الواضحة."
      },
      esign: {
        productName: "Plannorium Sign",
        verifyTitle: "تحقق من الهوية",
        verifyDesc: "توثيق آمن متعدد العوامل قبل الوصول إلى المستند.",
        drawTitle: "التوقيع المرئي",
        drawDesc: "ارسم توقيعك أو ارفعه مع سجل واضح لكل خطوة.",
        statusSigning: "جاري التوقيع...",
        statusVerified: "تم التحقق",
        completed: "تم تنفيذ العقد",
        drawPlaceholder: "ارسم التوقيع هنا"
      },
      aenex: {
        workspaceTitle: "مساحة عمل منظمة",
        workspaceDesc: "نظم المستندات والجداول وسير العمل في الوقت الفعلي.",
        canvasTitle: "لوحة المستندات",
        canvasDesc: "اكتب باستخدام لغة ماركداون الغنية والصفحات المتداخلة وسياق مساحة العمل المشترك.",
        editorPlaceholder: "اكتب '/' للأوامر..."
      },
      dashboardCanvas: {
        overview: "نظرة عامة",
        securityProfile: "الملف الأمني",
        accessKeys: "مفاتيح الوصول",
        developerTools: "أدوات المطور",
        globalIdentity: "الهوية العالمية",
        securityScore: "مستوى الأمان",
        passkeyProtection: "حماية مفتاح المرور",
        passkeyDesc: "احمِ هويتك الرقمية بتسجيل الدخول بمفتاح مرور.",
        activeSessions: "الجلسات النشطة",
        verifiedDevices: "الأجهزة الموثقة",
        oauthApps: "تطبيقات الربط",
        connectedSites: "المواقع المتصلة",
        ipProtection: "حماية IP",
        militaryEncryption: "تشفير 256 بت",
        authTraffic: "حركة مرور المصادقة",
        liveFeedback: "تحديث مباشر"
      },
      howItWorks: {
        step1: "التعاون الفوري",
        step1Desc: "تنسيق العمليات المعقدة بدقة متناهية عبر منشأتك السريرية بالكامل.",
        step2: "المنطق البصري",
        step2Desc: "واجهات السحب والإفلات البديهية تحول البيانات المعقدة إلى سير عمل بصري سهل الإدارة.",
        step3: "أتمتة الموارد",
        step3Desc: "تساعد البيانات التشغيلية المباشرة الفرق على تخصيص الموارد قبل حدوث الاختناقات.",
        bedDemo: {
          title: "جدول الموارد",
          ward: "الجناح السريري أ",
          occupied: "في استشارة",
          available: "متاح",
          dropHere: "تعيين أخصائي",
          cleaning: "تعقيم"
        },
        aiAssistant: {
          title: "كيورا",
          suggestion: "تحتاج إلى مراجعة: قياسات العلامات الحيوية في الجناح ب متأخرة ساعتين.",
          action: "مراجعة خطة الرعاية",
          referral: "طلب مراجعة أخصائي",
          status: "مراجعة المؤشرات الحيوية...",
          prescriptions: "مراجعة الدواء معلقة"
        }
      },
      identity: {
        portableTitle: "الهوية المحمولة",
        portableDesc: "تنتقل بيانات اعتمادك الآمنة معك عبر جميع منتجات منظومة بلانوريوم.",
        securityTitle: "حماية قوية",
        securityDesc: "مشفّر أثناء النقل والتخزين. تسجيل الدخول بمفتاح مرور."
      },
      fabrin: {
        title: "منظومة التجارة",
        tagline: "سلاسل التوريد والتوزيع المتصلة",
        description: "من ملكية العلامة التجارية إلى توزيع التجزئة. ربط الخياطين وبائعي الأغذية وتجار التجزئة في تدفق واحد.",
        whatsapp: "أتمتة الدردشة",
        crm: "نظام CRM موحد",
        whatsappStatus: "تم استلام الطلب من العلامة X",
        whatsappConnecting: "جاري ربط دائرة الإنتاج...",
        whatsappCatalog: "تم إرسال الكتالوج لتاجر التجزئة Y",
        crmStatus: "حالة CRM",
        crmCycles: "دورات",
        partiesLinked: "الأطراف المرتبطة",
        activityStatus: "النشاط الأخير",
        circles: {
          brand: "مالك العلامة",
          production: "الإنتاج",
          distribution: "التوزيع",
          retail: "تاجر التجزئة",
          customer: "العميل"
        }
      },
      philosophy: {
        tagline: "فلسفتنا",
        line1: "يجب أن تقلل التكنولوجيا من التعقيد،",
        line1Accent: "لا أن تضيف إليه.",
        line2: "نحن نبني البنية التحتية",
        line2Accent: "التي تجعل العمل بسيطاً.",
        line3: "ضجيج أقل، وضوح أكبر،",
        line3Accent: "وعمل أكثر إتقاناً.",
        subtext: "مهمتنا: أن نضع الخبرة التي يقوم عليها العمل المعقّد في متناول كل فريق وفي كل مكان، لتكون مشتركة بين الجميع بدلاً من أن تبقى حكراً على قلة."
      },
      protocol: {
        tagline: "كيف تترابط",
        title: "سير عمل",
        titleAccent: "مترابط.",
        items: [
          {
            title: "العمليات السريرية",
            product: "كورينيوم",
            desc: "يمكن لفرق الرعاية تسجيل المعلومات مرة واحدة واستخدامها في العمليات السريرية اليومية.",
            feature: "مزامنة EHR مؤتمتة"
          },
          {
            title: "التوقيع الرقمي",
            product: "Plannorium Sign",
            desc: "يمكن للفرق التحقق من الموقعين وتنفيذ العقود والاحتفاظ بسجل واضح لكل خطوة.",
            feature: "تواقيع مسجلة"
          },
          {
            title: "المعرفة المشتركة",
            product: "أينكس",
            desc: "تجتمع المستندات والملاحظات والجداول ومعرفة الفريق في مساحة عمل منظمة واحدة.",
            feature: "مساحة عمل منظمة"
          },
          {
            title: "الهوية الموحدة",
            product: "بلانوريوم ID",
            desc: "تمنح هوية آمنة واحدة المستخدمين وصولاً متسقاً عبر مجموعة منتجات بلانوريوم.",
            feature: "تسجيل دخول موحد"
          },
          {
            title: "تدفق السوق",
            product: "فابرين",
            desc: "يربط مسار تدفق السوق بالكامل من المنتج الأساسي إلى المشتري النهائي، موحداً تجار الجملة والموزعين والخياطين وتجار التجزئة في أداة شاملة متكاملة.",
            feature: "تدفق سوقي شامل"
          }
        ]
      }
    }
  },
};
