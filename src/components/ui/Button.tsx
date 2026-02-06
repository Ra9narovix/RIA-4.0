type ButtonProps = {
  variant?: "primary" | "secondary";
  children: React.ReactNode;
};

export function Button({
  variant = "primary",
  children,
}: ButtonProps) {
  const base =
    "px-4 py-2 rounded-xl font-medium transition hover:opacity-90";

  const variants = {
    primary: "bg-primary text-white",
    secondary: "bg-secondary text-white",
  };

  return (
    <button className={`${base} ${variants[variant]}`}>
      {children}
    </button>
  );
}
