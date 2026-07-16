interface SectionHeadingProps {
  children: React.ReactNode;
}

export default function SectionHeading({ children }: SectionHeadingProps) {
  return <h2 className="mb-8 text-3xl font-bold tracking-tight">{children}</h2>;
}
