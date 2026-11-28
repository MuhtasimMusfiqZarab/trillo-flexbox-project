import type { Metadata } from "next";
import "../sass/main.scss";

export const metadata: Metadata = {
  title: "Trillo",
  description: "Hotel booking dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css?family=Open+Sans:300,400,600"
          rel="stylesheet"
        />
        <link rel="shortcut icon" type="image/png" href="/img/favicon.png" />
      </head>
      <body>{children}</body>
    </html>
  );
}
