
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anshuman Gudhewar | AI/ML Engineer & Data Analyst",
  description:
    "Anshuman Gudhewar is a 2026 B.Tech Artificial Intelligence and Data Science graduate showcasing projects in Machine Learning, Data Analytics, Customer Segmentation, and Generative AI.",

  keywords: [
    "Anshuman Gudhewar",
    "AI ML Engineer Fresher",
    "Data Analyst Fresher",
    "Data Scientist 2026 Graduate",
    "Machine Learning Projects",
    "Data Analytics Portfolio",
    "Python",
    "SQL",
    "Generative AI",
  ],

  authors: [{ name: "Anshuman Gudhewar" }],
  creator: "Anshuman Gudhewar",

  openGraph: {
    title: "Anshuman Gudhewar | AI/ML & Data Analytics Portfolio",
    description:
      "Explore my projects, technical skills, and journey in Artificial Intelligence, Machine Learning, and Data Analytics.",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
