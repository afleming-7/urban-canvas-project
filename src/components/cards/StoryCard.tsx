import Image from "next/image";
import Link from "next/link";
import { Palette, MapPin, Calendar } from "lucide-react";
import MetadataItem from "@/components/metadata/MetadataItem";
import type { Story } from "@/data/stories";

type StoryCardProps = Story;

export default function StoryCard({
  title,
  excerpt,
  image,
  href,
  artist,
  location,
  photographed,
}: StoryCardProps) {
  return (
    <article
      className="group overflow-hidden
                    rounded-xl
                    border
                    border-neutral-200
                    bg-white
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:shadow-lg
                    "
    >
      <div className="overflow-hidden">
        <Image
          src={image}
          alt={title}
          width={800}
          height={500}
          priority
          className="h-64
                    w-full
                    object-cover
                    transition-transform
                    duration-500
                    group-hover:scale-105
                    "
        />
      </div>

      <div className="p-6">
        <h3 className="mb-3 text-xl font-semibold">{title}</h3>

        <p className="mb-6 text-neutral-600">{excerpt}</p>

        <div className="mb-6 space-y-3">
          <MetadataItem icon={Palette} label="Artist" value={artist} />

          <MetadataItem icon={MapPin} label="Location" value={location} />

          <MetadataItem
            icon={Calendar}
            label="Photographed"
            value={photographed}
          />
        </div>

        <Link href={href} className="font-medium hover:underline">
          Read Story →
        </Link>
      </div>
    </article>
  );
}
