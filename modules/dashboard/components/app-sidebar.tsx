"use client";
import {
  TreesIcon as Tree,
  BarChart3,
  Settings,
  QrCode,
  Link2,
  ExternalLink,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarSeparator,
} from "@/components/ui/sidebar";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import UserControl from "@/modules/home/components/user-control";
import { getCurrentUsername } from "@/modules/profile/actions";
import { useEffect, useState } from "react";

// Main navigation items
const mainNavItems = [
  {
    title: "My Tree",
    url: "/admin/my-tree",
    icon: Tree,
  },
  {
    title: "Overview",
    url: "/admin/overview",
    icon: BarChart3,
  },
  {
    title: "Settings",
    url: "/admin/settings",
    icon: Settings,
  },
];

// Tools section
const toolsItems = [
  {
    title: "QR Code Generator",
    url: "/admin/tools/qr-code",
    icon: QrCode,
  },
  {
    title: "Link Shortener",
    url: "/admin/tools/shortener",
    icon: Link2,
  },
];

export function AppSidebar() {
  const pathname = usePathname();
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    getCurrentUsername()
      .then((profile) => setUsername(profile?.username ?? null))
      .catch(() => setUsername(null));
  }, []);

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href={"/"} className="flex gap-2 items-center justify-start p-4 ">
          <Image src={"/logo.svg"} alt="TreeBio Logo" width={32} height={32} />
          <h1 className="text-lg font-bold text-zinc-700 dark:text-zinc-100">
            TreeBio Admin
          </h1>
        </Link>
        <SidebarSeparator />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    size={"lg"}
                    isActive={pathname === item.url}
                  >
                    <Link href={item.url}>
                      <>
                        <item.icon className="size-6 " />
                        <span className="font-semibold text-base">
                          {item.title}
                        </span>
                      </>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        <SidebarGroup>
          <SidebarGroupLabel>Tools</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {toolsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    size={"lg"}
                    isActive={pathname === item.url}
                  >
                    <Link href={item.url}>
                      <item.icon className="size-6" />
                      <span className="font-semibold text-base">
                        {item.title}
                      </span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarSeparator />
        {username && (
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild size="lg">
                <Link href={`/${username}`} target="_blank">
                  <ExternalLink className="size-5" />
                  <span className="font-medium">View my page</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        )}
        <div className="flex items-center gap-2 px-2 py-2">
          <UserControl showName />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}