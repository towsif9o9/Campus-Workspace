import { useEffect, useState } from "react";
import { addDoc, collection, deleteDoc, doc, onSnapshot, query, serverTimestamp, updateDoc, where } from "firebase/firestore";
import { db } from "@/firebase";
import { useAuth } from "@/context/AuthContext";

const millis = (note) => note.createdAt?.toMillis() ?? Date.now();

// All note reading/writing lives here. Only the signed-in user's own notes are loaded.
export function useNotes() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const q = query(collection(db, "notes"), where("userId", "==", user.uid));
    return onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        list.sort((a, b) => millis(b) - millis(a)); // newest first
        setNotes(list);
        setLoading(false);
      },
      () => {
        setError("Could not load your notes.");
        setLoading(false);
      }
    );
  }, [user.uid]);

  const addNote = (title, content) =>
    addDoc(collection(db, "notes"), { title, content, userId: user.uid, createdAt: serverTimestamp() });
  const updateNote = (id, title, content) => updateDoc(doc(db, "notes", id), { title, content });
  const removeNote = (id) => deleteDoc(doc(db, "notes", id));

  return { notes, loading, error, addNote, updateNote, removeNote };
}
