// Everything the public pages show. Each project gets its own page at
// /project/<id>/, its own folder colour, and its own search metadata (see seo.js).

export const site = {
  url: 'https://mohammed-alazaar.github.io/portfolio',
  name: 'Mohammed Alazaar',
  email: 'mhmdalazr@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mohammed-alazaar/',
  github: 'https://github.com/Mohammed-Alazaar',
  studio: 'https://www.techparadice.com/',
}

const white = '#ffffff'
const ink = '#17131c'

export const projects = [
  {
    id: 'draglab',
    name: 'DragLab',
    title: 'A lab equipment maker that sells in five languages',
    seoTitle: 'DragLab: Multilingual B2B Platform and SEO Case Study',
    description: 'How I built DragLab’s five-language lab equipment platform in Node.js, then ran the SEO and ads that bring in about 300 qualified leads a quarter.',
    meta: 'Engineering and marketing, 2024 to now',
    year: '2024 to now',
    role: 'Full-stack developer and marketing specialist',
    lead: 'I built the whole platform for this German manufacturer. I also run its search, Google Ads and Meta campaigns.',
    color: '#1d3fd0', ink: white,
    url: 'https://www.drag-lab.de/en', urlLabel: 'Visit drag-lab.de',
    image: 'draglab', alt: 'DragLab home page showing a hotplate magnetic stirrer',
    phone: 'draglab-m', phoneAlt: 'DragLab product catalogue on a phone',
    second: 'draglab-2', secondAlt: 'DragLab product catalogue with water still, water bath, incubator and stirrer series',
    figures: [
      ['~300', 'qualified leads a quarter'],
      ['~$56', 'cost per lead'],
      ['Page 1', 'on Google, was page\u00a03'],
    ],
    sections: [
      {
        heading: 'The problem',
        text: 'Buyers of laboratory equipment compare models, specifications and suppliers in their own language. DragLab’s content was scattered, search engines had little structure to work with, and staff could not update products without a developer.',
      },
      {
        heading: 'What I built',
        text: 'I designed and built the platform from an empty folder: the content model, the server, the public site and the admin dashboard.',
        list: [
          'Product, model, industry, article and download pages in English, German, French, Spanish and Turkish',
          'A custom dashboard where staff manage every product and translation themselves',
          'Security headers, reCAPTCHA and cleaned input on every form',
          'Cloudinary for product images and documents',
        ],
      },
      {
        heading: 'How buyers find it',
        text: 'I run marketing for the same site, so tracking and search were part of the build. Hreflang, canonical links and structured data cover all five languages. Google Analytics and Tag Manager follow a visitor from the first page to the enquiry.',
        list: [
          'Average Google ranking moved from page 3 to page 1',
          'Monthly search impressions grew about 24 times',
          'Search ads get a click-through rate between 7.4% and 7.8%',
        ],
      },
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'EJS', 'Cloudinary', 'Google Analytics 4', 'Google Tag Manager', 'Google Ads', 'Meta Ads'],
  },
  {
    id: 'exactpdfedit',
    name: 'ExactPDFEdit',
    title: 'Change the text already in a PDF',
    seoTitle: 'ExactPDFEdit: Building a Browser-Based PDF Text Editor',
    description: 'ExactPDFEdit is the free PDF editor I built. It changes existing text, keeps the original font, and never uploads your file. See how it works.',
    meta: 'My own product, 2026',
    year: '2026',
    role: 'Founder, developer and marketer',
    lead: 'A free editor that keeps the original font. It runs in the browser, so files are never uploaded. The site and blog come in six languages, including Arabic.',
    color: '#cf2a20', ink: white,
    url: 'https://www.exactpdfedit.com/', urlLabel: 'Try ExactPDFEdit',
    image: 'exactpdfedit', alt: 'ExactPDFEdit editor with one line of an invoice selected for editing',
    phone: 'exactpdfedit-m', phoneAlt: 'ExactPDFEdit home page on a phone',
    sections: [
      {
        heading: 'The problem',
        text: 'Many free PDF editors cover the old words with a white box and type new ones on top in a different font. The result looks patched, and the old text is still in the file.',
      },
      {
        heading: 'What I built',
        text: 'ExactPDFEdit removes the old letters from the page and writes the new ones at the same position, size and colour. If the file already contains the letters you type, it reuses the original font. If not, it picks the closest match and tells you.',
        list: [
          'Runs on the visitor’s own device with MuPDF compiled to WebAssembly',
          'Handles right-to-left Arabic with correct letter joining',
          'Supports Turkish, Cyrillic, Greek, Hindi, Thai, Chinese, Japanese and Korean text',
          'Moves, resizes and replaces images, adds text boxes, and manages pages',
          'Undo and redo for every change',
        ],
      },
      {
        heading: 'How people find it',
        text: 'Each job people search for has its own page, from compressing a PDF to editing an Arabic one. The site, the editor and the blog are published in six languages.',
      },
    ],
    stack: ['JavaScript', 'WebAssembly', 'MuPDF', 'HarfBuzz', 'Supabase', 'Multilingual SEO'],
    app: true,
  },
  {
    id: 'snowlex',
    name: 'snowLEX',
    title: 'Marketing from zero for a legal AI startup',
    seoTitle: 'snowLEX: Go-to-Market Case Study for a Legal AI Startup',
    description: 'As snowLEX’s first marketing hire I built its go-to-market plan, brand, HubSpot CRM and onboarding emails for the Finnish legal market.',
    meta: 'Marketing, March 2026 to now',
    year: 'March 2026 to now',
    role: 'Growth and marketing manager',
    lead: 'As the first marketing hire at this Finnish startup, I set the go-to-market plan, designed the brand, and built the HubSpot CRM and email onboarding.',
    color: '#b9e2f7', ink,
    figures: [
      ['18', 'launch directories'],
      ['5', 'onboarding emails'],
      ['24 h', 'activation target'],
    ],
    sections: [
      {
        heading: 'The problem',
        text: 'snowLEX is an AI legal research platform for Finnish legal professionals and universities. When I joined before launch there was no brand, no CRM, no channels and no plan. The alternatives, including Harvey, LexisNexis and Thomson Reuters, were already well known.',
      },
      {
        heading: 'What I set up',
        text: 'I started with research on those competitors and on what Finnish lawyers search for. That shaped the positioning, and the positioning shaped everything else.',
        list: [
          'A go-to-market plan covering search, content, partnerships, email and paid channels',
          'A brand system: logo, type, colour, tone of voice and templates',
          'HubSpot as the CRM, with contact stages, segments and automated workflows',
          'A five-email onboarding sequence that aims to get new users active within 24 hours',
        ],
      },
      {
        heading: 'Early distribution',
        text: 'I submitted the platform to 18 AI and startup directories, and I run its LinkedIn content and campaigns.',
      },
    ],
    stack: ['HubSpot', 'Go-to-market strategy', 'Brand identity', 'SEO', 'LinkedIn Ads', 'Email automation', 'Figma', 'Google Analytics 4'],
  },
  {
    id: 'tawreedy',
    name: 'Tawreedy',
    title: 'A marketplace for factories and business buyers',
    seoTitle: 'Tawreedy: Building a B2B Marketplace in English and Arabic',
    description: 'Tawreedy is the B2B marketplace I built to connect manufacturers with buyers in the Middle East: products, buying requests, quotes and a sales pipeline.',
    meta: 'My own product, 2026',
    year: '2026',
    role: 'Founder and developer',
    lead: 'Suppliers from any country list products for buyers in the Middle East, in English and Arabic. Buying requests, quotes, messages and a sales pipeline are built in.',
    color: '#f58a1f', ink,
    url: 'https://www.tawreedy.com/', urlLabel: 'Visit Tawreedy',
    image: 'tawreedy', alt: 'Tawreedy marketplace home page with categories and a buying request form',
    phone: 'tawreedy-m', phoneAlt: 'Tawreedy home page on a phone',
    sections: [
      {
        heading: 'The idea',
        text: 'A buyer in the Gulf who needs a factory, and a factory that wants buyers in the Gulf, should be able to meet in one place and in their own language. Tawreedy starts with the Middle East and accepts suppliers from every country.',
      },
      {
        heading: 'For buyers',
        list: [
          'Search by category, country, business type and price',
          'Supplier profiles with certificates, capabilities and markets',
          'Buying requests that suppliers answer with quotes, side by side',
        ],
      },
      {
        heading: 'For suppliers',
        list: [
          'Product pages with photos, prices and specifications',
          'A sales pipeline with stages, notes, tasks and follow-ups',
          'Buying requests matched to their categories',
          'Company verification, reviewed by an admin',
        ],
      },
      {
        heading: 'How it is built',
        text: 'The English site and the right-to-left Arabic site share one codebase. Lists show an honest empty state until real suppliers and products exist, so nothing on the site is made up.',
      },
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostHog', 'Vercel', 'Arabic RTL'],
    app: true,
  },
  {
    id: 'aster-medical-clinic',
    name: 'Aster Medical Clinic',
    group: 'studio',
    short: 'Online booking, a patient portal and doctor dashboards',
    title: 'A clinic where booking, records and staff share one system',
    seoTitle: 'Aster Medical Clinic: Booking and Patient Portal Website',
    description: 'A concept clinic website with online booking, a patient portal and doctor dashboards, built by Mohammed Alazaar in Next.js and Postgres.',
    meta: 'Studio concept, 2026',
    year: '2026',
    role: 'Designer and developer',
    lead: 'A complete website for an invented multi-specialty clinic in Ankara. Patients book online and sign in to see their records. Doctors and admins work from their own dashboards.',
    color: '#0b6b62', ink: white,
    url: 'https://aster-clinic.techparadice.com/', urlLabel: 'Visit the live demo',
    image: 'aster', alt: 'Aster Medical Clinic home page with a patient card',
    phone: 'aster-m', phoneAlt: 'Aster Medical Clinic home page on a phone',
    second: 'aster-2', secondAlt: 'Aster Medical Clinic services page',
    sections: [
      {
        heading: 'For patients',
        list: [
          'More than 25 pages, including twelve services and a doctor directory with filters',
          'Online booking in a few steps',
          'A portal with visits, lab results, prescriptions, messages and billing',
        ],
      },
      {
        heading: 'For staff',
        list: [
          'Doctors see today’s schedule and the files of patients in their care',
          'Clinical notes, prescriptions, lab values and PDF results in one place',
          'Admins manage doctors, messages, job applications and a security log',
        ],
      },
      {
        heading: 'Privacy by design',
        text: 'Access rules are enforced in every database query and every server action, not only in the interface. Uploaded documents stay in the database and are checked on each download. The clinic is a demo, so all doctors and patients in it are invented.',
      },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Neon Postgres', 'Zod'],
  },
  {
    id: 'solenne-estates',
    name: 'Solenne Estates',
    group: 'studio',
    short: 'Real estate site where buyers pick a home floor by floor',
    title: 'Pick a home by floor, door and view',
    seoTitle: 'Solenne Estates: Real Estate Website with a Home Picker',
    description: 'A concept real estate website where buyers choose an exact home floor by floor, with a sales dashboard behind it. Built in Next.js and PostgreSQL.',
    meta: 'Studio concept, 2026',
    year: '2026',
    role: 'Designer and developer',
    lead: 'A website and sales dashboard for an invented Dubai property developer. Buyers choose a floor, then a door on the plan, and book a viewing of that exact home.',
    color: '#241f4a', ink: white,
    url: 'https://realestate.techparadice.com/', urlLabel: 'Visit the live demo',
    image: 'solenne', alt: 'Solenne Estates home page with a tower lit at night',
    phone: 'solenne-m', phoneAlt: 'Solenne Estates home page at night on a phone',
    sections: [
      {
        heading: 'For buyers',
        text: 'The home page shows a drawn Dubai scene at dawn, noon, dusk or night, and visitors choose the hour. From there they go to the real decision: which home.',
        list: [
          'Each floor shows which homes are available, reserved or sold',
          'Each home has its size, view and price',
          'Films and photos sit together in one gallery',
          'A mortgage calculator on individual residences',
        ],
      },
      {
        heading: 'For the sales team',
        list: [
          'A new project creates all of its homes from the floor count',
          'A floor-by-floor grid to change price, size and status',
          'Every form becomes a lead, with status and call notes',
          'Photos and YouTube films added and reordered in place',
        ],
      },
      {
        heading: 'What is real',
        text: 'The company and its towers are invented. The website, the database and the dashboard work end to end.',
      },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL'],
  },
  {
    id: 'paradice-cafe',
    name: 'Paradice Café',
    group: 'studio',
    short: 'Order ahead, live order tracking and rewards',
    title: 'Coffee that is ready when you walk in',
    seoTitle: 'Paradice Café: Online Ordering Website for a Coffee Shop',
    description: 'A concept café website with online ordering, live order tracking, customer rewards and a staff dashboard, built by Mohammed Alazaar.',
    meta: 'Studio concept, 2026',
    year: '2026',
    role: 'Designer and developer',
    lead: 'An ordering website for an invented café. Customers order ahead, follow the order live and collect points. Staff run the counter from a dashboard.',
    color: '#9a4a22', ink: white,
    url: 'https://cafe.techparadice.com/', urlLabel: 'Visit the live demo',
    image: 'paradice-cafe', alt: 'Paradice Café home page with coffee beans falling through an arch',
    phone: 'paradice-cafe-m', phoneAlt: 'Paradice Café home page on a phone',
    second: 'paradice-cafe-2', secondAlt: 'Paradice Café menu page with coffee drinks',
    sections: [
      {
        heading: 'For customers',
        list: [
          'Order online and pay at pickup',
          'Follow the order through a private tracking link',
          'An account with order history and reward points',
          'Events, bookings and job applications',
        ],
      },
      {
        heading: 'For the team',
        text: 'The dashboard shows each person what they need. Owners see everything, managers see everything except staff and money settings, and baristas see live orders.',
      },
      {
        heading: 'How it is built',
        text: 'The pages are plain HTML, CSS and JavaScript, so they load quickly. Prices are calculated on the server, and data is stored in Postgres. The café is a demo, so orders placed there are not prepared.',
      },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Vercel Functions', 'Neon Postgres'],
  },
  {
    id: 'jamr',
    name: 'Jamr',
    group: 'studio',
    short: 'Fine dining with live table reservations',
    title: 'A restaurant that takes its own reservations',
    seoTitle: 'Jamr: Restaurant Website with Live Table Reservations',
    description: 'A concept fine dining website with live table reservations, seasonal menus and a staff dashboard, designed and built by Mohammed Alazaar.',
    meta: 'Studio concept, 2026',
    year: '2026',
    role: 'Designer and developer',
    lead: 'A website for an invented Levantine restaurant that cooks over fire. Guests book a table online, and the booking appears in the staff dashboard.',
    color: '#4a2411', ink: white,
    url: 'https://jamr-restaurant.techparadice.com/', urlLabel: 'Visit the live demo',
    image: 'jamr', alt: 'Jamr restaurant home page with a candlelit dining room',
    phone: 'jamr-m', phoneAlt: 'Jamr home page on a phone, with a reservation form',
    second: 'jamr-2', secondAlt: 'Jamr menus page with the tasting, vegetarian and à la carte menus',
    sections: [
      {
        heading: 'For guests',
        list: [
          'Live table reservations',
          'Seasonal menus: tasting, vegetarian, à la carte and wine',
          'Pages for the chef, private dining and visiting',
        ],
      },
      {
        heading: 'For the restaurant',
        text: 'Staff manage bookings and menus from a dashboard with five roles, so each person sees only their part of the evening.',
      },
      {
        heading: 'Try both sides',
        text: 'Jamr is a sample restaurant. You can book a table as a guest, then open the staff dashboard and find your booking.',
      },
    ],
    stack: ['Web design', 'Reservations', 'Staff dashboard', 'Role-based access'],
  },
  {
    id: 'infinity-chassis-units',
    name: 'Infinity Chassis Units',
    title: 'Seven websites for one vehicle builder',
    seoTitle: 'Infinity Chassis Units: Seven Ambulance and Vehicle Websites',
    description: 'Freelance web and SEO work for ambulance manufacturer Infinity Chassis Units: six focused vehicle websites and improvements to the main site.',
    meta: 'Engineering and marketing, August to November 2026',
    year: 'August to November 2026',
    role: 'Freelance web developer and SEO specialist',
    lead: 'Six sites for its ambulances and command vehicles, plus SEO and improvements to its main website.',
    color: '#ffd02e', ink,
    url: 'https://mobilecommandcontrol.com/', urlLabel: 'Visit Mobile Command Control',
    image: 'mobile-command-control', alt: 'Mobile Command Control home page showing a command truck',
    second: 'mobile-command-control-2', secondAlt: 'Gallery page with photographs of mobile command vehicles',
    sections: [
      {
        heading: 'The problem',
        text: 'Infinity Chassis Units builds ambulances and special vehicles in Ankara. A hospital that wants a Land Cruiser ambulance and a ministry that wants a command truck search for different things, and one general website cannot answer both well.',
      },
      {
        heading: 'What I built',
        text: 'Each main vehicle has its own website under its own name. Buyers land on a page about the vehicle they searched for, with galleries, guides and a quote request form.',
      },
      {
        heading: 'The main website',
        text: 'I also worked on infinitychassis.com, improving the site and its search foundations.',
      },
    ],
    sites: [
      ['Mobile Command Control', 'https://mobilecommandcontrol.com/'],
      ['Toyota Ambulance', 'https://toyotaambulance.com/'],
      ['Land Cruiser Ambulance', 'https://landcruiserambulance.com/'],
      ['Hiace Ambulance', 'https://hiaceambulance.com/'],
      ['Ford Transit Ambulance', 'https://fordtransitambulance.com/'],
      ['Mercedes Ambulances', 'https://mercedesambulances.com/'],
      ['Infinity Chassis', 'https://infinitychassis.com/'],
    ],
    stack: ['Web development', 'Technical SEO', 'Content structure', 'Website optimisation'],
  },
  {
    id: 'techparadise',
    name: 'TechParadise',
    title: 'A store where you can turn the product around',
    seoTitle: 'TechParadise: 3D E-Commerce Store in React and Three.js',
    description: 'My graduation project: a complete online store with a 360-degree 3D product viewer, Stripe checkout and separate customer and admin dashboards.',
    meta: 'Graduation project, 2024',
    year: '2024',
    role: 'Full-stack developer',
    lead: 'A complete online shop in React and Node.js, with a 3D product viewer, Stripe checkout, and separate dashboards for customers and admins.',
    color: '#ffb9cb', ink,
    art: true,
    sections: [
      {
        heading: 'The idea',
        text: 'Flat product photos hide depth and detail. For my software engineering degree at Üsküdar University I built a store where shoppers turn the product in every direction before they buy it.',
      },
      {
        heading: 'What I built',
        list: [
          'A 360-degree product viewer made with Three.js',
          'Cart, wishlist and a full Stripe checkout',
          'Order tracking from payment to delivery',
          'Separate dashboards and permissions for customers and admins',
        ],
      },
    ],
    stack: ['React', 'Three.js', 'Node.js', 'Express', 'MongoDB', 'Stripe'],
  },
]

export const findProject = (id) => projects.find((project) => project.id === id)

// Addresses from the previous site. They keep working and point search engines
// at the page that replaced them.
export const redirects = {
  'experience/snowlex': 'project/snowlex',
  'experience/draglab': 'project/draglab',
  ...Object.fromEntries([
    'mobile-command-control', 'toyota-ambulance', 'land-cruiser-ambulance', 'hiace-ambulance',
    'ford-transit-ambulance', 'mercedes-ambulances', 'infinity-chassis',
  ].map((id) => [`project/${id}`, 'project/infinity-chassis-units'])),
}

export const skills = {
  Engineering: ['Node.js, Express, MongoDB', 'React, Next.js, TypeScript', 'REST APIs, Postgres, Supabase', 'GA4, Tag Manager, Google Ads', 'Technical SEO and JSON-LD'],
  Marketing: ['Go-to-market strategy', 'B2B and B2C campaigns', 'HubSpot CRM and automation', 'Funnels and conversion', 'Email marketing and A/B tests'],
}

export const experience = [
  { role: 'Growth and marketing manager', company: 'snowLEX', period: 'March 2026 to now', place: 'Finland, remote', to: '/project/snowlex/', text: 'First marketing hire at a legal AI startup. I own strategy, brand, CRM and campaigns.' },
  { role: 'Founder', company: 'TechParadice', period: '2026', place: 'Ankara', href: 'https://www.techparadice.com/', text: 'My own studio for websites, custom software and marketing.' },
  { role: 'Full-stack developer and marketing specialist', company: 'DragLab', period: '2024 to now', place: 'Germany, remote', to: '/project/draglab/', text: 'Sole developer and sole marketing hire. I built the platform and run every channel on it.' },
  { role: 'Freelance web developer and SEO specialist', company: 'Infinity Chassis Units', period: 'August to November 2026', place: 'Ankara', to: '/project/infinity-chassis-units/', text: 'Six vehicle websites and improvements to the main site.' },
]
