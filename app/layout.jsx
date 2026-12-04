import './site.css';

export const metadata = {
  title: { default: 'Aarogya Mitra', template: '%s | Aarogya Mitra' },
  description: 'A personal wellness journal for energy, sleep, and the routines you try. In English and Marathi.',
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}

