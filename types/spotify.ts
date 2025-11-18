// Spotify Streaming History Types
export interface SpotifyStreamingHistory {
  endTime: string;
  artistName: string;
  trackName: string;
  msPlayed: number;
}

export interface ParsedTrack {
  timestamp: Date;
  trackName: string;
  artistName: string;
  msPlayed: number;
  minutesPlayed: number;
}

export interface ArtistStats {
  name: string;
  playCount: number;
  totalMinutes: number;
}

export interface TrackStats {
  trackName: string;
  artistName: string;
  playCount: number;
  totalMinutes: number;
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
  minutes: number;
}

export interface SpotifyAnalyzedData {
  totalStreams: number;
  uniqueArtists: number;
  uniqueTracks: number;
  totalMinutes: number;
  dateRange: {
    start: Date;
    end: Date;
    days: number;
  };
  topArtist: ArtistStats;
  topTrack: TrackStats;
  artistStats: ArtistStats[];
  trackStats: TrackStats[];
  hourlyStats: TimeStats[];
  dailyStats: DayStats[];
  monthlyStats: MonthStats[];
  tracks: ParsedTrack[];
}
