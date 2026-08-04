import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import '../styles.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const poppins = Poppins({ 
  weight: ['400', '500', '600', '700', '800'], 
  subsets: ['latin'],
  variable: '--font-poppins'
});

export const metadata: Metadata = {
  title: 'JINS SHINTO | Cyber Security Enthusiast & BCA Developer',
  description: 'Personal portfolio website of Jins Shinto. BCA student, Cyber Security Enthusiast, Networking Learner, and Future Software Developer.',
  keywords: ['Jins Shinto', 'Cyber Security', 'Networking', 'BCA', 'SMEC Technologies', 'Software Developer'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${poppins.variable} bg-[#0B1120] text-white font-sans antialiased selection:bg-cyan-500 selection:text-black`}>
        {children}
      </body>
    </html>
  );
}
