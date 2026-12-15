import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useNotes } from "@/hooks/useNotes";
import PageHeading from "@/components/PageHeading";
import SummaryCard from "@/components/SummaryCard";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

export default function Dashboard() {
  const { user } = useAuth();
  const { notes, loading } = useNotes();

  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const thisWeek = notes.filter((n) => (n.createdAt?.toMillis() ?? Date.now()) > weekAgo).length;

  return (
    <>
      <PageHeading title={`Welcome back, ${user.email.split("@")[0]}`} description="Here is a quick look at your learning log." />

      <div className="grid gap-4 sm:grid-cols-3">
        <SummaryCard label="Total notes" value={loading ? "..." : notes.length} />
        <SummaryCard label="Added in the last 7 days" value={loading ? "..." : thisWeek} />
        <SummaryCard label="Latest note" value={loading ? "..." : notes[0]?.title ?? "None yet"} />
      </div>

      <h2 className="mb-3 mt-10 text-lg font-semibold">Recent notes</h2>
      {!loading && notes.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-700 p-8 text-center">
          <p className="mb-4 text-slate-400">No notes yet. Write your first one about something you learned this week.</p>
          <Link to="/notes" className={buttonVariants()}>
            Add a note
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {notes.slice(0, 3).map((note) => (
            <Card key={note.id}>
              <CardHeader>
                <CardTitle>{note.title}</CardTitle>
                <CardDescription className="line-clamp-2">{note.content}</CardDescription>
              </CardHeader>
            </Card>
          ))}
          <Link to="/notes" className="text-sm text-indigo-400 hover:underline">
            See all notes
          </Link>
        </div>
      )}
    </>
  );
}
