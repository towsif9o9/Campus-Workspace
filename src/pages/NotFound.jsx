import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mb-6 mt-3 text-slate-400">The page you opened does not exist.</p>
      <Link to="/" className={buttonVariants()}>
        Go to the home page
      </Link>
    </div>
  );
}
