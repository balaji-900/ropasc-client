import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { SocketProvider } from '@/context/SocketContext';
import ToastContainer from '@/components/Toast';

export const metadata = {
  title: 'RoPaSc — Realtime Multiplayer Rock Paper Scissors',
  description:
    'RoPaSc is a fast, futuristic multiplayer Rock Paper Scissors game. Create rooms, challenge friends, and battle in realtime with customizable winning scores.',
  keywords: ['rock paper scissors', 'multiplayer', 'realtime', 'game', 'online'],
  authors: [{ name: 'Balaji S' }],
  openGraph: {
    title: 'RoPaSc — Realtime Multiplayer Rock Paper Scissors',
    description: 'Challenge friends to fast-paced Rock Paper Scissors battles online.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Orbitron:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-dark-900 text-white min-h-screen transition-colors duration-300">
        <ThemeProvider>
          <SocketProvider>
            {children}
            <ToastContainer />
          </SocketProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
