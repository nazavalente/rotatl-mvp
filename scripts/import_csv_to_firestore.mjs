#!/usr/bin/env node
/*
Simple CSV to Firestore import script for FIELD_VERIFICATION_CHECKLIST.csv
Usage:
  1. Install dependencies: npm install firebase-admin
  2. Set service account: export GOOGLE_APPLICATION_CREDENTIALS="/path/to/serviceAccount.json" (Windows: set)
  3. Run: node scripts/import_csv_to_firestore.mjs FIELD_VERIFICATION_CHECKLIST.csv

Notes:
 - The script writes rows to collection 'destinations_verification' using `id` as document id when present.
 - It's intentionally minimal; review before running in production.
*/

import fs from 'fs/promises';
import path from 'path';
import process from 'process';
import admin from 'firebase-admin';

if (process.argv.length < 3) {
  console.error('Usage: node import_csv_to_firestore.mjs <csv-path>');
  process.exit(2);
}

const csvPath = process.argv[2];

try {
  const serviceAccountEnv = process.env.GOOGLE_APPLICATION_CREDENTIALS;
  if (!serviceAccountEnv) {
    console.error('Environment variable GOOGLE_APPLICATION_CREDENTIALS must point to a service account JSON file.');
    process.exit(2);
  }

  admin.initializeApp({
    credential: admin.credential.applicationDefault(),
  });
  const db = admin.firestore();

  const raw = await fs.readFile(csvPath, 'utf8');
  const lines = raw.split(/\r?\n/).filter(Boolean);
  const header = lines.shift().split(',').map((h) => h.trim());

  for (const line of lines) {
    const values = line.split(',').map((v) => v.trim());
    const row = {};
    header.forEach((h, i) => {
      row[h] = values[i] || '';
    });

    const docId = row.id || undefined;
    const docRef = docId ? db.collection('destinations_verification').doc(docId) : db.collection('destinations_verification').doc();

    // Convert booleans
    if (row.verified) row.verified = String(row.verified).toLowerCase() === 'y' || String(row.verified).toLowerCase() === 'true';
    if (row.photo_required) row.photo_required = String(row.photo_required).toLowerCase() === 'y' || String(row.photo_required).toLowerCase() === 'true';
    if (row.fare_checked) row.fare_checked = String(row.fare_checked).toLowerCase() === 'y' || String(row.fare_checked).toLowerCase() === 'true';
    if (row.schedule_checked) row.schedule_checked = String(row.schedule_checked).toLowerCase() === 'y' || String(row.schedule_checked).toLowerCase() === 'true';

    await docRef.set(row, { merge: true });
    console.log('Upserted', docRef.path);
  }

  console.log('Import complete.');
} catch (err) {
  console.error('Import failed:', err);
  process.exit(1);
}
