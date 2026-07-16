import { ArrowRight } from "lucide-react";

interface ButtonProps {
  children: React.ReactNode;
}

export default function Button({ children }: ButtonProps) {
  return (
    <button
      className="
        inline-flex
        items-center
        gap-2
        rounded-full
        bg-black
        px-6
        py-3
        text-sm
        font-medium
        text-white
        transition-colors
        hover:bg-neutral-800
      "
    >
      {children}
      <ArrowRight size={18} />
    </button>
  );
}
