import {
  SpotifyStreamingHistory,
  ParsedTrack,
  ArtistStats,
  TrackStats,
  TimeStats,
  DayStats,
  MonthStats,
  SpotifyAnalyzedData,
} from '@/types/spotify';

export class SpotifyDataParser {
  private data: SpotifyStreamingHistory[] = [];
  private parsedTracks: ParsedTrack[] = [];

  parseJSON(content: string): void {
    try {
      const jsonData = JSON.parse(content);
      this.data = Array.isArray(jsonData) ? jsonData : [jsonData];

      this.parsedTracks = this.data
        .filter(item => item.trackName && item.artistName)
        .map(item => ({
          timestamp: new Date(item.endTime),
          trackName: item.trackName,
          artistName: item.artistName,
          msPlayed: item.msPlayed,
          minutesPlayed: Math.round(item.msPlayed / 60000 * 10) / 10,
        }))
        .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
    } catch (error) {
      throw new Error('Failed to parse Spotify JSON data');
    }
  }

  analyze(): SpotifyAnalyzedData {
    if (this.parsedTracks.length === 0) {
      throw new Error('No data to analyze');
    }

    // Artist statistics
    const artistMap = new Map<string, { playCount: number; totalMs: number }>();
    this.parsedTracks.forEach(track => {
      const existing = artistMap.get(track.artistName) || { playCount: 0, totalMs: 0 };
      artistMap.set(track.artistName, {
        playCount: existing.playCount + 1,
        totalMs: existing.totalMs + track.msPlayed,
      });
    });

    const artistStats: ArtistStats[] = Array.from(artistMap.entries())
      .map(([name, stats]) => ({
        name,
        playCount: stats.playCount,
        totalMinutes: Math.round(stats.totalMs / 60000),
      }))
      .sort((a, b) => b.playCount - a.playCount);

    // Track statistics
    const trackMap = new Map<string, { artistName: string; playCount: number; totalMs: number }>();
    this.parsedTracks.forEach(track => {
      const key = `${track.trackName}|||${track.artistName}`;
      const existing = trackMap.get(key) || { artistName: track.artistName, playCount: 0, totalMs: 0 };
      trackMap.set(key, {
        artistName: track.artistName,
        playCount: existing.playCount + 1,
        totalMs: existing.totalMs + track.msPlayed,
      });
    });

    const trackStats: TrackStats[] = Array.from(trackMap.entries())
      .map(([key, stats]) => {
        const [trackName] = key.split('|||');
        return {
          trackName,
          artistName: stats.artistName,
          playCount: stats.playCount,
          totalMinutes: Math.round(stats.totalMs / 60000),
        };
      })
      .sort((a, b) => b.playCount - a.playCount);

    // Hourly statistics
    const hourMap = new Map<number, number>();
    this.parsedTracks.forEach(track => {
      const hour = track.timestamp.getHours();
      hourMap.set(hour, (hourMap.get(hour) || 0) + 1);
    });

    const hourlyStats: TimeStats[] = Array.from({ length: 24 }, (_, i) => ({
      hour: i,
      count: hourMap.get(i) || 0,
    }));

    // Daily statistics
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayMap = new Map<string, number>();
    this.parsedTracks.forEach(track => {
      const day = dayNames[track.timestamp.getDay()];
      dayMap.set(day, (dayMap.get(day) || 0) + 1);
    });

    const dailyStats: DayStats[] = dayNames.map(day => ({
      day,
      count: dayMap.get(day) || 0,
    }));

    // Monthly statistics
    const monthMap = new Map<string, { count: number; ms: number }>();
    this.parsedTracks.forEach(track => {
      const month = `${track.timestamp.getFullYear()}-${String(track.timestamp.getMonth() + 1).padStart(2, '0')}`;
      const existing = monthMap.get(month) || { count: 0, ms: 0 };
      monthMap.set(month, {
        count: existing.count + 1,
        ms: existing.ms + track.msPlayed,
      });
    });

    const monthlyStats: MonthStats[] = Array.from(monthMap.entries())
      .map(([month, stats]) => ({
        month,
        count: stats.count,
        minutes: Math.round(stats.ms / 60000),
      }))
      .sort((a, b) => a.month.localeCompare(b.month));

    // Date range
    const dates = this.parsedTracks.map(t => t.timestamp.getTime());
    const minDate = new Date(Math.min(...dates));
    const maxDate = new Date(Math.max(...dates));
    const daysDiff = Math.ceil((maxDate.getTime() - minDate.getTime()) / (1000 * 60 * 60 * 24));

    // Total listening time
    const totalMs = this.parsedTracks.reduce((sum, track) => sum + track.msPlayed, 0);
    const totalMinutes = Math.round(totalMs / 60000);

    // Unique counts
    const uniqueArtists = artistMap.size;
    const uniqueTracks = trackMap.size;

    return {
      totalStreams: this.parsedTracks.length,
      uniqueArtists,
      uniqueTracks,
      totalMinutes,
      dateRange: {
        start: minDate,
        end: maxDate,
        days: daysDiff,
      },
      topArtist: artistStats[0] || { name: 'N/A', playCount: 0, totalMinutes: 0 },
      topTrack: trackStats[0] || { trackName: 'N/A', artistName: 'N/A', playCount: 0, totalMinutes: 0 },
      artistStats: artistStats.slice(0, 50),
      trackStats: trackStats.slice(0, 50),
      hourlyStats,
      dailyStats,
      monthlyStats,
      tracks: this.parsedTracks,
    };
  }
}
