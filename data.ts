type ExecutivesData = {
  solutions: Solution[];
  subtitle: string;
  title: string;
};

type Solution = {
  description: string;
  id: string;
  title: string;
};

export const executivesData: ExecutivesData = {
  solutions: [
    {
      id: "1",
      title: "Built for how You work for communication leaders",
      description:
        "Stay ahead of issues with early warning signals, narrative tracking, and sentiment visibility — enabling faster, more informed response planning.",
    },
    {
      id: "2",
      title: "For Marketing Leaders",
      description:
        "Understand how audiences react, how messages land, and how conversations evolve around your brand or industry. Make alignment and timing sharper.",
    },
    {
      id: "3",
      title: "For Strategy & R&D Teams",
      description:
        "Identify emerging trends, technology developments, and structural shifts in your sector. Support long-term planning with evidence-based insight.",
    },
    {
      id: "4",
      title: "For Subject-Matter Experts & Analysts",
      description:
        "Access deeper contextual intelligence, stay updated on critical domain-specific topics, and maintain an expert-level understanding of your field at all times.",
    },
  ],
  subtitle: "Custom Solutions",
  title: "Solutions Designed for the Way You Work",
};

type CTAData = {
  title: string;
  description: string;
};

export const CTAData: CTAData = {
  title: "Your Media Intelligence, Elevated by AI",
  description: "Stay up to date. Stay informed.",
};

type Feature = {
  id: string;
  image: string;
  items: FeatureItem[];
};

type FeatureItem = {
  id: string;
  icon: string;
  title: string;
  description: string;
};

export const features: Feature[] = [
  {
    id: "1",
    image: "/images/key-features/image-0.svg",
    items: [
      {
        id: "daily-snapshots",
        icon: "/images/key-features/1.svg",
        title: "Customized monitoring around your priorities",
        description:
          "Define the exact areas you need visibility on — from sectors, policies, and regions to specific keywords or competitors.The system continuously tracks these parameters across trusted media sources, ensuring your organization stays aligned with developments directly tied to your strategic agenda.",
      },
    ],
  },
  {
    id: "2",
    image: "/images/key-features/image-1.svg",
    items: [
      {
        id: "key-updates",
        icon: "/images/key-features/2.svg",
        title: "Intelligent relevance filtering",
        description:
          "Every piece of content is evaluated for importance, impact, and topic alignment.Instead of raw coverage, you receive a distilled stream of high-value developments, allowing you to stay informed without sifting through noise or irrelevant updates.",
      },
    ],
  },
  {
    id: "3",
    image: "/images/key-features/image-2.svg",
    items: [
      {
        id: "executive-summaries",
        icon: "/images/key-features/3.svg",
        title: "Sentiment & narrative understanding",
        description:
          "Beyond identifying what's being said, the system interprets how it is being discussed.Shifts in sentiment, emerging angles, and narrative direction are highlighted — enabling leaders to anticipate reactions, gauge reputational impact, and understand the broader context behind an issue.",
      },
    ],
  },
  {
    id: "4",
    image: "/images/key-features/image-3.svg",
    items: [
      {
        id: "sentiment-overviews",
        icon: "/images/key-features/4.svg",
        title: "Situation & issue tracking",
        description:
          "For long-running topics — such as regulatory changes, policy debates, or sector trends — the system monitors how the conversation evolves over time.Executives gain clarity on momentum, inflection points, and the lifecycle of an issue, helping them respond or prepare with better timing.",
      },
    ],
  },
  {
    id: "5",
    image: "/images/key-features/image-4.svg",
    items: [
      {
        id: "executive-summaries",
        icon: "/images/key-features/5.svg",
        title: "Daily & priority briefings delivered to you",
        description: `Insights are delivered through your preferred channels — email or messaging apps — in formats designed for rapid reading:
- Daily intelligence digest, aiming to reach you every day with only the most relevant developments
- Priority alerts for urgent developments
- Periodic summaries for ongoing issues

Each briefing is concise and actionable, allowing you to stay informed without needing to open a dashboard or manage a system.
`,
      },
    ],
  },
];

type HeroData = {
  title: string;
  description: string;
  ctaText: string;
  image: {
    src: string;
    alt: string;
  };
  poweredBy: {
    icon: string;
    iconAlt: string;
    text: string;
  };
};

export const heroData: HeroData = {
  title:
    "Never Miss What Matters to Your Business. Stop missing out on critical insights.",
  description:
    "Get a personalized newsletter that learns what matters to you, aiming to land in your inbox daily with only the most relevant news that impacts your business.",
  ctaText: "Get Started Free",

  image: {
    src: "/images/product-preview.svg",
    alt: "MediaPulse Dashboard showing market intelligence and analytics",
  },
  poweredBy: {
    icon: "/images/ai-intelligence-icon.svg",
    iconAlt: "AI intelligence icon",
    text: "Powered by intelligent automation to filter noise and highlight what matters.",
  },
};

export type ProblemItem = {
  id: number;
  title: string;
  description: string;
};

export type ProblemSectionData = {
  title: string;
  subtitle: string;
  badge: string;
  items: ProblemItem[];
};

export const problemSectionData: ProblemSectionData = {
  title: "The Daily Struggle of Staying Informed",
  badge: "The Problem",
  subtitle:
    "Executives face real challenges when trying to keep up with what matters",
  items: [
    {
      id: 1,
      title: "Research takes hours",
      description:
        "As a busy executive, you don't have time to spend hours browsing through news websites and social media, watching videos, and reading articles.",
    },
    {
      id: 2,
      title: "Information overload",
      description:
        "Too many sources, conflicting reports, and endless noise make it impossible to separate signal from noise. You're overwhelmed before you even start.",
    },
    {
      id: 3,
      title: "One-Size-Fits-All Doesn't Fit",
      description:
        "Generic newsletters and alerts aren't tailored to your specific needs. They miss what matters to you and flood you with irrelevant information.",
    },
    {
      id: 4,
      title: "No Improvement Over Time",
      description:
        "Traditional systems don't learn from what works for you. They keep making the same mistakes, wasting your time with irrelevant content day after day.",
    },
  ],
};

