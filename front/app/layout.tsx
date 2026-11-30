import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const manrope = localFont({
  src: [
    {
      path: "./fonts/Manrope-ExtraLight.woff2",
      weight: "200",
      style: "normal",
    },
    { path: "./fonts/Manrope-Light.woff2", weight: "300", style: "normal" },
    { path: "./fonts/Manrope-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Manrope-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Manrope-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Manrope-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/Manrope-ExtraBold.woff2", weight: "800", style: "normal" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Iracing Telemetry Analyser",
  description:
    "Sim racing telemetry analysis: braking points, brake traces and lap-by-lap KPIs against a reference lap.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.className} h-full antialiased`}>
      <body className="size-full flex flex-col">{children}</body>
    </html>
  );
}
