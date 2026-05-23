import type { Metadata } from "next";
import "./globals.css";
import { ToastProvider } from "@/context/ToastContext";

export const metadata: Metadata = {
  title: "FSC Gallery – Thư viện Mẫu ảnh & AI Prompts FPT Schools",
  description: "Khám phá và sử dụng các mẫu prompt AI tạo hình ảnh truyền thông, poster sự kiện cho khối trường học FPT Schools.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>
        <ToastProvider>
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}
