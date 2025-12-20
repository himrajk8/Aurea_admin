
'use client'

import type { Metadata } from 'next';
import { usePathname } from 'next/navigation';
import './globals.css';
import { Toaster } from '@/components/ui/toaster'
import { SidebarProvider } from '@/components/ui/sidebar';
import { ThemeProvider } from '@/components/theme-provider';
import { AppShell } from '@/components/app-shell';
import { SearchProvider } from '@/context/SearchContext';
import { DataProvider } from '@/context/DataContext';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const showAppShell = pathname !== '/login';

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <DataProvider>
            <SearchProvider>
              {showAppShell ? (
                <SidebarProvider defaultOpen>
                  <AppShell>
                    {children}
                  </AppShell>
                </SidebarProvider>
              ) : (
                children
              )}
            </SearchProvider>
          </DataProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
