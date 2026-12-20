import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SŌMA · Votre studio, à votre rythme',
  description: "Comparez les logiciels de gestion pour studios de Pilates et de yoga, puis ouvrez vos premiers cours à la réservation, étape par étape.",
  other: { 'claude:search': "Application SŌMA pour gérants de studios de Pilates et de yoga : explorateur et comparateur de logiciels de gestion, questionnaire sur l'ADN du studio, tableau de bord avec un studio miniature en 3D qui prend vie, guides pas à pas et pause respiration. Esthétique éditoriale chaude, ivoire, sauge et olive." },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#F8F5EF', colorScheme: 'light' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
