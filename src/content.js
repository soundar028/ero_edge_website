// All site copy lives here so it can be edited without touching layout code.

export const company = {
  name: 'Ero Edge Technologies',
  legalName: 'Ero Edge Technologies Private Limited',
  email: 'support@eroedgetechnologies.com',
  phone: '+91 96981 43213',
  phoneHref: 'tel:+919698143213',
  whatsapp: '919698143213',
  address: ['483, 3rd Floor, Block No. 18', 'Laakini Towers, Vasuki Street', 'Erode, Tamil Nadu'],
  mapQuery: 'Ero Edge Technologies Private Limited, Laakini Towers, Vasuki Street, Erode, Tamil Nadu',
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/ero-edge-technologies-private-limited' },
    { label: 'Instagram', href: 'https://www.instagram.com/ero_edge_technologies/' },
    { label: 'Facebook', href: 'https://www.facebook.com/p/Ero-Edge-Technologies-Private-Limited-61556438934930/' },
  ],
};

export const whatsappLink = (text) =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;

// `path` keeps the old URLs (/Software, /Web …) so existing links and search results still work.
export const services = [
  {
    slug: 'software',
    path: '/Software',
    name: 'Custom software',
    short: 'Software built around how your business already works.',
    ask: 'custom software for my business',
    title: 'Custom software development',
    metaTitle: 'Custom Software Development Company in Erode, Tamil Nadu | Ero Edge',
    metaDescription:
      'Custom business software, ERP-style tools and legacy system upgrades for manufacturers, exporters and growing businesses in Erode, Coimbatore and Tiruppur.',
    intro:
      'Spreadsheets, paper registers and off-the-shelf tools only go so far. We build software that fits the way your team actually works, from billing and inventory to production tracking and internal dashboards.',
    offers: [
      { name: 'Full-cycle development', text: 'We handle everything from the first requirement call to deployment and support.' },
      { name: 'Custom business tools', text: 'Inventory, billing, CRM and reporting tools shaped around your process.' },
      { name: 'Legacy system upgrades', text: 'We move ageing systems to a modern stack without losing your data.' },
    ],
    qualities: [
      { name: 'Grows with you', text: 'Built to handle more users, branches and data as you expand.' },
      { name: 'Secure by default', text: 'Role-based access, encrypted data and regular backups.' },
      { name: 'Easy to use', text: 'Interfaces your staff can learn in an afternoon.' },
    ],
    faqs: [
      {
        q: 'How much does custom software cost?',
        a: 'It depends on the number of screens, users and integrations. After a free call we send a fixed quote with a clear scope, so you know the full cost before we start.',
      },
      {
        q: 'Can you connect the software to Tally or our existing tools?',
        a: 'Yes. We regularly import and export data from Tally, Excel and other systems so your team does not have to type the same data twice.',
      },
      {
        q: 'Will the software work on mobile phones too?',
        a: 'Yes. Everything we build works in the browser on laptops, tablets and phones, and we can add a dedicated mobile app if your team needs one.',
      },
    ],
  },
  {
    slug: 'web',
    path: '/Web',
    name: 'Web applications',
    short: 'Fast websites, portals and online stores that bring in enquiries.',
    ask: 'a website or web application',
    title: 'Web application development',
    metaTitle: 'Website & Web Application Development Company in Erode | Ero Edge',
    metaDescription:
      'Fast, mobile-friendly websites, customer portals and e-commerce stores for businesses in Erode, Coimbatore, Tiruppur and across Tamil Nadu.',
    intro:
      'Your website is often the first place a customer meets you. We build fast, responsive sites, customer portals and online stores that look sharp on every phone and turn visits into enquiries.',
    offers: [
      { name: 'Custom web applications', text: 'Portals, booking systems and dashboards built for your exact need.' },
      { name: 'Responsive websites', text: 'Company sites that load fast and work on every screen size.' },
      { name: 'E-commerce', text: 'Secure online stores with payments, shipping and order management.' },
    ],
    qualities: [
      { name: 'Built for search', text: 'Clean structure and page speed that search engines reward.' },
      { name: 'Scales with demand', text: 'Handles seasonal traffic spikes without slowing down.' },
      { name: 'Protected data', text: 'Secure hosting, HTTPS and safe handling of customer details.' },
    ],
    faqs: [
      {
        q: 'How long does it take to build a business website?',
        a: 'A typical company website takes 2 to 4 weeks from the first call to launch. Portals and online stores take longer, and you get a timeline with your quote.',
      },
      {
        q: 'Will my website show up on Google?',
        a: 'We build every site with clean page structure, fast loading and the right titles and descriptions, and we can set up your Google Business Profile so local customers find you.',
      },
      {
        q: 'Can I update the website content myself?',
        a: 'Yes. We can add an easy admin area for your text, photos, products and blog posts, or handle the updates for you on a maintenance plan.',
      },
    ],
  },
  {
    slug: 'mobile',
    path: '/Mobile',
    name: 'Mobile apps',
    short: 'Android and iOS apps for your customers, staff or field teams.',
    ask: 'a mobile app',
    title: 'Mobile app development',
    metaTitle: 'Mobile App Development Company in Erode – Android & iOS | Ero Edge',
    metaDescription:
      'Android, iOS and Flutter apps for your customers, staff and field teams. Mobile app development by Ero Edge Technologies, Erode, Tamil Nadu.',
    intro:
      'Whether it is an ordering app for your customers or a tracking app for your sales team, we design and build mobile apps that are quick, reliable and simple to use.',
    offers: [
      { name: 'Android and iOS', text: 'Apps published to both the Play Store and the App Store.' },
      { name: 'Cross-platform with Flutter', text: 'One codebase for both platforms, which saves time and cost.' },
      { name: 'Native development', text: 'Platform-specific builds when you need maximum performance.' },
    ],
    qualities: [
      { name: 'Clear interfaces', text: 'Screens designed around the few things users do most.' },
      { name: 'Smooth on any phone', text: 'Tested on budget and flagship devices alike.' },
      { name: 'Ready to scale', text: 'Backends that keep up as your user base grows.' },
    ],
    faqs: [
      {
        q: 'Should I build for Android or iOS?',
        a: 'Most businesses in Tamil Nadu start with Android because most customers use it. With Flutter we can build both from one codebase at little extra cost.',
      },
      {
        q: 'Do you publish the app on the Play Store and App Store?',
        a: 'Yes. We prepare the store listings, screenshots and privacy details and handle the submission on your developer accounts.',
      },
      {
        q: 'Can the app work without internet?',
        a: 'Yes. Apps for field teams can save work offline and sync automatically when the phone is back online.',
      },
    ],
  },
  {
    slug: 'ai',
    path: '/AI',
    name: 'AI solutions',
    short: 'Chatbots, document reading and automation that save hours of manual work.',
    ask: 'an AI solution',
    title: 'Artificial intelligence',
    metaTitle: 'AI Development & Business Automation Services in Erode | Ero Edge',
    metaDescription:
      'AI chatbots for WhatsApp and websites, invoice and document reading, computer vision and workflow automation for businesses in Tamil Nadu.',
    intro:
      'AI is most useful when it takes repetitive work off your team. We build practical AI tools such as chat assistants that answer customer queries, systems that read invoices and forms, and vision models that inspect products.',
    offers: [
      { name: 'AI assistants and chatbots', text: 'Answer customer questions on your website or WhatsApp, day and night.' },
      { name: 'Language and document AI', text: 'Pull data out of invoices, forms and emails automatically.' },
      { name: 'Computer vision', text: 'Detect defects, count stock or read labels from camera images.' },
    ],
    qualities: [
      { name: 'Insight from your data', text: 'Turn the records you already keep into decisions.' },
      { name: 'Automation', text: 'Remove repetitive data entry and manual checks.' },
      { name: 'Personalisation', text: 'Tailor offers and content to each customer.' },
    ],
    faqs: [
      {
        q: 'Can you build a WhatsApp chatbot for my business?',
        a: 'Yes. We build assistants that answer common customer questions on WhatsApp or your website and pass complex enquiries to your team.',
      },
      {
        q: 'Is AI useful for a small or mid-sized business?',
        a: 'Yes, when it removes repetitive work, such as reading invoices, answering the same questions or checking products. We start with one clear task and measure the time saved.',
      },
      {
        q: 'Is our business data safe with AI tools?',
        a: 'We choose providers and settings that do not use your data for training, and we keep sensitive information inside your own systems wherever possible.',
      },
    ],
  },
  {
    slug: 'ml',
    path: '/ML',
    name: 'Machine learning',
    short: 'Forecasting and recommendations built on the data you already have.',
    ask: 'a machine learning project',
    title: 'Machine learning',
    metaTitle: 'Machine Learning & Predictive Analytics Services | Ero Edge, Erode',
    metaDescription:
      'Demand forecasting, recommendation systems and anomaly detection built on your own business data by Ero Edge Technologies, Erode.',
    intro:
      'Your sales history, production logs and customer records hold patterns worth acting on. We build machine learning models that forecast demand, recommend products and flag problems early.',
    offers: [
      { name: 'Predictive analytics', text: 'Forecast sales, demand and stock needs from historical data.' },
      { name: 'Recommendation systems', text: 'Suggest the right product to the right customer.' },
      { name: 'Pattern recognition', text: 'Spot anomalies, fraud or quality issues in large datasets.' },
    ],
    qualities: [
      { name: 'Decisions backed by data', text: 'Clear reports your team can act on.' },
      { name: 'Grows with your data', text: 'Models that adapt as your business changes.' },
      { name: 'Keeps learning', text: 'Accuracy improves as more data comes in.' },
    ],
    faqs: [
      {
        q: 'How much data do we need for machine learning?',
        a: 'Often less than you think. One or two years of sales, stock or production records is usually enough to start forecasting.',
      },
      {
        q: 'What can machine learning predict for my business?',
        a: 'Common uses are sales and demand forecasts, stock reorder levels, likely late payments and which products a customer will buy next.',
      },
      {
        q: 'How do we see the results?',
        a: 'We deliver predictions in a simple dashboard or inside the software your team already uses, with plain-language explanations.',
      },
    ],
  },
  {
    slug: 'digital',
    path: '/Digital',
    name: 'Digital marketing',
    short: 'SEO, social media and ads that get you found by the right customers.',
    ask: 'help with digital marketing',
    title: 'Digital marketing',
    metaTitle: 'Digital Marketing & SEO Services in Erode | Ero Edge Technologies',
    metaDescription:
      'SEO, Google Business Profile, social media marketing and Google and Meta ads that bring enquiries to businesses in Erode and across Tamil Nadu.',
    intro:
      'A good product still needs to be found. We help businesses grow online with search optimisation, social media and paid ads, and we measure every rupee spent.',
    offers: [
      { name: 'Search engine optimisation', text: 'Rank higher on Google and Google Maps for the searches that matter.' },
      { name: 'Social media marketing', text: 'Consistent, on-brand content for Instagram, Facebook and LinkedIn.' },
      { name: 'Google and Meta ads', text: 'Targeted campaigns that bring enquiries quickly.' },
    ],
    qualities: [
      { name: 'Data-led strategy', text: 'Decisions based on analytics, not guesswork.' },
      { name: 'Content that works', text: 'Posts, pages and videos that build trust.' },
      { name: 'Conversion focus', text: 'More of your visitors become leads.' },
    ],
    faqs: [
      {
        q: 'How long does SEO take to show results?',
        a: 'Local SEO and Google Business Profile improvements often show within weeks; competitive search terms usually take 3 to 6 months of steady work.',
      },
      {
        q: 'Do you manage Google and Meta ads?',
        a: 'Yes. We plan, run and optimise campaigns on Google, Facebook and Instagram, and report the enquiries and cost per lead every month.',
      },
      {
        q: 'Can you help us get more Google reviews?',
        a: 'Yes. We set up simple review requests by WhatsApp and SMS and help you reply to reviews professionally.',
      },
    ],
  },
];

