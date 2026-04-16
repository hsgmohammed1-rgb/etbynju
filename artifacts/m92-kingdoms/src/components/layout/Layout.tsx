import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Global Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-[-1]">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03] bg-[size:50px_50px]" />
        <div className="absolute top-0 right-0 w-[50vw] h-[50vh] bg-primary/5 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-0 left-0 w-[50vw] h-[50vh] bg-secondary/5 blur-[150px] rounded-full mix-blend-screen" />
        <div className="scanlines" />
      </div>
      
      <Navbar />
      
      <main className="flex-1 flex flex-col w-full pt-20">
        {children}
      </main>
      
      <Footer />
    </div>
  );
}
