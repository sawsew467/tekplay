export default function NowPlayingSkeleton() {
  return (
    <div className='animate-pulse space-y-4'>
      {/* Video Player Skeleton */}
      <div className='relative aspect-video w-full rounded-xl bg-white/10'>
        <div className='absolute inset-0 flex items-center justify-center'>
          <div className='h-12 w-12 rounded-full bg-white/20'></div>
        </div>
      </div>

      {/* Song Info Skeleton */}
      <div className='space-y-3'>
        <div>
          {/* Title skeleton */}
          <div className='mb-2 h-6 w-3/4 rounded bg-white/10'></div>

          {/* Channel info skeleton */}
          <div className='mb-1 flex items-center space-x-4'>
            <div className='h-4 w-32 rounded bg-white/10'></div>
            <div className='h-4 w-20 rounded bg-white/10'></div>
          </div>

          {/* Requester skeleton */}
          <div className='mb-2 h-4 w-40 rounded bg-white/10'></div>

          {/* Message skeleton */}
          <div className='rounded-lg border border-white/10 bg-white/5 p-3'>
            <div className='h-4 w-2/3 rounded bg-white/10'></div>
          </div>
        </div>

        {/* Progress bar skeleton */}
        <div className='space-y-2'>
          <div className='flex items-center justify-between'>
            <div className='h-4 w-12 rounded bg-white/10'></div>
            <div className='h-4 w-12 rounded bg-white/10'></div>
          </div>
          <div className='h-2 w-full rounded-full bg-white/10'></div>

          {/* Loading indicator */}
          <div className='flex items-center text-xs text-white/40'>
            <div className='mr-2 h-3 w-3 animate-spin rounded-full border border-white/20 border-t-purple-400'></div>
            <div className='h-3 w-28 rounded bg-white/10'></div>
          </div>
        </div>

        {/* Controls skeleton */}
        <div className='flex items-center justify-between'>
          <div className='flex items-center space-x-2'>
            {/* Play button */}
            <div className='h-8 w-16 rounded bg-white/10'></div>
            {/* Skip button */}
            <div className='h-8 w-14 rounded bg-white/10'></div>
            {/* Repeat button */}
            <div className='h-8 w-20 rounded bg-white/10'></div>
            {/* Shuffle button */}
            <div className='h-8 w-12 rounded bg-white/10'></div>
          </div>
          {/* Song request button */}
          <div className='h-8 w-24 rounded bg-white/10'></div>
        </div>
      </div>
    </div>
  );
}
