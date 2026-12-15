import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/firebase";
import { isCampusEmail } from "@/lib/campus";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Firebase remembers the login, so a page refresh does not sign the user out.
    const stop = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return stop;
  }, []);

  // A "member" is signed in, email verified, and from an ac.bd address
  const isMember = !!user && user.emailVerified && isCampusEmail(user.email);

  return (
    <AuthContext.Provider value={{ user, loading, isMember, logout: () => signOut(auth) }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
