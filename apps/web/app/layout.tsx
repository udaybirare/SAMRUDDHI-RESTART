import type { ReactNode } from "react";

export const metadata = {
  title: "SAMRUDDHI",
  description: "Family and group savings management platform",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
