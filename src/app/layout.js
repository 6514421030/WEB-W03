import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body className="bg-white text-black min-h-screen">
        <main className="max-w-5xl mx-auto px-6">
          {children}
        </main>
      </body>
    </html>
  );
}