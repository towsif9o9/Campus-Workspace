import { useState } from "react";
import { useNotes } from "@/hooks/useNotes";
import PageHeading from "@/components/PageHeading";
import NoteForm from "@/components/NoteForm";
import NoteItem from "@/components/NoteItem";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export default function Notes() {
  const { notes, loading, error, addNote, updateNote, removeNote } = useNotes();
  const [editing, setEditing] = useState(null); // note being edited
  const [deleting, setDeleting] = useState(null); // note waiting for delete confirmation
  const [message, setMessage] = useState(null); // { type, text }

  async function handleAdd(title, content) {
    await addNote(title, content);
    setMessage({ type: "success", text: "Note added." });
  }

  async function handleEdit(title, content) {
    await updateNote(editing.id, title, content);
    setEditing(null);
    setMessage({ type: "success", text: "Note updated." });
  }

  async function handleDelete() {
    try {
      await removeNote(deleting.id);
      setMessage({ type: "success", text: "Note deleted." });
    } catch {
      setMessage({ type: "error", text: "Could not delete the note. Please try again." });
    }
    setDeleting(null);
  }

  return (
    <>
      <PageHeading title="My Notes" description="Add, edit and remove your learning notes. Only you can see them." />

      {message && (
        <Alert variant={message.type} className="mb-4">
          {message.text}
        </Alert>
      )}
      {error && (
        <Alert variant="error" className="mb-4">
          {error}
        </Alert>
      )}

      <div className="grid gap-8 lg:grid-cols-[22rem_1fr]">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>New note</CardTitle>
          </CardHeader>
          <div className="p-5 pt-0">
            <NoteForm onSubmit={handleAdd} />
          </div>
        </Card>

        <div className="space-y-4">
          {loading && <p className="text-slate-400">Loading your notes...</p>}
          {!loading && notes.length === 0 && <p className="text-slate-400">No notes yet. Use the form to add your first one.</p>}
          {notes.map((note) => (
            <NoteItem key={note.id} note={note} onEdit={setEditing} onDelete={setDeleting} />
          ))}
        </div>
      </div>

      {/* Edit dialog */}
      <Dialog open={!!editing} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent>
          <DialogTitle>Edit note</DialogTitle>
          <DialogDescription>Change the title or the content, then save.</DialogDescription>
          {editing && <NoteForm key={editing.id} initial={editing} onSubmit={handleEdit} submitLabel="Save changes" />}
        </DialogContent>
      </Dialog>

      {/* Delete confirmation dialog */}
      <Dialog open={!!deleting} onOpenChange={(open) => !open && setDeleting(null)}>
        <DialogContent>
          <DialogTitle>Delete this note?</DialogTitle>
          <DialogDescription>"{deleting?.title}" will be removed permanently.</DialogDescription>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDeleting(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete note
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
