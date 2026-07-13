import "./globals.css";

export const metadata = {
  title: "SyncSpace",
  description: "A focused workspace for teams that move together.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
