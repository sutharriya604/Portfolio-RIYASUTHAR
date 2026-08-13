import { Github, Linkedin, Mail } from "lucide-react";

const LINKS = [
  { label: "GitHub", href: "https://github.com/sutharriya604", Icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/riyasuthar17/", Icon: Linkedin },
  { label: "Email", href: "mailto:sutharriya604@gmail.com", Icon: Mail },
];

/**
 * Shared GitHub / LinkedIn / Email links, used in the Footer and the Contact page.
 */
export default function SocialLinks({ variant = "row" }) {
  const wrapper = variant === "stack" ? "flex flex-col gap-4" : "flex items-center gap-5";

  return (
    <div className={wrapper}>
      {LINKS.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noreferrer" : undefined}
          className="social-link"
          aria-label={label}
        >
          <Icon size={variant === "stack" ? 17 : 18} />
          {variant === "stack" && <span>{label}</span>}
        </a>
      ))}
    </div>
  );
}
