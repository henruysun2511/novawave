import type { Metadata } from "next";
import { LandingPage } from "@/features/landing/landing-page";

const title = "Khám phá NovaWave";
const description = "Khám phá NovaWave: sóng nhạc đồng bộ, bình luận theo khoảnh khắc, phòng nghe nhạc chung thời gian thực và không gian dành cho nghệ sĩ.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "NovaWave",
    title: "NovaWave — Nghe theo cách của bạn",
    description,
    url: "/about",
    images: [{ url: "/social-card.png", width: 1200, height: 630, alt: "NovaWave" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/social-card.png"] },
};

export default function AboutPage() {
  return <LandingPage />;
}
