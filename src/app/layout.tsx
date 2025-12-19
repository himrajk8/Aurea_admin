import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster'
import { SidebarProvider } from '@/components/ui/sidebar';
import { ThemeProvider } from '@/components/theme-provider';
import { AppShell } from '@/components/app-shell';
import { SearchProvider } from '@/context/SearchContext';

export const metadata: Metadata = {
  title: 'AdminPro',
  description: 'A professional e-commerce admin dashboard for managing an online store.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <SearchProvider>
            <SidebarProvider defaultOpen>
              <AppShell>
                {children}
              </AppShell>
            </SidebarProvider>
          </SearchProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
