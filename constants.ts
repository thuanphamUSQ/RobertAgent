import { StoreState, Tool, Service, BlogPost } from './types';

export const CATEGORIES = ['All', 'Automation', 'Content Creation', 'Development', 'Productivity', 'Marketing'];

export const INITIAL_TOOLS: Tool[] = [
  {
    id: '1',
    name: 'AutoGPT Pro',
    description: 'Autonomous AI agent that chains thoughts to achieve complex goals without intervention.',
    category: 'Automation',
    tags: ['Agent', 'Python', 'OpenSource'],
    imageUrl: 'https://picsum.photos/400/300?random=1',
    websiteUrl: '#',
    featured: true,
    pricing: 'Free',
  },
  {
    id: '2',
    name: 'Zapier AI',
    description: 'Connect your apps and automate workflows with natural language descriptions.',
    category: 'Automation',
    tags: ['No-Code', 'Workflow', 'Integration'],
    imageUrl: 'https://picsum.photos/400/300?random=2',
    websiteUrl: '#',
    featured: true,
    pricing: 'Freemium',
  },
  {
    id: '3',
    name: 'Midjourney V6',
    description: 'Generative AI for creating hyper-realistic images from text prompts.',
    category: 'Content Creation',
    tags: ['Image', 'Art', 'Generative'],
    imageUrl: 'https://picsum.photos/400/300?random=3',
    websiteUrl: '#',
    featured: false,
    pricing: 'Paid',
  },
  {
    id: '4',
    name: 'Bubble',
    description: 'Build fully functional web applications without writing code.',
    category: 'Development',
    tags: ['No-Code', 'Web App', 'Builder'],
    imageUrl: 'https://picsum.photos/400/300?random=4',
    websiteUrl: '#',
    featured: false,
    pricing: 'Freemium',
  },
  {
    id: '5',
    name: 'Jasper',
    description: 'AI copywriter that helps you write marketing content 10x faster.',
    category: 'Marketing',
    tags: ['Copywriting', 'SEO', 'Business'],
    imageUrl: 'https://picsum.photos/400/300?random=5',
    websiteUrl: '#',
    featured: true,
    pricing: 'Paid',
  }
];

export const INITIAL_SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Custom AI Agent Development',
    description: 'We build autonomous agents tailored to your specific business workflows.',
    price: 'From $2,500',
    features: ['Requirement Analysis', 'Custom LLM Integration', 'Testing & Deployment', '1 Month Support'],
    icon: 'Bot',
  },
  {
    id: 's2',
    title: 'Workflow Automation Audit',
    description: 'Analyze your current processes and identify opportunities for automation.',
    price: '$500',
    features: ['Process Mapping', 'Tool Recommendations', 'ROI Estimation', 'Implementation Plan'],
    icon: 'Workflow',
  },
  {
    id: 's3',
    title: 'No-Code MVP Build',
    description: 'Launch your SaaS idea in weeks, not months, using no-code tools.',
    price: 'From $5,000',
    features: ['UI/UX Design', 'Database Setup', 'Bubble/FlutterFlow Build', 'Launch Support'],
    icon: 'Rocket',
  }
];

export const INITIAL_POSTS: BlogPost[] = [
  {
    id: 'p1',
    title: 'The Future of Autonomous Agents in 2024',
    excerpt: 'How multi-modal agents are changing the landscape of work and productivity.',
    content: 'Full content placeholder...',
    author: 'Robert Tech',
    date: '2023-10-15',
    imageUrl: 'https://picsum.photos/800/400?random=10',
    category: 'AI',
    status: 'published',
  },
  {
    id: 'p2',
    title: '5 No-Code Tools to Scale Your Agency',
    excerpt: 'Stop doing manual work. Here are the tools you need to automate your operations.',
    content: 'Full content placeholder...',
    author: 'Robert Tech',
    date: '2023-10-20',
    imageUrl: 'https://picsum.photos/800/400?random=11',
    category: 'Automation',
    status: 'published',
  }
];

export const INITIAL_STATE: StoreState = {
  isAuthenticated: false,
  userRole: 'guest',
  config: {
    name: "Robert'sTechtoolbox Agent",
    description: "The ultimate directory for AI agents and automation tools.",
    heroHeadline: "Supercharge Your Workflow with Intelligent Automation",
    heroSubheadline: "Discover the best AI agents, no-code tools, and automation strategies to scale your business without adding headcount.",
    heroCtaPrimary: "Explore Tools",
    heroCtaSecondary: "Book Consultation",
    socialLinks: {
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
      github: "https://github.com"
    },
    contactEmail: "hello@robertstechtoolbox.com",
    seo: {
      metaTitle: "Robert'sTechtoolbox | AI & Automation Agency",
      metaDescription: "Find the best AI tools and get expert automation consulting."
    }
  },
  tools: INITIAL_TOOLS,
  services: INITIAL_SERVICES,
  posts: INITIAL_POSTS,
  bookings: [
    {
      id: 'b1',
      clientName: 'Alice Johnson',
      email: 'alice@example.com',
      date: '2023-11-01',
      serviceId: 's1',
      status: 'confirmed',
      notes: 'Interested in a customer support bot.'
    },
    {
      id: 'b2',
      clientName: 'TechCorp Inc.',
      email: 'cto@techcorp.com',
      date: '2023-11-05',
      serviceId: 's2',
      status: 'pending',
    }
  ]
};
