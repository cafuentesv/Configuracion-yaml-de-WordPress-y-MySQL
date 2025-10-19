export default function Home() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <section className="card md:col-span-2">
        <div className="card-header">Bienvenido a la Intranet</div>
        <div className="card-body">
          <p className="text-[color:var(--muted)]">
            Accede a noticias internas, directorio y documentos de la compañía.
          </p>
          <div className="mt-4 flex gap-3">
            <a className="btn btn-primary" href="/noticias">Ver noticias</a>
            <a className="btn btn-secondary" href="/directorio">Abrir directorio</a>
          </div>
        </div>
      </section>
      <section className="card">
        <div className="card-header">Accesos rápidos</div>
        <div className="card-body">
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li><a className="hover:underline" href="/documentos">Documentos y políticas</a></li>
            <li><a className="hover:underline" href="/soporte">Soporte TI</a></li>
            <li><a className="hover:underline" href="/beneficios">Beneficios</a></li>
          </ul>
        </div>
      </section>
    </div>
  );
}
