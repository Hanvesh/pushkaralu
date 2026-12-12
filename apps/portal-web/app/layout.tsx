import type { Metadata } from 'next';
import './styles.css';

export const metadata: Metadata = { title: 'Samanvaya Operations Portal', description: 'Godavari Pushkaralu 2027 secure operations portal' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="te"><body>{children}</body></html>;
}
