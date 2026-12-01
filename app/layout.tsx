import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gillis Tree Solutions | Tree Removal in Belmont & West Michigan",
  description:
    "Locally owned tree removal, pruning, stump grinding, storm cleanup and lot clearing in Belmont and West Michigan. Call 616-438-3984 for a free estimate.",
  openGraph: {
    title: "Gillis Tree Solutions | Michigan Roots. Expert Solutions.",
    description:
      "Tree care for your home or business in Belmont and West Michigan. Free estimates: 616-438-3984.",
    type: "website",
  },
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
