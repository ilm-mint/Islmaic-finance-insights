import { cn } from "@/react-app/lib/utils";
import { useTheme } from "@/react-app/hooks/useTheme";

interface GlobalGradientBackgroundProps {
  className?: string;
}

export const GlobalGradientBackground = ({ className }: GlobalGradientBackgroundProps) => {
  const { theme } = useTheme();

  // Only render in light mode
  if (theme !== "light") {
    return null;
  }

  return (
    <div
      className={cn(
        "fixed inset-0 z-[-1] pointer-none",
        "bg-[radial-gradient(125%_125%_at_50%_10%,_#ffffff_40%,_#c7d2fe_100%)]",
        className
      )}
      aria-hidden="true"
    />
  );
};