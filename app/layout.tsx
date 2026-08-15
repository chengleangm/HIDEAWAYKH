import type { Metadata } from 'next';
import { Bebas_Neue, Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';
import './fixes.css';
import './mobile.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import { BookingProvider } from '@/components/BookingContext';

const display=Bebas_Neue({weight:'400',subsets:['latin'],variable:'--display'});
const serif=Cormorant_Garamond({weight:['400','500','600'],subsets:['latin'],variable:'--serif'});
const sans=Manrope({subsets:['latin'],variable:'--sans'});
export const metadata:Metadata={title:'Hideaway KH | Good Food. Right Crowd. Late Nights.',description:'Discover Hideaway KH in Phnom Penh — elevated food, drinks, music and late nights on Street 322.',openGraph:{title:'Hideaway KH',description:'Good food. Right crowd. Late nights.',type:'website'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className={`${display.variable} ${serif.variable} ${sans.variable}`}><BookingProvider><Navbar/>{children}<Footer/><BookingModal/></BookingProvider></body></html>}
