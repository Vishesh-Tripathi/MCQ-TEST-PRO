import { Link } from "react-router-dom";
import { cn } from "../../utils/cn";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  linkTo?: string;
  showText?: boolean;
}

export function Logo({ size = "md", className, linkTo = "/", showText = true }: LogoProps) {
  const logoUrl = import.meta.env.VITE_LOGO_URL;
  
  const sizeClasses = {
    sm: "h-6",
    md: "h-8",
    lg: "h-10"
  };
  
  const iconSizeClasses = {
    sm: "h-6 w-6 text-xs",
    md: "h-9 w-9 text-base",
    lg: "h-12 w-12 text-xl"
  };
  
  const textSizeClasses = {
    sm: "text-base",
    md: "text-xl",
    lg: "text-2xl"
  };

  const logoContent = (
    <div className={cn("font-display flex items-center gap-2 font-extrabold", className)}>
      {logoUrl ? (
        <img 
          src={logoUrl} 
          alt="Braintico Logo" 
          className={cn(sizeClasses[size], "object-contain")}
        />
      ) : (
        <>
          <span className={cn(
            "flex items-center justify-center rounded-xl bg-linear-to-br from-violet-600 to-fuchsia-500 text-white shadow-md shadow-violet-500/30",
            iconSizeClasses[size]
          )}>
            Q
          </span>
          {showText && (
            <span className={cn(
              "bg-linear-to-r from-violet-700 to-fuchsia-600 bg-clip-text text-transparent",
              textSizeClasses[size]
            )}>
              Braintico
            </span>
          )}
        </>
      )}
    </div>
  );

  if (linkTo) {
    return (
      <Link to={linkTo}>
        {logoContent}
      </Link>
    );
  }

  return logoContent;
}
