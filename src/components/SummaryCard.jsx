import { Card, CardContent } from "@/components/ui/card";

export default function SummaryCard({ label, value }) {
  return (
    <Card>
      <CardContent className="pt-5">
        <p className="text-sm text-slate-400">{label}</p>
        <p className="mt-1 truncate text-2xl font-semibold">{value}</p>
      </CardContent>
    </Card>
  );
}
