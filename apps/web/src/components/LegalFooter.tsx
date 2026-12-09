import { Link } from "react-router-dom";

export function LegalFooter({ className = "" }: { className?: string }) {
  return (
    <footer className={`text-center text-[11px] leading-relaxed text-[var(--gb-muted)] ${className}`}>
      <nav className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1" aria-label="Links legais">
        <Link to="/legal/privacidade" className="hover:underline underline-offset-2">
          Privacidade
        </Link>
        <Link to="/legal/termos" className="hover:underline underline-offset-2">
          Termos
        </Link>
        <Link to="/legal/cookies" className="hover:underline underline-offset-2">
          Cookies
        </Link>
        <Link to="/legal/reembolso" className="hover:underline underline-offset-2">
          Reembolso
        </Link>
        <Link to="/legal/empresa" className="hover:underline underline-offset-2">
          Empresa
        </Link>
      </nav>
      <p className="mt-2">GB Systems · Plataforma omnichannel · LGPD</p>
    </footer>
  );
}
