export const siteContent = {
  brand: {
    name: 'KINUIT',
    tagline: 'FUTURE-READY SOLUTIONS',
  },
  
  hero: {
    title: ['We Build Scalable and Digital Products.'],
    subtitle: 'Translating complex visions into immersive, high-performance digital experiences for the next generation of users.',
  },

  metrics: {
    title: 'CORE EXCELLENCE',
    stats: [
      {
        value: '50ms',
        label: 'Average Latency',
        icon: '⚡',
      },
      {
        value: '15+',
        label: 'Expert Team',
        icon: '👥',
      },
      {
        value: '100+',
        label: 'Projects Globally',
        icon: '🌍',
      },
      {
        value: '2',
        label: 'Awards Won',
        icon: '🏆',
      },
    ],
  },

  portfolio: {
    title: 'Selected Work',
    subtitle: 'Pushing digital boundaries',
    seeAll: 'See all',
    projects: [
      {
        id: 1,
        title: 'Vortex Dashboard',
        description: 'A multi-chart asset visualization engine for high-frequency trading.',
        tags: ['SaaS', 'WEB3'],
        image: '/assets/vortex.jpg',
        link: '#',
      },
      {
        id: 2,
        title: 'Neon Ledger',
        description: 'Full immersive 3D banking application with sentiment-based navigation.',
        tags: ['FinTech'],
        image: '/assets/neon.jpg',
        link: '#',
      },
    ],
  },

  process: {
    title: 'How We Evolve',
    phases: [
      {
        id: 1,
        title: 'Discovery',
        description: 'Deep-dive into technical constraints and aesthetic aspirations.',
        icon: '🔍',
      },
      {
        id: 2,
        title: 'Strategy',
        description: 'Defining visual hierarchy and spatial interaction models.',
        icon: '📋',
      },
      {
        id: 3,
        title: 'Execution',
        description: 'High-fidelity 3D modelling and engine optimization.',
        icon: '⚙️',
      },
    ],
  },

  cta: {
    title: 'Ready to build the future?',
    subtitle: 'Join 500+ industry leaders who have already redefined their digital presence.',
    button: 'Get in Touch',
  },

  footer: {
    studio: {
      title: 'Studio',
      links: [
        { name: 'About', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Checkout', path: '#' },
      ],
    },
    social: {
      title: 'Social',
      links: [
        { name: 'Dribbble', url: 'https://dribbble.com' },
        { name: 'Twitter', url: 'https://twitter.com' },
        { name: 'Instagram', url: 'https://instagram.com' },
        { name: 'LinkedIn', url: 'https://linkedin.com' },
      ],
    },
    copyright: '© Kinuit. Team Agency',
  },

  navigation: [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ],

  // About Page
  about: {
    hero: {
      title: 'Building Tomorrow\'s Digital Experiences',
      subtitle: 'We are a team of passionate creators, developers, and strategists dedicated to crafting exceptional digital products.',
    },
    mission: {
      title: 'Our Mission',
      content: 'To transform complex technical challenges into elegant, scalable solutions that push the boundaries of what\'s possible in digital experiences.',
    },
    values: [
      {
        title: 'Innovation',
        description: 'Constantly exploring new technologies and methodologies to stay ahead.',
      },
      {
        title: 'Excellence',
        description: 'Commitment to the highest standards in every project we undertake.',
      },
      {
        title: 'Collaboration',
        description: 'Working closely with clients to bring their visions to life.',
      },
    ],
  },

  // Services Page
  services: {
    hero: {
      title: 'Our Services',
      subtitle: 'Comprehensive digital solutions tailored to your needs',
    },
    offerings: [
      {
        title: 'Web Development',
        description: 'Custom web applications built with cutting-edge technologies.',
        features: ['React & Next.js', 'Performance Optimization', 'Scalable Architecture'],
      },
      {
        title: '3D & Spatial Design',
        description: 'Immersive experiences that captivate and engage users.',
        features: ['WebGL & Three.js', 'Interactive 3D', 'VR/AR Solutions'],
      },
      {
        title: 'Product Strategy',
        description: 'Strategic planning and execution for digital products.',
        features: ['User Research', 'Technical Planning', 'MVP Development'],
      },
    ],
  },

  // Contact Page
  contact: {
    hero: {
      title: 'Let\'s Create Something Amazing',
      subtitle: 'Get in touch to discuss your next project',
    },
    info: {
      email: 'kinuit@gmail.com',
      phone: '+1 (555) 123-4567',
      address: 'San Francisco, CA',
    },
  },
};
