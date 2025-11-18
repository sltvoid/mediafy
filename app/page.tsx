'use client';

import React, { useState } from 'react';
import FileUpload from '@/components/FileUpload';
import StatCard from '@/components/StatCard';
import SpotifyCharts from '@/components/SpotifyCharts';
import YouTubeCharts from '@/components/YouTubeCharts';
import TrackList from '@/components/TrackList';
import VideoList from '@/components/VideoList';
import { SpotifyDataParser } from '@/lib/spotifyParser';
import { YouTubeDataParser } from '@/lib/youtubeParser';
import { SpotifyAnalyzedData } from '@/types/spotify';
import { YouTubeAnalyzedData } from '@/types/youtube';
import {
  Music,
  Video,
  TrendingUp,
  Calendar,
  Clock,
  Users,
  Download,
  RefreshCw,
  Loader,
} from 'lucide-react';

type DataState = {
  spotify: SpotifyAnalyzedData | null;
  youtube: YouTubeAnalyzedData | null;
};

export default function Home() {
  const [data, setData] = useState<DataState>({ spotify: null, youtube: null });
  const [loading, setLoading] = useState({ spotify: false, youtube: false });
  const [error, setError] = useState({ spotify: '', youtube: '' });

  const handleFileSelect = async (file: File, type: 'spotify' | 'youtube') => {
    setLoading(prev => ({ ...prev, [type]: true }));
    setError(prev => ({ ...prev, [type]: '' }));

    try {
      const content = await file.text();

      if (type === 'spotify') {
        const parser = new SpotifyDataParser();
        parser.parseJSON(content);
        const analyzedData = parser.analyze();
        setData(prev => ({ ...prev, spotify: analyzedData }));
      } else {
        const parser = new YouTubeDataParser();

        if (file.name.endsWith('.json')) {
          parser.parseJSON(content);
        } else if (file.name.endsWith('.html')) {
          parser.parseHTML(content);
        } else {
          throw new Error('Unsupported file format. Please use .json or .html files.');
        }

        const analyzedData = parser.analyze();
        setData(prev => ({ ...prev, youtube: analyzedData }));
      }
    } catch (err) {
      setError(prev => ({
        ...prev,
        [type]: err instanceof Error ? err.message : 'Failed to process file',
      }));
    } finally {
      setLoading(prev => ({ ...prev, [type]: false }));
    }
  };

  const handleExport = (type: 'spotify' | 'youtube') => {
    const dataToExport = type === 'spotify' ? data.spotify : data.youtube;
    if (!dataToExport) return;

    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${type}-analysis-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleReset = (type: 'spotify' | 'youtube') => {
    setData(prev => ({ ...prev, [type]: null }));
    setError(prev => ({ ...prev, [type]: '' }));
  };

  const hasData = data.spotify || data.youtube;

  if (!hasData) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
        <FileUpload onFileSelect={handleFileSelect} />

        {(error.spotify || error.youtube) && (
          <div className="max-w-5xl mx-auto mt-8">
            {error.spotify && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                <p className="text-red-800 font-semibold">Spotify Error:</p>
                <p className="text-red-600">{error.spotify}</p>
              </div>
            )}
            {error.youtube && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-800 font-semibold">YouTube Error:</p>
                <p className="text-red-600">{error.youtube}</p>
              </div>
            )}
          </div>
        )}

        {(loading.spotify || loading.youtube) && (
          <div className="max-w-5xl mx-auto mt-8 text-center">
            <Loader className="animate-spin mx-auto mb-4" size={48} />
            <p className="text-gray-600">Processing your data...</p>
          </div>
        )}
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Mediafy Analytics Dashboard</h1>
          <p className="text-lg text-gray-600">
            Your personalized insights from Spotify and YouTube
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 justify-center mb-8">
          {data.spotify && (
            <>
              <button
                onClick={() => handleExport('spotify')}
                className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-md"
              >
                <Download size={20} />
                <span>Export Spotify Data</span>
              </button>
              <button
                onClick={() => handleReset('spotify')}
                className="flex items-center space-x-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors shadow-md"
              >
                <RefreshCw size={20} />
                <span>Reset Spotify</span>
              </button>
            </>
          )}
          {data.youtube && (
            <>
              <button
                onClick={() => handleExport('youtube')}
                className="flex items-center space-x-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors shadow-md"
              >
                <Download size={20} />
                <span>Export YouTube Data</span>
              </button>
              <button
                onClick={() => handleReset('youtube')}
                className="flex items-center space-x-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors shadow-md"
              >
                <RefreshCw size={20} />
                <span>Reset YouTube</span>
              </button>
            </>
          )}
        </div>

        {/* Spotify Section */}
        {data.spotify && (
          <div className="mb-12">
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-6 mb-8 shadow-lg">
              <h2 className="text-3xl font-bold text-white flex items-center space-x-3">
                <Music size={32} />
                <span>Spotify Analytics</span>
              </h2>
            </div>

            {/* Spotify Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatCard
                title="Total Streams"
                value={data.spotify.totalStreams.toLocaleString()}
                icon={Music}
                color="green"
              />
              <StatCard
                title="Unique Artists"
                value={data.spotify.uniqueArtists.toLocaleString()}
                icon={Users}
                color="blue"
              />
              <StatCard
                title="Listening Time"
                value={`${Math.round(data.spotify.totalMinutes / 60).toLocaleString()}h`}
                icon={Clock}
                color="purple"
              />
              <StatCard
                title="Top Artist"
                value={data.spotify.topArtist.name.length > 20
                  ? data.spotify.topArtist.name.substring(0, 20) + '...'
                  : data.spotify.topArtist.name}
                icon={TrendingUp}
                color="orange"
              />
            </div>

            {/* Date Range */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-8">
              <div className="flex items-center space-x-2 text-green-900">
                <Calendar size={20} />
                <p className="font-semibold">
                  Data from {data.spotify.dateRange.start.toLocaleDateString()} to{' '}
                  {data.spotify.dateRange.end.toLocaleDateString()} ({data.spotify.dateRange.days} days)
                </p>
              </div>
            </div>

            {/* Spotify Charts */}
            <SpotifyCharts data={data.spotify} />

            {/* Spotify Track List */}
            <div className="mt-8">
              <TrackList tracks={data.spotify.tracks} />
            </div>
          </div>
        )}

        {/* YouTube Section */}
        {data.youtube && (
          <div className="mb-12">
            <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-lg p-6 mb-8 shadow-lg">
              <h2 className="text-3xl font-bold text-white flex items-center space-x-3">
                <Video size={32} />
                <span>YouTube Analytics</span>
              </h2>
            </div>

            {/* YouTube Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatCard
                title="Total Videos"
                value={data.youtube.totalVideos.toLocaleString()}
                icon={Video}
                color="red"
              />
              <StatCard
                title="Unique Channels"
                value={data.youtube.uniqueChannels.toLocaleString()}
                icon={Users}
                color="blue"
              />
              <StatCard
                title="Date Range"
                value={`${data.youtube.dateRange.days} days`}
                icon={Calendar}
                color="purple"
              />
              <StatCard
                title="Top Channel"
                value={data.youtube.topChannel.name.length > 20
                  ? data.youtube.topChannel.name.substring(0, 20) + '...'
                  : data.youtube.topChannel.name}
                icon={TrendingUp}
                color="pink"
              />
            </div>

            {/* Date Range */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
              <div className="flex items-center space-x-2 text-red-900">
                <Calendar size={20} />
                <p className="font-semibold">
                  Data from {data.youtube.dateRange.start.toLocaleDateString()} to{' '}
                  {data.youtube.dateRange.end.toLocaleDateString()} ({data.youtube.dateRange.days} days)
                </p>
              </div>
            </div>

            {/* YouTube Charts */}
            <YouTubeCharts data={data.youtube} />

            {/* YouTube Video List */}
            <div className="mt-8">
              <VideoList videos={data.youtube.videos} />
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center mt-12 py-8 border-t border-gray-200">
          <p className="text-gray-600">
            All processing happens in your browser. Your data never leaves your device.
          </p>
        </footer>
      </div>
    </main>
  );
}
