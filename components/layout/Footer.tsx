import Link from "next/link";

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "GitHub", href: "https://github.com/" },
  { label: "Email", href: "mailto:safvanmansuri64@gmail.com" },
];

export function Footer() {
  return (
    <footer className="border-t border-secondary/10 py-10">
      <div className="section-shell flex flex-col gap-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>Copyright {new Date().getFullYear()} Safvan Mansuri. Built for clarity and conversion.</p>
        <div className="flex flex-wrap gap-5">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="uppercase tracking-[0.14em] transition hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
