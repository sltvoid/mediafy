'use client';

import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { SpotifyAnalyzedData } from '@/types/spotify';
import { TrendingUp, ExternalLink } from 'lucide-react';

interface SpotifyChartsProps {
  data: SpotifyAnalyzedData;
}

const COLORS = ['#1DB954', '#1ed760', '#169c46', '#117a37', '#0d5e2a', '#084a1f', '#22c55e', '#16a34a'];

export default function SpotifyCharts({ data }: SpotifyChartsProps) {
  const [showAllArtists, setShowAllArtists] = useState(false);
  const [showAllTracks, setShowAllTracks] = useState(false);

  // Format hour data
  const hourData = data.hourlyStats.map(stat => ({
    hour: `${stat.hour}:00`,
    streams: stat.count,
  }));

  // Format day data
  const dayData = data.dailyStats;

  // Format month data
  const monthData = data.monthlyStats;

  // Top artists (for bar chart)
  const topArtistsData = data.artistStats.slice(0, 10);

  // Artists pie chart (top 8 + others)
  const pieArtistsData = data.artistStats.slice(0, 8);
  const othersCount = data.artistStats.slice(8).reduce((sum, artist) => sum + artist.playCount, 0);
  if (othersCount > 0) {
    pieArtistsData.push({ name: 'Others', playCount: othersCount, totalMinutes: 0 });
  }

  return (
    <div className="space-y-8">
      {/* Monthly Timeline */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Listening Timeline</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" angle={-45} textAnchor="end" height={80} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="count" stroke="#1DB954" strokeWidth={2} name="Streams" />
            <Line type="monotone" dataKey="minutes" stroke="#1ed760" strokeWidth={2} name="Minutes" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Hourly Activity */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Hourly Listening Pattern</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={hourData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="hour" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="streams" fill="#1DB954" name="Streams" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Weekly Pattern */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Weekly Listening Pattern</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={dayData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#1ed760" name="Streams" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Top 10 Artists - Bar Chart */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Top 10 Artists</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={topArtistsData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="name" type="category" width={150} />
            <Tooltip />
            <Bar dataKey="playCount" fill="#169c46" name="Streams" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Artist Distribution - Pie Chart */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Artist Distribution</h3>
        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie
              data={pieArtistsData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={(entry) => `${entry.name}: ${((entry.playCount / data.totalStreams) * 100).toFixed(1)}%`}
              outerRadius={120}
              fill="#8884d8"
              dataKey="playCount"
            >
              {pieArtistsData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* All Artists Ranking */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Artist Ranking</h3>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {(showAllArtists ? data.artistStats : data.artistStats.slice(0, 20)).map((artist, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-green-50 transition-colors"
            >
              <div className="flex items-center space-x-3 flex-1">
                <span className="text-sm font-semibold text-gray-500 w-8">#{index + 1}</span>
                <span className="font-medium text-gray-900">{artist.name}</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="flex items-center space-x-1 text-green-600">
                    <TrendingUp size={16} />
                    <span className="font-semibold">{artist.playCount} streams</span>
                  </div>
                  <span className="text-xs text-gray-500">{artist.totalMinutes} minutes</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        {data.artistStats.length > 20 && (
          <button
            onClick={() => setShowAllArtists(!showAllArtists)}
            className="mt-4 w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            {showAllArtists ? 'Show Less' : `Show All ${data.artistStats.length} Artists`}
          </button>
        )}
      </div>

      {/* Top Tracks Ranking */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Top Tracks</h3>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {(showAllTracks ? data.trackStats : data.trackStats.slice(0, 20)).map((track, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-green-50 transition-colors"
            >
              <div className="flex items-center space-x-3 flex-1">
                <span className="text-sm font-semibold text-gray-500 w-8">#{index + 1}</span>
                <div>
                  <div className="font-medium text-gray-900">{track.trackName}</div>
                  <div className="text-sm text-gray-600">{track.artistName}</div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="flex items-center space-x-1 text-green-600">
                    <TrendingUp size={16} />
                    <span className="font-semibold">{track.playCount} plays</span>
                  </div>
                  <span className="text-xs text-gray-500">{track.totalMinutes} minutes</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        {data.trackStats.length > 20 && (
          <button
            onClick={() => setShowAllTracks(!showAllTracks)}
            className="mt-4 w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            {showAllTracks ? 'Show Less' : `Show All ${data.trackStats.length} Tracks`}
          </button>
        )}
      </div>
    </div>
  );
}
