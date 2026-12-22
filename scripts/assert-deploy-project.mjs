#!/usr/bin/env node
/*
Firebase predeploy guard (wired up in firebase.json for hosting and firestore).

RotaTL must only ever be deployed to the `tiles-031` Firebase project. The
`porto321` project belongs to a different site (portfolio): deploying here
would overwrite that project's hosting and Firestore rules.

The Firebase CLI runs every predeploy hook before it prepares, uploads or
releases anything, and passes the target project in GCLOUD_PROJECT, so a
non-zero exit here aborts the whole deploy with nothing changed.
*/
const ALLOWED_PROJECT = 'tiles-031';
const project = process.env.GCLOUD_PROJECT;

if (project !== ALLOWED_PROJECT) {
  console.error(
    `\nDeploy dibatalkan: RotaTL hanya boleh di-deploy ke project "${ALLOWED_PROJECT}", ` +
      `bukan "${project || '(tidak diketahui)'}".\n` +
      `Jalankan "npm run deploy" dari folder ini, atau "npx firebase use ${ALLOWED_PROJECT}".\n`
  );
  // Exit code 2, not 1: on Windows, cross-spawn (used by the Firebase CLI to
  // run hooks) reports exit code 1 from a shell command as a misleading
  // "spawn ... ENOENT" stack trace.
  process.exit(2);
}

console.log(`Deploy project check OK: ${project}`);
