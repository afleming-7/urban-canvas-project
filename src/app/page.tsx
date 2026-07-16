import Hero from "@/components/home/Hero";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import StoryCard from "@/components/cards/StoryCard";

import { stories } from "@/data/stories";

export default function HomePage() {
  return (
    <>
      <Hero />

      <Section>
        <SectionHeading>Featured Story</SectionHeading>

        <StoryCard {...stories[0]} />
      </Section>
    </>
  );
}
