export function Footer() {
  return (
    <footer className="bg-ink">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 border-b border-white/10 px-6 py-10 text-center sm:px-12 lg:px-16">
        <p className="text-xs font-bold uppercase tracking-widest text-white/40">Patrocínio</p>
        <img src="/assets/reportei-logo.webp" alt="Reportei" loading="lazy" className="h-24 w-auto" />
      </div>

      <div className="bg-gold-400">
        <div className="mx-auto flex max-w-7xl flex-col-reverse items-center justify-between gap-6 px-6 py-8 text-center sm:flex-row sm:text-left sm:px-12 lg:px-16">
          <div className="flex flex-col items-center gap-1.5 text-xs text-ink/70 sm:items-start">
            <p>© Copyright 2026 Ultralize. Todos os direitos reservados.</p>
            <div className="flex items-center gap-2">
              <a href="#" className="transition hover:text-ink">Termos de Uso</a>
              <span>·</span>
              <a href="#" className="transition hover:text-ink">Direitos de Privacidade</a>
            </div>
            <a href="mailto:contato@ultralize.com.br" className="transition hover:text-ink">
              contato@ultralize.com.br
            </a>
          </div>
          <img src="/assets/ultralize-logo-black.webp" alt="Ultralize" loading="lazy" className="h-6 w-auto" />
        </div>
      </div>
    </footer>
  );
}
