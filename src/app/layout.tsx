import type { Metadata } from "next";
// import localFont from "next/font/local";

import "./globals.css";
import { Providers } from "@provider";
import RootDashboardLayout from "@templates/dashboard-layout";

export const metadata: Metadata = {
  title: "Finecore Merchant",
  description:
    "Discover how Finecore's robust Banking-as-a-Service (BaaS) platform can seamlessly integrate advanced banking capabilities into your business, driving innovation and unlocking new revenue streams.",
};
// export const runtime = 'edge';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <RootDashboardLayout>{children}</RootDashboardLayout>
        </Providers>
      </body>
    </html>
  );
}
