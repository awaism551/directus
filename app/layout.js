import './globals.css'

export const metadata = {
  title: 'My Website - Powered by Directus',
  description: 'A modern website built with Next.js and Directus CMS',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
