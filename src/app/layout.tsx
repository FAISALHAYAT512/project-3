import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Project 3 - Faisal Hayat",
  description: "A modern Next.js project with Home, About & Contact pages",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
