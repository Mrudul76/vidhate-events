import './globals.css'
import { Toaster } from 'sonner'

export const metadata = {
  title: 'Vidhate Events',
  description: 'Vidhate Events crafts unforgettable celebrations — Weddings, Naming Ceremonies, Baby Showers, Birthdays, Retirement Parties, Car Decoration & Cold Pyro effects. Elegant event planning tailored for you.',
  keywords: [
    'Vidhate Events',
    'Event Planner in Wani',
    'Event Decorators in Wani',
    'Wedding Decorators in Wani',
    'Wedding Planner in Wani',
    'Birthday Decoration in Wani',
    'Reception Decoration in Wani',
    'Event Management in Wani',
    'Baby Welcome Decoration in Wani',
    'Naming Ceremony Decoration in Wani',
    'Car Decoration in Wani',
    'Cold Pyro Effects in Wani',
    'Event Planner in Yavatmal',
    'Wedding Decoration in Yavatmal',
  ],
  icons: {
    icon: '/images/logo.png',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}
        <Toaster position="top-center" theme="dark" richColors />
      </body>
    </html>
  )
}
