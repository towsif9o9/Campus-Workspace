import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const features = [
  ["Institutional sign-in", "Only verified ac.bd email addresses can open the workspace."],
  ["Private by default", "Every note is tied to your account. Nobody else can read or change it."],
  ["Made for learning logs", "Write down what you built or studied in AI and automation, and find it again later."],
];

export default function Home() {
  const { isMember } = useAuth();

  return (
    <>
      <section className="py-8 sm:py-14">
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
          Keep everything you learn in one private place.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-slate-400">
          Campus Workspace is a learning log for students. Sign in with your institutional email, write notes about the
          AI and automation work you do, and come back to them anytime.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {isMember ? (
            <Link to="/dashboard" className={buttonVariants()}>
              Open dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className={buttonVariants()}>
                Sign in
              </Link>
              <Link to="/register" className={buttonVariants({ variant: "outline" })}>
                Create account
              </Link>
            </>
          )}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {features.map(([title, text]) => (
          <Card key={title}>
            <CardHeader>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{text}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>
    </>
  );
}
