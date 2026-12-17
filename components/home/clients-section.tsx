export function ClientsSection() {
  const clients = [
    "Moda Evi A",
    "Marka B",
    "Tekstil Co C",
    "Giyim D",
    "Tasarım Stüdyosu E",
    "Üretici F",
  ]

  return (
    <section className="py-16 bg-background border-y border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-center text-sm text-muted-foreground mb-8 tracking-wide">
          Dünya çapında önde gelen moda markaları tarafından tercih edilmektedir
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
          {clients.map((client) => (
            <div
              key={client}
              className="text-lg font-light text-muted-foreground/50 tracking-wider hover:text-muted-foreground transition-colors"
            >
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
