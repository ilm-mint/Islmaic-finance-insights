"use client";
import { cn } from "@/react-app/lib/utils";
import React, { ReactNode } from "react";

interface AuroraBackgroundProps extends React.HTMLProps<HTMLDivElement> {
  children: ReactNode;
  showRadialGradient?: boolean;
}

export const AuroraBackground = ({
  className,
  children,
  showRadialGradient = true,
  ...props
}: AuroraBackgroundProps) => {
  return (
    <main className="w-full min-h-screen relative">
      <div
        className={cn(
          "relative flex flex-col min-h-screen items-center justify-center bg-zinc-50 dark:bg-transparent text-slate-950 transition-colors duration-500",
          className
        )}
        {...props}
      >
        {/* --- LIGHT THEME EXCLUSIVE BACKGROUND CANVAS --- */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none block dark:hidden">
          
          {/* Animated Aurora Wave Backing Layers */}
          <div
            className={cn(
              `
            [--white-gradient:repeating-linear-gradient(100deg,var(--white)_0%,var(--white)_7%,var(--transparent)_10%,var(--transparent)_12%,var(--white)_16%)]
            [--aurora:repeating-linear-gradient(100deg,var(--blue-400)_10%,var(--emerald-200)_15%,var(--teal-300)_20%,var(--emerald-300)_25%,var(--blue-300)_30%)]
            [background-image:var(--white-gradient),var(--aurora)]
            [background-size:300%,_200%]
            [background-position:50%_50%,50%_50%]
            filter blur-[8px] invert
            after:content-[""] after:absolute after:inset-0 after:[background-image:var(--white-gradient),var(--aurora)] 
            after:[background-size:200%,_100%] 
            after:animate-aurora after:[background-attachment:fixed] after:mix-blend-difference
            absolute -inset-[10px] opacity-40 will-change-transform`,
              showRadialGradient &&
                `[mask-image:radial-gradient(ellipse_at_50%_50%,black_40%,transparent_90%)]`
            )}
          />

          {/* Ultra-Realistic Floating Currency Elements (Replicating Image Composition Seamlessly) */}
          <div className="absolute inset-0 w-full h-full z-10 select-none">


            {/* Scattered Dynamic 3D Gold and Silver Floating Currency Coins */}
            <div className="absolute top-[25%] left-[5%] w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-amber-300 to-yellow-500 rounded-full flex items-center justify-center font-bold text-amber-900 shadow-md transform rotate-12 animate-bounce opacity-75"> $ </div>
            <div className="absolute top-[12%] right-[15%] w-14 h-14 bg-gradient-to-br from-slate-200 to-slate-400 rounded-full flex items-center justify-center font-bold text-slate-700 shadow-lg transform -rotate-45 opacity-60"> $ </div>
            <div className="absolute bottom-[20%] left-[12%] w-16 h-16 bg-gradient-to-br from-amber-200 to-yellow-600 rounded-full flex items-center justify-center font-bold text-amber-900 shadow-xl transform rotate-45 opacity-70"> $ </div>
            <div className="absolute bottom-[35%] right-[8%] w-12 h-12 bg-gradient-to-br from-slate-300 to-slate-500 rounded-full flex items-center justify-center font-bold text-slate-800 shadow-md transform -rotate-12 opacity-80"> $ </div>
          </div>
        </div>

        {/* --- SITE CONTENT MOUNT LAYER --- */}
        <div className="w-full z-20 relative">
          {children}
        </div>
      </div>
    </main>
  );
};
