import "@/styles/globals.css";

import Layout from "@/components/layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nathan Tucker | Software, Finance & Flight",
  description:
    "Software engineer pursuing finance and building flight hardware and aerospace systems.",
};

export default function RootLayout({
  // Layouts must accept a children prop.
  // This will be populated with nested layouts or pages
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="bg-neutral-50">
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
