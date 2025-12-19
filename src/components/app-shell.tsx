
'use client'

import React from 'react';
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from '@/components/ui/sidebar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Home,
  Package,
  ShoppingCart,
  Users,
  Search,
  LogOut,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { ThemeToggle } from './theme-toggle'
import { useSearch } from '@/context/SearchContext';
import { useToast } from '@/hooks/use-toast';

const navItems = [
  { href: '/', icon: Home, label: 'Dashboard' },
  { href: '/orders', icon: ShoppingCart, label: 'Orders', badge: '6' },
  { href: '/products', icon: Package, label: 'Products' },
  { href: '/users', icon: Users, label: 'Users' },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { searchQuery, setSearchQuery } = useSearch();
  const { toggleSidebar } = useSidebar();
  const { toast } = useToast();

  const handleLogout = () => {
    toast({
      title: 'Coming Soon!',
      description: 'Logout functionality is not yet implemented.',
    });
  };

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <Sidebar className="hidden border-r bg-sidebar text-sidebar-foreground md:block">
        <SidebarHeader className="p-4">
          <button onClick={toggleSidebar} className="flex items-center gap-2 text-xl font-semibold">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6 text-primary"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
            </svg>
            <span>AdminPro</span>
          </button>
        </SidebarHeader>
        <SidebarContent className="p-2">
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                    {item.badge && (
                      <Badge variant="secondary" className="ml-auto !text-foreground">
                        {item.badge}
                      </Badge>
                    )}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <div className="flex flex-col">
        <header className="flex h-14 shrink-0 items-center gap-4 border-b bg-background px-4 lg:h-[60px] lg:px-6">
          <SidebarTrigger className="md:hidden" />
          <div className="w-full flex-1">
            <form>
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search orders, products..."
                  className="w-full appearance-none bg-card pl-8 shadow-none md:w-2/3 lg:w-1/3"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </form>
          </div>
          <ThemeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="secondary"
                size="icon"
                className="rounded-full"
              >
                AD
                <span className="sr-only">Toggle user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <div className="flex flex-1 flex-col overflow-auto">
            <main className="flex-1 p-4 lg:p-6">
                <div className="flex flex-col gap-4">
                    {children}
                </div>
            </main>
            <footer className="border-t bg-background p-4 text-center text-sm text-muted-foreground">
              © 2024 AdminPro Inc. All rights reserved.
            </footer>
        </div>
      </div>
    </div>
  )
}
