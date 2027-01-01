import { Link } from "react-router-dom";

const variantClasses = {
  primary:
    "bg-team-a text-ink hover:bg-team-a/90 border border-transparent focus-visible:ring-team-a",
  secondary:
    "bg-overlay text-ink hover:bg-line/70 border border-line focus-visible:ring-ink-muted",
  ghost:
    "bg-transparent text-ink-muted hover:text-ink hover:bg-card border border-transparent focus-visible:ring-line",
  teamB:
    "bg-team-b text-ink hover:bg-team-b/90 border border-transparent focus-visible:ring-team-b",
};

const sizeClasses = {
  sm: "px-3 py-1.5 text-xs gap-1.5",
  md: "px-4 py-2.5 text-sm gap-2",
  lg: "px-5 py-3 text-sm sm:text-base gap-2",
};

const baseClasses =
  "inline-flex items-center justify-center rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

export function Button({
  children,
  to,
  href,
  variant = "primary",
  size = "md",
  className = "",
  ...rest
}) {
  const classes = `${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${sizeClasses[size] || sizeClasses.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
