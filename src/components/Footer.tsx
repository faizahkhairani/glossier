

const Footer = () => {
  const navItems = ["Skincare", "Makeup", "Body", "Fragrance", "About"]

  return (
    <footer className="bg-red text-white/95 border-t border-white/10">
      <div className="mx-auto max-w-9xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.7fr_1fr]">
          <div className="space-y-6">
            <a href="#" className="inline-block text-3xl lg:text-5xl font-extrabold italic tracking-tight text-white">
              Glossier.
            </a>
            <p className="max-w-2xl text-xl text-white/70">
              Simple beauty essentials for modern routines. Stay in touch for new drops, tutorials, and small notes from the brand.
            </p>
            <div className="flex flex-wrap gap-6 lg:text-xl text-white/80">
              {navItems.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-[34px] border border-white/10 bg-white/10 p-5 sm:p-6">
            <p className="text-lg lg:text-2xl text-white">Email</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                type="email"
                placeholder="you@email.com"
                className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/10 lg:px-6 lg:py-5 px-4 py-3 text-sm lg:text-lg text-white placeholder:text-white/50 focus:border-white/30 focus:outline-none focus:ring-0"
              />
              <button
                type="button"
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-red transition hover:bg-white/90 hover:text-red"
              >
                Send
              </button>
            </div>
            <p className="mt-3 text-xs text-white/60">
              Small message only — latest launches and a quick reply via email.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 lg:text-lg text-white/60 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2024 Glossier. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#" className="hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer