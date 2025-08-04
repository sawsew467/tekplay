'use client';

import { SignIn } from '@clerk/nextjs';
import Link from 'next/link';

export default function DashboardLoginPage() {
  return (
    <div className='flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900'>
      <div className='w-full max-w-md'>
        <div className='mb-8 text-center'>
          <h1 className='mb-2 text-3xl font-bold text-white'>
            Admin Dashboard
          </h1>
          <p className='text-white/70'>Administrative Access Only</p>
        </div>

        <SignIn
          afterSignInUrl='/dashboard/overview'
          afterSignUpUrl='/dashboard/overview'
          appearance={{
            elements: {
              formButtonPrimary:
                'bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600',
              card: 'bg-slate-900/95 border border-white/20 backdrop-blur-xl',
              headerTitle: 'text-white',
              headerSubtitle: 'text-white/70',
              socialButtonsBlockButton: 'display: none !important', // Hide Google login completely
              socialButtonsBlock: 'display: none !important',
              socialButtons: 'display: none !important',
              formFieldLabel: 'text-white/90',
              formFieldInput: 'bg-white/10 border-white/20 text-white',
              footerActionText: 'display: none !important', // Hide sign up
              footerActionLink: 'display: none !important',
              footerAction: 'display: none !important',
              footer: 'display: none !important',
              dividerLine: 'display: none !important',
              dividerText: 'display: none !important'
            }
          }}
        />

        <div className='mt-6 text-center'>
          <Link
            href='/'
            className='text-sm text-purple-400 hover:text-purple-300'
          >
            ← Back to Home
          </Link>
        </div>

        <div className='mt-4 text-center text-xs text-white/40'>
          Email/Password authentication only
        </div>
      </div>
    </div>
  );
}
