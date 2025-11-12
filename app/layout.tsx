import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
      {children}
      </body>
    </html>
  );
}


/// ✅ Correct Rules in Next.js App Router

// If parent is CLIENT ✅
// → All children become CLIENT ❌ (forced)

// If parent is SERVER ✅
// → Children can be SERVER ✅
// → Children can be CLIENT ✅ (allowed)
