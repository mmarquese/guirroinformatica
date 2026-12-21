import { Logo } from "@/components/brand/Logo";
import { nav, site, store } from "@/lib/content";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/whatsapp";

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line pt-16 pb-10">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <Logo className="h-10" />
          <p className="mt-5 max-w-sm text-muted">
            Loja de informática na Vila Matilde, Zona Leste de São Paulo. Computadores Dell, HP e Lenovo, notebooks e PCs
            gamer, máquinas para empresas e delivery, manutenção e upgrades. Garantia de 1 ano e envio para todo o Brasil.
          </p>
        </div>
        <nav aria-label="Rodapé">
          <p className="text-xs font-semibold tracking-[0.2em] text-white uppercase">Navegação</p>
          <ul className="mt-4 space-y-2.5">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-muted transition-colors hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-white uppercase">Contato</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a
                href={store.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition-colors hover:text-white"
              >
                {store.street}, {store.district}
                <br />
                {store.city} - {store.state}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted tabular-nums transition-colors hover:text-white"
              >
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted transition-colors hover:text-white"
              >
                <InstagramIcon className="size-4" />
                {site.instagramHandle}
              </a>
            </li>
            <li className="text-muted">Entrega no mesmo dia na {site.region}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-2 border-t border-line px-5 pt-8 text-sm text-muted md:flex-row md:justify-between md:px-8">
        <p>© {new Date().getFullYear()} {site.name}. Todos os direitos reservados.</p>
        <p>Imagens e vídeos: Instagram {site.instagramHandle}.</p>
      </div>
    </footer>
  );
}
