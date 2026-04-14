import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Restaurant Booking",
  description: "Restaurant availability picker",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header style={{ padding: "1rem 2rem", borderBottom: "1px solid #eee" }}>
          <h1>Restaurant Booking</h1>
        </header>
        {children}
      </body>
    </html>
  );
}
