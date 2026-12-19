import type { Metadata } from "next";
import { LandingPage } from "@/features/landing/landing-page";

export const metadata: Metadata = {
  metadataBase: new URL("https://novawave.vercel.app"),
  title: "Khám phá NovaWave",
  description: "Khám phá NovaWave: sóng nhạc đồng bộ, bình luận theo khoảnh khắc, phòng nghe nhạc chung thời gian thực và không gian dành cho nghệ sĩ.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "NovaWave — Nghe theo cách của bạn",
    description: "Âm nhạc, khoảnh khắc và những người cùng chung nhịp.",
    url: "https://novawave.vercel.app/about",
    images: ["/images/logo.png"],
  },
};

export default function AboutPage() {
  return <LandingPage />;
}
