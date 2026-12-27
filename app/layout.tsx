import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Germany Tech Jobs Explorer",
  description: "Explore the latest tech jobs in Germany powered by Arbeitnow.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900 antialiased">
        <header className="border-b border-gray-200 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-4">
            <span className="text-xl font-bold tracking-tight">
              Germany Tech Jobs Explorer
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
          {children}
        </main>

        <footer className="border-t border-gray-200 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-6 text-sm text-gray-600">
            Job listings powered by{" "}
            <a
              href="https://www.arbeitnow.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-600 underline hover:text-blue-800"
            >
              Arbeitnow
            </a>
            .
          </div>
        </footer>
      </body>
    </html>
  );
}
