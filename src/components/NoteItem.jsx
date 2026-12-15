import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Props: note, onEdit, onDelete
export default function NoteItem({ note, onEdit, onDelete }) {
  const date = note.createdAt
    ? note.createdAt.toDate().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    : "Just now";

  return (
    <Card>
      <CardHeader>
        <CardTitle>{note.title}</CardTitle>
        <CardDescription>{date}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-wrap text-sm text-slate-300">{note.content}</p>
        <div className="mt-4 flex gap-2">
          <Button size="sm" variant="outline" onClick={() => onEdit(note)}>
            Edit
          </Button>
          <Button size="sm" variant="destructive" onClick={() => onDelete(note)}>
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
