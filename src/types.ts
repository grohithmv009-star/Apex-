export interface ColorPreset {
  name: string;
  primary: string;
  secondary: string;
  bg: string;
  text: string;
  cardBg: string;
}

export interface TemplateSection {
  id: string;
  name: string;
  description: string;
  height: string; // CSS height class
  previewContent: {
    title: string;
    subtitle: string;
    features?: string[];
    buttonText?: string;
  };
}

export interface Template {
  id: string;
  name: string;
  category: 'SaaS' | 'Agency' | 'E-commerce' | 'Portfolio' | 'AI App';
  rating: number;
  reviewsCount: number;
  price: number;
  description: string;
  longDescription: string;
  tags: string[];
  features: string[];
  pages: string[];
  componentsCount: number;
  speedScore: number;
  conversionRate: string;
  colorPresets: ColorPreset[];
  sections: TemplateSection[];
}

export interface CustomizerState {
  primaryColor: string;
  borderRadius: 'none' | 'sm' | 'md' | 'lg' | 'full';
  theme: 'dark' | 'light' | 'glass';
  typography: 'sans' | 'serif' | 'mono';
  headerLayout: 'centered' | 'left' | 'sticky';
}
