import "./globals.css";

export const metadata = {
  title: "SecureRate | API Security Platform",
  description:
    "Privacy-preserving distributed API rate limiting and security platform.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
