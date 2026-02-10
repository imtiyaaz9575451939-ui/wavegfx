
import { PricingPlan, Testimonial, FAQItem } from './types';

export const BUSINESS_NAME = "EditFlow Pro";

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'essentials',
    name: "ESSENTIALS",
    badge: "For Getting Started",
    originalPrice: "50,000",
    discountPrice: "35,000",
    savings: "Save ₹15,000",
    bestFor: "Testing/Starting",
    features: [
      { text: "12 Short-form videos" },
      { text: "2 Long-form videos (8-10 min)" },
      { text: "Custom hooks" },
      { text: "Editing level: Standard", isBold: true },
      { text: "Delivery time: 48 hours", isBold: true },
      { text: "Revisions: 2 rounds" },
      { text: "Strategy calls" },
      { text: "Account manager" },
      { text: "Support response: 24 hours" },
      { text: "Performance analysis: Basic" }
    ]
  },
  {
    id: 'growth',
    name: "GROWTH",
    badge: "Best for Most Users",
    originalPrice: "75,000",
    discountPrice: "55,000",
    savings: "Save ₹20,000",
    bestFor: "Scaling",
    highlight: true,
    features: [
      { text: "15 Short-form videos" },
      { text: "4 Long-form videos (10-15 min)" },
      { text: "Optimized hooks" },
      { text: "Editing level: Advanced", isBold: true },
      { text: "Delivery time: 36 hours", isBold: true },
      { text: "Revisions: 3 rounds" },
      { text: "Strategy calls: Monthly (30 min)" },
      { text: "Account manager" },
      { text: "Support response: 12 hours" },
      { text: "Performance analysis: Monthly insights" }
    ]
  },
  {
    id: 'premium',
    name: "PREMIUM",
    badge: "For Enterprises",
    originalPrice: "1,00,000",
    discountPrice: "85,000",
    savings: "Save ₹15,000",
    bestFor: "Enterprise",
    features: [
      { text: "15 Short-form videos" },
      { text: "4 Long-form videos (10-15 min)" },
      { text: "Optimized hooks" },
      { text: "Editing level: Cinema-grade", isBold: true },
      { text: "Delivery time: 24 hours", isBold: true },
      { text: "Revisions: Unlimited", isBold: true },
      { text: "Strategy calls: Monthly (30 min)" },
      { text: "Account manager" },
      { text: "Support response: 2 hours" },
      { text: "Performance analysis: Detailed + recommendations" }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Rahul Sharma",
    platform: "YouTube Creator",
    subs: "50k subs",
    quote: "Switched to them 2 months ago. My engagement went from 2% to 8%. The editing quality is insane!",
    image: "https://picsum.photos/seed/rahul/100/100"
  },
  {
    name: "Priya Singh",
    platform: "Instagram Influencer",
    subs: "120k followers",
    quote: "They understand trending styles better than anyone. My Reels now consistently hit 100k+ views.",
    image: "https://picsum.photos/seed/priya/100/100"
  },
  {
    name: "Arjun Mehta",
    platform: "Course Creator",
    subs: "20k students",
    quote: "Finally, an editor who delivers on time. Every. Single. Time. Game changer for my content schedule.",
    image: "https://picsum.photos/seed/arjun/100/100"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "What's included in the strategy calls?",
    answer: "Monthly 30-minute calls (Growth & Premium plans) where we analyze your content performance, discuss trends, and plan your next month's content strategy to ensure maximum reach."
  },
  {
    question: "What's the difference between Standard, Advanced, and Cinema-grade editing?",
    answer: "Standard = clean cuts, basic transitions, color correction. Advanced = trending hooks, advanced transitions, motion graphics. Cinema-grade = professional color grading, custom animations, and premium visual effects used in high-budget productions."
  },
  {
    question: "How do revisions work?",
    answer: "Essentials: 2 rounds, Growth: 3 rounds, Premium: unlimited. Each revision round covers all requested changes to ensure you are 100% satisfied with the final video."
  },
  {
    question: "How do I share my footage?",
    answer: "You can use Google Drive, Dropbox, or WeTransfer. We provide a dedicated shared folder for all our clients to keep everything organized."
  },
  {
    question: "What if I need urgent/rush edits?",
    answer: "Premium plan includes 24-hour delivery as standard. For Essentials/Growth, we offer 12-hour rush delivery for a small additional fee of ₹500 per video."
  },
  {
    question: "Can I upgrade or downgrade my plan?",
    answer: "Yes, you can change plans anytime with 7 days' notice. Price adjustments are prorated for the current billing cycle."
  },
  {
    question: "Do you sign NDAs?",
    answer: "Absolutely. We understand the importance of privacy and content security. Client confidentiality is guaranteed for all projects with formal NDAs."
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer: "Yes, we operate on a month-to-month basis. Just give us 30 days' notice, and there are no hidden cancellation fees."
  }
];
