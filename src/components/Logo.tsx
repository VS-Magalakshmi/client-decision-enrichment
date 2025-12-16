import { Brain } from "lucide-react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

const Logo = ({ size = "md", showText = true }: LogoProps) => {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-14 w-14",
  };

  const textSizeClasses = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <div className="flex items-center gap-3">
      <div className={`${sizeClasses[size]} rounded-xl bg-gradient-to-br from-primary to-[hsl(237_73%_60%)] p-2 shadow-lg shadow-primary/20`}>
        <Brain className="h-full w-full text-primary-foreground" />
      </div>
      {showText && (
        <div className="flex flex-col">
          <span className={`${textSizeClasses[size]} font-display font-bold text-foreground`}>
            CDE
          </span>
          <span className="text-xs text-muted-foreground -mt-1">
            Client Decision Enrichment
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
