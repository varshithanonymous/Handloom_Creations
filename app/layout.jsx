
import './globals.css';

export const metadata = {
  title: 'Handloom Creations',
  description: 'Discover premium handloom products crafted with tradition and care. Shop online for authentic handwoven textiles.',
  keywords: ["handloom products", "handwoven textiles", "authentic handloom", "buy handloom online"],
  openGraph: {
    title: 'Handloom Creations',
    description: 'Discover premium handloom products crafted with tradition and care. Shop online for authentic handwoven textiles.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
