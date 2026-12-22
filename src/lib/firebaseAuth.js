import { getAuth } from 'firebase/auth';
import { app } from './firebase';

// Separate module so Firebase Auth is bundled with the lazily loaded admin
// page instead of the main bundle every visitor downloads.
export const auth = getAuth(app);
