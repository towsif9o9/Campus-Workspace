import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { createUserWithEmailAndPassword, sendEmailVerification, signOut } from "firebase/auth";
import { auth } from "@/firebase";
import { useAuth } from "@/context/AuthContext";
import { isCampusEmail, friendlyError } from "@/lib/campus";
import PageHeading from "@/components/PageHeading";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";

export default function Register() {
  const { isMember } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [alert, setAlert] = useState(null); // { type, text }
  const [busy, setBusy] = useState(false);

  if (isMember) return <Navigate to="/dashboard" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setAlert(null);
    if (!isCampusEmail(email)) {
      setAlert({ type: "error", text: "Only institutional emails ending with ac.bd can register." });
      return;
    }
    if (password.length < 6) {
      setAlert({ type: "error", text: "Password must be at least 6 characters." });
      return;
    }
    if (password !== confirm) {
      setAlert({ type: "error", text: "The two passwords do not match." });
      return;
    }
    setBusy(true);
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await sendEmailVerification(user);
      await signOut(auth); // they sign in after verifying
      setAlert({ type: "success", text: `Verification email sent to ${email.trim()}. Open the link, then sign in.` });
      setEmail("");
      setPassword("");
      setConfirm("");
    } catch (err) {
      setAlert({ type: "error", text: friendlyError(err) });
    }
    setBusy(false);
  }

  return (
    <div className="mx-auto max-w-md">
      <PageHeading title="Create your account" description="Registration is open to ac.bd email addresses only." />
      <Card>
        <CardContent className="space-y-4 pt-5">
          {alert && <Alert variant={alert.type}>{alert.text}</Alert>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@iiuc.ac.bd" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm">Confirm password</Label>
              <Input id="confirm" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
            </div>
            <Button type="submit" className="w-full" disabled={busy}>
              {busy ? "Creating account..." : "Create account"}
            </Button>
          </form>
          <p className="text-sm text-slate-400">
            Already registered?{" "}
            <Link to="/login" className="text-indigo-400 hover:underline">
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
