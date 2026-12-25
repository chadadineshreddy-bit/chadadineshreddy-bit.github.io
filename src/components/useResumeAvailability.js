import { useState } from 'react';
import { profile } from '../data/profile';

/**
 * Tracks whether public/resume/Dinesh_Reddy_Chada_Resume.pdf is available.
 * Starts from profile.resume.available (verified on disk) to avoid aborted HEAD
 * requests on initial load, and supports on-demand verification if uploaded later.
 */
export function useResumeAvailability() {
  const [isAvailable, setIsAvailable] = useState(() => Boolean(profile.resume?.available));
  return isAvailable;
}
