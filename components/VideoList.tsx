'use client';

import React, { useState, useMemo } from 'react';
import { format } from 'date-fns';
import { Search, Video, User, Calendar, ExternalLink } from 'lucide-react';
import { ParsedVideo } from '@/types/youtube';

interface VideoListProps {
  videos: ParsedVideo[];
}

export default function VideoList({ videos }: VideoListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'title' | 'channel'>('date');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 50;

  // Filter and sort videos
  const filteredVideos = useMemo(() => {
    let filtered = videos.filter(
      video =>
        video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        video.channelName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Sort
    filtered = [...filtered].sort((a, b) => {
      if (sortBy === 'date') {
        return b.timestamp.getTime() - a.timestamp.getTime();
      } else if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      } else {
        return a.channelName.localeCompare(b.channelName);
      }
    });

    return filtered;
  }, [videos, searchTerm, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredVideos.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentVideos = filteredVideos.slice(startIndex, endIndex);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleSort = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value as 'date' | 'title' | 'channel');
    setCurrentPage(1);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Watch History</h3>

      {/* Search and Sort */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search videos or channels..."
            value={searchTerm}
            onChange={handleSearch}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          />
        </div>
        <select
          value={sortBy}
          onChange={handleSort}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
        >
          <option value="date">Sort by Date</option>
          <option value="title">Sort by Title</option>
          <option value="channel">Sort by Channel</option>
        </select>
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-600 mb-4">
        Showing {startIndex + 1}-{Math.min(endIndex, filteredVideos.length)} of {filteredVideos.length} videos
      </p>

      {/* Video list */}
      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {currentVideos.map((video, index) => (
          <div
            key={startIndex + index}
            className="p-4 bg-gray-50 rounded-lg hover:bg-red-50 transition-colors border border-gray-200"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <Video size={16} className="text-red-600" />
                  <a
                    href={video.titleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-gray-900 hover:text-red-600 flex items-center space-x-2"
                  >
                    <span>{video.title}</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
                <div className="flex items-center space-x-2 mb-2">
                  <User size={14} className="text-gray-400" />
                  <a
                    href={video.channelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-600 hover:text-red-600"
                  >
                    {video.channelName}
                  </a>
                </div>
                <div className="flex items-center space-x-1 text-xs text-gray-500">
                  <Calendar size={12} />
                  <span>{format(video.timestamp, 'MMM dd, yyyy - HH:mm')}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-red-600 text-white rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-red-700 transition-colors"
          >
            Previous
          </button>
          <span className="text-sm text-gray-600">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-red-600 text-white rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-red-700 transition-colors"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
