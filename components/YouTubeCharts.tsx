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
import { YouTubeAnalyzedData } from '@/types/youtube';
import { TrendingUp, ExternalLink } from 'lucide-react';

interface YouTubeChartsProps {
  data: YouTubeAnalyzedData;
}

const COLORS = ['#FF0000', '#CC0000', '#AA0000', '#880000', '#660000', '#440000', '#ef4444', '#dc2626'];

export default function YouTubeCharts({ data }: YouTubeChartsProps) {
  const [showAllChannels, setShowAllChannels] = useState(false);

  // Format hour data
  const hourData = data.hourlyStats.map(stat => ({
    hour: `${stat.hour}:00`,
    videos: stat.count,
  }));

  // Format day data
  const dayData = data.dailyStats;

  // Format month data
  const monthData = data.monthlyStats;

  // Top channels (for bar chart)
  const topChannelsData = data.channelStats.slice(0, 10);

  // Channels pie chart (top 8 + others)
  const pieChannelsData = data.channelStats.slice(0, 8);
  const othersCount = data.channelStats.slice(8).reduce((sum, channel) => sum + channel.videoCount, 0);
  if (othersCount > 0) {
    pieChannelsData.push({ name: 'Others', url: '', videoCount: othersCount });
  }

  return (
    <div className="space-y-8">
      {/* Monthly Timeline */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Watching Timeline</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" angle={-45} textAnchor="end" height={80} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="count" stroke="#FF0000" strokeWidth={2} name="Videos" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Hourly Activity */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Hourly Watching Pattern</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={hourData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="hour" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="videos" fill="#FF0000" name="Videos" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Weekly Pattern */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Weekly Watching Pattern</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={dayData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#CC0000" name="Videos" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Top 10 Channels - Bar Chart */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Top 10 Channels</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={topChannelsData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="name" type="category" width={150} />
            <Tooltip />
            <Bar dataKey="videoCount" fill="#AA0000" name="Videos" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Channel Distribution - Pie Chart */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Channel Distribution</h3>
        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie
              data={pieChannelsData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={(entry) => `${entry.name}: ${((entry.videoCount / data.totalVideos) * 100).toFixed(1)}%`}
              outerRadius={120}
              fill="#8884d8"
              dataKey="videoCount"
            >
              {pieChannelsData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* All Channels Ranking */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Channel Ranking</h3>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {(showAllChannels ? data.channelStats : data.channelStats.slice(0, 20)).map((channel, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-red-50 transition-colors"
            >
              <div className="flex items-center space-x-3 flex-1">
                <span className="text-sm font-semibold text-gray-500 w-8">#{index + 1}</span>
                <a
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-gray-900 hover:text-red-600 flex items-center space-x-2"
                >
                  <span>{channel.name}</span>
                  <ExternalLink size={14} />
                </a>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1 text-red-600">
                  <TrendingUp size={16} />
                  <span className="font-semibold">{channel.videoCount} videos</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        {data.channelStats.length > 20 && (
          <button
            onClick={() => setShowAllChannels(!showAllChannels)}
            className="mt-4 w-full py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            {showAllChannels ? 'Show Less' : `Show All ${data.channelStats.length} Channels`}
          </button>
        )}
      </div>
    </div>
  );
}
