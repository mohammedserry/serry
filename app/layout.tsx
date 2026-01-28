import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Serry",
  description:
    "Experienced backend developer specializing in Node.js, Express.js, Nest.js, and scalable API architecture. Building efficient, secure, and performant web solutions.",
  keywords: [
    "Backend Engineer",
    "Node.js",
    "Express.js",
    "Nest.js",
    "API Development",
    "MongoDB",
    "PostgreSQL",
    "GraphQL",
    "RESTful API",
  ],
  authors: [{ name: "Mohammed Serry" }],
  openGraph: {
    title: "Serry",
    description:
      "Experienced backend developer specializing in scalable API architecture and efficient web solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}

