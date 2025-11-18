'use client';

import React from 'react';
import { Upload, FileJson, Music, Video } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File, type: 'spotify' | 'youtube') => void;
}

export default function FileUpload({ onFileSelect }: FileUploadProps) {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>, type: 'spotify' | 'youtube') => {
    const file = event.target.files?.[0];
    if (file) {
      onFileSelect(file, type);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>, type: 'spotify' | 'youtube') => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      onFileSelect(file, type);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Mediafy Analytics</h1>
        <p className="text-lg text-gray-600">
          Analyze and visualize your Spotify and YouTube data - all processing happens in your browser
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Spotify Upload */}
        <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-gray-200">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <Music size={32} className="text-green-600" />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-center mb-4 text-gray-900">Spotify Analytics</h2>

          <div
            onDrop={(e) => handleDrop(e, 'spotify')}
            onDragOver={handleDragOver}
            className="border-2 border-dashed border-green-300 rounded-lg p-8 text-center hover:border-green-500 hover:bg-green-50 transition-all cursor-pointer"
          >
            <input
              type="file"
              accept=".json"
              onChange={(e) => handleFileChange(e, 'spotify')}
              className="hidden"
              id="spotify-upload"
            />
            <label htmlFor="spotify-upload" className="cursor-pointer">
              <Upload size={48} className="mx-auto mb-4 text-green-600" />
              <p className="text-lg font-semibold text-gray-700 mb-2">
                Drop your Spotify data here
              </p>
              <p className="text-sm text-gray-500 mb-2">or click to browse</p>
              <FileJson size={24} className="mx-auto text-gray-400" />
              <p className="text-xs text-gray-400 mt-2">Accepts: .json files</p>
            </label>
          </div>

          <div className="mt-6 bg-green-50 rounded-lg p-4">
            <h3 className="font-semibold text-sm text-green-900 mb-2">How to get your Spotify data:</h3>
            <ol className="text-sm text-green-800 space-y-1 list-decimal list-inside">
              <li>Go to Spotify Privacy Settings</li>
              <li>Request "Extended streaming history"</li>
              <li>Wait for email (can take up to 30 days)</li>
              <li>Download and extract the ZIP file</li>
              <li>Upload any StreamingHistory_music_*.json file</li>
            </ol>
          </div>
        </div>

        {/* YouTube Upload */}
        <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-gray-200">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
              <Video size={32} className="text-red-600" />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-center mb-4 text-gray-900">YouTube Analytics</h2>

          <div
            onDrop={(e) => handleDrop(e, 'youtube')}
            onDragOver={handleDragOver}
            className="border-2 border-dashed border-red-300 rounded-lg p-8 text-center hover:border-red-500 hover:bg-red-50 transition-all cursor-pointer"
          >
            <input
              type="file"
              accept=".json,.html"
              onChange={(e) => handleFileChange(e, 'youtube')}
              className="hidden"
              id="youtube-upload"
            />
            <label htmlFor="youtube-upload" className="cursor-pointer">
              <Upload size={48} className="mx-auto mb-4 text-red-600" />
              <p className="text-lg font-semibold text-gray-700 mb-2">
                Drop your YouTube data here
              </p>
              <p className="text-sm text-gray-500 mb-2">or click to browse</p>
              <FileJson size={24} className="mx-auto text-gray-400" />
              <p className="text-xs text-gray-400 mt-2">Accepts: .json or .html files</p>
            </label>
          </div>

          <div className="mt-6 bg-red-50 rounded-lg p-4">
            <h3 className="font-semibold text-sm text-red-900 mb-2">How to get your YouTube data:</h3>
            <ol className="text-sm text-red-800 space-y-1 list-decimal list-inside">
              <li>Go to Google Takeout</li>
              <li>Deselect all, then select only YouTube</li>
              <li>Click "Multiple formats" and choose JSON or HTML</li>
              <li>Download and extract the ZIP file</li>
              <li>Upload watch-history.json or watch-history.html</li>
            </ol>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-8">
        <h3 className="font-semibold text-blue-900 mb-2 flex items-center">
          <span className="mr-2">🔒</span> Your Privacy is Protected
        </h3>
        <p className="text-sm text-blue-800">
          All data processing happens entirely in your browser. Your files are never uploaded to any server.
          The data stays on your device and is cleared when you refresh the page.
        </p>
      </div>
    </div>
  );
}
