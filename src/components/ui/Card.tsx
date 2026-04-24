type CardVariant = "default" | "outlined" | "elevated" | "interactive";

type CardProps = {
  variant?: CardVariant;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
};

export function Card({
  variant = "default",
  className = "",
  children,
  onClick,
}: CardProps) {
  const base = "rounded-2xl p-6 transition-all duration-300";

  const variants: Record<CardVariant, string> = {
    default: "bg-surface shadow-sm",
    outlined: "bg-white border border-border",
    elevated: "bg-white shadow-lg",
    interactive:
      "bg-surface shadow-sm hover:shadow-lg hover:-translate-y-1 cursor-pointer",
  };

  return (
    <div
      className={`${base} ${variants[variant]} ${className}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") onClick();
            }
          : undefined
      }
    >
      {children}
    </div>
  );
}
