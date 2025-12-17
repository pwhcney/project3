export type Category = "All" | "Gaming" | "Music" | "Movies" | "Tech" | "Vlog" | "Education" | "News";

export interface VideoVector {
  popularity: number;  // 0-10
  subscribers: number; // 0-10
  views: number;       // 0-10
  likes: number;       // 0-10
  comments: number;    // 0-10 (Interaction)
  duration: number;    // 0-10 (Short vs Long)
  recency: number;     // 0-10 (Old vs New)
  engagement: number;  // 0-10 (High interaction rate relative to views)
}

export interface VideoData {
  id: string;
  title: string;
  channel: string;
  thumbnailUrl: string;
  category: string;
  
  // Raw stats for display
  rawStats: {
    views: number;
    subscribers: number;
    likes: number;
    comments: number;
    durationSeconds: number;
    uploadDateTimestamp: number;
    popularityScore: number;
    engagementRate: number; // percentage
  };

  // Normalized Vector (0-10) for calculation
  vector: VideoVector;
}

export interface RecommendationResult extends VideoData {
  similarityScore: number;
}