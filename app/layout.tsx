import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "原力指南｜原住民族權益生活助手",
  description: "用簡單問答找到適合你的原住民族權益、補助與官方申請入口。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
