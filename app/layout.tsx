import './globals.css'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Akash Kumar - Full Stack Developer',
  description: 'Passionate software engineer creating innovative solutions and building scalable applications.',
  keywords: 'Full Stack Developer, React, Next.js, Node.js, Python, Django, Web Development',
  authors: [{ name: 'Akash Kumar' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#000000',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Fira+Code:wght@300;400;500;600;700&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="antialiased bg-black text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}