interface BadgeProps {
  label: string;
  color: "gold" | "green" | "blue" | "purple" | "amber";
}

const colorMap = {
  gold:   "bg-amber-500/20 text-amber-300 border-amber-500/40",
  green:  "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
  blue:   "bg-sky-500/20 text-sky-300 border-sky-500/40",
  purple: "bg-orange-500/20 text-orange-300 border-orange-500/40",
  amber:  "bg-amber-600/20 text-amber-300 border-amber-600/40",
};

export default function Badge({ label, color }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${colorMap[color]} backdrop-blur-sm`}
    >
      {label}
    </span>
  );
}
