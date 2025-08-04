import Providers from '@/components/layout/providers';
import { Toaster } from '@/components/ui/sonner';
import { fontVariables } from '@/lib/font';
import ThemeProvider from '@/components/layout/ThemeToggle/theme-provider';
import { cn } from '@/lib/utils';
import type { Metadata, Viewport } from 'next';
import { cookies } from 'next/headers';
import NextTopLoader from 'nextjs-toploader';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { ClerkProvider } from '@clerk/nextjs';
import { AuthSyncProvider } from '@/components/AuthSyncProvider';
import './globals.css';
import './theme.css';

const META_THEME_COLORS = {
  light: '#ffffff',
  dark: '#09090b'
};

export const metadata: Metadata = {
  title: 'TekPlay',
  description: 'Livestream music ordering app'
};

export const viewport: Viewport = {
  themeColor: META_THEME_COLORS.light
};

export default async function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const activeThemeValue = cookieStore.get('active_theme')?.value;
  const isScaled = activeThemeValue?.endsWith('-scaled');

  return (
    <html lang='en' suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || ((!('theme' in localStorage) || localStorage.theme === 'system') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.querySelector('meta[name="theme-color"]').setAttribute('content', '${META_THEME_COLORS.dark}')
                }
              } catch (_) {}
            `
          }}
        />
      </head>
      <body
        className={cn(
          'bg-background font-sans antialiased',
          activeThemeValue ? `theme-${activeThemeValue}` : '',
          isScaled ? 'theme-scaled' : '',
          fontVariables
        )}
      >
        <NextTopLoader showSpinner={false} />
        <ClerkProvider
          appearance={{
            elements: {
              formButtonPrimary:
                'bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600',
              card: 'bg-slate-900/95 border border-white/20 backdrop-blur-xl',
              headerTitle: 'text-white',
              headerSubtitle: 'text-white/70',
              socialButtonsBlockButton:
                'border border-white/20 bg-white/10 text-white hover:bg-white/20',
              formFieldLabel: 'text-white/90',
              formFieldInput: 'bg-white/10 border-white/20 text-white',
              footerActionText: 'text-white/70',
              footerActionLink: 'text-purple-400 hover:text-purple-300',
              dividerLine: 'bg-white/20',
              dividerText: 'text-white/60'
            }
          }}
        >
          <AuthSyncProvider>
            <NuqsAdapter>
              <ThemeProvider
                attribute='class'
                defaultTheme='system'
                enableSystem
                disableTransitionOnChange
                enableColorScheme
              >
                <Providers activeThemeValue={activeThemeValue as string}>
                  <Toaster />
                  {children}
                </Providers>
              </ThemeProvider>
            </NuqsAdapter>
          </AuthSyncProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
