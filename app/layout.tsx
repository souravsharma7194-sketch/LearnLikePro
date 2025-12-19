import "./globals.css";

export const metadata = {
  title: "Narrative UI – API Flow",
  description: "Visual explanation of how APIs work",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
