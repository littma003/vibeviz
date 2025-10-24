import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
// import { FeatureDashboard } from "@/components/debug/feature-dashboard";

export const metadata: Metadata = {
  title: "Vibeviz - Music Video Studio",
  description: "Create stunning music videos with ease",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        <Providers>{children}</Providers>
        {/* <FeatureDashboard /> */}
      </body>
    </html>
  );
}
