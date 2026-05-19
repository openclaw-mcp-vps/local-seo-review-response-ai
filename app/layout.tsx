import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReviewReply AI — Personalized Google Review Responses for Local Businesses",
  description: "AI writes personalized, brand-appropriate responses to your Google reviews. Save time, boost local SEO, and impress customers automatically."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a788f051-cee4-4349-ab81-04ff79f48db8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
