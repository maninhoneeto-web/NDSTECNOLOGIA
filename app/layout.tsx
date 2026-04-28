import type {Metadata} from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import WhatsAppButton from '@/components/WhatsAppButton';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
});

export const metadata: Metadata = {
  title: 'NDS TECNOLOGIA | Criação de Sites Profissionais',
  description: 'Transformamos sua visão em realidade digital com sites de alta performance e design exclusivo.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${outfit.variable}`}>
      <body suppressHydrationWarning className="bg-[#0a0a0a] text-white antialiased">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
