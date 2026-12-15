# Campus Workspace – AI Learning Log

A dark-themed React single page app where students sign in with a verified institutional email (`ac.bd`) and keep private learning notes. Built for CSE-2340 Software Development I (MP5 + MP6). It extends the earlier Secure Login Portal and Notes project.

## Features
- Landing page, register, login, private dashboard, My Notes page, 404 page
- Only `@ac.bd` and `*.ac.bd` emails (for example `student@iiuc.ac.bd`) can register or sign in
- Email verification is required before the private pages open
- Login survives a page refresh; sign out locks the private pages again
- Notes: add, list, edit (dialog), delete (confirmation dialog), each tied to the user's UID
- Responsive layout with an active-page indicator in the navigation
- UI built with shadcn/ui-style components (Button, Card, Input, Textarea, Label, Alert, Dialog) in `src/components/ui`

## Tech
Vite, React, React Router, Tailwind CSS v4, Firebase Authentication, Cloud Firestore.

## Installation
1. Install Node.js 18 or newer.
2. `npm install`
3. Copy `.env.example` to `.env` and fill in your Firebase values (next section).
4. `npm run dev` and open http://localhost:5173

## Firebase setup
1. Create a project at https://console.firebase.google.com
2. **Authentication → Sign-in method**: enable **Email/Password**.
3. **Project settings → Your apps → Web app (</>)**: register an app and copy the config values into `.env`:

| .env name | Firebase value |
|---|---|
| VITE_FIREBASE_API_KEY | apiKey |
| VITE_FIREBASE_AUTH_DOMAIN | authDomain |
| VITE_FIREBASE_PROJECT_ID | projectId |
| VITE_FIREBASE_STORAGE_BUCKET | storageBucket |
| VITE_FIREBASE_MESSAGING_SENDER_ID | messagingSenderId |
| VITE_FIREBASE_APP_ID | appId |

4. **Firestore Database → Create database** (production mode). The app uses one collection, `notes`, with the fields `title`, `content`, `userId`, `createdAt`.
5. **Firestore → Rules**: paste the rules below and click Publish.

The real `.env` is in `.gitignore`. Never commit it or put it in the ZIP.

## Firestore security rules
These are also in `firestore.rules`.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    function isCampusUser() {
      return request.auth != null
        && request.auth.token.email_verified == true
        && request.auth.token.email.lower().matches('.*@([a-z0-9-]+[.])*ac[.]bd');
    }

    function validNote() {
      return request.resource.data.keys().hasOnly(['title', 'content', 'userId', 'createdAt'])
        && request.resource.data.title is string
        && request.resource.data.content is string
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.createdAt is timestamp;
    }

    match /notes/{noteId} {
      allow read, delete: if isCampusUser() && resource.data.userId == request.auth.uid;
      allow create: if isCampusUser() && validNote();
      allow update: if isCampusUser() && resource.data.userId == request.auth.uid
        && validNote() && request.resource.data.createdAt == resource.data.createdAt;
    }
  }
}
```

## Deployment
The app needs a rewrite to `index.html` so refreshing `/notes` works. All three are already included.

**Firebase Hosting**
1. `npm install -g firebase-tools` then `firebase login`
2. `firebase use --add` and choose your project
3. `npm run build`
4. `firebase deploy`

**Vercel**: import the GitHub repo, add the six `VITE_FIREBASE_*` variables in Project Settings → Environment Variables, deploy (`vercel.json` handles the rewrite).

**Netlify**: same variables in Site settings; `public/_redirects` handles the rewrite.

After deploying to Vercel or Netlify, add the live domain in **Firebase → Authentication → Settings → Authorized domains**.

## Test checklist (on the live site)
Register with a non-ac.bd email (should be blocked) → register with an ac.bd email → open the verification email → sign in → refresh the page → add, edit and delete a note → sign out → try opening `/notes` (should go to login).
