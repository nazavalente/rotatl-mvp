Field Verification Instructions

Purpose:
- Use this checklist to validate destination and route data in the field. Fill a row per destination or route segment.

Columns (CSV):
- id: internal id in Firestore or CSV
- name: destination or route name
- lat,lng: GPS coordinates (decimal degrees)
- category: e.g., beach, waterfall, cultural
- source: where the data came from (website, community, operator)
- recorded_by: name of field researcher
- recorded_date: YYYY-MM-DD
- verified: Y/N
- verified_by: name of verifier
- verified_date: YYYY-MM-DD
- photo_required: Y/N
- photo_filename: filename or path
- notes: free-form notes for corrections
- route_ids_verified: route ids that connect to this destination (comma-separated)
- stops_verified: list of main stops verified
- fare_checked: Y/N
- schedule_checked: Y/N
- operator_contact: phone/email if available
- nearest_hub: terminal/hub nearest to the site
- accessibility_notes: steps, terrain, mobility notes

Suggested workflow:
1. Export current Firestore sample data to CSV and copy `id`, `name`, `lat`, `lng`, `category`, `source`, and `route_ids_verified` into this template.
2. Use a GPS-enabled phone to confirm `lat,lng` and update coordinates if off by >15 meters.
3. Photograph key access points and name the files using `{id}_1.jpg`, `{id}_2.jpg`.
4. Verify whether listed routes pass through main stops; mark `stops_verified` and `route_ids_verified`.
5. If fares or schedules are available, record them and set `fare_checked` and `schedule_checked` to `Y`.
6. Upload completed CSV and photos to the project drive, then use the Admin page to update Firestore or provide a merge script.

Notes and cautions:
- Respect local operators and ask permission before collecting photos of people or vendors.
- Use conservative edits: mark `verified=Y` only when multiple sources or operator confirmation exists.
- For remote areas without mobile connectivity, collect data offline and sync later.

