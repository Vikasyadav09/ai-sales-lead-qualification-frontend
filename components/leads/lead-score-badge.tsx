import { Badge } from "@/components/ui/badge";

interface LeadScoreBadgeProps {
  score: number;
}

export default function LeadScoreBadge({ score }: LeadScoreBadgeProps) {
  let colorClass = "bg-slate-100 text-slate-700 hover:bg-slate-200"; // cold
  let label = "Cold";

  if (score >= 80) {
    colorClass = "bg-rose-100 text-rose-700 hover:bg-rose-200"; // hot
    label = "Hot";
  } else if (score >= 50) {
    colorClass = "bg-orange-100 text-orange-700 hover:bg-orange-200"; // warm
    label = "Warm";
  }

  return (
    <div className="flex items-center gap-2">
      <Badge variant="outline" className={`border-none ${colorClass} rounded-full`}>
        {label}
      </Badge>
      <span className="font-semibold">{score}/100</span>
    </div>
  );
}