// "Sound familiar?" — everyday problems, each paired with what we build.
export const problems = [
  {
    id: 'orders',
    before: 'Orders arrive on WhatsApp and get buried in the chat.',
    after: 'An order system that logs every request and tracks it to delivery.',
  },
  {
    id: 'stock',
    before: 'Stock is in a notebook only one person understands.',
    after: 'Live inventory the whole team can see, from the office or the floor.',
  },
  {
    id: 'reports',
    before: 'Every Friday someone exports from Tally to make a report.',
    after: 'Dashboards that update themselves, on your laptop and your phone.',
  },
  {
    id: 'leads',
    before: 'Your website hasn’t brought in a single enquiry this year.',
    after: 'A fast site that captures leads and sends them straight to your team.',
  },
];

// Selected work. `featured` gets the large layout with screenshots.
export const work = [
  {
    slug: 'chennimalai',
    featured: true,
    client: 'Chennimalai Murugan Chit Fund',
    sector: 'Chit funds',
    location: 'Chennimalai',
    title: 'A complete back office for a chit fund with hundreds of members',
    challenge:
      'Chit schemes run on weekly and monthly payments collected through dealers and sub-dealers, plus lot draws, prize deliveries and constant reminders. Keeping all of that in registers meant missed payments and late prizes.',
    solution:
      'A web admin console that handles schemes with slab instalments, the dealer to sub-dealer to customer chain, a payment register, lot entry and winners, inventory and delivery deadlines, and accounts. Payment confirmations and due reminders go out by SMS in Tamil.',
    outcome:
      'Collections, draws, deliveries and reminders run from one screen, and every member hears in Tamil the moment their payment is recorded.',
    stack: ['React', 'Vite', 'Tamil SMS'],
    images: [
      { src: 'assets/img/work/chit-dashboard.webp', alt: 'Chit fund dashboard with alerts, scheme progress and collections' },
      { src: 'assets/img/work/chit-sms.webp', alt: 'Send SMS screen with Tamil payment confirmation and reminder messages' },
    ],
    gallery: [
      { src: 'assets/img/work/chit-customers.webp', alt: 'Customer list with Tamil names, products, places and status' },
      { src: 'assets/img/work/chit-collections.webp', alt: 'Collections by month chart and members by status' },
    ],
    note: 'Screens shown with sample data.',
  },
  {
    slug: 'kamp',
    featured: true,
    client: 'KAMP Info Services',
    sector: 'Industrial sourcing',
    location: 'Coimbatore',
    url: 'https://www.kampinfoservices.com',
    title: 'A lead engine for an aluminium die-casting sourcing firm',
    challenge:
      'KAMP connects manufacturers with verified die-casting suppliers across South India. They needed a site that explains a technical service clearly and captures both buyers and suppliers.',
    solution:
      'A React and Vite website with an interactive supplier map, a service catalogue for HPDC, GDC and LPDC casting, and a lead form that sorts each enquiry as supplier or customer.',
    outcome:
      'Every enquiry lands directly in the team’s Google Sheet, already tagged, so they can follow up the same day.',
    stack: ['React', 'Vite', 'Google Apps Script'],
    images: [
      { src: 'assets/img/work/kamp-home.webp', alt: 'KAMP Info Services home page with supplier network diagram' },
      { src: 'assets/img/work/kamp-lead.webp', alt: 'KAMP lead capture form sorting supplier and customer enquiries' },
    ],
  },
  {
    slug: 'ms-granites',
    client: 'MS Granites',
    sector: 'Granite and marble',
    location: 'Tiruchengode',
    url: 'https://www.msgranites.com',
    title: 'A showroom website for a granite and marble supplier with its own quarries',
    image: { src: 'assets/img/work/msgranites-gallery.webp', alt: 'MS Granites gallery page with a marble interior header' },
    side: { src: 'assets/img/work/msgranites-quarry.webp', alt: 'MS Granites gallery of quarry photos' },
  },
  {
    slug: 'ero-impex',
    client: 'Ero Impex',
    sector: 'Cashew and turmeric trade',
    location: 'Erode',
    url: 'https://www.eroimpex.com',
    title: 'A trade website for a cashew, turmeric and dry bag importer and exporter',
    image: { src: 'assets/img/work/eroimpex-home.webp', alt: 'Ero Impex home page: Discover global cashew trade with us' },
    side: { src: 'assets/img/work/eroimpex-features.webp', alt: 'Ero Impex highlights: premium products, serving the world, trusted partner' },
  },
];

