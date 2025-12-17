import { VideoVector } from '../types';

/**
 * Calculates Cosine Similarity based on a subset of active dimensions.
 * Similarity = (A · B) / (||A|| * ||B||)
 * 
 * If a dimension is inactive, it is excluded from BOTH the Dot Product and the Magnitude calculations.
 * This effectively projects the vectors into a lower-dimensional space.
 */
export const calculateCosineSimilarity = (
  userPref: VideoVector, 
  videoVector: VideoVector,
  activeKeys: (keyof VideoVector)[]
): number => {
  if (activeKeys.length === 0) return 0;

  let dotProduct = 0;
  let sumSqA = 0;
  let sumSqB = 0;

  for (const key of activeKeys) {
    const valA = userPref[key];
    const valB = videoVector[key];

    dotProduct += valA * valB;
    sumSqA += valA * valA;
    sumSqB += valB * valB;
  }

  const magA = Math.sqrt(sumSqA);
  const magB = Math.sqrt(sumSqB);

  // Avoid division by zero
  if (magA === 0 || magB === 0) return 0;

  return dotProduct / (magA * magB);
};

// --- Formatters ---

export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
};

export const formatDuration = (seconds: number): string => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  
  if (h > 0) {
    return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }
  return `${m}:${s.toString().padStart(2, '0')}`;
};

export const formatRelativeTime = (timestamp: number): string => {
  const now = Date.now();
  const diffInSeconds = Math.floor((now - timestamp) / 1000);
  
  const days = Math.floor(diffInSeconds / 86400);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (years > 0) return `${years} year${years > 1 ? 's' : ''} ago`;
  if (months > 0) return `${months} month${months > 1 ? 's' : ''} ago`;
  if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
  if (diffInSeconds < 86400) return 'Today';
  
  return 'Recently';
};

/**
 * Calculates the Magnitude (Euclidean Norm) of a vector using specific keys.
 * Used for UI display purposes to check if user has set any non-zero values.
 */
export const magnitude = (vec: VideoVector, activeKeys: (keyof VideoVector)[]): number => {
  let sumSq = 0;
  for (const key of activeKeys) {
    sumSq += vec[key] * vec[key];
  }
  return Math.sqrt(sumSq);
};