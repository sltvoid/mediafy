import {
  YouTubeWatchHistory,
  ParsedVideo,
  ChannelStats,
  TimeStats,
  DayStats,
  MonthStats,
  YouTubeAnalyzedData,
} from '@/types/youtube';

export class YouTubeDataParser {
  private data: YouTubeWatchHistory[] = [];
  private parsedVideos: ParsedVideo[] = [];

  parseJSON(content: string): void {
    try {
      const jsonData = JSON.parse(content);
      this.data = Array.isArray(jsonData) ? jsonData : [jsonData];

      this.parsedVideos = this.data
        .filter(item => item.title && !item.title.includes('Watched a video that has been removed'))
        .map(item => {
          const channelInfo = item.subtitles?.[0] || { name: 'Unknown Channel', url: '' };
          return {
            title: item.title || 'Unknown',
            titleUrl: item.titleUrl || '',
            channelName: channelInfo.name,
            channelUrl: channelInfo.url,
            timestamp: this.parseDate(item.time || ''),
          };
        })
        .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
    } catch (error) {
      throw new Error('Failed to parse YouTube JSON data');
    }
  }

  parseHTML(content: string): void {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(content, 'text/html');
      const cells = doc.querySelectorAll('.outer-cell');

      this.parsedVideos = Array.from(cells)
        .map(cell => {
          const titleLink = cell.querySelector('.content-cell a');
          const channelLink = cell.querySelectorAll('.content-cell a')[1];
          const timeElement = cell.querySelector('.content-cell');

          if (!titleLink) return null;

          const title = titleLink.textContent?.trim() || '';
          if (title.includes('Watched a video that has been removed')) return null;

          const titleUrl = titleLink.getAttribute('href') || '';
          const channelName = channelLink?.textContent?.trim() || 'Unknown Channel';
          const channelUrl = channelLink?.getAttribute('href') || '';
          const timeText = timeElement?.textContent || '';
          const timeMatch = timeText.match(/[A-Z][a-z]{2}\s+\d{1,2},\s+\d{4},\s+\d{1,2}:\d{2}:\d{2}\s+[AP]M/);
          const timestamp = this.parseDate(timeMatch?.[0] || '');

          return {
            title,
            titleUrl,
            channelName,
            channelUrl,
            timestamp,
          };
        })
        .filter((video): video is ParsedVideo => video !== null)
        .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
    } catch (error) {
      throw new Error('Failed to parse YouTube HTML data');
    }
  }

  private parseDate(dateString: string): Date {
    try {
      if (!dateString) return new Date();

      // Try standard date parsing
      const date = new Date(dateString);
      if (!isNaN(date.getTime())) {
        return date;
      }

      // Try ISO format
      const isoDate = new Date(dateString.replace(/(\d{4})(\d{2})(\d{2})/, '$1-$2-$3'));
      if (!isNaN(isoDate.getTime())) {
        return isoDate;
      }

      return new Date();
    } catch {
      return new Date();
    }
  }

  analyze(): YouTubeAnalyzedData {
    if (this.parsedVideos.length === 0) {
      throw new Error('No data to analyze');
    }

    // Channel statistics
    const channelMap = new Map<string, { url: string; count: number }>();
    this.parsedVideos.forEach(video => {
      const existing = channelMap.get(video.channelName) || { url: video.channelUrl, count: 0 };
      channelMap.set(video.channelName, {
        url: video.channelUrl,
        count: existing.count + 1,
      });
    });

    const channelStats: ChannelStats[] = Array.from(channelMap.entries())
      .map(([name, stats]) => ({
        name,
        url: stats.url,
        videoCount: stats.count,
      }))
      .sort((a, b) => b.videoCount - a.videoCount);

    // Hourly statistics
    const hourMap = new Map<number, number>();
    this.parsedVideos.forEach(video => {
      const hour = video.timestamp.getHours();
      hourMap.set(hour, (hourMap.get(hour) || 0) + 1);
    });

    const hourlyStats: TimeStats[] = Array.from({ length: 24 }, (_, i) => ({
      hour: i,
      count: hourMap.get(i) || 0,
    }));

    // Daily statistics
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayMap = new Map<string, number>();
    this.parsedVideos.forEach(video => {
      const day = dayNames[video.timestamp.getDay()];
      dayMap.set(day, (dayMap.get(day) || 0) + 1);
    });

    const dailyStats: DayStats[] = dayNames.map(day => ({
      day,
      count: dayMap.get(day) || 0,
    }));

    // Monthly statistics
    const monthMap = new Map<string, number>();
    this.parsedVideos.forEach(video => {
      const month = `${video.timestamp.getFullYear()}-${String(video.timestamp.getMonth() + 1).padStart(2, '0')}`;
      monthMap.set(month, (monthMap.get(month) || 0) + 1);
    });

    const monthlyStats: MonthStats[] = Array.from(monthMap.entries())
      .map(([month, count]) => ({
        month,
        count,
      }))
      .sort((a, b) => a.month.localeCompare(b.month));

    // Date range
    const dates = this.parsedVideos.map(v => v.timestamp.getTime());
    const minDate = new Date(Math.min(...dates));
    const maxDate = new Date(Math.max(...dates));
    const daysDiff = Math.ceil((maxDate.getTime() - minDate.getTime()) / (1000 * 60 * 60 * 24));

    return {
      totalVideos: this.parsedVideos.length,
      uniqueChannels: channelMap.size,
      dateRange: {
        start: minDate,
        end: maxDate,
        days: daysDiff,
      },
      topChannel: channelStats[0] || { name: 'N/A', url: '', videoCount: 0 },
      channelStats,
      hourlyStats,
      dailyStats,
      monthlyStats,
      videos: this.parsedVideos,
    };
  }
}