export const clients = [
  'KAMP Info Services',
  'Ero Impex',
  'MS Granites',
  'Chennimalai Murugan Chit Fund',
  'Eternl Resilient Tech',
  'CRERA',
  'JanaVirucham',
];

export const stack = [
  'React', 'Vite', 'Node.js', 'Laravel', 'PHP', 'Flutter', 'Python', 'MySQL', 'Firebase', 'Google Apps Script',
];

export const process = [
  { name: 'Talk to us', text: 'A free call to understand your business and what you need.' },
  { name: 'Plan and quote', text: 'A clear scope, timeline and fixed quote, with no surprises later.' },
  { name: 'Build and review', text: 'Working previews every week so you see progress as it happens.' },
  { name: 'Launch and support', text: 'We go live together and stay on hand for fixes and updates.' },
];

export const testimonials = [
  {
    quote:
      'Working with Ero Edge has been a game-changer for our project. Their commitment to excellence and timely delivery is commendable.',
    name: 'Dr. Veeraragavan',
    org: 'Eternl Resilient Tech',
    logo: 'assets/img/testimonial/eternls.png',
  },
  {
    quote:
      'Ero Edge has consistently delivered outstanding results within the agreed timelines, without compromising on quality.',
    name: 'Mr. Sankar Nagarajan',
    org: 'Ero Impex',
    logo: 'assets/img/testimonial/ero_impexs.png',
  },
  {
    quote:
      'The prompt completion of our project by the Ero Edge team was crucial to its success. Efficient communication and top-notch work.',
    name: 'Mr. Santhosekumar',
    org: 'CRERA',
  },
  {
    quote:
      'Ero Edge exceeded our expectations in every aspect. Their professionalism and attention to detail shine through in their work.',
    name: 'Mr. Sengotuvel',
    org: 'JanaVirucham',
  },
];

