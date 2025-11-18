'use client';

import React, { useState, useMemo } from 'react';
import { format } from 'date-fns';
import { Search, Music, User, Calendar } from 'lucide-react';
import { ParsedTrack } from '@/types/spotify';

interface TrackListProps {
  tracks: ParsedTrack[];
}

export default function TrackList({ tracks }: TrackListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'track' | 'artist'>('date');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 50;

  // Filter and sort tracks
  const filteredTracks = useMemo(() => {
    let filtered = tracks.filter(
      track =>
        track.trackName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        track.artistName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Sort
    filtered = [...filtered].sort((a, b) => {
      if (sortBy === 'date') {
        return b.timestamp.getTime() - a.timestamp.getTime();
      } else if (sortBy === 'track') {
        return a.trackName.localeCompare(b.trackName);
      } else {
        return a.artistName.localeCompare(b.artistName);
      }
    });

    return filtered;
  }, [tracks, searchTerm, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredTracks.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTracks = filteredTracks.slice(startIndex, endIndex);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleSort = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value as 'date' | 'track' | 'artist');
    setCurrentPage(1);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Listening History</h3>

      {/* Search and Sort */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search tracks or artists..."
            value={searchTerm}
            onChange={handleSearch}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
        <select
          value={sortBy}
          onChange={handleSort}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
        >
          <option value="date">Sort by Date</option>
          <option value="track">Sort by Track</option>
          <option value="artist">Sort by Artist</option>
        </select>
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-600 mb-4">
        Showing {startIndex + 1}-{Math.min(endIndex, filteredTracks.length)} of {filteredTracks.length} tracks
      </p>

      {/* Track list */}
      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {currentTracks.map((track, index) => (
          <div
            key={startIndex + index}
            className="p-4 bg-gray-50 rounded-lg hover:bg-green-50 transition-colors border border-gray-200"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <Music size={16} className="text-green-600" />
                  <h4 className="font-semibold text-gray-900">{track.trackName}</h4>
                </div>
                <div className="flex items-center space-x-2 mb-2">
                  <User size={14} className="text-gray-400" />
                  <p className="text-sm text-gray-600">{track.artistName}</p>
                </div>
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Calendar size={12} />
                    <span>{format(track.timestamp, 'MMM dd, yyyy - HH:mm')}</span>
                  </div>
                  <span>{track.minutesPlayed.toFixed(1)} minutes played</span>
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
            className="px-4 py-2 bg-green-600 text-white rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-green-700 transition-colors"
          >
            Previous
          </button>
          <span className="text-sm text-gray-600">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-green-600 text-white rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-green-700 transition-colors"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
