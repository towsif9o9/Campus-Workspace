import { cn } from "@/lib/utils";

const styles = {
  info: "border-indigo-500/40 bg-indigo-500/10 text-indigo-200",
  success: "border-emerald-500/40 bg-emerald-500/10 text-emerald-200",
  error: "border-red-500/40 bg-red-500/10 text-red-200",
};

export function Alert({ variant = "info", className, ...props }) {
  return <div role="alert" className={cn("rounded-lg border px-4 py-3 text-sm", styles[variant], className)} {...props} />;
}
