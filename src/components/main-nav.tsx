'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Sparkles,
  BookHeart,
  Users,
  BookUser,
  CalendarDays,
} from 'lucide-react';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/guidance', label: 'Personalized Guidance', icon: Sparkles },
  { href: '/resources', label: 'Resource Directory', icon: BookHeart },
  { href: '/community', label: 'Community Forum', icon: Users },
  { href: '/narratives', label: 'Narrative Hub', icon: BookUser },
  { href: '/events', label: 'Events Calendar', icon: CalendarDays },
];

export default function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === item.href}
            tooltip={item.label}
          >
            <Link href={item.href} prefetch={true}>
              <item.icon />
              <span>{item.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
