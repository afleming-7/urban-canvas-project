export interface Story {
  title: string;
  slug: string;
  href: string;
  excerpt: string;
  image: string;
  artist: string;
  location: string;
  photographed: string;
}

export const stories: Story[] = [
  {
    title: "Coming Soon",
    slug: "coming-soon",
    href: "/stories/coming-soon",
    excerpt:
      "Urban Canvas Project is currently being built. Soon you'll find stories exploring artists, cities, and the culture of street art.",
    image: "/images/hero/hero.jpg",
    artist: "Coming Soon",
    location: "Unknown",
    photographed: "2026",
  },
];
