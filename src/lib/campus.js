// Accepts name@ac.bd and any subdomain such as name@iiuc.ac.bd
export function isCampusEmail(email = "") {
  const e = email.trim().toLowerCase();
  return e.endsWith("@ac.bd") || e.endsWith(".ac.bd");
}

const messages = {
  "auth/invalid-credential": "Wrong email or password.",
  "auth/email-already-in-use": "This email is already registered. Try signing in.",
  "auth/weak-password": "Password must be at least 6 characters.",
  "auth/too-many-requests": "Too many attempts. Wait a few minutes and try again.",
  "auth/network-request-failed": "No internet connection. Check your network.",
};

export function friendlyError(err) {
  return messages[err.code] ?? "Something went wrong. Please try again.";
}
