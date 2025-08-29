// src/app/layout.tsx (versi Pages Router)
import { ReactNode } from "react";
import "./globals.css";
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

type Props = { children: ReactNode };

export default function Layout({ children }: Props) {
  return (
    <div className="bg-pink-300 text-black min-h-screen flex flex-col transition-colors duration-300">
      <Navbar />
      <main className="flex-grow p-4">{children}</main>
      <Footer />
    </div>
  );
} 
