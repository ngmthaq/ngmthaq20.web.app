# ngmthaq20.web.app

Developer tools and an online resume. Built with React 19, Vite, TanStack Router and react-bootstrap. The resume is stored in Firebase Firestore and edited in an admin page at `/#/admin`.

## Setup

1. Install dependencies: `yarn`
2. Copy `.env.example` to `.env.local` and fill in the Firebase web app keys.
3. Start the dev server: `yarn dev`

## Firebase setup (once)

1. In the Firebase console, enable Authentication with the Email/Password provider.
2. Create your user, then turn off client sign-up.
3. Create the hosting site: `firebase hosting:sites:create ngmthaq20`
4. In Firestore, add the document `admins/<uid>` (the uid of your user).
5. Fill `.env.local` with the keys from `.env.example`.

## Deploy

Pushing to main deploys via GitHub Actions (.github/workflows/deploy.yml). See 'GitHub Actions setup'.

## GitHub Actions setup

1. Push this repo to GitHub.
2. In Google Cloud console (project `ngmthaq-3958e`), go to IAM, then Service accounts. Create one and give it these roles: Firebase Hosting Admin, API Keys Viewer, Service Usage Consumer, Firebase Rules Admin, Cloud Datastore Index Admin. Create a JSON key.
3. In the GitHub repo, go to Settings, then Secrets and variables, then Actions. Add the secret `FIREBASE_SERVICE_ACCOUNT` with the JSON key content. Add the 6 `VITE_FIREBASE_*` secrets too (from Firebase project settings, Web app config).
4. Push to main (or run the workflow by hand) to deploy. Node 24.12+ is needed (firebase SDK engine).
