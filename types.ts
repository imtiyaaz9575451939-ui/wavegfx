
export interface Feature {
  text: string;
  isBold?: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  badge: string;
  originalPrice: string;
  discountPrice: string;
  features: Feature[];
  bestFor: string;
  highlight?: boolean;
  savings: string;
}

export interface Testimonial {
  name: string;
  platform: string;
  subs: string;
  quote: string;
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
