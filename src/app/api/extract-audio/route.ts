import { NextRequest, NextResponse } from 'next/server';

// Simple YouTube video info extractor without youtube-dl
// This is a basic implementation - in production, you'd want to use a proper service

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();
    
    if (!url) {
      return NextResponse.json(
        { error: 'YouTube URL is required' },
        { status: 400 }
      );
    }

    console.log('Extracting info from YouTube URL:', url);

    // Extract video ID from URL
    const videoId = extractVideoId(url);
    if (!videoId) {
      return NextResponse.json(
        { error: 'Invalid YouTube URL' },
        { status: 400 }
      );
    }

    try {
      // Try to get video info using YouTube oEmbed API (limited but free)
      const oembedResponse = await fetch(
        `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`
      );

      if (oembedResponse.ok) {
        const oembedData = await oembedResponse.json();
        
        // For demo purposes, return a placeholder audio URL
        // In a real implementation, you'd extract the actual audio stream
        return NextResponse.json({
          audioUrl: `/api/demo-audio?id=${videoId}`, // Placeholder audio endpoint
          title: oembedData.title,
          duration: 180, // Default duration since oEmbed doesn't provide it
          thumbnail: oembedData.thumbnail_url,
          uploader: oembedData.author_name,
        });
      }
    } catch (error) {
      console.warn('oEmbed API failed:', error);
    }

    // Fallback: Return basic info with demo audio
    return NextResponse.json({
      audioUrl: `/api/demo-audio?id=${videoId}`,
      title: `YouTube Video ${videoId}`,
      duration: 180,
      thumbnail: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
      uploader: 'YouTube',
    });

  } catch (error) {
    console.error('Error extracting audio info:', error);
    return NextResponse.json(
      { 
        error: 'Failed to extract audio info', 
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

function extractVideoId(url: string): string | null {
  const regexes = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /^([a-zA-Z0-9_-]{11})$/
  ];

  for (const regex of regexes) {
    const match = url.match(regex);
    if (match) return match[1];
  }
  return null;
}