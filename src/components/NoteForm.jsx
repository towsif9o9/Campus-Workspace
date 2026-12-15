import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Alert } from "@/components/ui/alert";

// Used for both "add" and "edit". Props: initial (note to edit), onSubmit, submitLabel
export default function NoteForm({ initial, onSubmit, submitLabel = "Add note" }) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError("Fill in both the title and the content.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await onSubmit(title.trim(), content.trim());
      if (!initial) {
        setTitle("");
        setContent("");
      }
    } catch {
      setError("Could not save the note. Please try again.");
    }
    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <Alert variant="error">{error}</Alert>}
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. n8n webhook workflow" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="content">What did you learn?</Label>
        <Textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write the details here" />
      </div>
      <Button type="submit" disabled={saving}>
        {saving ? "Saving..." : submitLabel}
      </Button>
    </form>
  );
}
