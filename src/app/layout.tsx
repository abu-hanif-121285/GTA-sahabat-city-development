import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import './cinematic.css';
export const metadata:Metadata={title:'Sahabat City — The Path of Akhlaq',description:'Jelajahi Sahabat City, dunia 3D edukasi Islami. Berteman, berbuat baik, dan belajar akhlak melalui petualangan yang menyenangkan.',applicationName:'Sahabat City',manifest:'/manifest.json'};
export default function RootLayout({children}:{children:ReactNode}) { return <html lang="id"><body>{children}</body></html>; }
