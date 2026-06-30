import { Template } from '../types';

export const templates: Template[] = [
  {
    id: 'nova-saas',
    name: 'NovaSaaS',
    category: 'SaaS',
    rating: 4.9,
    reviewsCount: 142,
    price: 49,
    description: 'Sleek dark gradient landing page designed for hyper-growth tech startups.',
    longDescription: 'NovaSaaS is a conversion-optimized template featuring immersive glassmorphic components, fluid mouse-reactive dashboard mockups, interactive pricing toggles, and fully integrated subscription steps. Perfect for software startups and SaaS applications looking to build high-converting landing pages in minutes.',
    tags: ['Tech', 'SaaS', 'Marketing', 'Framer-ready', 'React'],
    features: [
      'Interactive interactive SaaS dashboard mockup with active charts',
      'Smooth scroll features section with staggered entering animations',
      'Fully responsive, multi-tier pricing plans with annual/monthly toggles',
      'High-speed load performance with optimized assets and modern layout structures'
    ],
    pages: ['Landing', 'Features', 'Pricing', 'Blog', 'Contact'],
    componentsCount: 34,
    speedScore: 99,
    conversionRate: '4.8%',
    colorPresets: [
      { name: 'Neon Indigo', primary: '#6366f1', secondary: '#a855f7', bg: '#0b0f19', text: '#f3f4f6', cardBg: '#111827' },
      { name: 'Emerald Wave', primary: '#10b981', secondary: '#06b6d4', bg: '#060f0e', text: '#f3f4f6', cardBg: '#0e1e1c' },
      { name: 'Crimson Surge', primary: '#f43f5e', secondary: '#e11d48', bg: '#11050a', text: '#f3f4f6', cardBg: '#1e0c14' }
    ],
    sections: [
      {
        id: 'header',
        name: 'Navigation Bar',
        description: 'Sleek layout with responsive hamburger, animated glass backdrops, and active links.',
        height: 'h-16',
        previewContent: {
          title: 'NOVA',
          subtitle: 'SaaS Suite',
          buttonText: 'Launch App'
        }
      },
      {
        id: 'hero',
        name: 'Hero Section',
        description: 'Compelling tech headline, responsive call-to-action buttons, and an animated product mockup.',
        height: 'h-64',
        previewContent: {
          title: 'Automate Your Entire Growth Workflow',
          subtitle: 'The single software solution to align teams, automate operations, and analyze results in real time.',
          buttonText: 'Start 14-day Free Trial'
        }
      },
      {
        id: 'features',
        name: 'Feature Grid',
        description: 'Responsive multi-column showcase with floating card hover animations and icons.',
        height: 'h-52',
        previewContent: {
          title: 'Built For Enterprise Scale',
          subtitle: 'Engineered for absolute performance, high-security, and instant configuration.',
          features: ['Real-time Metrics Pipeline', 'Advanced End-to-End Cryptography', 'AI Workflow Automation Builder']
        }
      },
      {
        id: 'testimonials',
        name: 'Testimonials Slider',
        description: 'Interactive reviews, rating stars, and custom user company logo indicators.',
        height: 'h-40',
        previewContent: {
          title: 'Loved by the Worlds Best Teams',
          subtitle: '"Apex templates shaved 3 weeks off our launch time and quadrupled our clickthrough rate."',
          buttonText: 'Read Success Stories'
        }
      },
      {
        id: 'footer',
        name: 'Interactive Footer',
        description: 'Categorized newsletter registration, structured resource links, and interactive system status indicators.',
        height: 'h-28',
        previewContent: {
          title: 'Ready to ascend to new heights?',
          subtitle: '© 2026 NovaSaaS. Powered by Apex.',
          buttonText: 'Subscribe'
        }
      }
    ]
  },
  {
    id: 'aura-ai',
    name: 'Aura AI',
    category: 'AI App',
    rating: 4.95,
    reviewsCount: 189,
    price: 59,
    description: 'Cyberpunk glassmorphic design featuring animated AI chat mockups and glowing nodes.',
    longDescription: 'Aura AI is a high-concept cyberpunk template optimized for modern generative AI tools, prompt builders, LLM clients, and voice agents. Featuring interactive custom nodes, fluid responsive chat triggers, glowing ambient canvas fields, and beautiful cybernetic cards.',
    tags: ['AI', 'Cyberpunk', 'High Tech', 'Live Simulation', 'Next.js'],
    features: [
      'Simulated real-time terminal & prompt output engine',
      'Glowing neural-network canvas background element',
      'Rich animated feature list with neon status glow borders',
      'Micro-interactions with copyable parameters and responsive outputs'
    ],
    pages: ['App Interface', 'Pricing Matrix', 'API Documentation', 'Changelog'],
    componentsCount: 42,
    speedScore: 97,
    conversionRate: '5.2%',
    colorPresets: [
      { name: 'Cyber Violet', primary: '#d946ef', secondary: '#3b82f6', bg: '#090514', text: '#f5f3ff', cardBg: '#150d2a' },
      { name: 'Solar Orange', primary: '#f97316', secondary: '#facc15', bg: '#0f0702', text: '#fffbeb', cardBg: '#1e0f06' },
      { name: 'Matrix Green', primary: '#22c55e', secondary: '#00ff66', bg: '#030a05', text: '#f0fdf4', cardBg: '#091c0e' }
    ],
    sections: [
      {
        id: 'header',
        name: 'Cyber Navigation',
        description: 'High-contrast neon navbar with terminal indicators and system-status counters.',
        height: 'h-16',
        previewContent: {
          title: 'AURA // AI',
          subtitle: 'v2.4 Stable',
          buttonText: 'Connect Node'
        }
      },
      {
        id: 'hero',
        name: 'Prompt Terminal Hero',
        description: 'Sleek mockup simulating active code or AI conversation responses side-by-side with hero headers.',
        height: 'h-64',
        previewContent: {
          title: 'Neural Cognition Redefined',
          subtitle: 'Deploy hyper-optimized visual and textual reasoning models with a single simple prompt API integration.',
          buttonText: 'Execute Query'
        }
      },
      {
        id: 'features',
        name: 'Glow Feature Matrix',
        description: 'Animated cards with neon ambient backlights, technical bullet points, and dynamic canvas highlights.',
        height: 'h-52',
        previewContent: {
          title: 'Core Architecture',
          subtitle: 'Pioneering custom neural interfaces with 0.1ms latency pipelines.',
          features: ['Deep Context Multi-Modal Processing', 'Ultra-Low Latency Inference Grid', 'Self-Optimizing Hyperparameters']
        }
      },
      {
        id: 'testimonials',
        name: 'User Log Grid',
        description: 'Sleek terminal-themed user reports featuring exact system timestamps and validation codes.',
        height: 'h-40',
        previewContent: {
          title: 'Verified Telemetries',
          subtitle: '[SUCCESS] Aura AI reduced pipeline integration overhead by 73% across all test clusters.',
          buttonText: 'View Case Studies'
        }
      },
      {
        id: 'footer',
        name: 'System Terminal Footer',
        description: 'Neon layout listing real-time server connections, version control histories, and API key configurations.',
        height: 'h-28',
        previewContent: {
          title: 'SYSTEM SECURE',
          subtitle: '© 2026 Aura Technologies. All nodes active.',
          buttonText: 'System Log'
        }
      }
    ]
  },
  {
    id: 'horizon-agency',
    name: 'Horizon Studio',
    category: 'Agency',
    rating: 4.85,
    reviewsCount: 96,
    price: 39,
    description: 'Editorial Swiss minimalist design with giant typography and asymmetrical layouts.',
    longDescription: 'Horizon Studio is a premium minimalist template designed for architects, high-end creative agencies, photographers, and branding consultants. Grounded in elegant Swiss layout theory, featuring massive, bold display typography, asymmetrical grids, seamless slide transition styles, and absolute responsive layout clarity.',
    tags: ['Creative', 'Agency', 'Minimalist', 'Swiss Design', 'Editorial'],
    features: [
      'Staggered masonry filterable portfolio layout with full-screen expansions',
      'Giant, fluid text-mask scrolling headers',
      'Custom styled team section with hover image reveals',
      'Elegant, high-contrast typography designed for pure luxury aesthetics'
    ],
    pages: ['Work', 'Studio', 'Services', 'Journal', 'Contact'],
    componentsCount: 28,
    speedScore: 100,
    conversionRate: '3.9%',
    colorPresets: [
      { name: 'Onyx Minimal', primary: '#18181b', secondary: '#71717a', bg: '#fbfbfb', text: '#09090b', cardBg: '#ffffff' },
      { name: 'Warm Charcoal', primary: '#2d2d2a', secondary: '#8a7e72', bg: '#f4f1ea', text: '#1c1b18', cardBg: '#ede8dc' },
      { name: 'Nordic Ocean', primary: '#0f172a', secondary: '#475569', bg: '#f1f5f9', text: '#0f172a', cardBg: '#e2e8f0' }
    ],
    sections: [
      {
        id: 'header',
        name: 'Swiss Navigation',
        description: 'Uncluttered text link layout with microscopic spacing and elegant page indicator ticks.',
        height: 'h-16',
        previewContent: {
          title: 'HORIZON',
          subtitle: 'STUDIO',
          buttonText: 'Inquire'
        }
      },
      {
        id: 'hero',
        name: 'Editorial Display Hero',
        description: 'Giant display typography with clean horizontal layouts, structured coordinates, and negative space.',
        height: 'h-64',
        previewContent: {
          title: 'WE DESIGN DIGITAL HORIZONS',
          subtitle: 'A high-concept design agency engineering digital products that command attention, define cultures, and elevate businesses.',
          buttonText: 'Explore Work'
        }
      },
      {
        id: 'features',
        name: 'Asymmetric Portfolio Grid',
        description: 'Fluid, asymmetric layouts displaying high-contrast typography, design principles, and service listings.',
        height: 'h-52',
        previewContent: {
          title: 'Core Disciplines',
          subtitle: 'Every project is crafted from fundamental design concepts with exceptional typographical and spatial discipline.',
          features: ['Brand Positioning & Vision Strategy', 'Full Scale Web Experience Design', 'Interactive Creative Direction']
        }
      },
      {
        id: 'testimonials',
        name: 'Client Statement Block',
        description: 'Elegant quotes in massive italicized serif typography backed by spacious structural cells.',
        height: 'h-40',
        previewContent: {
          title: 'Selected Critiques',
          subtitle: '"Horizon brought an unparalleled level of typographic discipline and editorial luxury to our brand identity."',
          buttonText: 'Read Review'
        }
      },
      {
        id: 'footer',
        name: 'Structured Grid Footer',
        description: 'Clean typographic layout of physical agency coordinates, operating hours, and structural contact options.',
        height: 'h-28',
        previewContent: {
          title: 'Let’s construct something beautiful together.',
          subtitle: '© 2026 Horizon Studio. Zurich // NY.',
          buttonText: 'Connect'
        }
      }
    ]
  },
  {
    id: 'veloce-ecom',
    name: 'Veloce Commerce',
    category: 'E-commerce',
    rating: 4.88,
    reviewsCount: 112,
    price: 45,
    description: 'Immersive e-commerce storefront with fluid interactive product carts.',
    longDescription: 'Veloce is a luxury e-commerce template optimized for fashion labels, custom design houses, and premium hardware brands. Integrates full cart sidebars, fluid product carousels with smooth dragging animations, visual dynamic filters, and beautifully stylized discount banners.',
    tags: ['E-commerce', 'Storefront', 'Fashion', 'Products', 'React Cart'],
    features: [
      'Interactive sliding checkout cart drawer',
      'Smooth image-zoom gallery and product detail selectors',
      'Custom grid layouts matching contemporary boutique store designs',
      'Optimized Core Web Vitals designed for highest customer conversion'
    ],
    pages: ['Storefront', 'Product Details', 'Collection Grid', 'Cart UI', 'Checkout'],
    componentsCount: 38,
    speedScore: 98,
    conversionRate: '4.6%',
    colorPresets: [
      { name: 'Monochrome Luxe', primary: '#000000', secondary: '#3f3f46', bg: '#fafafa', text: '#18181b', cardBg: '#ffffff' },
      { name: 'Olive Boutique', primary: '#3f4e3f', secondary: '#708060', bg: '#f4f6f0', text: '#2f3b2f', cardBg: '#e8ece0' },
      { name: 'Tuscan Sun', primary: '#7c2d12', secondary: '#ea580c', bg: '#fdf8f6', text: '#431407', cardBg: '#fbeee9' }
    ],
    sections: [
      {
        id: 'header',
        name: 'E-com Navbar',
        description: 'Sticky menu bar featuring structured category tags, integrated search bar, and interactive basket indicator.',
        height: 'h-16',
        previewContent: {
          title: 'VELOCE',
          subtitle: 'Boutique',
          buttonText: 'Cart (0)'
        }
      },
      {
        id: 'hero',
        name: 'Collection Showcase Hero',
        description: 'Breathtaking full-width marketing banner with seasonal titles and dynamic call-to-action shop buttons.',
        height: 'h-64',
        previewContent: {
          title: 'The Autumn Minimal Collection',
          subtitle: 'Timeless outerwear silhouettes crafted from sustainable organic fibers. Designed to adapt and endure.',
          buttonText: 'Shop New Arrivals'
        }
      },
      {
        id: 'features',
        name: 'Responsive Product Grid',
        description: 'Immersive grid showcasing custom cards, pricing updates, and instant quick-add-to-cart drawers.',
        height: 'h-52',
        previewContent: {
          title: 'Curated Selections',
          subtitle: 'Exceptional craftsmanship meets daily functional ease. Selected specifically for active modern life.',
          features: ['Organic Alpaca Overcoat', 'Structured Linen Utility Pant', 'Minimal Calfskin Chelsea Boot']
        }
      },
      {
        id: 'testimonials',
        name: 'Review Carousel',
        description: 'Curated slider highlighting specific verified product ratings and user sizing reviews.',
        height: 'h-40',
        previewContent: {
          title: 'Verified Sizing Reviews',
          subtitle: '"The material feels incredibly premium and heavy. Fits absolutely beautifully with true drape."',
          buttonText: 'View Photo Reviews'
        }
      },
      {
        id: 'footer',
        name: 'Boutique Footer',
        description: 'Helpful user portals detailing secure checkout details, return guidelines, and curated styling guides.',
        height: 'h-28',
        previewContent: {
          title: 'Join our inner circle for 10% off your initial purchase.',
          subtitle: '© 2026 Veloce Inc. Crafted for luxury.',
          buttonText: 'Sign Up'
        }
      }
    ]
  },
  {
    id: 'zenith-portfolio',
    name: 'Zenith Mono',
    category: 'Portfolio',
    rating: 4.92,
    reviewsCount: 78,
    price: 29,
    description: 'Brutalist developer portfolio using Fira Mono typography and wireframe widgets.',
    longDescription: 'Zenith Mono is a high-impact developer and engineer portfolio template inspired by hardware manuals and terminal text grids. Boasts pixel-perfect grid borders, interactive command prompts, live terminal logs of project details, and fully styled contact logs.',
    tags: ['Developer', 'Brutalist', 'Portfolio', 'Fira Mono', 'Tech'],
    features: [
      'Interactive custom interactive terminal emulator box',
      'Pixel-perfect border grid layouts resembling physical blueprints',
      'Dynamic key-value portfolio elements listing technologies',
      'Microscopic animation ticks and fluid code block layouts'
    ],
    pages: ['Index', 'Directory', 'Project Readme', 'System Logs'],
    componentsCount: 22,
    speedScore: 100,
    conversionRate: '5.5%',
    colorPresets: [
      { name: 'Phosphor Green', primary: '#22c55e', secondary: '#16a34a', bg: '#050705', text: '#86efac', cardBg: '#090f0a' },
      { name: 'Amber Glow', primary: '#f59e0b', secondary: '#d97706', bg: '#080603', text: '#fde68a', cardBg: '#120d06' },
      { name: 'Blueprint Blue', primary: '#3b82f6', secondary: '#2563eb', bg: '#030712', text: '#93c5fd', cardBg: '#0b1329' }
    ],
    sections: [
      {
        id: 'header',
        name: 'Terminal Navigation',
        description: 'Wireframe grid navbar featuring interactive clock, local latency, and system version outputs.',
        height: 'h-16',
        previewContent: {
          title: 'ZENITH_OS',
          subtitle: 'PING: 4ms',
          buttonText: 'EXECUTE'
        }
      },
      {
        id: 'hero',
        name: 'Brutalist Code Hero',
        description: 'Highly detailed developer terminal outputting file systems, compiler outputs, and structural summaries.',
        height: 'h-64',
        previewContent: {
          title: 'CREATING SOLUTIONS AT LOWER LAYERS',
          subtitle: 'Specializing in systems programming, high-frequency backend engineering, and pixel-precise frontends.',
          buttonText: 'ssh guest@zenith.dev'
        }
      },
      {
        id: 'features',
        name: 'Tech Stack Matrix',
        description: 'Categorized cells with microscopic sizing details, version listings, and diagnostic logs on hover.',
        height: 'h-52',
        previewContent: {
          title: 'SYSTEM CAPABILITIES',
          subtitle: 'Deep focus on extreme latency minimization, native builds, and modular type safety.',
          features: ['Rust / WebAssembly Compiler Pipeling', 'Distributed Event Broker Management', 'Tailwind Micro-Aesthetics Architecture']
        }
      },
      {
        id: 'testimonials',
        name: 'Audit Reports',
        description: 'Clean reviews structured as official cryptographic security logs or performance certificates.',
        height: 'h-40',
        previewContent: {
          title: 'SYSTEM AUDIT REPORT',
          subtitle: '[PASS] Zenith delivered our real-time graphics canvas engine on schedule with zero warnings.',
          buttonText: 'View PGP Keys'
        }
      },
      {
        id: 'footer',
        name: 'Blueprint Footer',
        description: 'Simple terminal console allowing visitors to instantly execute command shortcuts or sign guestbook.',
        height: 'h-28',
        previewContent: {
          title: 'CONNECTION: LIVE. READY FOR ASSIGNMENTS.',
          subtitle: '© 2026 Zenith. All cores operating normal.',
          buttonText: 'QUIT'
        }
      }
    ]
  }
];
