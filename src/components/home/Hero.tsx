import Image from "next/image";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="py-24">
      <div className="max-w-3xl">
        <h1 className="mb-6 text-5xl font-bold tracking-tight">
          Urban Canvas Project
        </h1>

        <p className="mb-10 text-lg leading-8 text-neutral-600">
          Documenting street art through photography and storytelling. Exploring
          the artists, ideas, and communities that transform public spaces into
          open-air galleries.
        </p>

        <Button>Explore Stories</Button>
      </div>

      <div className="mt-16 overflow-hidden rounded-2xl">
        <Image
          src="/images/hero/hero.jpg"
          alt="Street art mural"
          width={1600}
          height={900}
          priority
          className="h-auto w-full object-cover"
        />
      </div>
    </section>
  );
}
