import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { signInWithEmailAndPassword, sendEmailVerification, signOut } from "firebase/auth";
import { auth } from "@/firebase";
import { useAuth } from "@/context/AuthContext";
import { isCampusEmail, friendlyError } from "@/lib/campus";
import PageHeading from "@/components/PageHeading";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";

export default function Login() {
  const { isMember } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [alert, setAlert] = useState(null); // { type, text }
  const [needsVerify, setNeedsVerify] = useState(false);
  const [busy, setBusy] = useState(false);

  // Already signed in? Go straight to the dashboard
  if (isMember) return <Navigate to="/dashboard" replace />;

  // resend = true sends the verification email again
  async function run(resend) {
    setAlert(null);
    if (!isCampusEmail(email)) {
      setAlert({ type: "error", text: "Use your institutional email (it must end with ac.bd)." });
      return;
    }
    setBusy(true);
    try {
      const { user } = await signInWithEmailAndPassword(auth, email.trim(), password);
      if (!user.emailVerified) {
        if (resend) await sendEmailVerification(user);
        await signOut(auth); // unverified users must not stay signed in
        setNeedsVerify(true);
        setAlert(
          resend
            ? { type: "success", text: "Verification email sent. Open the link in your inbox, then sign in." }
            : { type: "error", text: "Your email is not verified yet. Open the link we emailed you, then sign in again." }
        );
      }
      // If verified, AuthContext updates and this page redirects by itself
    } catch (err) {
      setAlert({ type: "error", text: friendlyError(err) });
    }
    setBusy(false);
  }

  return (
    <div className="mx-auto max-w-md">
      <PageHeading title="Sign in" description="Use your institutional email to open your workspace." />
      <Card>
        <CardContent className="space-y-4 pt-5">
          {alert && <Alert variant={alert.type}>{alert.text}</Alert>}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              run(false);
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@iiuc.ac.bd" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <Button type="submit" className="w-full" disabled={busy}>
              {busy ? "Signing in..." : "Sign in"}
            </Button>
          </form>
          {needsVerify && (
            <Button variant="outline" className="w-full" disabled={busy} onClick={() => run(true)}>
              Resend verification email
            </Button>
          )}
          <p className="text-sm text-slate-400">
            New here?{" "}
            <Link to="/register" className="text-indigo-400 hover:underline">
              Create an account
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
