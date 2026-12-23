import "./Footer.css";

interface FooterProps {
  name: string;
  city: string;
}

export function Footer({ name, city }: FooterProps) {
  return (
    <footer className="site-footer">
      © {new Date().getFullYear()} {name} — {city}
    </footer>
  );
}