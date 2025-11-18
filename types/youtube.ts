// YouTube Watch History Types
export interface YouTubeWatchHistory {
  header?: string;
  title?: string;
  titleUrl?: string;
  subtitles?: Array<{
    name: string;
    url: string;
  }>;
  time?: string;
  products?: string[];
  activityControls?: string[];
}

export interface ParsedVideo {
  title: string;
  titleUrl: string;
  channelName: string;
  channelUrl: string;
  timestamp: Date;
}

export interface ChannelStats {
  name: string;
  url: string;
  videoCount: number;
}

export interface TimeStats {
  hour: number;
  count: number;
}

export interface DayStats {
  day: string;
  count: number;
}

export interface MonthStats {
  month: string;
  count: number;
}

export interface YouTubeAnalyzedData {
  totalVideos: number;
  uniqueChannels: number;
  dateRange: {
    start: Date;
    end: Date;
    days: number;
  };
  topChannel: ChannelStats;
  channelStats: ChannelStats[];
  hourlyStats: TimeStats[];
  dailyStats: DayStats[];
  monthlyStats: MonthStats[];
  videos: ParsedVideo[];
}