export type keyFeaturesStep = {
  id: number;
  title: string;
  description: string;
};

export type KeyFeaturesSectionData = {
  badge: string;
  title: string;
  subtitle: string;
  steps: keyFeaturesStep[];
};

export const keyFeaturesSectionData: KeyFeaturesSectionData = {
  badge: "Key Features",
  title: "How we Keep You Informed",
  subtitle:
    "Our AI agents monitor news, social media, and public sources so you don’t have to.",
  steps: [
    {
      id: 1,
      title: "Entity Intelligence",
      description:
        "As a busy executive, you don't have time to spend hours browsing through news websites and social media, watching videos, and reading articles.",
    },
    {
      id: 2,
      title: "Intelligent Data Collection",
      description:
        "Automatically finds and collects relevant news from websites, social media, and public sources using smart search queries.",
    },
    {
      id: 3,
      title: "Comprehensive Analysis",
      description:
        "Analyzes how news is being received, tracks competitor mentions, and identifies important events affecting your industry.",
    },
    {
      id: 4,
      title: "Personalized Content",
      description:
        "Creates easy-to-read newsletters customized to your interests and delivered on your schedule.",
    },
    {
      id: 5,
      title: "Quality Assurance",
      description:
        "Every newsletter is checked and reviewed by our AI agents for accuracy before it reaches your inbox.",
    },
    {
      id: 6,
      title: "Self-Improving System",
      description:
        "The system learns from your preferences and feedback to continuously improve what news it finds and how it's presented.",
    },
  ],
};

export type HowItWorksStep = {
  id: number;
  step: number;
  title: string;
  description: string;
};

export type HowItWorksSectionData = {
  badge: string;
  title: string;
  subtitle: string;
  steps: HowItWorksStep[];
  cta: string;
};

export const howItWorksSectionData: HowItWorksSectionData = {
  badge: "How It Works",
  title: "From Noise to Insight — Instantly",
  subtitle:
    "MediaPulse scans thousands of data sources across the web, news, and public discussions. Our AI identifies trends, risks, and emerging signals, then converts them into concise insights delivered straight to you.",
  steps: [
    {
      id: 1,
      step: 1,
      title: "Tell Us What to Track",
      description:
        "Simply tell us the ticker of your company and we'll start the process of finding the news that matters to you.",
    },
    {
      id: 2,
      step: 2,
      title: "Get Your Newsletter",
      description:
        "We aim to deliver a personalized newsletter to your inbox every day, curated so you only get the most relevant news that matters.",
    },
    {
      id: 3,
      step: 3,
      title: "Customize & Improve",
      description:
        "Rate the newsletter and adjust what you track or provide feedback. The system learns your preferences and gets better over time.",
    },
  ],
  cta: "Get Started Now",
};

export type AIFeature = {
  id: number;
  title: string;
  description: string;
};

export type AISectionData = {
  badge: string;
  title: string;
  subtitle: string;
  features: AIFeature[];
};

export const aiSectionData: AISectionData = {
  badge: "Technology",
  title: "Powered by Advanced AI",
  subtitle:
    "Behind the scenes, our multi-agent system works around the clock to deliver accurate, relevant insights",
  features: [
    {
      id: 1,
      title: "Query Strategy",
      description:
        "Discovers entities related to your company, maintains relationship graphs, and generates intelligent search queries.",
    },
    {
      id: 2,
      title: "Data Collection",
      description:
        "Intelligent agents collect data from news sites, social media platforms, and public sources using targeted queries.",
    },
    {
      id: 3,
      title: "Analysis",
      description:
        "Performs sentiment analysis, competitive landscape research, and event/context analysis to understand media coverage.",
    },
    {
      id: 4,
      title: "Quality Assurance",
      description:
        "Automated fact-checking, compliance verification, and quality scoring ensure accurate content before delivery.",
    },
  ],
};

export type BenefitItem = {
  id: number;
  title: string;
  description: string;
};

export type WhyChooseSectionData = {
  badge: string;
  title: string;
  items: BenefitItem[];
};

export const whyChooseSectionData: WhyChooseSectionData = {
  badge: "Why Us",
  title: "Why Choose MediaPulse?",
  items: [
    {
      id: 1,
      title: "Reclaim Your Time",
      description:
        "No more hours spent researching. Get everything that matters delivered to your inbox in one concise, easy-to-read newsletter.",
    },
    {
      id: 2,
      title: "Cut Through the Noise",
      description:
        "Our AI filters through countless sources to bring you only the relevant news—no information overload, just what you need to know.",
    },
    {
      id: 3,
      title: "Understand Public Perception",
      description:
        "See how people feel about your company and understand what's driving changes in public perception.",
    },
    {
      id: 4,
      title: "Monitor Competitors",
      description:
        "See how much coverage your competitors are getting and spot industry trends that could affect your business.",
    },
    {
      id: 5,

      title: "Quality Assured",
      description:
        "Every newsletter is checked by our AI agents to ensure you get accurate and reliable information.",
    },
    {
      id: 6,
      title: "Built Just for You",
      description:
        "Every newsletter is tailored to your specific interests and needs. No generic content—only what matters to your business.",
    },
    {
      id: 7,
      title: "Gets Smarter Every Day",
      description:
        "The system learns from your feedback and preferences, continuously improving to deliver better results over time.",
    },
  ],
};
