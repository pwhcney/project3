import { VideoData } from '../types';

const CATEGORY_DATA: Record<string, string[]> = {
  "Gaming": ["Minecraft Survival", "Elden Ring Boss Fight", "Roblox Obby", "Valorant Highlights", "GTA 6 Rumors", "Speedrun World Record", "Esports Finals"],
  "Music": ["Official Music Video", "Live Concert 2024", "Lo-Fi Beats to Study", "Greatest Hits Mix", "Piano Cover", "Rap Battle", "Acoustic Session"],
  "Movies": ["Official Trailer", "Movie Review", "Ending Explained", "Best Scenes Compilation", "Director's Cut", "Cinema Sins", "Behind the Scenes"],
  "Tech": ["iPhone Review", "PC Build Guide", "Coding Tutorial", "AI Revolution", "Robot Demo", "Gadget Unboxing", "Future Tech"],
  "Vlog": ["Day in My Life", "Travel Vlog Japan", "Room Tour", "Morning Routine", "Q&A Special", "My Secret", "Moving Out"],
  "Education": ["History Documentary", "Math Tricks", "Space Exploration", "Science Experiment", "Learn Spanish", "Psychology Facts", "How It's Made"],
  "News": ["Daily News", "Weather Forecast", "Global Economy", "Politics Update", "Breaking News", "Interview", "Market Analysis"]
};

const CATEGORIES = Object.keys(CATEGORY_DATA);

const ADJECTIVES = [
  "Incredible", "Shocking", "Relaxing", "Ultimate", "Secret", 
  "Funny", "Daily", "Live", "Best", "Worst", "Insane", "Must Watch"
];

const generateRandomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

// Helper to normalize a value x from range [min, max] to [0, 10]
const normalize = (value: number, min: number, max: number): number => {
  const clamped = Math.min(Math.max(value, min), max);
  return ((clamped - min) / (max - min)) * 10;
};

export const generateVideos = (): VideoData[] => {
  const videos: VideoData[] = [];
  const now = Date.now();

  for (let i = 0; i < 200; i++) {
    const category = CATEGORIES[i % CATEGORIES.length];
    const topics = CATEGORY_DATA[category];
    const topic = topics[i % topics.length];
    const adj = ADJECTIVES[i % ADJECTIVES.length];
    
    // 1. Basic Stats
    const views = generateRandomInt(1000, 10000000);
    const subscribers = generateRandomInt(100, 5000000); 
    const likes = Math.floor(views * (generateRandomInt(1, 10) / 100));
    
    // 2. Comments (roughly 10% of likes, varies)
    const comments = Math.floor(likes * (generateRandomInt(5, 15) / 100));

    // 3. Duration (30s to 1 hour)
    // Skew slightly towards shorter content for realism
    const durationSeconds = generateRandomInt(30, 3600);

    // 4. Recency (0 to 2 years ago)
    const daysOld = generateRandomInt(0, 730);
    const uploadDateTimestamp = now - (daysOld * 86400 * 1000);

    // 5. Popularity Score (Abstract)
    const popularityRaw = (views / 10000000) * 50 + generateRandomInt(0, 50);

    // 6. Engagement Rate Calculation
    // We weight comments x2 because they take more effort than likes
    // Formula: ((Likes + Comments * 2) / Views) * 100
    const engagementRateRaw = ((likes + (comments * 2)) / views) * 100;
    // Typical good engagement is 3-6%, viral is 10%+
    const engagementScore = normalize(engagementRateRaw, 1, 10);

    // --- Normalization Logic ---
    
    // Duration: 0 = very short, 10 = > 60 mins
    const durationScore = normalize(durationSeconds, 0, 3600);
    
    // Recency: 10 = Today, 0 = 2 years ago (730 days)
    const recencyScore = 10 - normalize(daysOld, 0, 730);

    // Comments: 0 to 50,000 (arbitrary cap for 10 score)
    const commentScore = normalize(comments, 0, 50000);

    const vector = {
      views: normalize(views, 0, 10000000),
      subscribers: normalize(subscribers, 0, 5000000),
      likes: normalize(likes, 0, 1000000),
      popularity: normalize(popularityRaw, 0, 100),
      comments: commentScore,
      duration: durationScore,
      recency: recencyScore,
      engagement: engagementScore
    };

    videos.push({
      id: `vid_${i}`,
      title: `${adj} ${topic} ${i + 1}`,
      channel: `Channel ${String.fromCharCode(65 + (i % 26))}${i}`,
      thumbnailUrl: `https://picsum.photos/seed/${i + 200}/320/180`,
      category: category,
      rawStats: {
        views,
        subscribers,
        likes,
        comments,
        durationSeconds,
        uploadDateTimestamp,
        popularityScore: Math.floor(popularityRaw),
        engagementRate: engagementRateRaw
      },
      vector
    });
  }

  return videos;
};

export const MOCK_VIDEOS = generateVideos();