export const faqs = [
  {
    q: 'How do I get started?',
    a: 'Send us a WhatsApp message, call, or fill in the contact form. We will set up a short call to understand what you need and outline the next steps.',
  },
  {
    q: 'Which industries do you work with?',
    a: 'Manufacturing, export, textiles, healthcare, finance, retail and e-commerce, among others. We tailor every solution to the way that sector works.',
  },
  {
    q: 'How long does a project take?',
    a: 'A business website usually takes 2 to 4 weeks. Custom software and apps depend on scope; you will get a detailed timeline with your quote.',
  },
  {
    q: 'How do you keep our data secure?',
    a: 'We follow secure development practices at every stage, sign NDAs on request, and use encrypted hosting with regular backups.',
  },
  {
    q: 'Do you support the software after launch?',
    a: 'Yes. We offer maintenance plans that cover bug fixes, updates, hosting and small feature changes.',
  },
];

// Places we serve, used for local search content.
export const areas = [
  'Erode', 'Perundurai', 'Chennimalai', 'Bhavani', 'Gobichettipalayam', 'Tiruppur', 'Coimbatore',
  'Salem', 'Namakkal', 'Tiruchengode', 'Karur', 'Chennai', 'Bengaluru',
];

export const jobs = [
  { role: 'Software Developer (Flutter)', location: 'Erode', experience: '1 year' },
  { role: 'Software Developer (Laravel)', location: 'Erode', experience: '1 to 3 years' },
];

export const values = [
  { name: 'Transparency', text: 'Honest timelines and clear pricing build lasting trust with clients.' },
  { name: 'Togetherness', text: 'We share problems and wins, and that is what makes the team strong.' },
  { name: 'Trust', text: 'The foundation of every relationship, inside the team and out.' },
];
