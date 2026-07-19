import './globals.css'; import type {Metadata} from 'next';
export const metadata:Metadata={title:'SOLMAR — Postcards from Summer | Luxury Swimwear Kuwait',description:'Discover SOLMAR, a Kuwait-based luxury swimwear and resortwear brand inspired by Ibiza, Portofino, Amalfi and summers around the world.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html suppressHydrationWarning><body>{children}</body></html>}
