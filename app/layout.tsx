"use client";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AppSidebar from "@/components/ui/AppSidebar";
import Navbar from "@/components/ui/Navbar";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SidebarProvider } from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import React from "react";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  const generateBreadcrumb = () => {
    const segments = pathname.split("/").filter(Boolean);
    let crubmbData = [];

    let i = 0;
    console.log(segments);
    for (const element of segments) {
      let href = "/" + segments.slice(0, i + 1).join("/");
      const isLast = i === segments.length - 1;
      let label = segments[i];
      i++;
      if (element === "admin") {
        label = "Admin";
      } else if (element === "users") {
        label = "Users";
      } else if (element === "dashboard") {
        label = "Dashboard";
      }

      crubmbData.push({
        href: href,
        label,
        isLast,
      });
    }
    console.log(crubmbData, "gggg");
    return crubmbData;
  };
  type crumbDataType = {
    href: string;
    label: string;
    isLast: boolean;
  };
  const BreedNavigation = ({ crumbData }: { crumbData: crumbDataType[] }) => {
    if (!crumbData) {
      return "";
    }
    return (
      <Breadcrumb>
        <BreadcrumbList>
          {crumbData.map((x, i) => (
            <React.Fragment key={i}>
              <BreadcrumbItem>
                {x.isLast ? (
                  <BreadcrumbPage>{x.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={x.href}>{x.label}</BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {!x.isLast && <BreadcrumbSeparator />}
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    );
  };
  let crumbData = generateBreadcrumb();
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SidebarProvider defaultOpen={false}>
            <AppSidebar />
            <main className="w-full">
              <Navbar />
              <header className=" items-center pl-5 p-2">
                <BreedNavigation crumbData={crumbData} />
              </header>
              <div className="px-4">{children}</div>
            </main>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
