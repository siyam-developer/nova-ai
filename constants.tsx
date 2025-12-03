import { 
  Bot, 
  Image as ImageIcon, 
  Code2, 
  FileText, 
  Mic, 
  Cpu, 
  Zap, 
  Shield, 
  Globe 
} from 'lucide-react';
import { Feature, Plan, Testimonial, FAQItem, Solution } from './types';

export const FEATURES: Feature[] = [
  {
    id: '1',
    title: 'AI Chat Assistant',
    description: 'Advanced conversational AI capable of understanding context and nuance.',
    icon: Bot,
  },
  {
    id: '2',
    title: 'Text-to-Image',
    description: 'Generate stunning visuals from simple text descriptions instantly.',
    icon: ImageIcon,
  },
  {
    id: '3',
    title: 'Code Generation',
    description: 'Write, debug, and optimize code in over 40 programming languages.',
    icon: Code2,
  },
  {
    id: '4',
    title: 'Smart Summaries',
    description: 'Condense long documents and articles into concise, actionable insights.',
    icon: FileText,
  },
  {
    id: '5',
    title: 'Voice AI',
    description: 'Seamless speech-to-text and lifelike text-to-speech capabilities.',
    icon: Mic,
  },
  {
    id: '6',
    title: 'Autonomous Agents',
    description: 'Create autonomous agents to handle repetitive digital workflows.',
    icon: Cpu,
  },
];

export const SOLUTIONS: Solution[] = [
  {
    id: 'biz',
    title: 'Enterprise Intelligence',
    description: 'Secure AI infrastructure designed for large-scale corporate data processing and analytics.',
    image: 'https://picsum.photos/600/400?random=1',
    category: 'Business',
  },
  {
    id: 'edu',
    title: 'Smart Education',
    description: 'Personalized learning paths and automated grading assistance for institutions.',
    image: 'https://picsum.photos/600/400?random=2',
    category: 'Education',
  },
  {
    id: 'dev',
    title: 'Developer Suite',
    description: 'API integration tools and SDKs to build the next generation of AI apps.',
    image: 'https://picsum.photos/600/400?random=3',
    category: 'Developers',
  },
];

export const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'Starter',
    price: { monthly: 0, yearly: 0 },
    features: ['10,000 Tokens/mo', 'Basic Chat Support', 'Standard Response Speed', '1 User'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: { monthly: 29, yearly: 290 },
    features: ['Unlimited Tokens', 'Priority Support', 'Fast Response Speed', 'Image Generation', '5 Users'],
    recommended: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: { monthly: 99, yearly: 990 },
    features: ['Custom API Access', 'Dedicated Account Manager', 'SSO & Security', 'Unlimited Users', 'Fine-tuning'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'TechFlow',
    content: 'AI Nova has completely revolutionized our internal workflows. The code generation feature alone saves us hours daily.',
    image: 'https://picsum.photos/100/100?random=4',
    rating: 5,
  },
  {
    id: '2',
    name: 'Michael Ross',
    role: 'Marketing Director',
    company: 'Apex Media',
    content: 'The content generation tools are indistinguishable from human writing. It’s a game changer for our copywriters.',
    image: 'https://picsum.photos/100/100?random=5',
    rating: 5,
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    role: 'Freelancer',
    company: 'Self-Employed',
    content: 'I use the image generation for my design mockups. The quality is consistently premium.',
    image: 'https://picsum.photos/100/100?random=6',
    rating: 4,
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'How secure is my data?',
    answer: 'We use enterprise-grade encryption for all data in transit and at rest. We do not train our public models on your private data.',
  },
  {
    question: 'Can I cancel my subscription anytime?',
    answer: 'Yes, you can cancel your subscription at any time. Your access will continue until the end of your billing cycle.',
  },
  {
    question: 'Is there an API available?',
    answer: 'Yes, our API is available for Pro and Enterprise plans with comprehensive documentation and SDKs.',
  },
  {
    question: 'Do you offer a free trial for paid plans?',
    answer: 'We offer a 14-day free trial for the Pro plan so you can experience the full power of AI Nova.',
  },
];