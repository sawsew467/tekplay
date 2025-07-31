import { NextRequest, NextResponse } from 'next/server';

// Demo audio endpoint that serves a placeholder audio file
// In a real implementation, this would serve the actual extracted audio

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const videoId = searchParams.get('id');

  // For demo purposes, redirect to a royalty-free audio file
  // You can replace this with actual audio extraction logic
  
  const demoAudioUrl = 'https://www.soundjay.com/misc/sounds/beep-07a.mp3';
  
  // Or serve a local demo file from public folder
  // return NextResponse.redirect(new URL('/demo-music.mp3', request.url));
  
  try {
    // Fetch the demo audio and pipe it through
    const audioResponse = await fetch(demoAudioUrl);
    
    if (!audioResponse.ok) {
      throw new Error('Demo audio not available');
    }

    const audioBuffer = await audioResponse.arrayBuffer();
    
    return new NextResponse(audioBuffer, {
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Length': audioBuffer.byteLength.toString(),
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (error) {
    console.error('Error serving demo audio:', error);
    
    // Return a simple beep sound as ultimate fallback
    return new NextResponse('Demo audio not available', {
      status: 404,
      headers: {
        'Content-Type': 'text/plain',
      },
    });
  }
}