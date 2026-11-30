
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WIND SURVEY | Professional Drone Inspections",
  description:
    "Professional wind turbine inspections using advanced drone technology. Inspekcje turbin wiatrowych z wykorzystaniem dronów.",
  applicationName: "WIND SURVEY",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}
