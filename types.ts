export type UserRole = 'admin' | 'editor' | 'guest';

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  imageUrl: string;
  websiteUrl: string;
  featured: boolean;
  pricing: 'Free' | 'Freemium' | 'Paid';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  features: string[];
  icon: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  imageUrl: string;
  category: string;
  status: 'published' | 'draft';
}

export interface Booking {
  id: string;
  clientName: string;
  email: string;
  date: string;
  serviceId: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
}

export interface SiteConfig {
  name: string;
  description: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  socialLinks: {
    twitter: string;
    linkedin: string;
    github: string;
  };
  contactEmail: string;
  seo: {
    metaTitle: string;
    metaDescription: string;
  };
}

export interface StoreState {
  isAuthenticated: boolean;
  userRole: UserRole;
  config: SiteConfig;
  tools: Tool[];
  services: Service[];
  posts: BlogPost[];
  bookings: Booking[];
}

export interface StoreContextType extends StoreState {
  login: (password: string) => boolean;
  logout: () => void;
  updateConfig: (config: Partial<SiteConfig>) => void;
  addTool: (tool: Tool) => void;
  updateTool: (id: string, tool: Partial<Tool>) => void;
  deleteTool: (id: string) => void;
  addBooking: (booking: Booking) => void;
  updateBookingStatus: (id: string, status: Booking['status']) => void;
}
