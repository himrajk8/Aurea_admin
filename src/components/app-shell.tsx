
'use client'

import React, { useEffect, useState } from 'react'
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
  Sheet,
  SheetContent,
} from '@/components/ui/sidebar'
import { SheetDescription, SheetTitle } from '@/components/ui/sheet'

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
import { Badge } from '@/components/ui/badge'

import {
  Home,
  Package,
  ShoppingCart,
  Users,
  Search,
  LogOut,
} from 'lucide-react'

import { ThemeToggle } from './theme-toggle'
import { useSearch } from '@/context/SearchContext'
import { useToast } from '@/hooks/use-toast'
import { useIsMobile } from '@/hooks/use-mobile'

const navItems = [
  { href: '/', icon: Home, label: 'Dashboard' },
  { href: '/orders', icon: ShoppingCart, label: 'Orders', badge: '6' },
  { href: '/products', icon: Package, label: 'Products' },
  { href: '/users', icon: Users, label: 'Users' },
]

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)

  const pathname = usePathname()
  const { searchQuery, setSearchQuery } = useSearch()
  const { toggleSidebar, openMobile, setOpenMobile } = useSidebar()
  const { toast } = useToast()
  const isMobile = useIsMobile()

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleLogout = () => {
    toast({
      title: 'Coming Soon!',
      description: 'Logout functionality is not yet implemented.',
    })
  }

  const handleNavLinkClick = () => {
    if (isMobile) {
      setOpenMobile(false)
    }
  }
  
  if (!mounted) return null   // 🔑 hydration fix

  const desktopSidebar = (
    <Sidebar className="hidden border-r bg-sidebar text-sidebar-foreground md:block">
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-semibold">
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
            <rect width="18" height="18" x="3" y="3" rx="2" />
            <rect width="8" height="8" x="8" y="8" rx="2" />
          </svg>
          <span>Admin</span>
        </Link>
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
                    <Badge variant="secondary" className="ml-auto">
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
  );

  const mobileSidebar = (
    <Sheet open={openMobile} onOpenChange={setOpenMobile}>
        <SheetContent side="left" className="bg-sidebar text-sidebar-foreground p-0 w-72" hideClose>
            <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
            <SheetDescription className="sr-only">Navigation links for the application.</SheetDescription>
             <SidebarHeader className="p-4">
          <Link href="/" className="flex items-center gap-2 text-xl font-semibold" onClick={() => setOpenMobile(false)}>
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
              <rect width="18" height="18" x="3" y="3" rx="2" />
              <rect width="8" height="8" x="8" y="8" rx="2" />
            </svg>
            <span>Admin</span>
          </Link>
        </SidebarHeader>

        <SidebarContent className="p-2">
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                  onClick={handleNavLinkClick}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                    {item.badge && (
                      <Badge variant="secondary" className="ml-auto">
                        {item.badge}
                      </Badge>
                    )}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        </SheetContent>
    </Sheet>
  );

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      
      {/* Sidebar */}
      {isMobile ? mobileSidebar : desktopSidebar}


      {/* Main */}
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:h-[60px] lg:px-6">
          <SidebarTrigger className="md:hidden" />

          <div className="w-full flex-1">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search orders, products..."
                className="w-full pl-8 md:w-2/3 lg:w-1/3"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Theme Toggle (hydration safe) */}
          <ThemeToggle />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon" className="rounded-full">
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

        <main className="flex-1 p-4 lg:p-6">
          <div className="flex flex-col gap-4">{children}</div>
        </main>

        <footer className="border-t bg-background p-4 text-center text-sm text-muted-foreground">
          © 2024 Admin Inc. All rights reserved.
        </footer>
      </div>
    </div>
  )
}
