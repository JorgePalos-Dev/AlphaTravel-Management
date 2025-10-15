import './globals.css'
import { Montserrat } from 'next/font/google'

const montserrat = Montserrat({ subsets: ['latin'], weight: ['300', '400', '600', '700'] })

export const metadata = {
  title: 'Alpha Travel Management S.L.',
  description: 'Agencia de viajes corporativos y organización de eventos en Madrid.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${montserrat.className} bg-white text-gray-800`}>
        {children}
      </body>
    </html>
  )
}
