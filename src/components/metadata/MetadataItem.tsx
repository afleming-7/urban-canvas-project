import { LucideIcon } from "lucide-react";

interface MetadataItemProps {
  icon: LucideIcon;
  label: string;
  value: string;
}

export default function MetadataItem({
  icon: Icon,
  label,
  value,
}: MetadataItemProps) {
  return (
    <div className="flex items-start gap-3">
      <Icon size={18} className="mt-1 text-neutral-500" />

      <div>
        <p className="text-xs uppercase tracking-wide text-neutral-500">
          {label}
        </p>

        <p className="font-medium">{value}</p>
      </div>
    </div>
  );
}
