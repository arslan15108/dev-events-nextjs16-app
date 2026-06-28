
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <p>Dashboard Layout</p>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
