import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './stil.css';

export const metadata: Metadata = {
  title: 'Kfz-Haftpflicht beantragen | Musterversicherung (fiktiv)',
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
