import { Link } from "react-router-dom";

/**
 * Reusable button. Renders as an internal <Link>, an external <a>,
 * or a <button>, depending on which props are passed.
 *
 * variant: "gold" | "ghost"
 */
export default function Button({
  children,
  to,
  href,
  onClick,
  type = "button",
  variant = "gold",
  className = "",
  ...rest
}) {
  const base =
    "btn-base inline-flex items-center gap-2 rounded-[3px] px-6 py-3 text-sm tracking-wide transition-all duration-300";
  const variants = {
    gold: "btn-gold",
    ghost: "btn-ghost",
  };
  const classes = `${base} ${variants[variant] || variants.gold} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {children}
    </button>
  );
}
