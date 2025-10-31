export const metadata = { title: "Email Extractor", description: "Extract and deduplicate email addresses" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto', margin: 24, color: '#222' }}>{children}</body>
    </html>
  );
}

