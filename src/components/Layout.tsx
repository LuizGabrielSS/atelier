import React, { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAppContext } from "../context";
import { cn } from "../lib/utils";

export default function Layout({ children }: { children: ReactNode }) {
  const { isOnline } = useAppContext();
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-surface overflow-x-hidden">
      {/* TopNavBar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-xl border-b border-white/5">
        <nav className="flex justify-between items-center h-20 px-gutter max-w-7xl mx-auto w-full">
          <Link to="/" className="font-serif text-[24px] tracking-widest uppercase text-on-surface font-semibold">
            ATELIER<span className="text-brand-purple">.</span>AI
          </Link>
          
          <div className="hidden md:flex items-center gap-12">
            <Link 
              to="/" 
              className={cn(
                "font-sans text-[12px] uppercase tracking-widest font-semibold pb-1 border-b transition-all",
                location.pathname === "/" ? "text-brand-purple border-brand-purple" : "text-on-surface-variant border-transparent hover:text-on-surface"
              )}
            >
              Create
            </Link>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className={cn("w-2 h-2 rounded-full", isOnline ? "bg-green-500 animate-pulse" : "bg-red-500")} />
              <span className="text-[10px] uppercase tracking-tighter text-on-surface-variant">
                {isOnline ? "API Online" : "API Offline"}
              </span>
            </div>
          </div>
        </nav>
      </header>

      <main className="flex-grow pt-20 hero-gradient">
        {children}
      </main>

      {/* Footer */}
      <footer className="w-full py-12 border-t border-white/5 bg-surface mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 px-6 md:px-12 max-w-7xl mx-auto w-full">
          <div className="font-serif text-[20px] tracking-[0.3em] text-on-surface font-semibold opacity-80">
            ATELIER AI
          </div>
          <div className="font-mono text-[10px] text-on-surface-variant/40 tracking-wider">
            © 2024 ATELIER AI. HIGH-TECH FASHION TOOLS.
          </div>
        </div>
      </footer>
    </div>
  );
}
