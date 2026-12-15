import { cn } from "@/lib/utils";

export const Card = ({ className, ...props }) => (
  <div className={cn("rounded-xl border border-slate-800 bg-slate-900", className)} {...props} />
);
export const CardHeader = ({ className, ...props }) => (
  <div className={cn("flex flex-col gap-2 p-5", className)} {...props} />
);
export const CardTitle = ({ className, ...props }) => (
  <h3 className={cn("font-semibold leading-snug", className)} {...props} />
);
export const CardDescription = ({ className, ...props }) => (
  <p className={cn("text-sm text-slate-400", className)} {...props} />
);
export const CardContent = ({ className, ...props }) => (
  <div className={cn("p-5 pt-0", className)} {...props} />
);
