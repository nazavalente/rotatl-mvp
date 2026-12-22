#!/usr/bin/env node
/*
Sync `destinations_verification` collection into `destinations` documents.
Usage:
  1. Install dependencies: npm install firebase-admin
  2. Set service account: export GOOGLE_APPLICATION_CREDENTIALS="/path/to/serviceAccount.json" (Windows: set)
  3. Run: node scripts/sync_verification_to_destinations.mjs

Behavior:
 - For each doc in `destinations_verification`, find a destination doc with same id in `destinations`.
 - If found, write the `verification` subfield into the destination document (merge).
 - If not found, create a new doc in `destinations` with minimal fields and `verification`.
 - Logs summary.

WARNING: Review and test on a staging project before running on production.
*/

import admin from 'firebase-admin';
import process from 'process';

async function main() {
  if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) {
    console.error('Set GOOGLE_APPLICATION_CREDENTIALS to the service account JSON path.');
    process.exit(2);
  }

  admin.initializeApp({ credential: admin.credential.applicationDefault() });
  const db = admin.firestore();

  const verCol = db.collection('destinations_verification');
  const destCol = db.collection('destinations');

  const verSnap = await verCol.get();
  console.log(`Found ${verSnap.size} verification documents.`);

  let updated = 0;
  let created = 0;

  for (const doc of verSnap.docs) {
    const data = doc.data();
    const id = doc.id;

    const destRef = destCol.doc(id);
    const destSnap = await destRef.get();

    const verification = {
      verified: !!data.verified,
      lastChecked: data.verified_date || data.recorded_date || null,
      verifiedBy: data.verified_by || null,
      notes: data.notes || null,
      photoFilename: data.photo_filename || null,
      source: data.source || null,
    };

    if (destSnap.exists) {
      await destRef.set({ verification }, { merge: true });
      updated += 1;
      console.log(`Updated verification for destination ${id}`);
    } else {
      const minimal = {
        id,
        name: data.name || 'Unnamed',
        lat: data.lat || null,
        lng: data.lng || null,
        verification,
      };
      await destRef.set(minimal, { merge: true });
      created += 1;
      console.log(`Created destination ${id} with verification`);
    }
  }

  console.log(`Sync complete. Updated: ${updated}, Created: ${created}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
