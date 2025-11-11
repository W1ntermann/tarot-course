import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Курс Таро | Навчись читати карти сучасно',
  description: 'Містичний онлайн-курс з Таро без архаїчних трактатів',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}