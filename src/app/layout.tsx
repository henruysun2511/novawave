import type { Metadata } from "next";
import "./globals.css";

// Các Provider và Store
import AuthInitializerProvider from "@/components/provider/AuthInitProvider";
import { NotificationProvider } from "@/components/provider/NotificationProvider";
import QueryProvider from "@/components/provider/QueryProvider";
import SocketProvider from "@/components/provider/SocketProvider";
import { App as AntdApp, ConfigProvider } from "antd";
import { LayoutClient } from "./layout-client";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://novawave.vercel.app";
const title = "NovaWave - N?n t?ng nghe nh?c tr?c tuy?n v? ph?ng nghe chung";
const description = "Kh?m ph? ?m nh?c, t?o playlist v? nghe nh?c c?ng b?n b? tr?n NovaWave.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | NovaWave" },
  description,
  applicationName: "NovaWave",
  creator: "NovaWave",
  publisher: "NovaWave",
  category: "music",
  icons: { icon: "/icon.png", apple: "/apple-touch-icon.png" },
  openGraph: { type: "website", locale: "vi_VN", siteName: "NovaWave", title, description, images: [{ url: "/social-card.png", width: 1200, height: 630, alt: "NovaWave" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/social-card.png"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className="antialiased">
        <QueryProvider>
          <ConfigProvider
            theme={{
              token: {
                colorPrimary: "#10b981",
                borderRadius: 12,
              },
            }}
          >
            <AntdApp>
              <AuthInitializerProvider>
                <NotificationProvider>
                  <SocketProvider />
                  <LayoutClient>{children}</LayoutClient>
                </NotificationProvider>
              </AuthInitializerProvider>
            </AntdApp>
          </ConfigProvider>
        </QueryProvider>
      </body>
    </html>
  );
}