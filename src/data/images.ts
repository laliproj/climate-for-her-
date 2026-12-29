export interface ImageAsset {
  src: string;
  alt: string;
  focalPoint: string;
  aspectRatio: string;
  caption?: string;
  location?: string;
  attribution?: string;
}

export const SITE_IMAGES: Record<string, ImageAsset> = {
  heroBackground: {
    src: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=2000&q=85',
    alt: 'Lush green Ethiopian highlands and mountains under warm natural light',
    focalPoint: 'center',
    aspectRatio: 'aspect-auto',
    location: 'Ethiopian Highlands',
  },
  whyClimateForHer: {
    src: '/images/why-climate-for-her.jpg',
    alt: 'Group of rural women gathered together in community',
    focalPoint: 'center 25%',
    aspectRatio: 'aspect-[3/2]',
    caption: 'Women leaders and community members at the heart of local climate action.',
  },
  missionAtmosphere: {
    src: '/images/mission-atmosphere.jpg',
    alt: 'Woman farmer tending young green crops in rich soil',
    focalPoint: 'center 25%',
    aspectRatio: 'aspect-[4/5]',
    caption: 'Community-led restoration begins with local stewardship.',
  },
  aboutPrimary: {
    src: '/images/about-team.jpg',
    alt: 'Climate for Her founding team and youth leaders in Addis Ababa',
    focalPoint: 'center 25%',
    aspectRatio: 'aspect-[4/3]',
    caption: 'Founders and youth leaders of Climate for Her in Addis Ababa.',
  },
  aboutSecondary: {
    src: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1000&q=80',
    alt: 'Woman educator leading a community discussion',
    focalPoint: '50% 20%',
    aspectRatio: 'aspect-[4/3]',
    caption: 'Local knowledge sharing and mentorship.',
  },
  impactBackdrop: {
    src: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1800&q=80',
    alt: 'Lush green landscape under clear sky',
    focalPoint: 'center',
    aspectRatio: 'aspect-auto',
    location: 'Addis Ababa, Afar & Somali Regions',
  },
  getInvolvedBanner: {
    src: '/images/join-us-banner.jpg',
    alt: 'Climate For Her educator teaching climate education to young girls outdoors',
    focalPoint: 'center 30%',
    aspectRatio: 'aspect-auto',
    caption: 'Educating today for a greener, more equal tomorrow.',
  },
};
