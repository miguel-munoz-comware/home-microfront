"use client";
import dynamic from "next/dynamic";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

// Importa el remote sin SSR
const Button = dynamic(() => import("next2/Button"), { ssr: false });

export default function Home() {
  return (
    <main
      className={`flex min-h-screen flex-col items-center justify-between p-24 ${inter.className}`}
    >
      aplicacion numero 1<Button>Click me2</Button>
    </main>
  );
}
