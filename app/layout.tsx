import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "云朵宠物洗护店",
  description:
    "云朵宠物洗护店提供温和清洁、基础美容、皮肤护理和预约到店服务。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
