# Mediafy - Spotify & YouTube Analytics

A comprehensive web application that analyzes and visualizes your Spotify listening history and YouTube watch history. Built with Next.js, all data processing happens client-side in your browser - your data never leaves your device.

## Features

### Spotify Analytics
- **Streaming Statistics**: Total streams, unique artists, unique tracks, listening time
- **Top Content**: Most-played artists and tracks with play counts
- **Visual Charts**:
  - Monthly listening timeline
  - Hourly listening patterns (24-hour breakdown)
  - Weekly listening patterns (day of week)
  - Top 10 artists bar chart
  - Artist distribution pie chart
  - Complete artist and track rankings
- **Track History**: Searchable, sortable, paginated list of all streams
- **Export**: Download your analysis as JSON

### YouTube Analytics
- **Viewing Statistics**: Total videos watched, unique channels, date range
- **Top Content**: Most-watched channels with video counts
- **Visual Charts**:
  - Monthly watching timeline
  - Hourly watching patterns (24-hour breakdown)
  - Weekly watching patterns (day of week)
  - Top 10 channels bar chart
  - Channel distribution pie chart
  - Complete channel ranking with links
- **Watch History**: Searchable, sortable, paginated list of all videos
- **Export**: Download your analysis as JSON

### Privacy & Security
- **100% Client-Side**: All processing happens in your browser
- **No Uploads**: Your data files never leave your device
- **No Tracking**: Zero analytics, cookies, or data collection
- **No Storage**: Data is cleared on page refresh
- **Open Source**: Fully auditable code

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd mediafy
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## How to Get Your Data

### Spotify Data

1. Go to [Spotify Privacy Settings](https://www.spotify.com/account/privacy/)
2. Scroll down and click "Request" under "Extended streaming history"
3. Wait for an email from Spotify (can take up to 30 days)
4. Download and extract the ZIP file
5. Upload any `StreamingHistory_music_*.json` file to Mediafy

**Note**: The extended streaming history provides more detailed data than the standard account data export.

### YouTube Data

1. Go to [Google Takeout](https://takeout.google.com/)
2. Click "Deselect all" then select only "YouTube and YouTube Music"
3. Click "All YouTube data included" and select only "history"
4. Click "Multiple formats" and choose either JSON or HTML format
5. Click "Next step" and create your export
6. Download and extract the ZIP file
7. Upload `watch-history.json` or `watch-history.html` to Mediafy

## Technology Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 15** | React framework with App Router |
| **TypeScript** | Type safety and developer experience |
| **Tailwind CSS** | Responsive styling and design |
| **Recharts** | Interactive charts and visualizations |
| **date-fns** | Date formatting and manipulation |
| **Lucide React** | Beautiful icon library |

## Project Structure

```
mediafy/
├── app/
│   ├── page.tsx          # Main dashboard with all logic
│   ├── layout.tsx        # Root HTML layout
│   └── globals.css       # Global styles and Tailwind
│
├── components/
│   ├── FileUpload.tsx    # Dual upload interface
│   ├── StatCard.tsx      # Reusable metric cards
│   ├── SpotifyCharts.tsx # Spotify visualizations
│   ├── YouTubeCharts.tsx # YouTube visualizations
│   ├── TrackList.tsx     # Spotify track history
│   └── VideoList.tsx     # YouTube watch history
│
├── lib/
│   ├── spotifyParser.ts  # Spotify data parser
│   └── youtubeParser.ts  # YouTube data parser
│
├── types/
│   ├── spotify.ts        # Spotify TypeScript types
│   └── youtube.ts        # YouTube TypeScript types
│
└── Config files:
    ├── package.json      # Dependencies
    ├── tsconfig.json     # TypeScript config
    ├── tailwind.config.js
    ├── postcss.config.js
    └── next.config.js
```

## Building for Production

```bash
npm run build
npm start
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect Next.js and configure the build
5. Click "Deploy"

### Other Platforms

Mediafy can also be deployed to:
- Netlify
- Railway
- AWS Amplify
- Cloudflare Pages
- Any static hosting service

## What You Can Learn

### About Your Spotify Listening
- How many songs you've streamed over time
- Your most-listened artists and tracks
- What times of day you listen most
- Which days of the week you listen most
- Listening trends over months/years
- Total listening time in hours
- Discovery of new vs. familiar artists

### About Your YouTube Watching
- How many videos you've watched
- Your favorite channels and creators
- What times of day you watch most
- Which days of the week you watch most
- Viewing trends over months/years
- Channel diversity and preferences
- Complete searchable watch history

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Adding New Features

1. **New Chart Type**: Add to `SpotifyCharts.tsx` or `YouTubeCharts.tsx`
2. **New Statistic**: Modify parsers in `lib/` and add to dashboard
3. **New Data Source**: Create new parser in `lib/` and add upload option

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

## Troubleshooting

### "Failed to parse" errors
- Ensure you're uploading the correct file format
- Check that the file isn't corrupted
- For Spotify: Use extended streaming history files
- For YouTube: Use watch-history.json or watch-history.html

### Charts not rendering
- Clear your browser cache
- Try a different browser
- Ensure JavaScript is enabled

### Large files taking too long
- This is normal for extensive histories (10,000+ entries)
- The browser needs time to process everything
- Wait a few seconds and the dashboard will appear

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## License

ISC License - Feel free to use this project for personal or commercial purposes.

## Privacy Statement

Mediafy is designed with privacy as the top priority:
- No backend server or database
- No data transmission over the network
- No cookies, tracking, or analytics
- All computation happens in your browser
- Data is discarded on page refresh

Your media consumption habits are personal. This tool helps you understand them without compromising your privacy.

## Support

For issues, questions, or feedback:
- Open an issue on GitHub
- Check existing issues for solutions
- Read the troubleshooting section above

## Acknowledgments

- Inspired by various data visualization projects
- Built with amazing open-source libraries
- Designed for privacy-conscious users

---

**Made with ❤️ for music and video enthusiasts who value their privacy**
