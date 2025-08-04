# Backend YouTube Audio Extractor Service

## Cách 1: Express.js + youtube-dl-exec

### 1. Cài đặt dependencies:

```bash
npm init -y
npm install express cors youtube-dl-exec dotenv
npm install -D nodemon @types/express
```

### 2. Tạo file `server.js`:

```javascript
const express = require('express');
const cors = require('cors');
const youtubedl = require('youtube-dl-exec');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Extract audio from YouTube URL
app.post('/extract-audio', async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'YouTube URL is required' });
    }

    console.log('Extracting audio from:', url);

    // Get video info and audio stream URL
    const output = await youtubedl(url, {
      dumpSingleJson: true,
      noCheckCertificates: true,
      noWarnings: true,
      preferFreeFormats: true,
      addHeader: ['referer:youtube.com', 'user-agent:googlebot'],
      format: 'bestaudio/best'
    });

    // Find best audio format
    const audioFormat =
      output.formats?.find(
        (format) => format.acodec !== 'none' && format.vcodec === 'none'
      ) || output.formats?.[0];

    if (!audioFormat) {
      throw new Error('No audio format found');
    }

    res.json({
      audioUrl: audioFormat.url,
      title: output.title,
      duration: output.duration,
      thumbnail: output.thumbnail,
      uploader: output.uploader
    });
  } catch (error) {
    console.error('Error extracting audio:', error);
    res.status(500).json({
      error: 'Failed to extract audio',
      details: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`YouTube Extractor API running on port ${PORT}`);
});
```

### 3. Chạy service:

```bash
# Terminal 1: Start backend
node server.js

# Terminal 2: Start Next.js app
npm run dev
```

## Cách 2: Next.js API Route

### Tạo file `src/app/api/extract-audio/route.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server';
import youtubedl from 'youtube-dl-exec';

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json(
        { error: 'YouTube URL is required' },
        { status: 400 }
      );
    }

    const output = await youtubedl(url, {
      dumpSingleJson: true,
      noCheckCertificates: true,
      noWarnings: true,
      preferFreeFormats: true,
      format: 'bestaudio/best'
    });

    const audioFormat =
      output.formats?.find(
        (format) => format.acodec !== 'none' && format.vcodec === 'none'
      ) || output.formats?.[0];

    if (!audioFormat) {
      throw new Error('No audio format found');
    }

    return NextResponse.json({
      audioUrl: audioFormat.url,
      title: output.title,
      duration: output.duration,
      thumbnail: output.thumbnail
    });
  } catch (error) {
    console.error('Error extracting audio:', error);
    return NextResponse.json(
      { error: 'Failed to extract audio' },
      { status: 500 }
    );
  }
}
```

## Cách 3: Sử dụng Docker với yt-dlp

### Dockerfile:

```dockerfile
FROM node:18-alpine

# Install yt-dlp
RUN apk add --no-cache python3 py3-pip
RUN pip3 install yt-dlp

WORKDIR /app
COPY package*.json ./
RUN npm install

COPY . .
EXPOSE 3001

CMD ["node", "server.js"]
```

## Environment Variables

### Thêm vào `.env.local`:

```
NEXT_PUBLIC_YOUTUBE_DL_API=http://localhost:3001
```

## Lưu ý quan trọng:

1. **YouTube ToS**: Việc trích xuất audio từ YouTube có thể vi phạm Terms of Service
2. **Rate Limiting**: YouTube có thể chặn IP nếu request quá nhiều
3. **CORS**: Cần cấu hình CORS đúng cách
4. **Caching**: Nên cache audio URLs để tránh request nhiều lần
5. **Error Handling**: Cần xử lý lỗi khi YouTube thay đổi API

## Alternatives:

1. **Spotify Web Playback SDK**: Cho Spotify
2. **SoundCloud API**: Cho SoundCloud
3. **YouTube Music API**: Chính thức nhưng phức tạp
4. **Audio hosting**: Upload audio files lên CDN riêng
