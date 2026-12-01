import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(50%_50%_at_50%_50%,black,transparent)]" />
      <div className="container-x relative text-center">
        <p className="eyebrow">Erro 404 · Rota não encontrada</p>
        <h1 className="mt-6 font-display text-[clamp(4rem,18vw,12rem)] font-medium leading-none tracking-[-0.06em] text-gradient">404</h1>
        <p className="mx-auto mt-6 max-w-md text-fog">Esta estrutura não existe — ainda. Volte ao núcleo e continue a navegação.</p>
        <Link href="/" className="mt-10 inline-flex h-12 items-center rounded-full bg-paper px-6 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-void">
          Voltar ao início
        </Link>
      </div>
    </section>
  );
}
